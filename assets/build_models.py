"""Builds the Monsoon ghat road models in Blender and exports them as .glb.

Run:  python3 build_models.py <out_dir>
Makes truck.glb, car.glb and pines.glb. Every model gets ambient occlusion
baked into its vertex colors with Cycles, so it looks shaded in three.js
without any extra lights.

Coordinates: helpers take three.js style numbers (x right, y up, z forward)
and convert to Blender (x, -z, y), so the glTF export comes out facing +Z.
"""
import bpy, bmesh, math, random, sys, os
from mathutils import Vector, Matrix

OUT = sys.argv[-1] if len(sys.argv) > 1 else "."
os.makedirs(OUT, exist_ok=True)


def T(x, y, z):
    return Vector((x, -z, y))


# ---------------------------------------------------------------- scene setup
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = 48
    w = bpy.data.worlds.new("W")
    sc.world = w
    return sc


MATS = {}


def mat(name, rgb=(0.8, 0.8, 0.8), metal=0.0, rough=0.5):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    MATS[name] = m
    return m


def link(name, bm, material):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    if isinstance(material, (list, tuple)):
        for m in material:
            me.materials.append(m)
    else:
        me.materials.append(material)
    return ob


def apply_mods(ob):
    dg = bpy.context.evaluated_depsgraph_get()
    me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    ob.modifiers.clear()
    old = ob.data
    ob.data = me
    bpy.data.meshes.remove(old)


def bevel(ob, width, seg=2, angle=0.7):
    m = ob.modifiers.new("bev", "BEVEL")
    m.width = width
    m.segments = seg
    m.limit_method = "ANGLE"
    m.angle_limit = angle
    apply_mods(ob)


def cut(ob, cutter, op="DIFFERENCE"):
    m = ob.modifiers.new("bool", "BOOLEAN")
    m.operation = op
    m.object = cutter
    m.solver = "EXACT"
    apply_mods(ob)


def delete(ob):
    me = ob.data
    bpy.data.objects.remove(ob)
    if me and me.users == 0:
        bpy.data.meshes.remove(me)


def box(name, w, h, d, x, y, z, material, bev=0.0, seg=2, cuts=0,
        taper=None, rotx=0.0):
    """Box sized in three.js axes; taper moves the top face (x scale, front/rear pull-in, front drop)."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    if cuts:
        bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
    for v in bm.verts:
        v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h))
    if taper:
        top = h / 2 - 1e-4
        for v in bm.verts:
            k = (v.co.z + h / 2) / h  # 0 bottom -> 1 top
            v.co.x *= 1 + (taper.get("x", 1) - 1) * k
            front = -v.co.y / (d / 2)  # +1 at the front (three +Z)
            if front > 0:
                v.co.y += taper.get("front", 0) * k * front
                v.co.z -= taper.get("drop", 0) * front * k
            else:
                v.co.y -= taper.get("rear", 0) * k * (-front)
    ob = link(name, bm, material)
    ob.location = T(x, y, z)
    ob.rotation_euler = (rotx, 0, 0)
    if bev:
        bevel(ob, bev, seg)
    return ob


def cyl(name, r, depth, x, y, z, material, seg=24, axis="X", r2=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r,
                          radius2=r if r2 is None else r2, depth=depth)
    ob = link(name, bm, material)
    ob.location = T(x, y, z)
    if axis == "X":
        ob.rotation_euler = (0, math.pi / 2, 0)
    elif axis == "Z":  # three.js z axis = blender y
        ob.rotation_euler = (math.pi / 2, 0, 0)
    return ob


def join(objs, name):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active
    ob.name = name
    ob.data.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return ob


def set_origin(ob, world_point):
    """Move the object origin to world_point (geometry stays put)."""
    off = world_point - ob.location
    ob.data.transform(Matrix.Translation(-off))
    ob.location = world_point


def sharpen(ob, angle=0.6):
    ob.data.shade_smooth()
    try:
        ob.data.set_sharpness_by_angle(angle=angle)
    except Exception:
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        for e in bm.edges:
            if e.is_manifold and e.calc_face_angle(0) > angle:
                e.smooth = False
        bm.to_mesh(ob.data)
        bm.free()


def glass_greenhouse(name, w, h, d, x, y, z, taper, paint, glass, frame=0.07):
    """Tapered cabin box whose four sides are inset into glass windows."""
    ob = box(name, w, h, d, x, y, z, [paint, glass], taper=taper)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    sides = [f for f in bm.faces if abs(f.normal.z) < 0.85]
    bmesh.ops.inset_individual(bm, faces=sides, thickness=frame, depth=-0.015,
                               use_even_offset=True)
    for f in sides:
        f.material_index = 1
    bm.to_mesh(ob.data)
    bm.free()
    return ob


# ------------------------------------------------------------------ wheels
def wheel(name, r, width, x, y, z, rubber, chrome, dark, spokes=6, lugs=22):
    parts = []
    t = cyl(name + "_tire", r, width, 0, 0, 0, rubber, seg=30)
    bevel(t, width * 0.22, 3, 0.5)
    parts.append(t)
    for i in range(lugs):  # tread blocks
        a = i / lugs * math.tau
        lug = box(name + f"_lug{i}", width * 0.9, 0.035, r * 0.16, 0, 0, 0, rubber)
        lug.rotation_euler = (a, 0, 0)
        lug.location = Vector((0, -math.sin(a) * r, math.cos(a) * r))
        parts.append(lug)
    rim = cyl(name + "_rim", r * 0.6, width * 0.7, width * 0.12, 0, 0, chrome, seg=20)
    parts.append(rim)
    dish = cyl(name + "_dish", r * 0.5, 0.02, width * 0.47, 0, 0, dark, seg=20)
    parts.append(dish)
    for i in range(spokes):
        a = i / spokes * math.tau
        s = box(name + f"_sp{i}", 0.03, r * 0.46, r * 0.11, 0, 0, 0, chrome, bev=0.008, seg=1)
        s.rotation_euler = (a, 0, 0)
        s.location = Vector((width * 0.49, -math.sin(a) * r * 0.24, math.cos(a) * r * 0.24))
        parts.append(s)
    hub = cyl(name + "_hub", r * 0.13, 0.06, width * 0.5, 0, 0, chrome, seg=12)
    parts.append(hub)
    ob = join(parts, name)
    if x < 0:  # mirror so the rim faces outward on the left side
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        for v in bm.verts:
            v.co.x = -v.co.x
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        bm.to_mesh(ob.data)
        bm.free()
    sharpen(ob, 0.7)
    ob.data.transform(Matrix.Translation(T(x, y, z)))
    set_origin(ob, T(x, y, z))
    return ob


# ---------------------------------------------------------------- AO bake
def ground():
    bm = bmesh.new()
    bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=30)
    return link("ground", bm, mat("Ground"))


def bake_ao(objs, distance):
    sc = bpy.context.scene
    sc.world.light_settings.distance = distance
    for o in objs:
        me = o.data
        a = me.color_attributes.new("Col", "BYTE_COLOR", "CORNER")
        me.color_attributes.active_color = a
        me.color_attributes.render_color_index = me.color_attributes.active_color_index
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    sc.render.bake.target = "VERTEX_COLORS"
    bpy.ops.object.bake(type="AO")


def lift_ao(objs, floor=0.35, gamma=0.8):
    """Soften the baked AO so it reads as contact shading, not black."""
    for o in objs:
        a = o.data.color_attributes["Col"]
        for d in a.data:
            c = d.color
            v = floor + (1 - floor) * (c[0] ** gamma)
            d.color = (v, v, v, 1)


def export(path, objs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_apply=True, export_yup=True,
                              export_vertex_color="ACTIVE", export_texcoords=False,
                              export_normals=True, export_extras=False)
    print("wrote", path, os.path.getsize(path), "bytes")


def tris(objs):
    return sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs)


# ================================================================== TRUCK
def build_truck():
    reset()
    MATS.clear()
    paint = mat("Paint", (0.17, 0.21, 0.27), 0.5, 0.35)
    glass = mat("Glass", (0.05, 0.08, 0.09), 0.2, 0.05)
    chrome = mat("Chrome", (0.6, 0.62, 0.64), 1.0, 0.25)
    dark = mat("Dark", (0.06, 0.065, 0.07), 0.0, 0.7)
    rubber = mat("Rubber", (0.04, 0.04, 0.045), 0.0, 0.8)
    head = mat("Head", (1, 1, 1))
    tail = mat("Tail", (0.25, 0.03, 0))

    WR, WX, WF, WB, WY = 0.42, 0.92, 1.75, -1.55, 0.42
    p = []
    body = box("body", 2.0, 0.62, 5.1, 0, 0.88, 0.08, paint, bev=0.07, seg=3, cuts=3)
    for zc in (WF, WB):
        c = cyl("arch", 0.55, 2.4, 0, WY, zc, paint, seg=32)
        cut(body, c)
        delete(c)
    p.append(body)
    for zc in (WF, WB):  # black fender flares
        f = cyl("flare", 0.62, 2.14, 0, WY, zc, dark, seg=32)
        inner = cyl("fi", 0.545, 2.4, 0, WY, zc, dark, seg=32)
        mid = box("fm", 1.9, 3, 3, 0, WY, zc, dark)
        low = box("fl", 3, 1, 3, 0, WY - 0.46, zc, dark)
        for c in (inner, mid, low):
            cut(f, c)
            delete(c)
        bevel(f, 0.02, 1)
        p.append(f)
    p.append(box("hood", 1.94, 0.3, 1.45, 0, 1.31, 1.9, paint, bev=0.06, seg=3, cuts=2, rotx=0.05))
    p.append(box("hoodscoop", 0.7, 0.06, 0.5, 0, 1.47, 1.6, dark, bev=0.02, rotx=0.05))
    p.append(box("cab", 1.92, 0.44, 1.62, 0, 1.41, 0.55, paint, bev=0.05, seg=2, cuts=2))
    gh = glass_greenhouse("greenhouse", 1.86, 0.6, 1.5, 0, 1.92, 0.5,
                          {"x": 0.9, "front": 0.4, "rear": 0.06}, paint, glass)
    bevel(gh, 0.02, 1, 0.9)
    p.append(gh)
    # B-pillar so the side glass reads as two windows
    for sx in (1, -1):
        p.append(box("bpillar", 0.04, 0.58, 0.09, sx * 0.9, 1.91, 0.42, paint))
    for rz in (0.15, 0.7):
        p.append(box("rackbar", 1.5, 0.04, 0.06, 0, 2.27, rz, dark, bev=0.01))
    for sx in (1, -1):
        p.append(box("rackrail", 0.05, 0.05, 0.95, sx * 0.72, 2.24, 0.42, dark, bev=0.01))
    # bed
    p.append(box("liner", 1.82, 0.03, 2.15, 0, 1.2, -1.33, dark))
    for sx in (1, -1):
        p.append(box("bedside", 0.1, 0.5, 2.22, sx * 0.95, 1.44, -1.33, paint, bev=0.025))
        p.append(box("railcap", 0.14, 0.04, 2.24, sx * 0.95, 1.71, -1.33, dark, bev=0.01))
    p.append(box("tailgate", 2.0, 0.5, 0.1, 0, 1.44, -2.42, paint, bev=0.025))
    p.append(box("gatehandle", 0.3, 0.06, 0.03, 0, 1.6, -2.48, chrome))
    # roll bar
    for sx in (1, -1):
        p.append(cyl("rollv", 0.04, 0.55, sx * 0.8, 1.97, -0.42, chrome, seg=10, axis="Y"))
    p.append(cyl("rollh", 0.04, 1.64, 0, 2.24, -0.42, chrome, seg=10))
    # front
    p.append(box("grille", 0.92, 0.32, 0.06, 0, 1.13, 2.63, dark, bev=0.015))
    for gy in (1.04, 1.13, 1.22):
        p.append(box("slat", 0.92, 0.03, 0.03, 0, gy, 2.67, chrome))
    for sx in (1, -1):
        p.append(box("headlamp", 0.36, 0.16, 0.05, sx * 0.68, 1.08, 2.635, head, bev=0.02))
        p.append(box("lampbezel", 0.42, 0.22, 0.03, sx * 0.68, 1.08, 2.62, chrome, bev=0.015))
        p.append(box("fog", 0.14, 0.07, 0.04, sx * 0.72, 0.62, 2.81, head, bev=0.01))
        p.append(box("towhook", 0.06, 0.12, 0.1, sx * 0.45, 0.5, 2.78, dark))
    p.append(box("bumperF", 2.12, 0.24, 0.22, 0, 0.66, 2.7, chrome, bev=0.06, seg=3))
    # rear
    p.append(box("bumperR", 2.12, 0.22, 0.2, 0, 0.62, -2.56, chrome, bev=0.05, seg=3))
    for sx in (1, -1):
        p.append(box("taillamp", 0.16, 0.42, 0.05, sx * 0.9, 1.4, -2.48, tail, bev=0.015))
    p.append(box("brakelight", 0.4, 0.05, 0.04, 0, 2.18, -0.25, tail))
    # sides
    for sx in (1, -1):
        p.append(box("mirror", 0.08, 0.2, 0.26, sx * 1.1, 1.74, 1.12, dark, bev=0.02))
        p.append(box("mstalk", 0.14, 0.04, 0.04, sx * 1.0, 1.7, 1.12, dark))
        p.append(box("step", 0.2, 0.06, 1.9, sx * 1.03, 0.52, 0.1, dark, bev=0.015))
        p.append(box("handle", 0.03, 0.04, 0.18, sx * 0.97, 1.5, 0.15, chrome))
        p.append(box("flapR", 0.3, 0.32, 0.02, sx * 0.92, 0.42, -2.12, rubber))
    p.append(box("chassis", 1.6, 0.25, 4.4, 0, 0.45, 0.1, dark))
    # driver (seen through the glass)
    p.append(box("torso", 0.45, 0.32, 0.3, -0.45, 1.75, 0.5, dark, bev=0.05))
    s = cyl("headball", 0.14, 0.28, -0.45, 2.02, 0.5, dark, seg=12, axis="Y")
    bevel(s, 0.06, 3)
    p.append(s)

    truck = join(p, "TruckBody")
    sharpen(truck, 0.6)
    wheels = [wheel("Wheel_FR", WR, 0.3, WX, WY, WF, rubber, chrome, dark),
              wheel("Wheel_FL", WR, 0.3, -WX, WY, WF, rubber, chrome, dark),
              wheel("Wheel_RR", WR, 0.3, WX, WY, WB, rubber, chrome, dark),
              wheel("Wheel_RL", WR, 0.3, -WX, WY, WB, rubber, chrome, dark)]
    g = ground()
    objs = [truck] + wheels
    bake_ao(objs, 1.2)
    lift_ao(objs, 0.3)
    delete(g)
    print("truck tris", tris(objs))
    export(os.path.join(OUT, "truck.glb"), objs)


# ==================================================================== CAR
def build_car():
    reset()
    MATS.clear()
    paint = mat("Paint", (0.37, 0.5, 0.53), 0.5, 0.38)
    glass = mat("Glass", (0.05, 0.08, 0.09), 0.2, 0.05)
    chrome = mat("Chrome", (0.6, 0.62, 0.64), 1.0, 0.25)
    dark = mat("Dark", (0.06, 0.065, 0.07), 0.0, 0.7)
    rubber = mat("Rubber", (0.04, 0.04, 0.045), 0.0, 0.8)
    head = mat("Head", (1, 1, 1))
    tail = mat("Tail", (0.25, 0.03, 0))
    WR, WX, WZ, WY = 0.36, 0.84, 1.35, 0.36

    p = []
    body = box("body", 1.85, 0.62, 4.3, 0, 0.72, 0, paint, bev=0.12, seg=3, cuts=3,
               taper={"drop": 0.12, "x": 0.97})
    for zc in (WZ, -WZ):
        c = cyl("arch", 0.44, 2.4, 0, WY, zc, paint, seg=32)
        cut(body, c)
        delete(c)
    p.append(body)
    gh = glass_greenhouse("greenhouse", 1.68, 0.52, 2.3, 0, 1.28, -0.22,
                          {"x": 0.84, "front": 0.62, "rear": 0.38}, paint, glass, frame=0.06)
    bevel(gh, 0.03, 1, 0.9)
    p.append(gh)
    for sx in (1, -1):
        p.append(box("bpillar", 0.04, 0.48, 0.08, sx * 0.79, 1.27, -0.15, paint))
        p.append(box("headlamp", 0.42, 0.13, 0.05, sx * 0.6, 0.86, 2.13, head, bev=0.03))
        p.append(box("taillamp", 0.4, 0.13, 0.05, sx * 0.62, 0.9, -2.14, tail, bev=0.03))
        p.append(box("mirror", 0.08, 0.14, 0.2, sx * 0.97, 1.1, 0.78, dark, bev=0.02))
        p.append(box("sill", 0.06, 0.08, 2.0, sx * 0.93, 0.44, 0, dark))
        p.append(box("handle", 0.03, 0.035, 0.16, sx * 0.93, 0.98, 0.1, chrome))
        p.append(box("handle2", 0.03, 0.035, 0.16, sx * 0.93, 0.98, -0.9, chrome))
    p.append(box("grille", 0.8, 0.14, 0.04, 0, 0.72, 2.16, dark, bev=0.02))
    p.append(box("bumperF", 1.9, 0.18, 0.16, 0, 0.5, 2.12, dark, bev=0.05, seg=2))
    p.append(box("bumperR", 1.9, 0.18, 0.16, 0, 0.52, -2.12, dark, bev=0.05, seg=2))
    p.append(box("chassis", 1.5, 0.2, 3.8, 0, 0.38, 0, dark))
    car = join(p, "CarBody")
    sharpen(car, 0.6)
    wheels = [wheel("CarWheel_FR", WR, 0.24, WX, WY, WZ, rubber, chrome, dark, spokes=5, lugs=18),
              wheel("CarWheel_FL", WR, 0.24, -WX, WY, WZ, rubber, chrome, dark, spokes=5, lugs=18),
              wheel("CarWheel_RR", WR, 0.24, WX, WY, -WZ, rubber, chrome, dark, spokes=5, lugs=18),
              wheel("CarWheel_RL", WR, 0.24, -WX, WY, -WZ, rubber, chrome, dark, spokes=5, lugs=18)]
    g = ground()
    objs = [car] + wheels
    bake_ao(objs, 1.0)
    lift_ao(objs, 0.3)
    delete(g)
    print("car tris", tris(objs))
    export(os.path.join(OUT, "car.glb"), objs)


# ================================================================== PINES
def pine(name, seed, tiers, base_y, top_y, r0, r1, h0, h1, seg=9):
    rnd = random.Random(seed)
    leaf = mat("Leaf", (0.2, 0.32, 0.16))
    bark = mat("Bark", (0.23, 0.16, 0.11))
    parts = []
    tr = cyl(name + "_trunk", 0.3, base_y + 1.5, 0, (base_y + 1.5) / 2, 0, bark, seg=7, axis="Y", r2=0.12)
    parts.append(tr)
    for i in range(tiers):
        k = i / (tiers - 1)
        y = base_y + (top_y - base_y) * k
        r = r0 + (r1 - r0) * k
        h = h0 + (h1 - h0) * k
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=True, segments=seg, radius1=r, radius2=0, depth=h)
        side = [e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) > 1e-4
                and (abs(e.verts[0].co.z - h / 2) < 1e-4 or abs(e.verts[1].co.z - h / 2) < 1e-4)]
        bmesh.ops.subdivide_edges(bm, edges=side, cuts=1)
        rot = rnd.random() * math.tau
        for v in bm.verts:
            z = v.co.z
            rad = v.co.xy.length
            if rad < 1e-4:
                continue
            ang = math.atan2(v.co.y, v.co.x) + rot
            if abs(z + h / 2) < 1e-4:  # outer ring: branch tips and notches
                idx = round((ang - rot) / (math.tau / seg)) % seg
                tip = idx % 2 == 0
                rr = rad * (1.0 if tip else 0.7) * (0.9 + rnd.random() * 0.2)
                zz = z - (r * 0.22 if tip else r * 0.05) - rnd.random() * 0.12
                ang += (rnd.random() - 0.5) * 0.18
            else:  # mid ring: slight inward curve
                rr = rad * 0.86
                zz = z + 0.05
            v.co = Vector((math.cos(ang) * rr, math.sin(ang) * rr, zz))
        ob = link(name + f"_tier{i}", bm, leaf)
        ob.location = (0, 0, y + h / 2)
        ob.rotation_euler = ((rnd.random() - 0.5) * 0.08, (rnd.random() - 0.5) * 0.08, 0)
        parts.append(ob)
    ob = join(parts, name)
    ob.data.shade_flat()
    return ob


def finalize_tree(ob):
    """Bake base color x AO into one color attribute and use a single plain material."""
    base = {0: None, 1: None}
    names = [m.name for m in ob.data.materials]
    cols = {"Leaf": (0.045, 0.085, 0.035), "Bark": (0.06, 0.04, 0.028)}
    me = ob.data
    a = me.color_attributes["Col"]
    zs = [v.co.z for v in me.vertices]
    ztop = max(zs)
    for poly in me.polygons:
        bc = cols[names[poly.material_index]]
        for li in poly.loop_indices:
            v = me.vertices[me.loops[li].vertex_index]
            ao = a.data[li].color[0]
            ao = 0.22 + 0.78 * ao ** 0.85
            lift = 1.0
            if names[poly.material_index] == "Leaf":
                rad = v.co.xy.length
                lift = 0.85 + 0.35 * min(1, rad / 2.5) + 0.15 * (v.co.z / ztop)
            a.data[li].color = (bc[0] * ao * lift, bc[1] * ao * lift, bc[2] * ao * lift, 1)
    me.materials.clear()
    me.materials.append(mat("Tree", (1, 1, 1), 0, 0.85))


def build_pines():
    reset()
    MATS.clear()
    a = pine("Pine_A", 3, 6, 2.2, 8.6, 3.0, 0.9, 2.8, 1.9)
    b = pine("Pine_B", 11, 8, 2.6, 10.2, 2.3, 0.7, 2.3, 1.6, seg=8)
    b.location.x = 12  # keep apart while baking
    bpy.context.view_layer.update()
    g = ground()
    bake_ao([a, b], 2.0)
    delete(g)
    b.location.x = 0
    for t in (a, b):
        finalize_tree(t)
    print("pine tris", tris([a]), tris([b]))
    export(os.path.join(OUT, "pines.glb"), [a, b])


if __name__ == "__main__":
    which = os.environ.get("ONLY", "truck,car,pines").split(",")
    if "truck" in which:
        build_truck()
    if "car" in which:
        build_car()
    if "pines" in which:
        build_pines()
