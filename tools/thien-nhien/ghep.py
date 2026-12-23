"""python3 ghep.py <raw dir> <public dir>: leaf sheet (colour bled under the edges) and the grey ground sheet, as webp."""
import sys,numpy as np
from PIL import Image,ImageFilter
raw,pub=sys.argv[1:3]
im=Image.open(raw+'/la.png').convert('RGBA');a=np.asarray(im).astype(np.float32)/255
# average down to 2048 in premultiplied colour
def half(x): return (x[0::2,0::2]+x[1::2,0::2]+x[0::2,1::2]+x[1::2,1::2])/4
p=a.copy();p[...,:3]*=p[...,3:];p=half(p)
lv=[p]
while lv[-1].shape[0]>4: lv.append(half(lv[-1]))
f=lv[-1]
for q in lv[-2::-1]:
    f=np.repeat(np.repeat(f,2,0),2,1);w=q[...,3:];f=q+f*(1-w)
rgb=f[...,:3]/np.maximum(f[...,3:],1e-4)
o=np.dstack([np.clip(rgb,0,1),p[...,3]]);Image.fromarray((o*255+.5).astype(np.uint8),'RGBA').save(pub+'/tn-la.webp',quality=82,alpha_quality=88,exact=True,method=6)
# ground: 4 x 2 cells of 512, all seamless
N=512;rng=np.random.default_rng(4);k=np.hypot(*np.meshgrid(np.fft.fftfreq(N)*N,np.fft.fftfreq(N)*N))
fx,fy=np.meshgrid(np.fft.fftfreq(N)*N,np.fft.fftfreq(N)*N)
def noise(lo,hi,pw=1.,sx=1,sy=1):
    kk=np.hypot(fx*sx,fy*sy);m=(kk>=lo)*(kk<=hi)*np.power(np.maximum(kk,1),-pw);n=np.real(np.fft.ifft2(np.fft.fft2(rng.standard_normal((N,N)))*m));return n/n.std()
def nz(x,lo=1,hi=99): a,b=np.percentile(x,[lo,hi]);return np.clip((x-a)/(b-a),0,1)
def cells(n,rot=1.0,squash=.75):
    P=rng.random((n,2))*N;S=rng.uniform(.6,1.5,n);T=rng.uniform(0,3.14,n);Y,X=np.mgrid[0:N,0:N].astype(np.float32);d1=np.full((N,N),1e9,np.float32);d2=d1.copy();idx=np.zeros((N,N),int)
    for i in range(n):
        dx=(X-P[i,0]+N/2)%N-N/2;dy=(Y-P[i,1]+N/2)%N-N/2;c,s=np.cos(T[i]),np.sin(T[i]);d=np.hypot(dx*c+dy*s,(-dx*s+dy*c)/squash)/S[i];m=d<d1;d2=np.where(m,d1,np.minimum(d2,d));idx=np.where(m,i,idx);d1=np.where(m,d,d1)
    return d1,d2,idx
turf=nz(np.asarray(Image.open(raw+'/co.png').convert('L').resize((N,N),Image.LANCZOS)).astype(np.float32),.5,99.7)
d1,d2,ix=cells(330);tone=rng.random(330)[ix];sz=rng.random(330)[ix];peb=np.clip((d2-d1)/5,0,1)*np.sqrt(np.clip(1-d1/ (9+6*sz),0,1))
soil=nz(noise(3,90,1.1))*.38+nz(noise(60,256,.2))*.2+.12;soil=np.where((sz>.52)&(peb>.05),.42+peb*.45*(.6+.6*tone),soil-.12*np.clip(1-np.abs(d1-12)/6,0,1)*(sz>.52))
Y,X=np.mgrid[0:N,0:N]/N*2*np.pi;w=noise(1,6,1.3)
sand=.5+.2*np.sin(Y*13+w*1.1)*nz(noise(1,4,1))+.13*noise(120,256,0)*.6+.07*noise(6,40,1)
r=1-np.abs(noise(2,120,1.35));r2=1-np.abs(noise(6,200,1.2,1,2.2));rock=nz(r*.6+r2*.5+noise(100,256,.3)*.12,.5,99.5)
wave=nz(noise(3,26,1.55)+.35*noise(20,70,1.2),.2,99.8)
g=noise(1,5,1)*1.2;v=np.sin(X*19+g*2.2+noise(1,3,1,1,6)*1.5);wood=nz(noise(8,256,.5,1,26)*1.0+v*.7);plank=np.clip(np.abs(((np.arange(N)/N*6)%1)-.5)*-2+1,0,1);wood=wood*.75+.2;wood*=np.where(plank<.035,.25,1.)[None,:]
straw=nz(noise(20,256,.25,1,30)+.8*noise(6,60,.8,1,9));lay=(np.mgrid[0:N,0:N][0]/N*4)%1;straw=straw*.8+.2*nz(noise(1,6,1))
b=1-np.abs(noise(4,90,1.1,1,3.2));bark=nz(b+.3*noise(60,256,.4,1,3))
cs=[turf,soil,sand,rock,wave,wood,straw,bark];rows=[np.hstack(cs[:4]),np.hstack(cs[4:])]
g=np.clip(np.vstack(rows),0,1);Image.fromarray((g*255).astype(np.uint8),'L').convert('RGB').save(pub+'/tn-dat.webp',quality=80,method=6);Image.fromarray((g*255).astype(np.uint8),'L').save(raw+'/dat.png')
