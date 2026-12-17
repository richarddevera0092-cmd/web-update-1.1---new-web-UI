from PIL import Image
import numpy as np
from scipy import ndimage
from scipy.interpolate import PchipInterpolator
from scipy.signal import find_peaks
from pathlib import Path
import shutil, math, json
ROOT=Path(__file__).resolve().parents[1]; AS=ROOT/'public/assets'
REF=ROOT/'reference/approved-reference.png'; LOGO=AS/'division-logo.webp'
W,H=1920,1080
source=Image.open(REF).convert('RGB').resize((W,H),Image.Resampling.LANCZOS)
a=np.array(source,dtype=float)
Y,X=np.mgrid[:H,:W]; x=X/1.5; y=Y/1.5
def ease(t):
    t=np.clip(t,0,1);return t*t*(3-2*t)
base=np.zeros_like(a)
stops=[(0,(1,23,65)),(80,(1,24,72)),(250,(1,25,72)),(380,(1,27,78)),(470,(1,30,88)),(548,(1,25,74)),(720,(1,21,67))]
for i in range(3): base[:,:,i]=np.interp(y,[s[0] for s in stops],[s[1][i] for s in stops])
base[:,:,2]+=6*np.exp(-((x-300)/250)**2-((y-84)/90)**2)
base[:,:,2]+=74*np.exp(-(x/185)**2-((y-545)/48)**2); base[:,:,1]+=23*np.exp(-(x/185)**2-((y-545)/48)**2)
m=ease((x-495)/120)*ease((y-57)/8)
for l,t,r,b in [(38,125,325,154),(37,172,598,281),(338,278,542,310),(37,312,555,364),(37,383,596,465),(28,468,608,548)]:
    cut=ease((x-(l-5))/7)*ease(((r+5)-x)/7)*ease((y-(t-5))/7)*ease(((b+5)-y)/7)
    m*=1-cut
curve=PchipInterpolator([0,80,180,260,390,520,660,790,910,1010,1100,1190,1280],[547,589,606,603,619,655,689,710,714,684,625,555,490])(x)
ribbon=ease((y-curve+4)/7)
center=np.sqrt((x-910)**2+(y-310)**2)
m*=ease((center-170)/4)
Image.fromarray(np.dstack((a,np.round(m*255))).astype('uint8')).save(AS/'hero-artwork.webp',lossless=True,method=6)
Image.fromarray(np.dstack((a,np.round(ribbon*255))).astype('uint8')).save(AS/'ribbons.webp',lossless=True,method=6)
Image.fromarray(np.clip(base,0,255).astype('uint8')).save(AS/'navy-background.webp',quality=94)

med=[('growth',745,159),('clipboard',1072,158),('assessment',685,306),('book',1134,306),('bar-chart',745,457),('search',1072,457)]
for name,cx,cy in med:
    r=42; box=tuple(round(v*1.5) for v in (cx-r,cy-r,cx+r,cy+r))
    crop=source.crop(box).convert('RGBA')
    yy,xx=np.mgrid[:crop.height,:crop.width]
    alpha=np.clip((39*1.5-np.hypot(xx-(crop.width-1)/2,yy-(crop.height-1)/2))/2,0,1)*255
    crop.putalpha(Image.fromarray(alpha.astype('uint8')))
    crop.save(AS/f'medallion-{name}.webp',lossless=True)
im=np.array(Image.open(REF).convert('RGB').resize((1280,720)),float)
R,G,B=im.transpose(2,0,1)
gold=(R>140)&(G>65)&(R>G*.95)&(G>B*1.15)&(R>B*1.65)
cx,cy=910,310
angles=np.arange(0,360,.2); rr=np.arange(177,350,1)
px=np.round(cx+np.cos(np.deg2rad(angles))[:,None]*rr).astype(int)
py=np.round(cy+np.sin(np.deg2rad(angles))[:,None]*rr).astype(int)
valid=(px>=0)&(px<1280)&(py>=57)&(py<720)
px=np.clip(px,0,1279);py=np.clip(py,0,719)
hit=gold[py,px]&valid
for _,mx,my in med: hit &= (px-mx)**2+(py-my)**2>42**2
score=ndimage.gaussian_filter1d(hit.sum(axis=1).astype(float),1.2,mode='wrap')
peaks,_=find_peaks(np.r_[score[-30:],score,score[:30]],distance=9,prominence=4,height=12)
peaks=peaks-30; peaks=np.unique(peaks[(peaks>=0)&(peaks<len(angles))])
obs=[]
for z in peaks:
    ids=np.flatnonzero(hit[z])
    if len(ids)<10: continue
    smooth=ndimage.uniform_filter1d(hit[z].astype(float),size=9)
    ii=np.flatnonzero(smooth>.35)
    if not len(ii): continue
    end=float(rr[ii[-1]])
    color=np.median(im[py[z,ids],px[z,ids]],axis=0)
    obs.append([float(angles[z]),max(187,end),[int(v) for v in color]])
obs=sorted(obs); lines=[]
for j,(angle,end,col) in enumerate(obs):
    lines.append((angle,end,col))
    nxt=obs[(j+1)%len(obs)]; gap=(nxt[0]-angle)%360
    if gap>3.65:
        steps=round(gap/2.2)
        for k in range(1,steps):
            f=k/steps
            lines.append(((angle+gap*f)%360, end*(1-f)+nxt[1]*f, [int(col[i]*(1-f)+nxt[2][i]*f) for i in range(3)]))
svg=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 720" role="img" aria-label="Uneven gold and orange radial rays">']
for angle,end,col in sorted(lines):
    th=math.radians(angle); x1=360+174*math.cos(th); y1=360+174*math.sin(th);x2=360+end*math.cos(th);y2=360+end*math.sin(th)
    col=[min(255,max(180,col[0]+20)),min(224,max(105,col[1]+12)),min(90,max(22,col[2]))]
    svg.append(f'<path d="M{x1:.2f} {y1:.2f} L{x2:.2f} {y2:.2f}" stroke="#{col[0]:02x}{col[1]:02x}{col[2]:02x}" stroke-width="3.2" stroke-linecap="round"/>')
svg.append('</svg>')
(AS/'sunburst.svg').write_text('\n'.join(svg))
(ROOT/'reference/ray-trace.json').write_text(json.dumps(dict(center=[cx,cy],coordinate_space=[1280,720],observed_rays=len(obs),total_vector_rays=len(lines),rays=lines),indent=2))
print('rays',len(obs),len(lines))
