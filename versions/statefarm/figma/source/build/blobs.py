import sys, numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SECS=[0,960,1698,2927,3924,4956,5996,7124,8511]
b=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int)
r=Image.open('ref/full.png').convert('RGBA'); w=Image.new('RGBA',r.size,(255,255,255,255)); w.alpha_composite(r)
R=np.asarray(w.convert('RGB')).astype(int)
bad=np.abs(R-b).max(2)>24
p=np.pad(bad,1); solid=bad.copy()
for dy in (-1,0,1):
  for dx in (-1,0,1): solid&=p[1+dy:1+dy+bad.shape[0],1+dx:1+dx+bad.shape[1]]
for s in range(8):
  y0,y1=SECS[s],SECS[s+1]
  ys,xs=np.where(solid[y0:y1]); cells={}
  for y,x in zip(ys,xs): k=(y//40*40,x//40*40); cells[k]=cells.get(k,0)+1
  top=sorted(cells.items(),key=lambda t:-t[1])[:8]
  print(f'sec {s+1}: bad {bad[y0:y1].sum()} solid {solid[y0:y1].sum()}', top)
