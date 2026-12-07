"""犬膝關節（左後肢，外側觀）風格化 3D 模型：建模、材質、屈伸動畫。

用法（在 repo 根目錄）：
  /Applications/Blender.app/Contents/MacOS/Blender -b --python 官網衛教/TPLO_3D/stifle_model.py -- still
  /Applications/Blender.app/Contents/MacOS/Blender -b --python 官網衛教/TPLO_3D/stifle_model.py -- anim [格數]

座標：-X = 頭側（cranial，畫面左），+X = 尾側（caudal），-Y = 外側（lateral，朝鏡頭），+Z = 背側（上）。
股骨髁的外側觀近似半徑 1 的圓，圓心在原點；膝關節屈伸＝脛骨繞原點的 Y 軸旋轉。
輸出為透明背景 PNG，背景漸層與影片由 compose.py 處理。
"""
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix

ROOT = os.path.dirname(os.path.abspath(__file__))
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
MODE = argv[0] if argv else "still"
N_FRAMES = int(argv[1]) if len(argv) > 1 else 120

V = Vector
X, Y, Z = V((1, 0, 0)), V((0, 1, 0)), V((0, 0, 1))

# 股骨軸（往近端＝往上偏尾側）與其頭側法向
U = V((0.5, 0, 0.866))
N = V((-0.866, 0, 0.5))
# 脛骨：站立時膝角 135°，脛骨軸往遠端
D = V((0.259, 0, -0.966))
# 脛骨高原法向（TPA 約 25°，平台往尾側下斜）與平台上往頭側的切向
NT = V((0.174, 0, 0.985))
TC = V((-0.985, 0, 0.174))
T = -NT * 1.04 + TC * 0.35          # 脛骨高原中心
P = N * 1.12 + U * 1.25              # 膝蓋骨中心
STAND_ANGLE = 135.0


def srgb(r, g, b):
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (f(r / 255), f(g / 255), f(b / 255), 1.0)


# ---------------- 幾何 ----------------
def frame_mat(a, b, c):
    """以三個欄向量組成旋轉矩陣（局部 x,y,z → a,b,c）。"""
    return Matrix((a, b, c)).transposed()


def add_ellipsoid(bm, center, radii, rot=None):
    rot = rot or Matrix.Identity(3)
    m = Matrix.Translation(center) @ rot.to_4x4() @ Matrix.Diagonal((*radii, 1.0))
    bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=1.0, matrix=m)


def add_capsule(bm, p0, p1, r0, r1):
    axis = p1 - p0
    rot = Z.rotation_difference(axis.normalized()).to_matrix().to_4x4()
    m = Matrix.Translation((p0 + p1) / 2) @ rot
    bmesh.ops.create_cone(bm, cap_ends=True, segments=40, radius1=r0, radius2=r1,
                          depth=axis.length, matrix=m)
    add_ellipsoid(bm, p0, (r0, r0, r0))
    add_ellipsoid(bm, p1, (r1, r1, r1))


def add_box(bm, center, size, rot, bevel=0.0):
    m = Matrix.Translation(center) @ rot.to_4x4() @ Matrix.Diagonal((*size, 1.0))
    verts = bmesh.ops.create_cube(bm, size=1.0, matrix=m)["verts"]
    if bevel:
        edges = list({e for v in verts for e in v.link_edges})
        bmesh.ops.bevel(bm, geom=edges, offset=bevel, segments=6, profile=0.5, affect='EDGES')


def solid_object(name, bm, mat, voxel=0.028, smooth_iter=8):
    """把重疊的基本形體用體素重建合併成一塊、再平滑，得到有機外型。"""
    me = bpy.data.meshes.new(name + "_src")
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    rm = ob.modifiers.new("remesh", 'REMESH')
    rm.mode, rm.voxel_size, rm.adaptivity = 'VOXEL', voxel, 0.0
    sm = ob.modifiers.new("smooth", 'SMOOTH')
    sm.factor, sm.iterations = 1.0, smooth_iter
    dg = bpy.context.evaluated_depsgraph_get()
    baked = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    ob.data = baked
    bpy.data.meshes.remove(me)
    for p in baked.polygons:
        p.use_smooth = True
    baked.materials.append(mat)
    return ob


def set_cartilage(ob, fn):
    """每個頂點算一個 0–1 的「關節軟骨」權重，材質據此混入軟骨顏色。"""
    me = ob.data
    attr = me.attributes.new("cart", 'FLOAT', 'POINT')
    attr.data.foreach_set("value", [fn(v.co) for v in me.vertices])


def clamp01(x):
    return max(0.0, min(1.0, x))


def build_femur(mat):
    bm = bmesh.new()
    for s in (-1, 1):
        add_ellipsoid(bm, V((0, 0.62 * s, 0)), (1.0, 0.5, 1.0))                 # 股骨髁
        add_capsule(bm, N * 0.5 + Y * 0.42 * s, N * 0.5 + U * 1.8 + Y * 0.42 * s, 0.42, 0.40)  # 滑車脊
        add_ellipsoid(bm, V((0.97, 0.64 * s, 0.62)), (0.16, 0.16, 0.2))           # 腓腸肌籽骨（fabella）
    add_ellipsoid(bm, U * 1.6 - N * 0.1, (1.2, 0.7, 0.95), frame_mat(U, N, Y))  # 遠端幹骺端
    add_capsule(bm, U * 1.5, U * 10.0, 0.62, 0.5)                                  # 骨幹
    ob = solid_object("Femur", bm, mat)

    def cart(co):
        ang = math.degrees(math.atan2(co.z, co.x))
        out = 0.0 if 22 < ang < 115 else min((22 - ang) % 360, (ang - 115) % 360)
        condyle = clamp01((1.12 - co.length) / 0.12) * clamp01(out / 18)
        s, c = co.dot(U), co.dot(N)
        troch = clamp01((c - 0.6) / 0.25) * clamp01((2.1 - s) / 0.5) * clamp01((0.9 - abs(co.y)) / 0.2)
        return max(condyle, troch)
    set_cartilage(ob, cart)
    return ob


def build_tibia(mat):
    bm = bmesh.new()
    plateau = frame_mat(TC, Y, NT)
    add_box(bm, T - NT * 0.42 - TC * 0.05, (2.35, 2.0, 0.84), plateau, bevel=0.34)  # 近端（高原）
    add_ellipsoid(bm, T - NT * 0.9 + D * 0.9 - TC * 0.05, (0.8, 0.72, 1.5), frame_mat(TC, Y, -D))  # 往骨幹收窄
    add_capsule(bm, T + TC * 1.0 - NT * 0.4, T + TC * 0.7 + D * 3.6, 0.36, 0.18)   # 脛骨粗隆／脊
    add_capsule(bm, T - NT * 1.2, T + D * 10.0, 0.6, 0.42)                          # 骨幹
    fib_head = T - TC * 0.85 - NT * 0.9 - Y * 0.95
    add_ellipsoid(bm, fib_head, (0.32, 0.3, 0.36))                                  # 腓骨頭
    add_capsule(bm, fib_head, fib_head + D * 8.0 + Y * 0.35, 0.17, 0.12)            # 腓骨
    ob = solid_object("Tibia", bm, mat)
    set_cartilage(ob, lambda co: clamp01(((co - T).dot(NT) + 0.12) / 0.06) if abs(co.y) < 1.05 else 0.0)
    return ob, fib_head


def build_patella(mat):
    bm = bmesh.new()
    add_ellipsoid(bm, P, (0.75, 0.36, 0.45), frame_mat(U, N, Y))
    ob = solid_object("Patella", bm, mat, voxel=0.02, smooth_iter=4)
    set_cartilage(ob, lambda co: clamp01(((P - co).dot(N) - 0.1) / 0.1))
    return ob


def tube_mesh(name, pts, ra, rb, wvecs, mat, seg=28, wedge=False):
    """沿路徑掃出橢圓截面的管／帶狀物（韌帶、半月板）。ra 為寬（沿 wvec），rb 為厚。"""
    bm = bmesh.new()
    rings = []
    n = len(pts)
    for i, p in enumerate(pts):
        tan = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]).normalized()
        w = wvecs[i] - tan * wvecs[i].dot(tan)
        side = w.normalized()
        nrm = side.cross(tan).normalized()
        def h(a):   # 楔形：外緣（cos>0）厚、內緣薄，底面較平
            if not wedge:
                return math.sin(a) * rb[i]
            return rb[i] * (0.35 + 0.65 * (1 + math.cos(a)) / 2) * (math.sin(a) if math.sin(a) > 0 else 0.35 * math.sin(a))
        rings.append([bm.verts.new(p + side * math.cos(a) * ra[i] + nrm * h(a))
                      for a in (2 * math.pi * k / seg for k in range(seg))])
    for r0, r1 in zip(rings, rings[1:]):
        for k in range(seg):
            bm.faces.new((r0[k], r0[(k + 1) % seg], r1[(k + 1) % seg], r1[k]))
    bm.faces.new(rings[0][::-1])
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def ligament(name, p0, p1, width, thick, wvec, mat, bulge=None, steps=28, wrap=0.0):
    ctrl = (p0 + p1) / 2 + (bulge or V())
    if wrap:   # 讓曲線中點離股骨髁圓心至少 wrap 的距離（XZ 平面）
        mid = (p0 + p1) / 2
        r = V((mid.x, 0, mid.z))
        if r.length < wrap:
            target = r.normalized() * wrap + V((0, mid.y, 0))
            ctrl = target * 2 - mid
    pts, ra, rb = [], [], []
    for i in range(steps + 1):
        t = i / steps
        pts.append(p0 * (1 - t) ** 2 + ctrl * 2 * t * (1 - t) + p1 * t * t)
        flare = 1 + 0.35 * (1 - math.sin(math.pi * t))   # 附著端略寬
        ra.append(width * flare)
        rb.append(thick)
    return tube_mesh(name, pts, ra, rb, [wvec] * len(pts), mat)


def build_menisci(mat):
    obs = []
    for s, gap_at in ((-1, 90), (1, 270)):           # 外側／內側半月板，C 形開口朝軸側
        c = T - NT * 0.02 - TC * 0.05 + Y * 0.55 * s
        pts, wv = [], []
        start = gap_at + 42
        for k in range(41):
            phi = math.radians(start + (360 - 84) * k / 40)
            radial = TC * math.cos(phi) * 0.72 + Y * math.sin(phi) * 0.38
            pts.append(c + radial)
            wv.append(radial.normalized())
        obs.append(tube_mesh("Meniscus_" + ("L" if s < 0 else "M"), pts,
                             [0.2] * 41, [0.18] * 41, wv, mat, wedge=True))
    return obs


# ---------------- 材質 ----------------
def principled(name, color, rough, sss=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = color
    b.inputs["Roughness"].default_value = rough
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Scale"].default_value = 0.08
    return m, b


def sock(node, ident):
    return next(s for s in list(node.inputs) + list(node.outputs) if s.identifier == ident)


def bone_material():
    m, b = principled("Bone", srgb(214, 192, 146), 0.6, sss=0.12)
    nt, L = m.node_tree, m.node_tree.links
    tc = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 1.4
    noise.inputs["Detail"].default_value = 6
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.3
    ramp.color_ramp.elements[0].color = srgb(172, 142, 94)
    ramp.color_ramp.elements[1].position = 0.75
    ramp.color_ramp.elements[1].color = srgb(216, 190, 140)
    L.new(tc.outputs["Object"], noise.inputs["Vector"])
    L.new(noise.outputs["Fac"], ramp.inputs["Fac"])
    # 關節軟骨：偏白、較光滑
    attr = nt.nodes.new("ShaderNodeAttribute")
    attr.attribute_name = "cart"
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = 'RGBA'
    L.new(attr.outputs["Fac"], mix.inputs[0])
    L.new(ramp.outputs["Color"], sock(mix, "A_Color"))
    sock(mix, "B_Color").default_value = srgb(236, 230, 214)
    L.new(sock(mix, "Result_Color"), b.inputs["Base Color"])
    rmix = nt.nodes.new("ShaderNodeMapRange")
    rmix.inputs["To Min"].default_value = 0.62
    rmix.inputs["To Max"].default_value = 0.35
    L.new(attr.outputs["Fac"], rmix.inputs["Value"])
    L.new(rmix.outputs["Result"], b.inputs["Roughness"])
    # 骨面細微的海綿狀凹凸
    fine = nt.nodes.new("ShaderNodeTexNoise")
    fine.inputs["Scale"].default_value = 38
    fine.inputs["Detail"].default_value = 8
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.18
    bump.inputs["Distance"].default_value = 0.02
    L.new(tc.outputs["Object"], fine.inputs["Vector"])
    blend = nt.nodes.new("ShaderNodeMix")
    blend.inputs[0].default_value = 0.35
    L.new(noise.outputs["Fac"], sock(blend, "A_Float"))
    L.new(fine.outputs["Fac"], sock(blend, "B_Float"))
    L.new(sock(blend, "Result_Float"), ramp.inputs["Fac"])
    L.new(fine.outputs["Fac"], bump.inputs["Height"])
    L.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def setup_materials():
    lig, _ = principled("Ligament", srgb(236, 233, 222), 0.38, sss=0.25)
    ccl, _ = principled("CCL", srgb(232, 176, 164), 0.38, sss=0.25)
    men, _ = principled("Meniscus", srgb(204, 214, 236), 0.3, sss=0.3)
    return bone_material(), lig, ccl, men


# ---------------- 場景 ----------------
def setup_scene(res):
    sc = bpy.context.scene
    for eng in ("BLENDER_EEVEE", "BLENDER_EEVEE_NEXT"):
        try:
            sc.render.engine = eng
            break
        except TypeError:
            pass
    sc.eevee.taa_render_samples = 64
    if hasattr(sc.eevee, "use_raytracing"):
        sc.eevee.use_raytracing = True
    sc.render.resolution_x, sc.render.resolution_y = res
    sc.render.film_transparent = True
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA'
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.exposure = 0.0

    w = bpy.data.worlds.new("World")
    sc.world = w
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs["Color"].default_value = srgb(200, 202, 210)
    bg.inputs["Strength"].default_value = 0.7

    def area(name, loc, power, size, color=(1, 1, 1)):
        ld = bpy.data.lights.new(name, 'AREA')
        ld.energy, ld.size, ld.color = power, size, color
        ob = bpy.data.objects.new(name, ld)
        ob.location = loc
        sc.collection.objects.link(ob)
        ob.rotation_euler = (V((-0.2, 0, -0.4)) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    area("Key", (-6, -9, 8), 2600, 6, (1.0, 0.97, 0.93))
    area("Fill", (9, -7, 1), 900, 8, (0.92, 0.95, 1.0))
    area("Rim", (3, 9, 6), 1800, 5)

    cd = bpy.data.cameras.new("Cam")
    cd.lens = 70
    cam = bpy.data.objects.new("Cam", cd)
    sc.collection.objects.link(cam)
    target = V((-0.15, 0, -0.45))
    yaw = math.radians(32)                       # 由外側稍偏頭側觀察
    cam.location = target + V((-math.sin(yaw), -math.cos(yaw), 0.08)) * 18.5
    cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.camera = cam
    return sc


class Knee:
    def __init__(self):
        self.bone, self.lig, self.ccl, self.men = setup_materials()
        self.femur = build_femur(self.bone)
        self.tibia, self.fib_head = build_tibia(self.bone)
        self.patella = build_patella(self.bone)
        for m in build_menisci(self.men):
            m.parent = self.tibia
        self.ligs = []

    def pose(self, stifle_angle):
        """stifle_angle：膝關節角度（股骨與脛骨夾角，站立約 135°）。"""
        beta = math.radians(stifle_angle - STAND_ANGLE)
        self.tibia.rotation_euler = (0, beta, 0)
        self.patella.rotation_euler = (0, beta * 0.75, 0)
        bpy.context.view_layer.update()
        mt, mp = self.tibia.matrix_world, self.patella.matrix_world
        for ob in self.ligs:
            me = ob.data
            bpy.data.objects.remove(ob)
            bpy.data.meshes.remove(me)
        tuber = mt @ (T + TC * 1.18 - NT * 0.5)
        self.ligs = [
            ligament("CCL", V((0.45, -0.03, 0.35)), mt @ (T + TC * 0.5 + Y * -0.03), 0.12, 0.09, X, self.ccl),
            ligament("CaCL", V((-0.45, 0.06, 0.15)), mt @ (T - TC * 1.1 - NT * 0.35 + Y * 0.06), 0.12, 0.09, X, self.lig),
            ligament("PatellarLig", mp @ (P - U * 0.65), tuber, 0.24, 0.1, Y, self.lig, wrap=1.42),
            ligament("Quadriceps", mp @ (P + U * 0.6), N * 1.15 + U * 9.0, 0.42, 0.15, Y, self.lig),
            ligament("LatCollateral", V((0.15, -0.95, 0.35)), mt @ (self.fib_head - Y * 0.1), 0.16, 0.07, X,
                     self.lig, bulge=-Y * 0.45),
            ligament("MedCollateral", V((0.1, 1.1, 0.25)), mt @ (T - NT * 1.6 - TC * 0.6 + Y * 1.0), 0.22, 0.08, X,
                     self.lig, bulge=Y * 0.25),
        ]


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    out = os.path.join(ROOT, "renders", MODE)
    os.makedirs(out, exist_ok=True)
    sc = setup_scene((1600, 1200) if MODE == "still" else (1280, 960))
    knee = Knee()
    if MODE == "still":
        for name, ang in (("stand_135", 135), ("flex_80", 80), ("extend_155", 155)):
            knee.pose(ang)
            sc.render.filepath = os.path.join(out, name + ".png")
            bpy.ops.render.render(write_still=True)
        knee.pose(135)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, "stifle.blend"))
    else:
        for f in range(N_FRAMES):
            ang = 115 + 40 * math.cos(2 * math.pi * f / N_FRAMES)   # 155° 伸展 ↔ 75° 屈曲
            knee.pose(ang)
            sc.render.filepath = os.path.join(out, f"f{f:04d}.png")
            bpy.ops.render.render(write_still=True)


main()
