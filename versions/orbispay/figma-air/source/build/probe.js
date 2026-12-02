(()=>{const q=s=>[...document.querySelectorAll(s)];const out={};
const t=q('p').filter(p=>p.textContent.trim().toLowerCase()==='orbispay'&&getComputedStyle(p).fontSize==='18px')[0]||q('h1')[0];
const r=t.getBoundingClientRect();const cs=getComputedStyle(t);
const rg=document.createRange();rg.selectNodeContents(t);const rr=rg.getBoundingClientRect();
out.title={top:r.top+scrollY,h:r.height,w:r.width,ff:cs.fontFamily,lh:cs.lineHeight,fw:cs.fontWeight,ls:cs.letterSpacing,rangeTop:rr.top+scrollY,rangeH:rr.height,smooth:cs.webkitFontSmoothing,fk:cs.fontKerning,tr:cs.textRendering,fvs:cs.fontVariationSettings,fo:cs.fontOpticalSizing};
out.fonts=[...document.fonts].map(f=>f.family+'|'+f.weight+'|'+f.style+'|'+f.status);
return out})()
