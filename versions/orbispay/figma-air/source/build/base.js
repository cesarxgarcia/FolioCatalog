(()=>{const out={};const seen={};
const metr=cs=>{const c=document.createElement('canvas').getContext('2d');c.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;const m=c.measureText('Hxg');return [m.fontBoundingBoxAscent,m.fontBoundingBoxDescent]};
document.querySelectorAll('[data-node-id]').forEach(e=>{const tw=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,first=null;while(n=tw.nextNode()){if(n.textContent.trim()){first=n;break}}
if(!first)return;if([...e.querySelectorAll('[data-node-id]')].length)return;
const p=first.parentElement;const cs=getComputedStyle(p);const key=[cs.fontFamily.split(',')[0],cs.fontWeight,cs.fontStyle,cs.fontSize,cs.lineHeight].join('|');
if(seen[key])return;seen[key]=1;
const s=document.createElement('span');s.style.cssText='display:inline-block;width:0;height:0';p.insertBefore(s,first);
const r=document.createRange();r.setStart(first,0);r.setEnd(first,1);const lr=r.getClientRects()[0];
const base=s.getBoundingClientRect().bottom;const m=metr(cs);
// line box top = top of the line: use the block's first line: baseline relative to the element's own top is not general; report relative to glyph rect
out[key]={id:e.dataset.nodeId,base:+(base+scrollY).toFixed(3),top:+(e.getBoundingClientRect().top+scrollY).toFixed(3),glyphTop:lr?+(lr.top+scrollY).toFixed(3):null,glyphH:lr?+lr.height.toFixed(3):null,asc:m[0],desc:m[1]};s.remove()});return out})()
