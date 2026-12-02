(async()=>{const names=['Publico Text','PublicoText-Roman','Publico Text Roman','Publico Text Semibold','PublicoText-Semibold','Publico Headline','PublicoHeadline-Roman','PublicoHeadline-Bold','Publico Headline Bold','Produkt','Produkt-Medium','Produkt Medium','Produkt-Light','Produkt Light','Helvetica Neue Bold','SF Pro Text Semibold'];const out={};
const w=f=>{const d=document.createElement('span');d.style.cssText='position:absolute;white-space:nowrap;font-size:200px;font-family:'+f;d.textContent='Hamburgefonstiv $1,900';document.body.appendChild(d);const r=d.getBoundingClientRect().width;d.remove();return r};
const base=w('serif');
for(const n of names){const ff=new FontFace('T'+names.indexOf(n),`local("${n}")`);try{await ff.load();document.fonts.add(ff);out[n]=[w('"T'+names.indexOf(n)+'",serif'),w('"'+n+'",serif')]}catch(e){out[n]='fail '+w('"'+n+'",serif')}}
out.base=base;return out})()
