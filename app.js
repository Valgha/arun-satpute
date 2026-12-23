{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const el=(t,a={},...k)=>{const n=document.createElement(t);for(const x in a)x in n&&x!=='style'?n[x]=a[x]:n.setAttribute(x,a[x]);n.append(...k);return n};
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const P=window.PRODUCTS, by=Object.fromEntries(P.map(p=>[p.id,p]));

/* ---------- colour helpers ---------- */
const rgb=Cloth.hex, toHex=a=>'#'+a.map(x=>Math.round(Math.min(1,Math.max(0,x))*255).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const lum=c=>{const f=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const darkTo=(c,l)=>{let k=c;for(let i=0;i<40&&lum(k)>l;i++)k=k.map(x=>x*.93);return k};
const sat=c=>Math.max(...c)-Math.min(...c);

/* ---------- one offscreen renderer shared by tiles and studio ---------- */
const off=document.createElement('canvas');let R=null,B=null;
try{R=Cloth.make(off,150,120);B=Cloth.make($('#sky'),190,110)}catch(e){console.error(e)}
const paint=(target,look,k,t,wide=[],ry=0,back=0)=>{
  if(!R)return;const dpr=Math.min(devicePixelRatio||1,1.75),w=Math.round(target.clientWidth*dpr),h=Math.round(target.clientHeight*dpr);if(!w||!h)return;
  R.size(w,h);R.clear();
  const s=(c,o)=>R.draw({...look,body:c[1],edge:c[2],zari:c[3],...o},t);
  if(look.shape==='drape'){
    const n=w/h;
    if(n>1.05)wide.slice(0,n>1.5?4:2).forEach((c,i)=>{const d=i%2?1:-1,r=1+(i>>1);s(c,{pos:[d*r*1.12,.12,-.55*r],rot:[0,-d*.22,0,1]})});
    else s(k,{pos:[.52,.2,-.75-back],rot:[0,-.5,0,1],pl:0});
    s(k,{pos:[0,back*.12,-back],rot:[0,ry,0,1]});
  }else s(k,{rot:[ry*.2,ry*.6,0,1]});
  if(target.width!==w||target.height!==h){target.width=w;target.height=h}
  const g=target.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(off,0,0);
};

/* ---------- colour studio ---------- */
const COL={'Sindoor red':'#c0121f','Maroon':'#7c0c22','Rani pink':'#d01468','Rose':'#d9577e','Coral':'#e0503f','Saffron':'#e07b12','Mustard':'#d8930f','Lemon':'#efcf3e','Pistachio':'#8fb958','Leaf':'#1f7a3d','Bottle green':'#0b5a3c','Teal':'#0b7d84','Peacock':'#045c78','Sky':'#4f9fcf','Royal blue':'#1b2f9c','Navy':'#16224f','Violet':'#5a2394','Lilac':'#a084ce','Wine':'#5c0b3a','Brown':'#5a3422','Honey':'#c99a55','Ivory':'#f3e9da','White':'#f8f7f5','Silver grey':'#a9adb5','Black':'#1c1a1f'};
const PATS={plain:'Plain',butti:'Butti flowers',jaal:'Lattice',mango:'Mango',check:'Checks',stripe:'Stripes',ikat:'Ikat',bandhani:'Bandhani'};
const VIEW={drape:'Draped',swirl:'Close-up',throw:'Spread'};
const st={id:'art-brocade',body:'#c0121f',edge:'#7d0a1c',zari:'gold',pat:'jaal',shape:'drape',part:'body',ry:0,dirty:true};
const cname=h=>Object.keys(COL).find(k=>COL[k]===h);
const nameOf=(id,b,e)=>{const m=by[id].colours.find(c=>c[1]===b&&c[2]===e);if(m)return m[0];const x=n=>cname(n)||n;return x(b)+' with '+x(e).toLowerCase()};
let cur=rgb(st.body);
const theme=()=>{
  let c=rgb(st.body);if(lum(c)>.55||sat(c)<.12){const e=rgb(st.edge);if(sat(e)>.12)c=e}
  const acc=darkTo(c,.125),deep=darkTo(c.map((x,i)=>x*.5+[.02,.01,.015][i]),.022),r=document.documentElement.style;
  r.setProperty('--acc',toHex(acc));r.setProperty('--deep',toHex(deep));r.setProperty('--tint',toHex(mix(c,[1,1,1],.92)));r.setProperty('--ink',toHex(darkTo(c.map(x=>x*.22+.03),.012)));
  $('meta[name=theme-color]').content=toHex(acc);
};
const press=(box,v)=>$$(box+' button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
const sync=()=>{
  const p=by[st.id];st.dirty=true;theme();
  $('#pick').value=st.id;press('#part',st.part);press('#motif',st.pat);press('#zari',st.zari);press('#view',st.shape);press('#dots',st[st.part]);press('#looks',st.body+st.edge);
  $('#now').textContent=`${p.name}: ${nameOf(st.id,st.body,st.edge)}. ${p.fibre}, ${p.spec}.`;
};
const looks=()=>$('#looks').replaceChildren(...by[st.id].colours.map(c=>{const b=el('button',{type:'button',onclick(){st.body=c[1];st.edge=c[2];st.zari=c[3];sync()}},el('i',{style:`--a:${c[1]};--b:${c[2]}`}),c[0]);b.dataset.v=c[1]+c[2];return b}));
const load=(id,c)=>{const p=by[id];c=c||p.colours[0];Object.assign(st,{id,body:c[1],edge:c[2],zari:c[3],pat:p.look.pat,shape:p.look.shape,ry:0});looks();sync()};
for(const cat of [...new Set(P.map(p=>p.cat))])$('#pick').append(el('optgroup',{label:cat},...P.filter(p=>p.cat===cat).map(p=>el('option',{value:p.id},p.name))));
$('#pick').onchange=e=>load(e.target.value);
const group=(box,o,f)=>{for(const v in o){const b=el('button',{type:'button',onclick(){f(v);sync()}},o[v]);b.dataset.v=v;$(box).append(b)}};
group('#motif',PATS,v=>st.pat=v);group('#zari',{gold:'Gold',silver:'Silver',copper:'Copper',none:'None'},v=>st.zari=v);group('#view',VIEW,v=>st.shape=v);
$$('#part button').forEach(b=>b.onclick=()=>{st.part=b.dataset.v;sync()});
for(const n in COL){const b=el('button',{type:'button',title:n,style:'background:'+COL[n],onclick(){st[st.part]=COL[n];sync()}});b.setAttribute('aria-label',n);b.dataset.v=COL[n];$('#dots').append(b)}
{const i=el('input',{type:'color',id:'own',value:'#c0121f',oninput(){st[st.part]=i.value;sync()}});i.setAttribute('aria-label','Custom colour');$('#dots').append(el('label',{title:'Custom colour',htmlFor:'own'},i))}
const any=a=>a[Math.floor(Math.random()*a.length)];
$('#mix').onclick=()=>{const v=Object.values(COL);st.body=any(v);do st.edge=any(v);while(Math.abs(lum(rgb(st.edge))-lum(rgb(st.body)))<.06);st.zari=any(['gold','gold','silver','copper']);st.pat=any(Object.keys(PATS));sync()};
const studioLook=()=>{const l={...by[st.id].look,pat:st.pat,shape:st.shape};if(st.shape!=='drape'){l.bw=0;l.pl=0;l.fringe=0;l.size=null}else if(!l.bw){l.bw=.12;l.pl=.24}return l};
const stage=$('#saree');
$('#save').onclick=()=>{const c=el('canvas');c.width=stage.width;c.height=stage.height;const g=c.getContext('2d');g.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--deep');g.fillRect(0,0,c.width,c.height);g.drawImage(stage,0,0);el('a',{download:st.id+'-preview.png',href:c.toDataURL('image/png')}).click()};
let drag=null;stage.onpointerdown=e=>{drag=[e.clientX,st.ry];stage.setPointerCapture(e.pointerId)};stage.onpointermove=e=>{if(drag){st.ry=Math.max(-1,Math.min(1,drag[1]+(e.clientX-drag[0])/260));st.dirty=true}};stage.onpointerup=stage.onpointercancel=()=>drag=null;

/* ---------- enquiry ---------- */
let bag=[];try{bag=JSON.parse(localStorage.getItem('satpute-enquiry'))||[]}catch{}
bag=Array.isArray(bag)?bag.filter(x=>x&&by[x.id]&&/^#[0-9a-f]{6}$/i.test(x.body)&&/^#[0-9a-f]{6}$/i.test(x.edge)):[];
const line=x=>`${by[x.id].name}, ${nameOf(x.id,x.body,x.edge)}${x.zari&&x.zari!=='none'?', '+x.zari+' zari':''}${x.pat&&x.pat!==by[x.id].look.pat&&PATS[x.pat]?', '+PATS[x.pat].toLowerCase()+' pattern':''}`;
const drawBag=()=>{try{localStorage.setItem('satpute-enquiry',JSON.stringify(bag))}catch{}
  $('#count').textContent=bag.length;
  $('#items').replaceChildren(...(bag.length?bag.map((x,i)=>el('li',{},el('i',{style:`--a:${x.body};--b:${x.edge}`}),el('span',{},line(x)),(()=>{const b=el('button',{type:'button',onclick(){bag.splice(i,1);drawBag()}},'Remove');b.setAttribute('aria-label','Remove '+line(x));return b})())):[el('li',{},el('span',{},'Nothing added yet. Add fabrics from the studio or the collection, or just write below.'))]))};
const add=(x,btn)=>{if(!bag.some(b=>line(b)===line(x)))bag.push(x);drawBag();const t=btn.textContent;if(t!=='Added'){btn.textContent='Added';setTimeout(()=>btn.textContent=t,1400)}};
$('#add').onclick=e=>add({id:st.id,body:st.body,edge:st.edge,zari:st.zari,pat:st.pat},e.currentTarget);
const msg=()=>['Enquiry for '+SITE.contact,'',...bag.map((x,i)=>`${i+1}. ${line(x)} (${x.body} / ${x.edge})`),bag.length?'':null,'Name: '+$('#n').value,'Country: '+$('#c').value,'Contact: '+$('#r').value,'Details: '+$('#m').value].filter(x=>x!==null).join('\n');
const say=t=>$('#said').textContent=t;
const reach=(k,...v)=>$('#reach').append(el('dt',{},k),el('dd',{},...v));
if(SITE.phone){reach('Phone and WhatsApp',el('a',{href:'tel:+'+SITE.phone},'+'+SITE.phone));$('#send').append(el('button',{type:'button',className:'btn',onclick(){open(`https://wa.me/${SITE.phone}?text=`+encodeURIComponent(msg()),'_blank','noopener')}},'Send on WhatsApp'))}
else reach('Phone and WhatsApp','Number coming soon');
if(SITE.email){reach('Email',el('a',{href:'mailto:'+SITE.email},SITE.email));$('#send').append(el('button',{type:'button',className:'btn'+(SITE.phone?' alt':''),onclick(){location.href=`mailto:${SITE.email}?subject=`+encodeURIComponent('Export enquiry')+'&body='+encodeURIComponent(msg())}},'Send by email'))}
$('#send').append(el('button',{type:'button',className:'btn'+(SITE.phone||SITE.email?' alt':''),async onclick(){try{await navigator.clipboard.writeText(msg());say('Enquiry copied.')}catch{say('Copying was blocked by your browser.')}}},'Copy enquiry'));
if(!SITE.phone&&!SITE.email)say('Online sending opens once the number is added. Until then, copy your enquiry and keep it.');
$('#form').onsubmit=e=>e.preventDefault();

/* ---------- collection ---------- */
const CATS=['All','Sarees','Silk','Blankets','Shirting','Suiting'];let cat='All',hot=null;const queue=new Set();
const seen=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target.tile;t.vis=e.isIntersecting;if(t.vis&&t.stale)queue.add(t)}),{rootMargin:'300px'});
const sized=new ResizeObserver(es=>es.forEach(e=>{const t=e.target.tile;t.stale=true;if(t.vis)queue.add(t)}));
const tiles=P.map((p,n)=>{
  const cv=el('canvas'),t={p,k:p.colours[0],vis:false,stale:true,cv,t0:n*1.7};cv.setAttribute('aria-hidden','true');
  const pic=el('button',{type:'button',className:'pic',onclick(){load(p.id,t.k);$('#studio').scrollIntoView()},onpointerenter(){hot=t},onpointerleave(){hot=null}},cv,el('span',{},'Change colours'));
  pic.setAttribute('aria-label','Change colours of '+p.name);
  const bg=()=>pic.style.setProperty('--bg',toHex(mix(rgb(t.k[2]),[1,1,1],.84)));bg();
  const sws=p.colours.map(c=>{const b=el('button',{type:'button',className:'sw',title:c[0],onclick(){t.k=c;bg();sws.forEach(s=>s.setAttribute('aria-pressed',s===b));queue.add(t)}},el('i',{style:`--a:${c[1]};--b:${c[2]}`}));b.setAttribute('aria-label',c[0]);b.setAttribute('aria-pressed',c===t.k);return b});
  t.el=el('article',{className:'tile '+(p.size||'')},pic,el('h3',{},p.name),el('p',{},p.fibre),el('p',{className:'note'},p.note),el('p',{},p.spec),
    el('div',{className:'bar'},...sws,(()=>{const b=el('button',{type:'button',className:'plus',onclick(e){add({id:p.id,body:t.k[1],edge:t.k[2],zari:t.k[3]},e.currentTarget)}},'Add to enquiry');return b})()));
  cv.tile=t;seen.observe(cv);sized.observe(cv);return t});
$('#grid').append(...tiles.map(t=>t.el),el('p',{id:'none',hidden:true},'No fabric matches that search. Clear it to see everything, or ask for it in your enquiry.'));
const filter=()=>{const q=$('#find').value.trim().toLowerCase();let n=0;for(const {p,el:e} of tiles){const ok=(cat==='All'||p.cat===cat)&&(!q||[p.name,p.fibre,p.note,p.cat,...p.colours.map(c=>c[0])].join(' ').toLowerCase().includes(q));e.hidden=!ok;e.style.display=ok?'':'none';n+=ok}$('#none').hidden=n>0;press('#tabs',cat)};
for(const c of CATS){const b=el('button',{type:'button',onclick(){cat=c;filter()}},c);b.dataset.v=c;$('#tabs').append(b)}
$('#find').oninput=filter;
$$('[data-cat]').forEach(a=>a.addEventListener('click',()=>{cat=a.dataset.cat;$('#find').value='';filter()}));

/* ---------- navigation ---------- */
const nav=v=>{$('#nav').classList.toggle('open',v);$('#menu').setAttribute('aria-expanded',v);$('#top').classList.toggle('on',v||scrollY>40)};
$('#menu').onclick=()=>nav(!$('#nav').classList.contains('open'));$('#nav').onclick=()=>nav(false);
addEventListener('scroll',()=>$('#top').classList.toggle('on',scrollY>40||$('#nav').classList.contains('open')),{passive:true});

/* ---------- moving silk behind the page: [white sheet, coloured sheet, ribbon] ---------- */
const K=(w,r,b)=>[w,r,b];
const SC=[
 K([[.6,-.1,-3.4],[.62,.12,.05,1.1]],[[.9,-1.02,-.7],[.62,-.22,.13,.78]],[[3.5,.55,-1.7],[1.25,-.25,.62,.5]]),
 K([[-.4,-.6,-3.2],[.7,-.15,-.06,1.1]],[[-.3,-1.38,-.6],[.8,.3,-.12,.7]],[[-2.6,.5,-1.7],[1.3,.4,-.95,.5]]),
 K([[0,-.6,-3],[.7,.1,.05,1]],[[0,-1.2,-.6],[.9,0,.05,.7]],[[1.6,.4,-1.4],[1.2,-.3,.6,.5]]),
 K([[0,1.2,-4],[.9,0,0,1]],[[0,0,-1.5],[1.25,0,.1,.75]],[[1.2,-.8,.1],[1.2,-.2,.35,.35]])];
const secs=$$('[data-scene]'),lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),ease=t=>t*t*(3-2*t);
let pose=null;
const sky=t=>{
  const vh=innerHeight,mid=vh/2;let a=0,b=0,f=0,show=false;
  secs.forEach((s,i)=>{const r=s.getBoundingClientRect();if(r.bottom>0&&r.top<vh)show=true;const c=r.top<=mid;if(c){a=i;const nx=secs[i+1];if(nx&&nx.getBoundingClientRect().top<vh){b=i+1;f=ease(Math.min(1,Math.max(0,(vh-nx.getBoundingClientRect().top)/vh)))}else{b=i;f=0}}});
  if(!show||!B)return false;
  if(a===0&&b===0){b=1;f=ease(Math.min(1,scrollY/vh))}
  if(a===1&&b===0)b=1;
  const target=SC[a].map((l,i)=>l.map((v,j)=>lerp(v,SC[b][i][j],f)));
  pose=pose?pose.map((l,i)=>l.map((v,j)=>lerp(v,target[i][j],still?1:.09))):target;
  const cv=$('#sky'),d=Math.min(devicePixelRatio||1,1.5);B.size(Math.round(innerWidth*d),Math.round(cv.clientHeight*d));B.clear();
  const n=innerWidth/innerHeight<.8,[w,r,rb]=pose,m=(p,x)=>n?[p[0]*x,p[1]-.05,p[2]]:p;
  const lc=rgb(st.edge);let main=cur;
  B.draw({shape:'flow',body:'#f6f3f1',edge:'#e9e2de',zari:'none',sheen:.7,size:[14,4.5],pos:m(w[0],.5),rot:w[1]},t*.8+3);
  B.layer();
  B.draw({shape:'flow',body:main,edge:lc,zari:st.zari,bw:.09,sheen:1.1,shot:.6,size:[9,.5],dim:[7.2,.4],pos:m(rb[0],.45),rot:rb[1]},t*1.2+9);
  B.layer();
  B.draw({shape:'flow',body:main,edge:lc,zari:st.zari,bw:.17,sheen:1.15,shot:.5,size:[9.5,3],dim:[7,2.2],pos:m(r[0],.4),rot:r[1]},t+5);
  return true};

/* ---------- frame loop ---------- */
let sv=false;const svo=new IntersectionObserver(e=>{sv=e[0].isIntersecting;st.dirty=true});svo.observe(stage);const sro=new ResizeObserver(()=>st.dirty=true);sro.observe(stage);
const paintTile=(t,time)=>{paint(t.cv,t.p.look,t.k,time,t.p.colours.filter(c=>c!==t.k));t.stale=false};
let sc=-1,sw=0,lastSky='';
const frame=ms=>{
  const t=still?4:ms/1000;const goal=rgb(st.body);cur=mix(cur,goal,still?1:.07);
  const key=scrollY+'|'+innerWidth+'|'+innerHeight+'|'+toHex(cur)+st.edge+st.zari;if(!still||key!==lastSky){sky(t);lastSky=key}
  if(sv&&(!still||st.dirty)){paint(stage,studioLook(),['',st.body,st.edge,st.zari],t,[],st.ry+(still?0:Math.sin(t*.4)*.12),.75);st.dirty=false}
  if(hot&&!still)queue.add(hot);
  let n=0;for(const q of queue){queue.delete(q);if(q.vis){if(q===hot&&!still)q.t0+=.016;paintTile(q,q.t0)}if(++n>1)break}
  requestAnimationFrame(frame)};
load('art-brocade');filter();drawBag();requestAnimationFrame(frame);
}
