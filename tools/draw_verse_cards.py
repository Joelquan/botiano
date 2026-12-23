"""Draws the seven verse-card backgrounds (one per weekday). All patterns here are original, drawn by this code.
Usage: python3 tools/draw_verse_cards.py <output folder>"""
import sys,math,numpy as np,cv2,cairocffi as C
W,H=1080,1920;OUT=sys.argv[1];rn=np.random.default_rng
def noise(seed,octs,w=W,h=H):
    r=rn(seed);o=np.zeros((h//2,w//2),np.float32);t=0
    for n,a in octs:o+=a*cv2.resize(r.random((max(2,int(n*h/w)),n)).astype(np.float32),(w//2,h//2),interpolation=cv2.INTER_CUBIC);t+=a
    o=cv2.resize(o/t,(w,h));return (o-o.min())/(o.max()-o.min())
def glow(cx,cy,rx,ry,p=1.6):
    y,x=np.mgrid[0:H:4,0:W:4].astype(np.float32);d=np.sqrt(((x/W-cx)/rx)**2+((y/H-cy)/ry)**2);return cv2.resize(np.clip(1-d,0,1)**p,(W,H))
def ramp(t,cols):
    t=np.clip(t,0,1)*(len(cols)-1);i=np.minimum(t.astype(np.int32),len(cols)-2);f=(t-i)[...,None];c=np.array([[int(k[j:j+2],16) for j in(5,3,1)] for k in cols],np.float32);return c[i]*(1-f)+c[i+1]*f
def save(im,n,seed,g=5):
    im=im+(rn(seed).normal(0,g,(H,W)).astype(np.float32))[...,None];cv2.imwrite(f'{OUT}/{n}.jpg',cv2.resize(np.clip(im,0,255).astype(np.uint8),(900,1600),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,74,cv2.IMWRITE_JPEG_PROGRESSIVE,1])
def layer(draw):
    s=C.ImageSurface(C.FORMAT_ARGB32,W,H);x=C.Context(s);x.set_line_cap(1);x.set_line_join(1);draw(x);s.flush()
    return np.frombuffer(s.get_data(),np.uint8).reshape(H,W,4)[...,3].astype(np.float32)/255
def spots(seed,n,rmin,rmax,gap=.86,pad=60,tries=9000):
    r=rn(seed);o=[]
    for k in range(tries):
        R=rmax-(rmax-rmin)*min(1,k/(tries*.55));x,y=r.uniform(-pad,W+pad),r.uniform(-pad,H+pad)
        if all((x-a)**2+(y-b)**2>(gap*(R+q))**2 for a,b,q,_ in o):o.append((x,y,R,r.uniform(0,6.283)))
        if len(o)>=n:break
    return o
# ---- plaster textures
def plaster(n,cols,seed,cx,cy,streak):
    a=noise(seed,[(5,.55),(11,.6),(26,.6),(70,.55),(170,.5)]);b=noise(seed+1,[(60,1),(160,.8),(420,.7)])
    t=glow(cx,cy,.95,.72,1.25)*1.02+(a-.5)*.5+(b-.5)*.24
    if streak:
        s=noise(seed+2,[(90,1),(240,.6)]);s=cv2.blur(s,(1,161));s=(s-s.mean())/s.std();t+=s*.035*glow(cx,cy+.05,.7,.5,1)
    t-=np.clip(b-.70,0,1)*.9*(a>.5);save(ramp(t*.84,cols),n,seed)
# ---- leaf shapes
def swirl(x,R,r):
    """a plume: a curved body with inner lines, its own hand"""
    b=.42*R;x.move_to(-R,0);x.curve_to(-.5*R,-b*1.5,.35*R,-b*1.25,R,-.18*R);x.curve_to(.45*R,-.05*R,.25*R,b*.95,-.35*R,b*.7);x.curve_to(-.7*R,b*.5,-.9*R,.18*R,-R,0)
def amber(x):
    r=rn(4)
    for i,(a,b,R,t) in enumerate(spots(11,420,34,92,.60)):
        x.save();x.translate(a,b);x.rotate(t);swirl(x,R,r);x.set_source_rgba(1,1,1,.26+.3*r.random());x.fill_preserve();x.set_operator(C.OPERATOR_DEST_OUT);x.set_source_rgba(1,1,1,.85);x.set_line_width(2.4);x.stroke()
        for k in(-.45,0,.4):
            x.move_to(-.8*R,.05*R);x.curve_to(-.2*R,k*.55*R-.1*R,.3*R,k*.4*R-.12*R,.8*R,-.15*R);x.set_line_width(1.8);x.stroke()
        x.restore()
def vine(seed):
    def d(x):
        r=rn(seed);x.set_source_rgba(1,1,1,1)
        def spiral(R,t,s):
            x.save();x.rotate(t);x.scale(1,s);x.new_path()
            for k in range(70):
                q=k/69;a=q*4.6*math.pi/1.55;ra=R*(1-q)**1.15+2;px=R-ra*math.cos(a);py=ra*math.sin(a);(x.move_to if k==0 else x.line_to)(px-R*.0,py)
            x.restore();x.set_line_width(max(2.6,R*.055));x.stroke()
        def petal(L,w):
            x.move_to(0,0);x.curve_to(L*.25,-w,L*.75,-w*.9,L,0);x.curve_to(L*.75,w*.9,L*.25,w,0,0)
        def bloom(R,n):
            for k in range(n):
                x.save();x.rotate(k*2*math.pi/n);x.translate(R*.2,0);petal(R*.8,R*.8*math.pi/n*.72);x.fill();x.restore()
            x.arc(0,0,R*.13,0,6.3);x.fill()
        def sprig(R):
            x.move_to(-R,R*.2);x.curve_to(-R*.3,-R*.35,R*.3,R*.2,R,-R*.25);x.set_line_width(max(2.4,R*.05));x.stroke()
            for k in range(7):
                q=k/6;px=-R+2*R*q;py=R*.2*(1-q)+(-R*.25)*q-R*.12*math.sin(q*6.28)
                for s in(-1,1):
                    x.save();x.translate(px,py);x.rotate(s*(.95-.25*q)-.12);petal(R*(.40-.2*q),R*.085);x.fill();x.restore()
        def tulip(R):
            for t,L in((-.62,.8),(0,1),(.62,.8)):
                x.save();x.rotate(t-1.57);petal(R*L,R*.2);x.fill();x.restore()
            x.move_to(0,0);x.curve_to(R*.1,R*.4,-R*.25,R*.6,-R*.55,R*.62);x.set_line_width(R*.06);x.stroke();x.save();x.translate(-R*.05,R*.42);x.rotate(.7);petal(R*.45,R*.12);x.fill();x.restore()
        P=spots(seed,170,15,104,.90)
        for i,(a,b,R,t) in enumerate(P):
            x.save();x.translate(a,b);k=r.integers(0,9)
            if R>58:
                if k<4:
                    for q in range(3):spiral(R*.62,t+q*2.094,1 if q%2 else -1)
                    bloom(R*.24,5)
                elif k<6:x.rotate(t);sprig(R*.9)
                elif k<8:x.rotate(t);tulip(R*.86)
                else:bloom(R*.82,8)
            elif R>28:
                if k<3:bloom(R*.95,6 if k else 9)
                elif k<6:x.rotate(t);sprig(R)
                else:spiral(R*.55,t,1);spiral(R*.55,t+3.14,1)
            else:
                if k<4:x.arc(0,0,R*.42,0,6.3);x.set_line_width(3);x.stroke()
                elif k<7:x.arc(0,0,R*.3,0,6.3);x.fill()
                else:bloom(R*.9,4)
            x.restore()
    return d
def palm(x,R,line):
    """split leaf, drawn from finger lobes on a curved rib"""
    n=8;x.new_path()
    for s in(-1,1):
        for k in range(n):
            q=(k+.35)/n;bx=-R*.78+1.55*R*q;by=.10*R*math.sin(q*3.1);L=R*(.30+.62*math.sin(math.pi*(q*.80+.14)));t=s*(1.95-1.55*q)
            w=R*.105;x.save();x.translate(bx,by);x.rotate(t);x.move_to(0,-w*.55);x.curve_to(L*.45,-w*1.25,L*.9,-w*.8,L,w*.25*s);x.curve_to(L*.85,w*1.05,L*.4,w*1.0,0,w*.55);x.close_path();x.restore()
    x.fill();x.move_to(-R*1.12,-.02*R);x.curve_to(-R*.5,.02*R,R*.2,.16*R,R*.95,.02*R);x.set_line_width(R*.05);x.stroke()
def fern(x,R):
    """blade leaf made of clean bars either side of a bowed stem"""
    n=22
    def rib(q):return(-R+2*R*q,.22*R*math.sin(math.pi*q))
    for k in range(n):
        q=(k+.5)/n;a=rib(q-.3/n);b=rib(q+.3/n);L=.60*R*math.sin(math.pi*min(1,q*.93+.06))**.75;f=.55*(q-.5)
        x.move_to(*a);x.line_to(a[0]+L*f*1.0,a[1]-L);x.line_to(b[0]+L*(f+.04),b[1]-L*.985);x.line_to(*b);x.close_path();x.fill()
    x.move_to(-R*1.2,-.03*R)
    for k in range(25):x.line_to(*rib(k/24))
    x.set_line_width(R*.035);x.stroke()
def leaves(kind,seed,lo,hi,n,gap):
    def d(x):
        r=rn(seed+5)
        for a,b,R,t in spots(seed,n,lo,hi,gap,110):
            x.save();x.translate(a,b);x.rotate(t);g=r.uniform(.45,1) if kind is palm else r.uniform(.75,1);x.set_source_rgba(1,1,1,g)
            if kind is palm:x.push_group();x.set_source_rgba(1,1,1,1);palm(x,R*.92,0);x.pop_group_to_source();x.paint_with_alpha(g)
            else:fern(x,R*.88)
            x.restore()
    return d
def cloth(n,cols,seed,cx,cy,m,k,g=4,rx=1.05,ry=.72,weave=0):
    a=noise(seed+9,[(4,1),(9,.5)]);l=glow(cx,cy,rx,ry,1.15)*.74+(a-.5)*.08;t=l*.74+m*(.05+k*(.35+l))
    if weave:
        y,x=np.mgrid[0:H,0:W];t+=(((x+y)%weave)<weave/2)*.012
    save(ramp(t,cols),n,seed,g)
plaster('v0',['#1c0208','#4d0716','#8e0d33','#cf1450','#e8266b'],21,.50,.20,0)
cloth('v1',['#160802','#3a1705','#74310a','#ad5210','#d97a22'],31,.50,.12,layer(amber),.24,4,1.0,.95)
cloth('v2',['#0b1322','#152541','#223d6b','#3b609b','#5b83bd'],41,.50,.50,layer(vine(7)),.21,4,1.05,.80,6)
cloth('v3',['#06161a','#0b2c2a','#13493a','#1f6c4d','#37906a'],51,.50,.50,layer(vine(23)),.19,4,1.05,.80,6)
m=layer(leaves(palm,61,58,190,70,.80));y=np.linspace(0,1,H,dtype=np.float32)[:,None]
l=glow(.5,.38,1.1,.85,1)*.66;t=l*.58+m*(.07+.26*l);A=ramp(t,['#170d24','#2d1746','#522873','#7a3f9f','#9d63c4']);B=ramp(t,['#0d0f24','#191d45','#2c3370','#454f9c','#6b75c2']);f=np.clip((y-.35)/.45,0,1)[...,None];save(A*(1-f)+B*f,'v4',61,4)
plaster('v5',['#08060e','#1c1230','#3c1c40','#6a2a4c','#8d3b5c'],71,.46,.24,1)
cloth('v6',['#141310','#24221e','#3a3731','#57524a','#746d62'],81,.50,.52,layer(leaves(fern,83,60,235,90,.62)),.22,4,1.15,.9)
