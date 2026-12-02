"""crop.py NN x y w h [scale] -> heat/crop-NN-x-y.png : Figma on top, build below, diff third"""
import sys
from PIL import Image
n=sys.argv[1]; x,y,w,h=map(int,sys.argv[2:6]); s=float(sys.argv[6]) if len(sys.argv)>6 else 2
r=Image.open(f'ref/{n}.png').convert('RGB').crop((x,y,x+w,y+h)); b=Image.open(f'heat/{n}-build.png').crop((x,y,x+w,y+h)); d=Image.open(f'heat/{n}.png').crop((x,y,x+w,y+h))
W,H=int(w*s),int(h*s); im=Image.new('RGB',(W,H*3+8),(255,0,255))
for i,q in enumerate((r,b,d)): im.paste(q.resize((W,H),Image.NEAREST if s>=2 else Image.LANCZOS),(0,i*(H+4)))
out=f'heat/crop-{n}-{x}-{y}.png'; im.save(out); print(out)
