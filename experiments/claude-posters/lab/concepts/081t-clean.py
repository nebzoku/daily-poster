"""081 3B: scamp 03 rebuilt in flat palette colours at print size (Ben's 3B), so no line picks up a coloured fringe.
Run from lab/ after the clustering in S (c.npz, src.png)."""
import sys, json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
S=sys.argv[1]+'/'
z=np.load(S+'c.npz'); L,green=z['L'],z['green']
a=np.asarray(Image.open(S+'src.png')).astype(float); l=a@[.2126,.7152,.0722]
H,W=l.shape; yy,xx=np.mgrid[:H,:W]
box=lambda x0,y0,x1,y1:(xx>=x0)&(xx<x1)&(yy>=y0)&(yy<y1)
G='#D7D4D5'
M={0:'#F33496',2:'#B3236D',1:'#F79ABE',8:'#7C6D72',12:'#9B9697',15:'#B1ABAD',5:'#BC9FA9',17:'#BC9FA9',9:'#FFFFFF',11:'#FFF1F5'}
pal=[G]+sorted(set(M.values())); N=pal.index
idx=nd.distance_transform_edt(L<0,return_distances=False,return_indices=True); F=L[tuple(idx)]
P=np.zeros(F.shape,int)
for k,c in M.items(): P[F==k]=N(c)
fig=box(1070,1840,1500,H)|box(1635,1840,2060,H)
P[(yy>2700)&~fig&np.isin(F,[0,1,2])]=N('#7C6D72')
P[(yy>2780)&np.isin(F,[0,1])&(l>98)&(a[...,1]-a[...,2]<15)]=N('#BC9FA9')
P[(yy>2700)&~fig&np.isin(F,[0,1,2])]=N('#BC9FA9')
face=box(1690,1840,1900,2030)&~box(1748,1994,1900,2030); P[face&(F==17)]=N(G); P[face&(F==0)]=N('#9B9697'); P[face&(F==1)]=N(G)
P[box(1676,2430,1722,2520)&(F==0)]=N('#9B9697')
P[box(1140,1920,1300,2125)&np.isin(F,[0,1])]=N('#F79ABE')
for i in range(len(pal)):
  lb,n=nd.label(P==i); sm=(np.bincount(lb.ravel())<220)[lb]&(lb>0)
  if sm.any(): j=nd.distance_transform_edt(sm,return_distances=False,return_indices=True); P=P[tuple(j)]
line=(l<62)&~green
# the woman's skin: dark maroon, not line
wom=box(1230,1900,1370,2110)|box(1420,2450,1500,2640)|box(1130,2880,1420,3000)
red=a[...,0]-a[...,1]
skin=wom&(l<75)&(red>28)
skin=nd.binary_closing(nd.binary_opening(skin,iterations=1),iterations=3)&wom
print('skin px',skin.sum(),'median',np.median(a[skin],axis=0))
P[skin]=N('#B3236D'); line=np.where(skin,(l<30),line)
# her coat: the check drawn by its own light and dark, not smoothed away
coat=box(1080,2050,1500,2720)&np.isin(F,[0,1,2,17])&~skin&~box(1480,2050,1500,2300)
coat&=~box(1140,1920,1300,2110)&~((yy>2600)&(F==2))
loc=nd.uniform_filter(l,25); chk=l<loc-4
P[coat&~line]=np.where(chk,N('#F33496'),N('#F79ABE'))[coat&~line]
# the man's neck: every drawn region it falls in, filled whole to the line in his skin's grey
lb,n=nd.label(~line)
for x,y in ((1763,2000),(1747,2003),(1770,1973),(1735,1996)):
  k=lb[y,x]; m=lb==k
  if k and m.sum()<20000: P[m&~((P==N(G))|(P==N('#FFFFFF')))]=N('#9B9697'); print('neck region',m.sum())
rgb=np.array([[int(c[i:i+2],16) for i in (1,3,5)] for c in pal],'uint8')[P]
rgb[line]=(0,0,0); rgb[green]=(0x4B,0xF7,0x61)
Image.fromarray(rgb).save('concepts/081t-scamp-03b.png')
s=Image.fromarray(a.astype('uint8')); t=Image.new('RGB',(2100,1210),'white')
t.paste(s.crop((1050,1840,2080,3040)),(0,0)); t.paste(Image.fromarray(rgb).crop((1050,1840,2080,3040)),(1050,0)); t.save(S+'g.png')
