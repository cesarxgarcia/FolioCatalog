(()=>{const e=document.querySelector('#s01 [style*="mask-image"]');const cs=getComputedStyle(e);const r=e.getBoundingClientRect();
const pick=k=>cs.getPropertyValue(k);
let chain=[];for(let p=e;p&&p.id!=='page';p=p.parentElement){const c=getComputedStyle(p);chain.push([p.dataset.name||p.tagName,c.display,c.position,c.mixBlendMode,c.opacity,c.overflow,Math.round(p.getBoundingClientRect().left),Math.round(p.getBoundingClientRect().top),Math.round(p.getBoundingClientRect().width)])}
return {rect:[r.left,r.top,r.width,r.height],attr:e.getAttribute('style'),mi:pick('mask-image'),ms:pick('mask-size'),mp:pick('mask-position'),mm:pick('mask-mode'),mc:pick('mask-composite'),mcl:pick('mask-clip'),mr:pick('mask-repeat'),bg:cs.backgroundColor,chain}})()
