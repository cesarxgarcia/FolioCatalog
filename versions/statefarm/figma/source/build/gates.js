(async()=>{
await document.fonts.ready;
const ROOT=document, FRAME=document.querySelector('main.page'), F=FRAME.getBoundingClientRect();
const out={B1:[F.width,F.height]};
// B2 font width probe
const SKIP=/^(STYLE|SCRIPT|TEMPLATE|TITLE)$/;
const c=document.createElement('canvas').getContext('2d');
const S='Hamburgefonstiv 0123456789 £%&@';
const w=f=>{c.font=f;return c.measureText(S).width};
const renders=(wt,fam,st)=>['monospace','serif','sans-serif'].some(g=>w(`${st} ${wt} 40px "${fam}", ${g}`)!==w(`${st} ${wt} 40px ${g}`));
const used=new Map();
ROOT.querySelectorAll('*').forEach(e=>{if(SKIP.test(e.tagName))return;
 if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return;
 const cs=getComputedStyle(e);const fam=cs.fontFamily.split(',')[0].trim().replace(/["']/g,'');
 used.set(`${cs.fontStyle} ${cs.fontWeight} ${fam}`,{wt:cs.fontWeight,fam,st:cs.fontStyle});});
out.B2_used=[...used.keys()];
out.B2_fail=[...used.values()].filter(u=>!renders(u.wt,u.fam,u.st));
// B3 line counts
out.B3=[...ROOT.querySelectorAll('main p, main h2, main h3, main li, main dd, main dt')].map(e=>{const cs=getComputedStyle(e),lh=parseFloat(cs.lineHeight);if(!lh||!e.textContent.trim())return null;const r=e.getBoundingClientRect();return [e.textContent.trim().slice(0,28),Math.round(r.height/lh),+r.height.toFixed(1)]}).filter(Boolean);
// B4 clipped
out.B4=[...ROOT.querySelectorAll('main *')].map(e=>{if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return null;
 const rg=document.createRange();rg.selectNodeContents(e);const ink=rg.getBoundingClientRect();if(!ink.width)return null;
 let cl=e.parentElement;while(cl&&cl!==FRAME){const cs=getComputedStyle(cl);if(cs.overflow!=='visible')break;cl=cl.parentElement}
 if(!cl||cl===FRAME)return null;const r=cl.getBoundingClientRect();
 const cut=Math.max(0,ink.right-r.right)+Math.max(0,r.left-ink.left)+Math.max(0,ink.bottom-r.bottom);
 return cut>1?[e.textContent.trim().slice(0,24),String(cl.className),+cut.toFixed(1)]:null}).filter(Boolean);
// B5 occlusion
const fails=[];ROOT.querySelectorAll('main img, main svg').forEach(el=>{const r=el.getBoundingClientRect();if(r.width<1)return;
 const x=Math.min(Math.max(r.left+r.width/2,0),1919), y=r.top+r.height/2;
 const st=document.elementsFromPoint(x,y);const mine=st.findIndex(n=>n===el||el.contains(n)||n.contains(el));
 const bl=st.slice(0,Math.max(mine,0)).filter(n=>!n.contains(el));if(bl.length)fails.push([el.getAttribute('src'),bl.map(n=>n.className||n.tagName)]);});
out.B5=fails;
// B6 centred
out.B6=[...ROOT.querySelectorAll('main *')].map(e=>{const cs=getComputedStyle(e);if(cs.textAlign!=='center')return null;
 if(![...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))return null;
 const r=e.getBoundingClientRect();const rg=document.createRange();rg.selectNodeContents(e);const ink=rg.getBoundingClientRect();
 const off=(ink.left+ink.width/2)-(r.left+r.width/2);return Math.abs(off)>0.5?[e.textContent.trim().slice(0,20),+off.toFixed(2)]:null}).filter(Boolean);
// B7
out.B7=[...ROOT.querySelectorAll('main *')].filter(e=>{const cs=getComputedStyle(e);return cs.mixBlendMode!=='normal'||(cs.opacity!=='1'&&cs.opacity!=='')}).map(e=>e.className);
return out;})()
