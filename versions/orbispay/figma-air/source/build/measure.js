(()=>{const out={};const cache={};
const ratio=cs=>{const k=cs.fontFamily+'|'+cs.fontWeight+'|'+cs.fontStyle;if(!(k in cache)){const d=document.createElement('div');d.style.cssText='position:absolute;white-space:nowrap;line-height:normal;font-size:1000px';d.style.fontFamily=cs.fontFamily;d.style.fontWeight=cs.fontWeight;d.style.fontStyle=cs.fontStyle;d.textContent='Hxg';document.body.appendChild(d);cache[k]=d.getBoundingClientRect().height/1000;d.remove()}return cache[k]};
document.querySelectorAll('[data-k]').forEach(e=>{const cs=getComputedStyle(e);const o={ratio:ratio(cs)};
const tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let last=null,n;while(n=tw.nextNode()){if(n.textContent.trim())last=n}
if(last){const r=document.createRange();r.selectNodeContents(e);const z=parseFloat(document.getElementById('page').style.zoom||1);o.w=r.getBoundingClientRect().width/z;const ls=getComputedStyle(last.parentElement).letterSpacing;o.L=ls==='normal'?0:parseFloat(ls)}
out[e.dataset.k]=o});return out})()
