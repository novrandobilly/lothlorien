import bpy,math,random,json,sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as w2c
MODE=sys.argv[5] if len(sys.argv)>5 else 'siang'
W,H,SMP,OUT=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(1,)
M={}
def mat(h,rough=.65,emit=0,metal=0):
    k=(h,rough,emit,metal)
    if k in M:return M[k]
    m=bpy.data.materials.new(h);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if emit:b.inputs['Emission Color'].default_value=lin(h);b.inputs['Emission Strength'].default_value=emit
    M[k]=m;return m
cur=[None]
def fin(o,h,bev=0,**k):
    o.data.materials.append(h if not isinstance(h,str) else mat(h,**k))
    if bev:
        m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=4;m.limit_method='ANGLE'
    for p in o.data.polygons:p.use_smooth=True
    if bev:
        n=o.modifiers.new('n','WEIGHTED_NORMAL')
    o.parent=cur[0];return o
def box(x,y,z,sx,sy,sz,h,bev=.06,rot=(0,0,0),**k):  # z = bottom
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z+sz/2),rotation=rot);o=bpy.context.object;o.scale=(sx,sy,sz)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return fin(o,h,min(bev,sx/3,sy/3,sz/3),**k)
def cyl(x,y,z,r,d,h,bev=.04,rot=(0,0,0),r2=None,v=40,**k):
    if r2 is None:bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=d,vertices=v,location=(x,y,z+d/2),rotation=rot)
    else:bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=d,vertices=v,location=(x,y,z+d/2),rotation=rot)
    return fin(bpy.context.object,h,min(bev,r/3,d/3),**k)
def ball(x,y,z,r,h,sq=(1,1,1),**k):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=40,ring_count=24,location=(x,y,z));o=bpy.context.object;o.scale=sq;return fin(o,h,**k)
def group(x,y,rz):
    e=bpy.data.objects.new('g',None);S.collection.objects.link(e);e.location=(x,y,0);e.rotation_euler=(0,0,math.radians(rz));cur[0]=e;return e
INK='#46545E';CR='#FFF3DF';OR='#EF7C4D';YE='#F8C763';RD='#E0695A';BL='#6597C4';GR='#79B787';DG='#5E9E78';PK='#F6C3BB';WD='#B9794A';GL='#FFDFA0';ST='#8FA3A8'
def win(x,y,z,w,h,lit=True,fr=CR):
    box(x,y,z,w+.16,.1,h+.16,fr,.03);box(x,y-.04,z+.08,w,.08,h,GL if lit else '#7FB2C4',.02,emit=1.1 if lit else 0,rough=.2)
def door(x,y,w=.7,h=1.35,c=DG):
    box(x,y,0,w+.16,.1,h+.1,CR,.03);box(x,y-.05,0,w,.1,h,c,.03);ball(x+w*.32,y-.12,h*.5,.045,YE)
def awn(x,y,z,w,c1,c2=CR,n=8,d=.95):
    s=w/n
    for i in range(n):
        xx=x-w/2+s*(i+.5);c=c1 if i%2==0 else c2
        box(xx,y-d/2,z,s*.98,d,.07,c,.02,rot=(math.radians(24),0,0))
        cyl(xx,y-d*.955,z-.33,s*.49,.06,c,.01,rot=(math.radians(90),0,0))
def pot(x,y,s=1,c=OR):
    cyl(x,y,0,.17*s,.3*s,c,r2=.23*s);ball(x,y,.5*s,.27*s,GR);ball(x+.13*s,y+.04,.66*s,.17*s,DG)
def orang(x,y,c,sk='#C98B62',hr=INK):
    cyl(x,y,0,.17,.52,c,.05,r2=.11);ball(x,y,.68,.16,sk);ball(x,y+.035,.73,.165,hr,(1,1,.86))
def pohon(x,y,s=1,c=GR):
    cyl(x,y,0,.1*s,1*s,WD);ball(x,y,1.45*s,.62*s,c);ball(x+.38*s,y-.1,1.2*s,.4*s,c);ball(x-.34*s,y+.05,1.25*s,.42*s,c);ball(x+.05,y-.1,1.9*s,.38*s,c)
def kardus(x,y,z,s=.4,r=0):
    box(x,y,z,s,s*.9,s*.8,'#CF9C63',.03,rot=(0,0,r));box(x,y,z+.005,s*.2,s*.92,s*.805,'#F3DDB4',.01,rot=(0,0,r))
def ban(x,y,n):
    for i in range(n):
        bpy.ops.mesh.primitive_torus_add(major_radius=.24,minor_radius=.095,location=(x,y,.1+i*.19));fin(bpy.context.object,INK,rough=.8)
P={}
GRP={}
def b_kafe(x,y):
    group(x,y,0);box(0,0,0,3.6,2.8,2.6,'#2F7D6D',.1);box(0,0,2.6,3.8,3.0,.22,CR,.06)
    box(0,-1.42,.2,3.0,.08,1.75,'#BFE3E8',.02,emit=.3,rough=.15);box(0,-1.46,1.0,3.1,.06,.08,CR,.01)
    awn(0,-1.45,2.35,3.4,'#F6C3BB','#FFFFFF',n=10)
    cyl(1.0,.3,2.82,.42,.62,'#FFFFFF',.06);bpy.ops.mesh.primitive_torus_add(major_radius=.2,minor_radius=.07,location=(1.48,.3,3.12),rotation=(math.radians(90),0,0));fin(bpy.context.object,'#FFFFFF')
    cyl(1.0,.3,3.4,.36,.05,'#6B3E22',.01)
    for i,(tx,tc) in enumerate([(-1.1,OR),(.9,YE)]):
        cyl(tx,-2.4,0,.04,1.55,INK,.01);cyl(tx,-2.4,1.5,.75,.28,tc,.04,r2=.05,v=8);cyl(tx,-2.4,.0,.42,.62,'#FFFFFF',.03)
        for d in(-.62,.62):cyl(tx+d,-2.4,0,.16,.36,WD,.03)
    orang(-.4,-2.9,PK);return 3.6
def b_konsultan(x,y):
    group(x,y,0);box(0,0,0,3.3,2.7,4.6,'#E9E4DA',.08);box(0,0,4.6,3.5,2.9,.2,INK,.05)
    for r in range(2):
        box(0,-1.37,.4+r*2.0,2.9,.06,1.6,'#8EC3D8',.02,emit=.15,rough=.12)
        for c in range(4):box(-1.45+.97*c,-1.4,.4+r*2.0,.08,.08,1.6,INK,.01)
        box(0,-1.4,.36+r*2.0,2.98,.1,.08,INK,.01);box(0,-1.4,2.0+r*2.0,2.98,.1,.08,INK,.01)
    box(0,-1.5,2.15,1.6,.1,.26,OR,.03)
    pot(-1.55,-1.75,1.1);orang(.3,-2.2,INK);orang(.85,-2.35,'#FFFFFF');return 3.3
def b_keuangan(x,y):
    group(x,y,0);box(0,0,0,3.8,2.8,.3,'#E8E1D6',.04);box(0,0,.3,3.4,2.5,2.9,'#F4EBDC',.06)
    for c in range(5):cyl(-1.44+.72*c,-1.45,.3,.17,2.5,'#FFFFFF',.03)
    box(0,-1.3,2.8,3.8,2.8,.3,'#E8E1D6',.04)
    vs=[(-2.0,-1.45,3.1),(2.0,-1.45,3.1),(0,-1.45,4.25),(-2.0,1.0,3.1),(2.0,1.0,3.1),(0,1.0,4.25)]
    fs=[(0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(2,5,3,0)]
    m=bpy.data.meshes.new('w');m.from_pydata(vs,[],fs);o=bpy.data.objects.new('w',m);S.collection.objects.link(o);o.data.materials.append(mat(BL));o.parent=cur[0]
    box(0,-1.5,3.1,4.1,.08,.14,'#FFFFFF',.02)
    door(0,-1.3,.95,1.6,INK);cyl(0,-1.55,3.55,.3,.1,YE,.04,rot=(math.radians(90),0,0))
    for s in range(3):box(0,-1.7-.22*s,0,2.2+.3*s,.25,.1*(3-s),'#E8E1D6',.02)
    orang(1.3,-2.3,DG);return 3.8
def b_olahraga(x,y):
    group(x,y,0);box(-.9,.3,0,3.0,2.6,1.9,'#F2B8A8',.08)
    cyl(-.9,.3,.5,1.5,2.6,'#E0695A',.05,rot=(math.radians(90),0,0),v=64);box(-.9,-1.02,.0,1.2,.1,1.3,CR,.03);box(-.9,-1.05,0,1.0,.1,1.15,INK,.03)
    box(2.0,-.4,0,3.0,3.6,.06,'#5E9E78',.01)
    for xx in(.62,3.38):box(xx,-.4,.06,.06,3.4,.01,'#FFFFFF',.0)
    for yy in(-2.1,1.3):box(2.0,yy,.06,2.82,.06,.01,'#FFFFFF',.0)
    box(2.0,-.4,.06,2.82,.05,.01,'#FFFFFF',.0)
    box(2.0,-.4,.06,.04,3.4,.55,'#FFFFFF',.0)
    for yy in(-2.15,1.35):cyl(2.0,yy,0,.04,.6,INK,.01)
    ball(2.7,-1.2,.16,.09,YE);orang(1.3,-1.4,BL);orang(2.9,.4,RD)
    for xx in(.5,3.5):
        for yy in(-2.25,1.45):cyl(xx,yy,0,.035,1.1,ST,.01)
    for yy in(-2.25,1.45):box(2.0,yy,1.05,3.0,.04,.05,ST,.0)
    return 6.0
# 1 toko
g=group(-10.4,1.1,14);P['toko']=(0,-1,2.9);box(0,0,0,3.4,2.7,2.7,YE,.1);box(0,0,2.7,3.6,2.9,.22,CR,.06);box(0,-1.2,2.92,2.5,.16,.62,RD,.06)
win(-.62,-1.36,.75,1.6,1.0);door(1.1,-1.37);awn(-.1,-1.38,2.12,3.1,RD);box(-.7,-1.85,0,1.7,.6,.45,WD,.04)
for i,c in enumerate([OR,YE,GR,RD,PK]*2):
    ball(-1.38+.3*(i%5)+.05,-1.97+.26*(i//5),.52,.13,c)
pot(1.75,-1.65);orang(.55,-2.2,BL)
# 2 katering
g=group(-6.1,.2,7);P['katering']=(0,-1,3);box(0,0,0,3.3,2.8,2.35,PK,.1)
cyl(0,0,2.3,2.55,1.25,RD,.06,r2=.25,v=4,rot=(0,0,math.radians(45)));cyl(1.0,.5,2.6,.2,1.35,CR)
for i in range(4):ball(1.02+.16*i,.5-.05*i,4.2+.36*i,.17+.085*i,'#FFFFFF')
win(-.5,-1.41,.85,1.9,.85);door(1.12,-1.42,c=BL);box(-.5,-1.7,.72,2.2,.55,.1,WD,.03)
for i in range(4):cyl(-1.25+.5*i,-1.72,.82,.16,.12,[CR,YE,CR,OR][i]);ball(-1.25+.5*i,-1.72,.95,.12,[GR,RD,OR,GR][i],(1,1,.6))
orang(-.2,-2.65,CR);orang(.75,-2.3,DG)
# 3 klinik
g=group(-1.75,-.35,2);P['klinik']=(0,-1,4.3);box(0,0,0,3.1,2.7,3.9,CR,.1);box(0,0,3.9,3.3,2.9,.2,GR,.06);box(0,-1.42,1.95,3.2,.2,.16,GR,.04)
win(-.85,-1.36,.65,1,.95);win(-.85,-1.36,2.4,1,.95);win(.75,-1.36,2.4,1,.95,False);door(.75,-1.37,.95,1.45,'#7FB2C4')
box(1.05,-1.5,3.3,.2,.14,.56,GR,.03);box(1.05,-1.5,3.48,.56,.14,.2,GR,.03)
pot(-1.45,-1.75,1.15,CR);pot(1.5,-1.75,1.15,CR);orang(.2,-2.3,'#FFFFFF');orang(-.45,-2.5,OR)
# 4 bengkel
g=group(2.75,-.3,-3);P['bengkel']=(0,-1,3.1)
box(-1.65,0,0,.25,3,2.5,BL,.06);box(1.65,0,0,.25,3,2.5,BL,.06);box(0,1.4,0,3.4,.25,2.5,BL,.06);box(0,-1.42,2.0,3.5,.25,.55,BL,.06)
box(-.9,0,2.62,2.05,3.3,.16,INK,.05,rot=(0,math.radians(-17),0));box(.9,0,2.62,2.05,3.3,.16,INK,.05,rot=(0,math.radians(17),0))
for i in range(4):box(0,-1.3,1.62+.11*i,3.0,.07,.1,ST,.03)
box(0,-.2,0,1.35,2.3,.16,INK,.03)
box(0,-.35,.28,1.3,2.35,.5,OR,.16);box(0,-.1,.74,1.12,1.25,.45,CR,.16)
for a in(-.62,.62):
    for b in(-1.15,.45):cyl(a,b,.12,.25,.18,INK,.05,rot=(0,math.radians(90),0))
for a in(-.42,.42):ball(a,-1.52,.55,.11,GL,emit=2)
ban(2.15,-1.3,4);ban(2.65,-1.0,2);orang(-1.3,-2.15,BL);box(-2.15,-1.3,0,.5,.6,.75,RD,.06);ball(0,0,2.3,.16,GL,emit=14)
# 5 gudang
g=group(7.3,.45,-9);P['gudang']=(0,-1,3.2);box(0,0,0,3.9,2.9,1.9,GR,.08)
cyl(0,0,.45,1.95,2.95,DG,.05,rot=(math.radians(90),0,0),v=72);cyl(0,1.5,.45,2.06,.14,CR,.04,rot=(math.radians(90),0,0),v=72);cyl(0,-1.4,.45,2.06,.14,CR,.04,rot=(math.radians(90),0,0),v=72);cyl(0,-1.47,.45,1.9,.06,GR,.01,rot=(math.radians(90),0,0),v=72)
box(-.2,-1.46,0,2.2,.1,1.6,CR,.03);box(-.2,-1.48,.0,1.95,.1,1.45,INK,.03)
for a in[(-.9,-1.9,0,.55,.2),(-.35,-1.95,0,.45,-.1),(-.85,-1.9,.45,.4,-.2),(.35,-2.05,0,.5,.3),(-.35,-1.9,.37,.32,.4),(.95,-1.85,0,.4,0)]:kardus(*a)
orang(1.5,-2.2,YE)
box(2.9,-1.9,.25,1.15,2.1,1.2,CR,.14);box(2.9,-3.1,.25,1.1,.7,.85,OR,.14);box(2.9,-3.42,.62,.9,.1,.38,'#7FB2C4',.04,rough=.2)
for a in(2.36,3.44):
    for b in(-2.95,-1.3):cyl(a,b,.12,.25,.16,INK,.05,rot=(0,math.radians(90),0))
# 6 kantor
g=group(12,2.0,-17);P['kantor']=(0,-1,6.2);box(0,0,0,3.1,2.8,5.4,OR,.1);box(0,0,5.4,3.3,3,.2,CR,.06)
for r in range(3):
    for c in range(3):win(-.95+.95*c,-1.41,1.8+1.2*r,.6,.72,(r*3+c)%4!=1)
door(0,-1.42,1.1,1.4,INK);box(0,-1.8,1.45,1.6,.9,.12,CR,.04)
for a in(-.3,.3):
    for b in(-.1,.5):box(.75+a,b,5.6,.08,.08,.6,INK,.01)
cyl(.75,.2,6.2,.5,.95,BL,.1);cyl(.75,.2,7.12,.5,.2,BL,.04,r2=.12);pot(-1.15,-1.8,1.2);pot(1.15,-1.8,1.2)
# bisnis tambahan di kedua ujung
def tambah(key,fnc,x,y,r,top):
    fnc(x,y);cur[0].rotation_euler.z=math.radians(r);P[key]=top;GRP[key]=cur[0];cur[0]=None
tambah('olahraga',b_olahraga,-21.0,4.2,24,(-.9,-1.2,3.2))
tambah('kafe',b_kafe,-15.4,2.5,18,(0,-1,3.6))
tambah('konsultan',b_konsultan,16.7,3.1,-21,(0,-1,5.1))
tambah('keuangan',b_keuangan,21.6,5.0,-25,(0,-1,4.6))
# jalan & isi
cur[0]=None
BG='#A9D5CB'
bpy.ops.mesh.primitive_plane_add(size=400);fin(bpy.context.object,BG,rough=.95)
def yb(x):return .011*x*x-4.6
N=90;vs=[];fs=[]
def pita(w,off,h,z):
    vs=[];fs=[]
    for i in range(N+1):
        x=-40+80*i/N;y=yb(x)+off;vs+=[(x,y-w/2,z),(x,y+w/2,z)]
        if i:fs.append((2*i-2,2*i,2*i+1,2*i-1))
    m=bpy.data.meshes.new('p');m.from_pydata(vs,[],fs);o=bpy.data.objects.new('p',m);S.collection.objects.link(o);fin(o,h,rough=.9)
pita(2.5,0,'#7F9DA0',.02);pita(.5,1.45,CR,.05);pita(.5,-1.45,CR,.05)
for i in range(-30,31):
    x=i*1.25;box(x,yb(x),.025,.6,.08,.015,CR,.0,rot=(0,0,math.atan(.022*x)))
for x,y,s,c in[(-13.3,.2,1.1,GR),(-8.25,1.9,1.2,DG),(-3.95,1.6,1.25,GR),(.55,1.9,1.3,DG),(5.0,1.9,1.2,GR),(9.8,2.2,1.15,DG),(15.2,1.6,1.3,GR),(-12.6,-6.9,.95,DG),(-4.2,-7.5,.9,GR),(8.9,-6.7,1.0,GR),(14.2,-4.6,.9,DG),(-18.2,1.0,1.1,GR),(-24.5,6.5,1.2,DG),(-12.8,4.6,1.0,DG),(24.6,7.4,1.2,DG),(-19.5,-5.4,.95,GR),(19.8,-3.6,.95,DG),(-26,1.5,1.1,GR),(26.5,3.2,1.0,GR)]:pohon(x,y,s,c)
for x in(-17.6,-8.4,.6,10.0,19.0):
    y=yb(x)+1.75;cyl(x,y,0,.055,2.3,INK);box(x,y-.25,2.28,.09,.6,.07,INK,.02);ball(x,y-.5,2.22,.12,GL,emit=10)
def motor(x,y,c,r=0):
    e=group(x,y,r);box(0,0,.28,.9,.2,.22,c,.09);box(.34,0,.4,.1,.14,.42,c,.04);box(-.35,0,.5,.45,.4,.4,CR,.05)
    for a in(-.38,.38):cyl(a,0,.06,.19,.1,INK,.03,rot=(math.radians(90),0,0))
    cyl(-.02,0,.5,.15,.42,INK,r2=.1);ball(-.02,0,1.06,.16,c);cur[0]=None

cur[0]=None
for x,y,c in[(-2.6,-6.75,YE),(-2.15,-6.55,RD),(3.6,-6.5,GR),(11.4,-.9,CR),(-11.9,-2.3,OR)]:orang(x,y,c)
# cahaya
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=lin('#D9ECF2');w.node_tree.nodes['Background'].inputs[1].default_value=.75
l=bpy.data.lights.new('s','SUN');l.energy=3.4;l.angle=.12;l.color=(1,.87,.7);o=bpy.data.objects.new('s',l);o.rotation_euler=(math.radians(50),0,math.radians(48));S.collection.objects.link(o)
# kamera
c=bpy.data.cameras.new('c');c.lens=36;c.sensor_width=36;o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o
loc=Vector((-4.5,-43,21.5));tgt=Vector((.6,.6,3.6));o.location=loc;o.rotation_euler=(tgt-loc).to_track_quat('-Z','Y').to_euler()
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=SMP;S.cycles.use_denoising=True;S.cycles.max_bounces=5;S.cycles.use_adaptive_sampling=True
S.render.resolution_x=W;S.render.resolution_y=H;S.render.resolution_percentage=100
S.view_settings.view_transform='Standard';S.view_settings.exposure=-.12
S.render.image_settings.file_format='PNG';S.render.filepath=OUT
bpy.context.view_layer.update()
par=[x for x in bpy.data.objects if x.type=='EMPTY' and x not in GRP.values()]
G=dict(zip(['toko','katering','klinik','bengkel','gudang','kantor'],par[:6]));G.update(GRP)
def pj(p):q=w2c(S,o,Vector(p));return [round(q.x,4),round(1-q.y,4)]
E={k:pj(G[k].matrix_world@Vector(P[k])) for k in P}
path=[]
for i in range(201):
    x=-30+60*i/200;p0=pj((x,yb(x),.45));p1=pj((x+.15,yb(x+.15),.45))
    path.append([p0[0],p0[1],round(math.degrees(math.atan2((p1[1]-p0[1])*H,(p1[0]-p0[0])*W)),2)])
E['_path']=path
xs={k:(G[k].matrix_world.translation.x) for k in G}
E['_t']={k:round((xs[k]+30)/60*200) for k in G}
json.dump(E,open(OUT+'.json','w'));print({k:E[k] for k in P});print(E['_t'])
if MODE=='pos':sys.exit()
if MODE=='senja':
    w.node_tree.nodes['Background'].inputs[0].default_value=lin('#5B6FA8');w.node_tree.nodes['Background'].inputs[1].default_value=.42
    l.energy=1.0;l.color=(1,.55,.35);bpy.data.objects['s'].rotation_euler=(math.radians(74),0,math.radians(62))
    for k,m in M.items():
        if k[2]:
            n=m.node_tree.nodes['Principled BSDF'].inputs;n['Emission Color'].default_value=lin('#FFB84D');n['Base Color'].default_value=lin('#FFB84D');n['Emission Strength'].default_value=1.0 if k[2]<2 else k[2]*1.1
    [setattr(b,'hide_render',True) for b in bpy.data.objects if b.type=='MESH' and (b.matrix_world.translation.z>4.05 and b.parent==G['katering'])]
    tgt=Vector((1.2,0,4.3));o.location=Vector((-2,-38,13));o.rotation_euler=(tgt-o.location).to_track_quat('-Z','Y').to_euler()
if MODE=='dekat':
    c.lens=70
    for k in G:
        t=G[k].matrix_world@Vector((.25,-.7,1.5 if k!='kantor' else 2.5));d=15.5 if k!='kantor' else 21
        o.location=t+Vector((-.28,-1,.42)).normalized()*d;o.rotation_euler=(t-o.location).to_track_quat('-Z','Y').to_euler()
        S.render.filepath=OUT+k+'.png';bpy.ops.render.render(write_still=True)
    sys.exit()
bpy.ops.render.render(write_still=True)
