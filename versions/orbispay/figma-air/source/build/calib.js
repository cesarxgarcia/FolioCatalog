(()=>{const out=[];document.querySelectorAll('[data-k][data-node-id]').forEach(e=>{if(e.querySelector('[data-node-id]'))return;
const tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,first=null;while(n=tw.nextNode()){if(n.textContent.trim()){first=n;break}}if(!first)return;
const cs=getComputedStyle(first.parentElement);const r=document.createRange();r.selectNodeContents(e);const b=r.getBoundingClientRect();if(b.width<6||b.height<6)return;
let vis=true;for(let p=e;p&&p.id!=='page';p=p.parentElement){const c=getComputedStyle(p);if(+c.opacity<0.5||c.mixBlendMode!=='normal'){vis=false;break}}
if(!vis)return;
out.push([e.dataset.k,[cs.fontFamily.split(',')[0],cs.fontWeight,cs.fontStyle,cs.fontSize,cs.lineHeight].join('|'),+(b.left+scrollX).toFixed(1),+(b.top+scrollY).toFixed(1),+b.width.toFixed(1),+b.height.toFixed(1),parseFloat(cs.fontSize)])});return out})()
