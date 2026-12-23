{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(t,a={},...k)=>{const n=document.createElement(t);for(const x in a)x in n&&x!=='style'?n[x]=a[x]:n.setAttribute(x,a[x]);n.append(...k);return n};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P=window.PRODUCTS, PH=window.PHOTOS, by=Object.fromEntries(P.map(p=>[p.id,p]));

/* ---------- photographs ---------- */
const url=(k,w)=>w<PH[k].w?PH[k].u.replace(/330px-/,w+'px-'):PH[k].u.replace('/thumb/','/').replace(/\/[^/]*330px-[^/]*$/,''); // small photos use the original file
const wide=k=>[960,1280,1920,3840].filter(w=>w<PH[k].w);
const fill=(img,k)=>{if(img.sizes)img.srcset=wide(k).map(w=>`${url(k,w)} ${w}w`).concat(PH[k].w<=1280?`${url(k,9999)} ${PH[k].w}w`:[]).join(', ');img.src=url(k,1280);return img};
$$('img[data-photo]').forEach(i=>fill(i,i.dataset.photo));
const DEED={'CC0':'publicdomain/zero/1.0','CC BY 2.0':'licenses/by/2.0','CC BY 3.0':'licenses/by/3.0','CC BY 4.0':'licenses/by/4.0','CC BY-SA 2.0':'licenses/by-sa/2.0','CC BY-SA 3.0':'licenses/by-sa/3.0','CC BY-SA 4.0':'licenses/by-sa/4.0'};
$('#credits').append('From Wikimedia Commons, cropped to fit, and recoloured where a shade is chosen: ');
Object.values(PH).forEach((x,i)=>{const t=decodeURIComponent(x.p.split('File:')[1]).replace(/_/g,' ').replace(/\.\w+$/,'').slice(0,60);
  $('#credits').append(i?'; ':'',el('a',{href:x.p},t),` by ${x.a}, `,DEED[x.l]?el('a',{href:`https://creativecommons.org/${DEED[x.l]}/`},x.l):x.l)});
$('#credits').append('.');

/* ---------- opening slides ---------- */
const SL=[['red','Embroidered red saree'],['medallion','Gold medallions, Varanasi silk'],['gold','Zari saree on display, Delhi'],['shawl','Silk and gold thread, Varanasi']];
const ALT=['','Violet silk saree with gold medallions','Golden saree hanging in folds','Maroon silk with woven gold medallion and lattice'];
let si=0,run=!still;const slides=[$('#slides img')];
const slide=i=>{ // load the next photo fully before fading to it
  let g=slides[i];if(!g){g=el('img',{alt:ALT[i]});g.sizes='max(100vw,150vh)';fill(g,SL[i][0]);slides[i]=g;$('#slides').append(g)}
  g.decode().then(()=>{slides.forEach((s,j)=>s&&s.classList.toggle('on',j===i));si=i;$('#cap').textContent=SL[i][1]}).catch(()=>{})};
$('#cap').textContent=SL[0][1];
const pz=$('#pause'),pt=()=>{pz.textContent=run?'Pause':'Play';slides.forEach(s=>s&&(s.style.animationPlayState=run?'running':'paused'))};pz.onclick=()=>{run=!run;pt()};pt();
setInterval(()=>{if(run&&!document.hidden&&scrollY<innerHeight)slide((si+1)%SL.length)},6500);

/* ---------- colour maths ---------- */
const rgb=Cloth.hex, toHex=a=>'#'+a.map(x=>Math.round(Math.min(1,Math.max(0,x))*255).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const lin=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4, gam=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
const lum=c=>.2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2]);
const darkTo=(c,l)=>{let k=c;for(let i=0;i<40&&lum(k)>l;i++)k=k.map(x=>x*.93);return k};
const LUT=Float32Array.from({length:256},(_,i)=>lin(i/255)), GAM=Uint8ClampedArray.from({length:4097},(_,i)=>Math.round(gam(i/4096)*255));
const F=t=>t>.008856?Math.cbrt(t):7.787*t+.13793, G=t=>t>.206893?t*t*t:(t-.13793)/7.787;
const lab=(r,g,b)=>{const x=F((.4124*r+.3576*g+.1805*b)/.95047),y=F(.2126*r+.7152*g+.0722*b),z=F((.0193*r+.1192*g+.9505*b)/1.08883);return [116*y-16,500*(x-y),200*(y-z)]};
const hexLab=h=>lab(...rgb(h).map(lin));

/* ---------- recolour a real photo: cloth pixels take the new colour, thread keeps its metal ---------- */
const cache=new Map();
const ZOOM={surat:1.14,banarasi:1.24,damask:1.1}; // trims labels and photo edges
const read=(k,w)=>{const key=k+w;if(!cache.has(key))cache.set(key,new Promise((ok,no)=>{const im=new Image();im.crossOrigin='anonymous';im.onerror=()=>{cache.delete(key);no(Error('photo'))};
  im.onload=()=>{const z=ZOOM[k]||1,W=Math.round(im.naturalWidth/z),H=Math.round(im.naturalHeight/z),c=el('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,(W-im.naturalWidth)/2,(H-im.naturalHeight)/2);ok({W,H,d:g.getImageData(0,0,W,H).data})};im.src=url(k,w)+'?c'}));return cache.get(key)};
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const recolour=(src,[bh,mh],to,zari)=>{
  const {W,H,d}=src;
  if(!src.L){const n=W*H,L=src.L=new Float32Array(n),A=src.A=new Float32Array(n),B=src.B=new Float32Array(n),K=src.K=new Float32Array(n);let b=hexLab(bh);const m=mh?hexLab(mh):[90,0,0];
    for(let i=0,j=0;i<n;i++,j+=4){const q=lab(LUT[d[j]],LUT[d[j+1]],LUT[d[j+2]]);L[i]=q[0];A[i]=q[1];B[i]=q[2]}
    for(let pass=0;pass<2;pass++){let s=[0,0,0,0];for(let i=0;i<n;i++){const x=Math.hypot(A[i]-b[1],B[i]-b[2]),y=Math.hypot(A[i]-m[1],B[i]-m[2]),k=K[i]=sm(.36,.62,y/(x+y+.01));if(k>.85){s[0]+=L[i];s[1]+=A[i];s[2]+=B[i];s[3]++}}if(s[3]>n*.01&&!pass)b=[s[0]/s[3],s[1]/s[3],s[2]/s[3]]}
    src.b=b}
  const {L,A,B,K,b}=src,o=new ImageData(W,H),q=o.data,t=to&&hexLab(to),bc=Math.hypot(b[1],b[2])||1;
  for(let i=0,j=0;i<L.length;i++,j+=4){let l=L[i],a=A[i],e=B[i];const k=K[i];
    if(zari!=='gold'){const z=(1-k);if(zari==='silver'){a*=1-z*.9;e*=1-z*.88;l+=z*5}else{const c=Math.hypot(a,e)/30;a+=z*13*Math.min(1,c);l-=z*3}}
    if(t&&!mh){const c=Math.max(0,(a*b[1]+e*b[2])/(bc*bc))*(1-k);a-=c*b[1];e-=c*b[2]} // lift the old colour's cast off the pale areas
    if(t){const r=L[i]/b[0],cf=Math.min(1.25,Math.max(.25,Math.hypot(A[i],B[i])/bc)),nl=r<=1?t[0]*r:t[0]+(100-t[0])*Math.min(1,(L[i]-b[0])/(100-b[0]))*.9;
      l+=(nl-l)*k;a+=(t[1]*cf-a)*k;e+=(t[2]*cf-e)*k}
    const fy=(l+16)/116,X=.95047*G(fy+a/500),Y=G(fy),Z=1.08883*G(fy-e/200);
    const R=3.2406*X-1.5372*Y-.4986*Z,Gg=-.9689*X+1.8758*Y+.0415*Z,Bb=.0557*X-.204*Y+1.057*Z;
    q[j]=GAM[Math.max(0,Math.min(4096,R*4096|0))];q[j+1]=GAM[Math.max(0,Math.min(4096,Gg*4096|0))];q[j+2]=GAM[Math.max(0,Math.min(4096,Bb*4096|0))];q[j+3]=255}
  return o};
const show=(cv,o)=>{cv.width=o.width;cv.height=o.height;cv.getContext('2d').putImageData(o,0,0)};

/* ---------- colour studio ---------- */
const COL={'Sindoor red':'#b5121f','Maroon':'#6f0c20','Rani pink':'#c2185b','Rose':'#d9577e','Coral':'#d94f3c','Saffron':'#e07b12','Mustard':'#cf8f12','Lemon':'#e6c63a','Pistachio':'#8fb958','Leaf':'#1f7a3d','Bottle green':'#0b5a3c','Teal':'#0b7d84','Peacock':'#04606c','Sky':'#4f9fcf','Royal blue':'#1b2f8c','Navy':'#16224f','Violet':'#5a2394','Lilac':'#a084ce','Wine':'#5c0b3a','Brown':'#5a3422','Honey':'#c99a55','Ivory':'#efe5d3','Silver grey':'#a9adb5','Black':'#1c1a1f'};
const TINT=P.filter(p=>p.tint);
const st={id:'banarasi',body:null,zari:'gold'};
const cname=(p,h)=>{if(!h)return 'as photographed';const c=(p.colours||[]).find(c=>c[1]===h);return c?c[0]:Object.keys(COL).find(k=>COL[k]===h)||h};
const theme=()=>{const c=rgb(st.body||by[st.id].tint[0]),acc=darkTo(c,.125),deep=darkTo(c.map((x,i)=>x*.5+[.02,.01,.015][i]),.022),r=document.documentElement.style;
  r.setProperty('--acc',toHex(acc));r.setProperty('--deep',toHex(deep));r.setProperty('--ink',toHex(darkTo(c.map(x=>x*.22+.03),.012)));$('meta[name=theme-color]').content=toHex(acc)};
const press=(box,v)=>$$(box+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
const stage=$('#saree');let near=false,job=0;
const draw=async()=>{if(!near)return;const me=++job,p=by[st.id];try{const s=await read(p.photo,1280);if(me!==job)return;show(stage,recolour(s,p.tint,st.body,st.zari));$('#hint').textContent='Real photograph, colour previewed on screen'}catch{if(me===job)$('#hint').textContent='The photo could not load. Check your connection and pick the fabric again.'}};
const sync=touched=>{const p=by[st.id];if(touched)theme();$('#pick').value=st.id;press('#dots',st.body||'');press('#zari',st.zari);$('#zbox').hidden=!p.tint[1];$('#lz').textContent=p.thread?p.thread[0].toUpperCase()+p.thread.slice(1):'Zari';
  $('#now').textContent=`${p.name}: ${cname(p,st.body)}. ${p.fibre}, ${p.spec}.`;draw()};
const load=(id,body)=>{Object.assign(st,{id,body:body||null,zari:'gold'});if(near)$('#hint').textContent='Loading photo…';sync(true)};
$('#pick').append(...TINT.map(p=>el('option',{value:p.id},p.name)));$('#pick').onchange=e=>load(e.target.value,st.body);
for(const [v,n] of [['gold','Gold'],['silver','Silver'],['copper','Copper']]){const b=el('button',{type:'button',onclick(){st.zari=v;sync(true)}},n);b.dataset.v=v;$('#zari').append(b)}
for(const n in COL){const b=el('button',{type:'button',title:n,style:'background:'+COL[n],onclick(){st.body=COL[n];sync(true)}});b.setAttribute('aria-label',n);b.dataset.v=COL[n];$('#dots').append(b)}
{let w;const i=el('input',{type:'color',id:'own',value:'#b5121f',oninput(){st.body=i.value;clearTimeout(w);w=setTimeout(()=>sync(true),90)}});i.setAttribute('aria-label','Custom colour');$('#dots').append(el('label',{title:'Custom colour',htmlFor:'own'},i))}
const any=a=>a[Math.floor(Math.random()*a.length)];
$('#mix').onclick=()=>{const v=Object.values(COL).filter(c=>c!==st.body);st.body=any(v);st.zari=any(['gold','gold','silver','copper']);sync(true)};
$('#orig').onclick=()=>{st.body=null;st.zari='gold';sync(true)};
$('#save').onclick=()=>el('a',{download:st.id+'-preview.png',href:stage.toDataURL('image/png')}).click();
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){near=true;o.disconnect();draw()}},{rootMargin:'900px'}).observe(stage);

/* ---------- enquiry ---------- */
const HEX=/^#[0-9a-f]{6}$/i;let bag=[];try{bag=JSON.parse(localStorage.getItem('satpute-enquiry-2'))||[]}catch{}
bag=Array.isArray(bag)?bag.filter(x=>x&&by[x.id]&&(!x.body||HEX.test(x.body))):[];
const line=x=>{const p=by[x.id];return p.name+(x.shade?', '+x.shade:p.tint?', '+cname(p,x.body)+(HEX.test(cname(p,x.body))||!x.body?'':` (${x.body})`):'')+(p.tint&&p.tint[1]?`, ${['silver','copper'].includes(x.zari)?x.zari:'gold'} ${p.thread||'zari'}`:'')};
const dot=x=>x.body||(by[x.id].tint||['#c9a24a'])[0];
const drawBag=()=>{try{localStorage.setItem('satpute-enquiry-2',JSON.stringify(bag))}catch{}
  $('#count').textContent=bag.length;
  $('#items').replaceChildren(...(bag.length?bag.map((x,i)=>{const b=el('button',{type:'button',onclick(){bag.splice(i,1);drawBag()}},'Remove');b.setAttribute('aria-label','Remove '+line(x));return el('li',{},el('i',{style:'background:'+dot(x)}),el('span',{},line(x)),b)}):[el('li',{},el('span',{},'Nothing added yet. Add fabrics from the studio or the collection, or just write below.'))]))};
const add=(x,btn)=>{if(!bag.some(b=>line(b)===line(x)))bag.push(x);drawBag();const t=btn.textContent;if(t!=='Added'){btn.textContent='Added';setTimeout(()=>btn.textContent=t,1400)}};
$('#add').onclick=e=>add({id:st.id,body:st.body,zari:st.zari},e.currentTarget);
const msg=()=>['Enquiry for '+SITE.contact,'',...bag.map((x,i)=>`${i+1}. ${line(x)}`),bag.length?'':null,'Name: '+$('#n').value,'Country: '+$('#c').value,'Contact: '+$('#r').value,'Details: '+$('#m').value].filter(x=>x!==null).join('\n');
const say=t=>$('#said').textContent=t;
const reach=(k,...v)=>$('#reach').append(el('dt',{},k),el('dd',{},...v));
if(SITE.phone){reach('Phone and WhatsApp',el('a',{href:'tel:+'+SITE.phone},SITE.phone.replace(/^91(\d{5})(\d{5})$/,'+91 $1 $2')));$('#send').append(el('button',{type:'button',className:'btn',id:'wa',onclick(){open(`https://wa.me/${SITE.phone}?text=`+encodeURIComponent(msg()),'_blank','noopener')}},'Send on WhatsApp'))}
else reach('Phone and WhatsApp','Number coming soon');
if(SITE.phone2)reach('Phone (UK)',el('a',{href:'tel:+'+SITE.phone2},SITE.phone2.replace(/^44/,'+44 ')));
if(SITE.email){reach('Email',el('a',{href:'mailto:'+SITE.email},SITE.email));$('#send').append(el('button',{type:'button',className:'btn'+(SITE.phone?' alt':''),onclick(){location.href=`mailto:${SITE.email}?subject=`+encodeURIComponent('Export enquiry')+'&body='+encodeURIComponent(msg())}},'Send by email'))}
$('#send').append(el('button',{type:'button',className:'btn'+(SITE.phone||SITE.email?' alt':''),async onclick(){try{await navigator.clipboard.writeText(msg());say('Enquiry copied.')}catch{say('Copying was blocked by your browser.')}}},'Copy enquiry'));
$('#form').onsubmit=e=>e.preventDefault();

/* ---------- collection ---------- */
const off=el('canvas');let R=null;try{R=Cloth.make(off,150,120)}catch(e){console.error(e)}
const paint=(cv,look,k)=>{if(!R)return;const w=Math.round(cv.clientWidth*1.5),h=Math.round(cv.clientHeight*1.5);if(!w||!h)return;R.size(w,h);R.clear();
  const s=o=>R.draw({...look,body:k[1],edge:k[2],zari:k[3],...o},2);if(look.shape==='drape')s({pos:[.52,.2,-.75],rot:[0,-.5,0,1],pl:0});s({});cv.width=w;cv.height=h;cv.getContext('2d').drawImage(off,0,0)};
const CATS=['All','Sarees','Silk','Blankets','Shirting','Suiting'];let cat='All';
const tiles=[...P].sort((a,b)=>CATS.indexOf(a.cat)-CATS.indexOf(b.cat)||!!b.photo-!!a.photo).map(p=>{
  const t={p,k:null},cv=el('canvas');cv.setAttribute('aria-hidden','true');let pic,sws=[];
  const sw=(n,c,e,f)=>{const b=el('button',{type:'button',className:'sw',title:n,onclick(){f();sws.forEach(s=>s.setAttribute('aria-pressed',s===b))}},el('i',{style:`--a:${c};--b:${e}`}));b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',!sws.length);sws.push(b)};
  if(p.photo){
    const im=el('img',{alt:p.name,loading:'lazy'});if(ZOOM[p.photo])im.style.transform=`scale(${ZOOM[p.photo]})`;im.sizes=p.size?'(max-width:600px) 100vw, 62vw':'(max-width:600px) 100vw, 32vw';fill(im,p.photo);cv.hidden=true;cv.style.display='none';
    if(p.tint){pic=el('button',{type:'button',className:'pic',onclick(){load(p.id,t.k);$('#studio').scrollIntoView()}},im,cv,el('span',{},'Change colours'));pic.setAttribute('aria-label','Change colours of '+p.name);
      let me=0;const go=async c=>{t.k=c;const m=++me;if(!c){cv.style.display='none';im.style.display='';return}try{const s=await read(p.photo,960);if(m!==me)return;show(cv,recolour(s,p.tint,c,'gold'));cv.style.display='';im.style.display='none'}catch{}};
      sw('As photographed',p.tint[0],p.tint[0],()=>go(null));p.colours.forEach(c=>sw(c[0],c[1],c[1],()=>go(c[1])))}
    else pic=el('div',{className:'pic'},im);
    if(p.cap)pic.append(el('span',{className:'tag'},p.cap));
  }else{ // no real photo yet
    let k=p.colours[0];pic=el('div',{className:'pic'},cv,el('span',{className:'tag'},'Drawn preview, photo to come'));t.shade=k[0];
    const bg=()=>pic.style.setProperty('--bg',toHex(mix(rgb(k[2]),[1,1,1],.84)));bg();
    p.colours.forEach(c=>sw(c[0],c[1],c[2],()=>{k=c;t.shade=c[0];t.body=c[1];bg();paint(cv,p.look,k)}));t.body=k[1];
    let vis=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)paint(cv,p.look,k)},{rootMargin:'300px'}).observe(cv);new ResizeObserver(()=>vis&&paint(cv,p.look,k)).observe(pic);
  }
  const plus=el('button',{type:'button',className:'plus',onclick(e){add(p.photo?{id:p.id,body:t.k,zari:'gold'}:{id:p.id,body:t.body,shade:t.shade},e.currentTarget)}},'Add to enquiry');
  t.el=el('article',{className:'tile '+(p.photo&&p.size||'')},pic,el('h3',{},p.name),el('p',{},p.fibre),el('p',{className:'note'},p.note),el('p',{},p.spec),el('div',{className:'bar'},...sws,sws.length?'':el('span',{className:'small'},'Other colours on request'),plus));
  return t});
$('#grid').append(...tiles.map(t=>t.el),el('p',{id:'none',hidden:true},'No fabric matches that search. Clear it to see everything, or ask for it in your enquiry.'));
const filter=()=>{const q=$('#find').value.trim().toLowerCase();let n=0;for(const {p,el:e} of tiles){const ok=(cat==='All'||p.cat===cat)&&(!q||[p.name,p.fibre,p.note,p.cat,...(p.colours||[]).map(c=>c[0])].join(' ').toLowerCase().includes(q));e.style.display=ok?'':'none';n+=ok}$('#none').hidden=n>0;press('#tabs',cat)};
for(const c of CATS){const b=el('button',{type:'button',onclick(){cat=c;filter()}},c==='Silk'?'Silk and shawls':c);b.dataset.v=c;$('#tabs').append(b)}
$('#find').oninput=filter;
$$('[data-cat]').forEach(a=>a.addEventListener('click',()=>{cat=a.dataset.cat;$('#find').value='';filter()}));

/* ---------- navigation ---------- */
const nav=v=>{$('#nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v)};
$('#menu').onclick=()=>nav(!$('#nav').classList.contains('open'));$('#nav').onclick=()=>nav(false);
sync(false);filter();drawBag();
}
