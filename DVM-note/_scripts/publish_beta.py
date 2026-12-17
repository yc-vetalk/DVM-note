#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
beta 站發布腳本（yc_vetalk_beta）：從「乾淨的主站 HEAD 副本」複製白名單內的內容到 beta repo；
不在白名單的分類在頂部導覽與首頁顯示「尚未公開發布」。清單與流程見 上群/beta發布清單.md。

  ・--src 必須是乾淨的 git worktree（git worktree add --detach <路徑> HEAD），不要直接讀工作目錄
  ・只複製 git 有追蹤的檔案；白名單以外（含本機限定分類）一律不帶

  ・只複製 上群 repo 有被 git 追蹤的檔案（.gitignore 排除的私人圖檔不會帶出）
  ・搜尋索引（search-index.js、search-fulltext.js）只保留公開範圍
  ・頁面裡指向未公開頁面的連結改成不能點的灰字
  ・不在新清單裡的舊檔案會刪除（.git、_build、.gitignore、.nojekyll 除外）

用法：python3 DVM-note/_scripts/publish_beta.py --src <worktree> --dest <beta repo> [--push]
"""
import json
import os
import posixpath
import re
import subprocess
import sys
import urllib.parse

def _arg(name):
    return os.path.abspath(sys.argv[sys.argv.index(name) + 1]) if name in sys.argv else sys.exit('缺少 ' + name)


DEST = _arg('--dest')
SRC_REPO = _arg('--src')
SITE = 'DVM-note/'
PUBLIC_DIRS = ('大四上/', '大三/', '總複習/', '國考/')
EXCLUDE_FILES = ()
PUBLIC_FILES = ('index.html', '考前重點.html')
SHARED_DIRS = ('assets/',)
KEEP = {'.git', '_build', '.gitignore', '.nojekyll'}
UNPUB = '尚未公開發布'


def tracked():
    out = subprocess.run(['git', '-C', SRC_REPO, 'ls-files', '-z', SITE], capture_output=True, check=True).stdout
    return [p.decode('utf-8')[len(SITE):] for p in out.split(b'\0') if p]


def is_public_page(rel):
    return rel not in EXCLUDE_FILES and (rel in PUBLIC_FILES or rel.startswith(PUBLIC_DIRS))


def wanted(rel):
    return is_public_page(rel) or rel.startswith(SHARED_DIRS)


def node_json(path, var):
    code = 'const fs=require("fs");const document={currentScript:null,readyState:"complete"};eval(fs.readFileSync(process.argv[1],"utf8")+";process.stdout.write(JSON.stringify(' + var + '))")'
    return json.loads(subprocess.run(['node', '-e', code, path], capture_output=True, text=True, check=True).stdout)


def patch_nav_data(src):
    nav = node_json(src, 'SITE_NAV')
    for cat in nav:
        cat['topics'] = [t for t in cat.get('topics', []) if is_public_page(t['url'].split('#')[0])]
        if not cat['topics']:
            cat['unpublished'] = True
    return '/* 測試站：只保留公開範圍的科目，其餘分類尚未公開發布 */\nconst SITE_NAV = ' + json.dumps(nav, ensure_ascii=False, indent=1) + ';\n'


NAV_JS_PATCHES = [
    ("    if (!cat.topics.length) {\n      body = '<div class=\"nav-panel-empty\">",
     "    if (cat.unpublished) {\n      body = '<div class=\"nav-panel-empty\">" + UNPUB + "</div>';\n    } else if (!cat.topics.length) {\n      body = '<div class=\"nav-panel-empty\">"),
    ("          '<a href=\"' + base + cat.url + '\">查看科別頁 →</a>' +",
     "          (cat.unpublished ? '' : '<a href=\"' + base + cat.url + '\">查看科別頁 →</a>') +"),
    ("    const hasTopics = cat.topics && cat.topics.length > 0;",
     "    const hasTopics = cat.unpublished || (cat.topics && cat.topics.length > 0);"),
]


def patch_nav_js(s):
    for a, b in NAV_JS_PATCHES:
        if s.count(a) != 1:
            sys.exit('nav.js 結構變了，找不到要修改的段落：' + a[:40])
        s = s.replace(a, b)
    return s


def patch_home(s):
    # 每個分類只留連到公開頁面的卡片；一張都不剩就顯示「尚未公開發布」
    def rep(m):
        lis = re.findall(r'\n    <li>.*?\n    </li>', m.group(3), flags=re.S)
        keep = [li for li in lis if (lambda h: h and is_public_page(h.group(1)))(re.search(r'class="hero-door[^"]*" href="([^"#]*)', li))]
        if not keep:
            return m.group(1) + '<div class="empty-state">' + UNPUB + '</div>'
        return m.group(1) + '<ul class="hero-doors">' + ''.join(keep) + '\n  </ul>'
    s, n = re.subn(r'(<h2>([^<]+)</h2>\s*)<ul class="hero-doors">(.*?)\n  </ul>', rep, s, flags=re.S)
    if not n:
        sys.exit('首頁結構變了，找不到分類區塊')
    return s


def filter_search(src_index, src_full):
    idx = [e for e in node_json(src_index, 'SEARCH_INDEX') if is_public_page(e['url'])]
    F = node_json(src_full, 'SEARCH_FULLTEXT')
    keep, remap = [], {}
    for i, p in enumerate(F['pages']):
        if is_public_page(p[0].split('?')[0]):
            remap[i] = len(keep)
            keep.append(p)
    secs = [[remap[s[0]]] + s[1:] for s in F['secs'] if s[0] in remap]
    F = {'built': F['built'], 'pages': keep, 'secs': secs}
    return ('const SEARCH_INDEX = ' + json.dumps(idx, ensure_ascii=False, indent=1) + ';\n',
            'const SEARCH_FULLTEXT = ' + json.dumps(F, ensure_ascii=False, separators=(',', ':')) + ';\n')


RE_A = re.compile(r'<a\b([^>]*?)\bhref="([^"]*)"([^>]*)>(.*?)</a>', re.S)


def unlink_private(rel, s, public_set, stats):
    base = posixpath.dirname(rel)

    def rep(m):
        href = m.group(2)
        if not href or href.startswith(('#', 'http:', 'https:', 'mailto:', 'javascript:', 'data:')):
            return m.group(0)
        path = urllib.parse.unquote(href.split('#')[0].split('?')[0])
        if not path:
            return m.group(0)
        target = posixpath.normpath(posixpath.join(base, path))
        if target.startswith('..') or target in public_set or not target.endswith('.html'):
            return m.group(0)
        stats['links'] += 1
        return '<span class="unpub-link" title="' + UNPUB + '" style="color:var(--fg-faint);cursor:not-allowed;">' + m.group(4) + '</span>'
    return RE_A.sub(rep, s)


def main():
    files = [f for f in tracked() if wanted(f)]
    public_set = set(files)
    srcdir = os.path.join(SRC_REPO, SITE)
    stats = {'links': 0, 'written': 0, 'deleted': 0}
    outputs = {}
    for rel in files:
        p = os.path.join(srcdir, rel)
        if not os.path.exists(p):
            continue
        if rel == 'assets/nav-data.js':
            outputs[rel] = patch_nav_data(p).encode('utf-8')
        elif rel == 'assets/nav.js':
            outputs[rel] = patch_nav_js(open(p, encoding='utf-8').read()).encode('utf-8')
        elif rel.endswith('.html'):
            s = open(p, encoding='utf-8').read()
            if rel == 'index.html':
                s = patch_home(s)
            outputs[rel] = unlink_private(rel, s, public_set, stats).encode('utf-8')
        else:
            outputs[rel] = None   # 原樣複製
    si, sf = filter_search(os.path.join(srcdir, 'search-index.js'), os.path.join(srcdir, 'search-fulltext.js'))
    outputs['search-index.js'] = si.encode('utf-8')
    outputs['search-fulltext.js'] = sf.encode('utf-8')

    for rel, data in outputs.items():
        dst = os.path.join(DEST, rel)
        if data is None:
            data = open(os.path.join(srcdir, rel), 'rb').read()
        if os.path.exists(dst) and open(dst, 'rb').read() == data:
            continue
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        open(dst, 'wb').write(data)
        stats['written'] += 1
    for root, dirs, fs in os.walk(DEST, topdown=True):
        if root == DEST:
            dirs[:] = [d for d in dirs if d not in KEEP]
        for f in fs:
            rel = os.path.relpath(os.path.join(root, f), DEST).replace(os.sep, '/')
            if rel in KEEP or rel in outputs:
                continue
            os.remove(os.path.join(root, f))
            stats['deleted'] += 1
    for root, dirs, fs in os.walk(DEST, topdown=False):
        if root != DEST and not os.listdir(root) and '.git' not in root:
            os.rmdir(root)
    open(os.path.join(DEST, '.nojekyll'), 'w').close()
    print(f"公開 {len(outputs)} 個檔案；本次寫入 {stats['written']}、刪除 {stats['deleted']}；改成灰字的未公開連結 {stats['links']} 個")

    if '--push' in sys.argv:
        g = lambda *a: subprocess.run(['git', '-C', DEST] + list(a), check=True)
        g('add', '-A')
        if subprocess.run(['git', '-C', DEST, 'diff', '--cached', '--quiet']).returncode:
            g('commit', '-q', '-m', '發布 beta 站：大四上、大三、總複習、國考')
            g('push', '-q', 'origin', 'main')
            print('已 push')
        else:
            print('沒有變動，不需要 push')


if __name__ == '__main__':
    main()
