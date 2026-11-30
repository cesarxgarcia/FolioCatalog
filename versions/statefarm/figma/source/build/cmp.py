import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
# cmp.py build.png x0 y0 x1 y1 scale out   (page coords) -> ref on top, build below
b=sys.argv[1]; x0,y0,x1,y1=map(int,sys.argv[2:6]); sc=float(sys.argv[6]); out=sys.argv[7]
r=Image.open('ref/full.png').convert('RGBA'); w=Image.new('RGBA',r.size,(255,255,255,255)); w.alpha_composite(r); r=w.convert('RGB')
B=Image.open(b).convert('RGB')
rc=r.crop((x0,y0,x1,y1)); bc=B.crop((x0,y0,x1,y1))
W,H=int((x1-x0)*sc),int((y1-y0)*sc)
o=Image.new('RGB',(W,2*H+6),(255,0,255)); o.paste(rc.resize((W,H),Image.NEAREST),(0,0)); o.paste(bc.resize((W,H),Image.NEAREST),(0,H+6)); o.save(out)
