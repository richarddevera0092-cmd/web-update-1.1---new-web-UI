from PIL import Image
from scipy.signal import find_peaks
from scipy.ndimage import gaussian_filter1d,uniform_filter1d
import numpy as np, math, json
from pathlib import Path
P=Path(__file__).resolve().parents[1]
a=np.asarray(Image.open(P/'reference/approved-division-overview.png').convert('RGB'),float)
cx,cy=925,239
angles=np.arange(0,360,.15); rr=np.arange(145,355)
px=np.rint(cx+np.cos(np.deg2rad(angles))[:,None]*rr).astype(int)
py=np.rint(cy+np.sin(np.deg2rad(angles))[:,None]*rr).astype(int)
valid=(px>=0)&(px<a.shape[1])&(py>=0)&(py<a.shape[0])
px=np.clip(px,0,a.shape[1]-1);py=np.clip(py,0,a.shape[0]-1)
# visible ray observations above KPI cards; exclude download, nav and medallion regions
valid &= (py<216)&(px>600)
for l,t,r,b in [(450,0,810,49),(1044,113,1210,166),(727,60,784,119),(1048,62,1111,121)]:
 valid &= ~((px>=l)&(px<=r)&(py>=t)&(py<=b))
r,g,b=a[py,px].transpose(2,0,1)
hit=valid&(r>33)&(r>g*.97)&(g>b*.96)&(r>b*1.18)
score=gaussian_filter1d(hit.sum(axis=1).astype(float),1.1,mode='wrap')
peaks,_=find_peaks(np.r_[score[-30:],score,score[:30]],distance=11,prominence=4,height=10)
peaks=peaks-30
obs=[]
for j in peaks:
 if j<0 or j>=len(angles):continue
 inds=np.flatnonzero(uniform_filter1d(hit[j].astype(float),size=9)>.3)
 if len(inds):obs.append((float(angles[j]),float(rr[inds[-1]])))
# fill invisible rays with uneven lengths based on reference angular silhouette.
lines=[]
for theta in np.arange(0,360,2.1):
 closest=min(obs,key=lambda q:abs((theta-q[0]+180)%360-180)) if obs else (theta,280)
 gap=abs((theta-closest[0]+180)%360-180)
 rad=closest[1] if gap<1.7 else 287+39*math.sin(math.radians(theta*3+20))+20*math.cos(math.radians(theta*7+31))
 if rad<185:rad=230+20*math.cos(math.radians(theta*3))
 # composition is subdued; use palette consistent with original landing artwork
 color=['#b69953','#a97542','#d1ab53','#bd8c46'][int(theta/30)%4]
 th=math.radians(theta)
 lines.append(f'<path d="M{360+151*math.cos(th):.2f} {360+151*math.sin(th):.2f} L{360+rad*math.cos(th):.2f} {360+rad*math.sin(th):.2f}" stroke="{color}" stroke-width="3" stroke-linecap="round"/>')
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720" aria-hidden="true">'+''.join(lines)+'</svg>'
(P/'public/assets/dashboard-rays.svg').write_text(svg)
print('Watermark vectors:',len(lines),'visible angular samples:',len(obs))
