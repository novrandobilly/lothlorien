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
def prisma(pts,y0,y1,h,**k):  # bidang x,z yang ditebalkan dari y0 ke y1
    n=len(pts);vs=[(x,y0,z) for x,z in pts]+[(x,y1,z) for x,z in pts]
    fs=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    m=bpy.data.meshes.new('pr');m.from_pydata(vs,[],fs);o=bpy.data.objects.new('pr',m);S.collection.objects.link(o)
    o.data.materials.append(mat(h,**k));o.parent=cur[0];return o
def sub(x,y,z,rot=(0,0,0),s=1):  # titik tumpu di dalam bangunan; kembalikan cur ke nilai lama setelahnya
    old=cur[0];e=bpy.data.objects.new('sub',None);S.collection.objects.link(e);e.parent=old;e.location=(x,y,z)
    e.rotation_euler=[math.radians(a) for a in rot];e.scale=(s,s,s);cur[0]=e;return old
def surat(x,y,z,s=.5,rot=(0,0,0),c=RD):  # amplop menghadap depan
    old=sub(x,y,z,rot,s);box(0,0,-.34,1,.08,.68,'#FFFFFF',.03)
    prisma([(-.47,.32),(.47,.32),(0,-.06)],-.075,-.03,c);cur[0]=old
def pensil(x,y,z,s,rot,c):
    old=sub(x,y,z,rot,s);cyl(0,0,0,.16,1.7,c,.02,v=8);cyl(0,0,1.7,.16,.36,'#F3DDB4',.0,r2=.05,v=8);cyl(0,0,1.98,.065,.12,INK,.0,r2=.01,v=8);cyl(0,0,-.2,.165,.2,PK,.04);cur[0]=old
def b_gmail(x,y):
    # kantor pos: amplop besar di muka, surat bertebaran
    group(x,y,0);box(0,0,0,3.8,2.8,2.5,'#FFF6EA',.08);box(0,-1.42,0,3.84,.06,.45,RD,.02)
    prisma([(-2.15,2.5),(2.15,2.5),(0,3.75)],-1.7,1.6,RD);prisma([(-1.72,2.5),(1.72,2.5),(0,3.5)],-1.76,-1.68,'#FFF6EA')
    surat(0,-1.85,2.35,1.55);door(0,-1.42,.85,1.45,BL)
    win(-1.3,-1.41,.75,.75,.8);win(1.3,-1.41,.75,.75,.8)
    box(-2.3,-1.9,0,.14,.14,.55,INK,.02);box(-2.3,-1.9,.5,.62,.55,.6,RD,.08);cyl(-2.3,-1.9,.8,.31,.55,RD,.05,rot=(math.radians(90),0,0));box(-2.3,-2.19,.92,.4,.04,.07,INK,.01)
    surat(-2.3,-2.12,1.12,.34,(-20,0,8))
    for a,b,r in[(1.75,-1.95,.36),(2.25,-1.75,.32)]:ball(a,b,r*.8,r,'#D9B98A',(1,1,.95));surat(a,b-.05,r*1.9,.34,(-35,10,r*40))
    for a,b,r in[(-1.35,-2.3,20),(-.75,-2.6,-25),(1.0,-2.45,50),(1.65,-2.6,-10),(-.25,-2.35,8)]:surat(a,b,.07,.42,(-88,0,r))
    for a,b,z,r,q in[(-2.0,-1.9,2.2,-18,10),(-1.75,-1.2,3.35,14,-20),(1.5,-1.4,3.55,-16,18),(2.5,-1.1,2.75,20,-8),(.75,-.6,4.25,10,12)]:surat(a,b,z,.46,(-12,r,q))
    orang(.55,-2.15,BL);return 4
def b_canva(x,y):
    # studio lukis: palet, kuas, dan pensil raksasa di atap, kanvas di halaman
    UN='#9C86D9';TQ='#55C2C6'
    group(x,y,0);box(0,0,0,3.6,2.8,2.5,UN,.1);box(0,0,2.5,3.8,3.0,.22,CR,.06)
    win(-.75,-1.41,.65,1.6,1.3);door(1.0,-1.42,.8,1.5,TQ);awn(-.75,-1.45,2.15,1.9,TQ,'#FFFFFF',n=6,d=.6)
    o=cyl(-.45,-.2,3.4,.86,.16,'#EBC08D',.05,rot=(math.radians(82),0,0),v=64);o.scale=(1.25,1,1)
    for u,v,c,r in[(-.68,.12,RD,.17),(-.38,.46,YE,.17),(.05,.52,TQ,.17),(.42,.28,UN,.17),(-.5,-.3,GR,.17)]:ball(-.45+u,-.34+.12*v,3.48+v,r,c,(1,.4,1))
    ball(.05,-.35,3.2,.17,'#7A5B3C',(1,.3,.8))
    old=sub(1.25,-.1,2.6,(0,14,0),1);cyl(0,0,0,.1,1.25,WD,.02);cyl(0,0,1.25,.13,.25,ST,.02);cyl(0,0,1.5,.15,.42,RD,.04,r2=.03);cur[0]=old
    pensil(.95,.35,2.75,.85,(0,-8,0),YE)
    for a in(-.38,.38):cyl(-1.7+a,-2.3,0,.04,1.5,WD,.01,rot=(0,math.radians(-a*20),0))
    box(-1.7,-2.38,.6,1.25,.08,.95,'#FFFFFF',.02);ball(-1.95,-2.43,1.2,.15,YE,(1,.2,1))
    prisma([(-2.27,.66),(-1.13,.66),(-1.45,1.12),(-1.72,.85),(-1.95,1.05)],-2.46,-2.41,GR)
    orang(-.75,-2.6,TQ);orang(1.5,-2.35,YE)
    for a,c in[(0,RD),(.32,TQ),(.62,YE)]:cyl(.2+a,-2.0,0,.13,.26,'#FFFFFF',.02);cyl(.2+a,-2.0,.25,.11,.03,c,.0)
    return 3.8
def b_slides(x,y):
    # dulu gudang Google Drive, dipinjam Google Slides: tiga pintu gulung, map raksasa di atap
    group(x,y,0);box(0,0,0,4.2,2.8,2.2,'#EDE7DB',.08);box(0,0,2.2,4.4,3.0,.24,INK,.05)
    for i,c in enumerate([GR,YE,BL]):
        xx=-1.32+1.32*i;box(xx,-1.41,0,1.14,.08,1.7,CR,.02);z0=0 if i!=1 else .95
        if i==1:box(xx,-1.45,0,1.0,.06,.95,GL,.01,emit=1.1)
        k=0
        while z0+k*.2<1.55:box(xx,-1.47,z0+k*.2,1.0,.08,.185,c,.03);k+=1
    box(0,.25,2.44,2.5,.16,1.45,'#4F86BC',.05);box(-.75,.25,3.8,.95,.16,.26,'#4F86BC',.05)
    for a,z in[(-.15,.12),(.12,.04)]:box(a,.1,2.55,2.15,.05,1.3+z,'#FFFFFF',.01)
    box(0,-.12,2.44,2.5,.16,1.2,BL,.05,rot=(math.radians(10),0,0))
    kardus(0,-1.75,0,.5,.1);kardus(-1.6,-1.95,0,.55,.2);kardus(-1.05,-2.1,0,.45,-.3);kardus(-1.4,-1.98,.44,.42,.5);kardus(1.75,-1.95,0,.5,-.1)
    box(1.1,-2.55,.1,.8,.5,.07,ST,.02);cyl(1.5,-2.55,.1,.03,.85,INK,.0);kardus(1.0,-2.55,.17,.42,0)
    for a in(-.25,.25):cyl(1.1+a,-2.8,.02,.08,.06,INK,.01,rot=(math.radians(90),0,0))
    orang(1.75,-2.6,GR);orang(-.35,-2.4,OR);return 4.2
def b_sheets(x,y):
    # dulu gedung Google Calendar, dipinjam Google Sheets: jendela kotak-kotak seperti tabel
    group(x,y,0);box(0,0,0,3.4,2.4,4.1,'#FFFFFF',.12);box(0,-.02,3.15,3.5,2.5,.98,BL,.12)
    for a in(-1.0,0,1.0):
        cyl(a,-.75,3.75,.09,.75,INK,.03);ball(a,-.75,4.5,.13,INK)
    for r in range(3):
        for c in range(4):
            xx=-1.14+.76*c;z=2.42-.68*r
            if r==2 and c in(1,2):continue
            t=(r,c)==(1,2);box(xx,-1.23,z,.58,.08,.5,OR if t else '#CFE3F2',.04,emit=0 if t else .15)
    door(0,-1.22,.95,1.35,BL)
    for a in(-.95,-.32,.32,.95):box(a,-1.28,3.5,.4,.06,.12,'#FFFFFF',.03)
    cyl(2.35,-1.5,0,.07,1.9,INK,.02);cyl(2.35,-1.5,1.98,.42,.2,INK,.04,rot=(math.radians(90),0,0));cyl(2.35,-1.62,2.0,.35,.02+.1,'#FFFFFF',.01,rot=(math.radians(90),0,0))
    box(2.35,-1.7,2.05,.05,.03,.26,INK,.0);box(2.44,-1.7,2.04,.2,.03,.05,OR,.0)
    pot(-1.95,-1.5,1.1);orang(-.95,-2.2,OR);orang(1.1,-2.3,DG);return 3.6
def buku(z,w,d,h,c,dx,r):
    old=sub(dx,0,z,(0,0,r));box(0,.06,.1,w-.24,d-.14,h-.2,'#FBF4E4',.03)
    box(0,0,0,w,d,.13,c,.05);box(0,0,h-.13,w,d,.13,c,.05);box(0,-d/2+.07,0,w,.16,h,c,.07);cur[0]=old
def b_notion(x,y):
    # tumpukan buku raksasa yang bisa dimasuki, rak buku di halaman
    group(x,y,0);buku(0,3.9,2.8,1.75,'#3A444D',0,0);buku(1.75,3.5,2.6,.95,'#FFFFFF',.1,-5);buku(2.7,3.2,2.4,.8,RD,-.12,6)
    door(.75,-1.42,.8,1.35,CR);win(-.85,-1.41,.45,1.3,.8)
    old=sub(.1,0,1.75,(0,0,-5));box(-1.0,-1.32,.28,.7,.05,.4,INK,.02);box(.5,-1.32,.42,1.4,.05,.1,INK,.02);cur[0]=old
    old=sub(-.12,0,2.7,(0,0,6));box(0,-1.22,.33,1.7,.05,.12,YE,.02);cur[0]=old
    pensil(1.15,-.1,3.62,.8,(0,-84,14),YE)
    box(-2.0,-2.1,0,1.3,.4,1.15,WD,.03,rot=(0,0,math.radians(14)))
    old=sub(-2.0,-2.1,0,(0,0,14))
    for z in(.12,.64):
        box(0,-.17,z,1.14,.1,.42,'#7A5B3C',.0)
        for i,c in enumerate([RD,BL,YE,CR,GR,OR,'#FFFFFF']):box(-.45+.15*i,-.2,z,.12,.12,.3+.09*((i*3+int(z*9))%2),c,.01)
    cur[0]=old
    orang(-.75,-2.55,INK);orang(-.2,-2.75,PK);pot(1.95,-1.7,1.1,CR);return 3.9
def b_zoom(x,y):
    # studio video: kamera raksasa di atap, layar rapat berisi empat orang
    ZB='#4C8DF0'
    group(x,y,0);box(0,0,0,3.8,2.8,2.7,'#6FA3EE',.1);box(0,0,2.7,4.0,3.0,.2,'#FFFFFF',.05)
    box(-.6,-1.42,.55,2.3,.1,1.85,INK,.05)
    for i,(bg,bj,rb) in enumerate([(CR,OR,INK),('#BFE0D3',BL,'#7A5B3C'),(PK,DG,INK),(YE,RD,'#7A5B3C')]):
        xx=-1.13+1.06*(i%2);z=1.52-.85*(i//2);box(xx,-1.48,z,.98,.06,.78,bg,.03)
        ball(xx,-1.52,z+.12,.27,bj,(1,.3,.75));ball(xx,-1.55,z+.47,.16,'#C98B62',(1,.5,1));ball(xx,-1.53,z+.53,.17,rb,(1,.5,.8))
    door(1.2,-1.42,.75,1.5,'#FFFFFF')
    old=sub(-.15,-.1,2.9,(0,0,-14));cyl(0,0,0,.14,.3,INK,.02);box(-.35,0,.25,1.75,.9,1.1,'#FFFFFF',.2)
    prisma([(.6,.6),(1.25,.3),(1.25,1.3),(.6,1.0)],-.46,.4,ZB);box(-.35,-.46,.42,1.35,.06,.76,ZB,.12);ball(-.85,-.5,1.0,.07,RD);cur[0]=old
    cyl(1.55,.6,2.9,.05,1.0,INK,.01);ball(1.55,.6,3.95,.1,RD)
    for a in(-20,20,90):
        cyl(2.35+.2*math.sin(math.radians(a*2)),-1.75,0,.03,.85,INK,.0,rot=(math.radians(a/6),math.radians(a/3),0))
    box(2.35,-1.75,.85,.5,.3,.32,INK,.05);cyl(2.07,-1.75,.92,.1,.18,ST,.02,rot=(0,math.radians(90),0))
    orang(2.8,-1.9,YE);orang(.35,-2.6,RD);return 3.8
# tools, kiri ke kanan. Skala membesarkan bangunan beserta isinya.
def taruh(key,fnc,x,y,r,s,top):
    fnc(x,y);cur[0].rotation_euler.z=math.radians(r);cur[0].scale=(s,s,s);P[key]=top;GRP[key]=cur[0];cur[0]=None
taruh('gmail',b_gmail,-19.9,4.7,21,1.17,(0,-1.2,3.75))
taruh('slides',b_slides,-11.6,2.3,13,1.15,(0,0,4.1))
taruh('sheets',b_sheets,-3.6,1.1,5,1.1,(0,-.75,4.8))
taruh('canva',b_canva,5.1,1.1,-6,1.08,(-.35,-.2,4.35))
taruh('notion',b_notion,13.7,2.6,-15,1.12,(0,-.5,4.2))
taruh('zoom',b_zoom,22.5,4.9,-24,1.1,(-.2,-.3,4.4))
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
for x,y,s,c in[(-16.4,5.6,1.15,DG),(-7.9,4.0,1.2,GR),(-8.3,1.6,1.0,DG),(.8,3.4,1.2,DG),(9.4,3.8,1.25,GR),(9.0,1.2,1.0,DG),(18.0,5.8,1.2,DG),(-25.6,7.6,1.2,DG),(27.6,8.0,1.2,DG),(-26,1.5,1.1,GR),(30.5,5.4,1.0,GR),(-19.5,-5.4,.95,GR),(-12.6,-6.9,.95,DG),(-4.2,-7.5,.9,GR),(8.9,-6.7,1.0,GR),(14.2,-4.6,.9,DG),(20.4,-3.0,.95,DG)]:pohon(x,y,s,c)
for x in(-16.2,-7.9,.7,9.2,17.9):
    y=yb(x)+1.75;cyl(x,y,0,.055,2.3,INK);box(x,y-.25,2.28,.09,.6,.07,INK,.02);ball(x,y-.5,2.22,.12,GL,emit=10)
def motor(x,y,c,r=0):
    e=group(x,y,r);box(0,0,.28,.9,.2,.22,c,.09);box(.34,0,.4,.1,.14,.42,c,.04);box(-.35,0,.5,.45,.4,.4,CR,.05)
    for a in(-.38,.38):cyl(a,0,.06,.19,.1,INK,.03,rot=(math.radians(90),0,0))
    cyl(-.02,0,.5,.15,.42,INK,r2=.1);ball(-.02,0,1.06,.16,c);cur[0]=None

cur[0]=None
def bangku(x,y,r):
    group(x,y,r);box(0,0,.3,1.3,.42,.09,WD,.03);box(0,.2,.45,1.3,.08,.4,WD,.03)
    for a in(-.5,.5):box(a,0,0,.1,.36,.3,INK,.02)
    cur[0]=None
bangku(-.1,-1.7,2);bangku(16.9,.9,-18);motor(-16.4,1.5,RD,-20);motor(19.0,1.6,OR,22)
for x,y,c in[(-2.6,-6.75,YE),(-2.15,-6.55,RD),(3.6,-6.5,GR),(1.6,-2.2,CR),(-7.4,-1.9,OR),(9.9,-1.3,PK)]:orang(x,y,c)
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
G=dict(GRP)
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
    # menunduk 20 derajat: bangunan di setengah bawah, atasnya kosong untuk judul, cakrawala tidak terlihat
    tgt=Vector((1.6,0,8));o.location=Vector((-1.5,-38,21.8));o.rotation_euler=(tgt-o.location).to_track_quat('-Z','Y').to_euler()
if MODE=='dekat':
    c.lens=70
    for k in G:
        # gedung lain disembunyikan supaya tidak terpotong di tepi gambar
        for j in G:
            for q in G[j].children_recursive:q.hide_render=j!=k
        t=G[k].matrix_world@Vector((0,-.7,1.9));d=25
        o.location=t+Vector((-.28,-1,.42)).normalized()*d;o.rotation_euler=(t-o.location).to_track_quat('-Z','Y').to_euler()
        S.render.filepath=OUT+k+'.png';bpy.ops.render.render(write_still=True)
    sys.exit()
bpy.ops.render.render(write_still=True)
