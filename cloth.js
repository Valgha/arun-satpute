/* Cloth renderer: draws sarees and fabrics from colours and a weave, so any of them can change live. */
window.Cloth = (() => {
const VS = `#version 300 es
precision highp float;
in vec2 a;
uniform float T,A,shape; uniform vec3 pos; uniform vec4 rot; uniform vec2 size;
centroid out vec2 uv; centroid out vec3 N,P,Tu; centroid out float H;
mat2 R(float x){float c=cos(x),s=sin(x);return mat2(c,s,-s,c);}
vec3 S(vec2 q){
  vec3 p;
  if(shape<.5){                       // flowing sheet
    float x=(q.x-.5)*size.x, z=(q.y-.5)*size.y, t=T;
    float w=sin(z*1.1+t*.23)+.6*sin(x*.7-t*.17);
    float h=.46*sin(x*1.05+z*.7+w*.7+t*.32)+.22*sin(x*2.1-z*1.5+w*1.3+t*.45)
           +.10*sin(x*4.3+z*2.2+w*2.+t*.6)+.045*sin(x*8.+z*5.+w*3.-t*.5);
    p=vec3(x+.12*sin(z*2.+t*.3),h*rot.w,z);
  } else if(shape<1.5){               // hanging pleated saree
    float v=q.y,u=q.x, e=smoothstep(0.,1.,v);
    float wd=mix(.34,1.5,pow(e,.72))*size.x, cx=mix(-.34,.06,e)*size.x;
    float ph=u*6.2831*5.+.9*sin(u*7.)+.25*sin(v*3.+T*.6);
    float am=mix(.12,.085,e);
    p=vec3(cx+(u-.5)*wd+.6*am*cos(ph), 1.45-2.62*v*size.y+.34*u*e-.10*sin(u*3.1416)*e+.025*sin(ph)*e,
      am*sin(ph)+.09*sin(u*5.+T*.7+v*2.)*e+.05*sin(v*5.-T*.9+u*3.)*e);
    p.x+=.03*sin(T*.5+v*2.)*e;
  } else if(shape<2.5){               // swirled swatch
    vec2 c=(q-.5)*vec2(5.8,5.4)-vec2(.18,-.1); float r=length(c),th=atan(c.y,c.x);
    float g=exp(-r*1.25);
    float z=.30*g*smoothstep(0.,.35,r)*sin(th*5.+r*4.2+.25*sin(T*.5))+.05*sin(c.x*1.7+c.y*1.1+T*.3);
    c=R(1.5*exp(-r*1.5)+.35)*c*(1.-.35*exp(-r*2.));
    p=vec3(c+vec2(.18,-.1),z);
  } else {                            // soft folded throw
    vec2 c=(q-.5)*vec2(4.4,4.8); c=R(-.55)*c;
    float k=c.x*1.5+.5*sin(c.y*.9+T*.25);
    float z=.24*sin(k*1.7)+.09*sin(k*3.9+c.y*.8+T*.2)+.04*sin(c.y*3.+k);
    p=vec3(c.x+.16*cos(k*1.7),c.y,z);
  }
  p.yz=R(rot.x)*p.yz; p.xz=R(rot.y)*p.xz; p.xy=R(rot.z)*p.xy;
  return p+pos;
}
void main(){
  uv=a; float e=.0025; vec3 p=S(a),du=S(a+vec2(e,0))-p,dv=S(a+vec2(0,e))-p;
  N=normalize(cross(du,dv)); Tu=normalize(du); P=p; H=p.z-pos.z;
  float d=3.6-p.z; gl_Position=vec4(p.x*2.7/A,p.y*2.7,(d-2.)*.6,d);
}`;
const FS = `#version 300 es
precision highp float;
centroid in vec2 uv; centroid in vec3 N,P,Tu; centroid in float H; out vec4 o;
uniform vec3 body,edge,zari; uniform float pat,bw,pl,sheen,shot,shape,zon,fringe,fade; uniform vec2 dim;
#define PI 3.14159265
float aa(float d){float w=fwidth(d)*.8+1e-5;return 1.-smoothstep(-w,w,d);}
float ln(float x,float w){return aa(abs(x)-w);}
float tri(float x){return abs(fract(x)-.5)*2.;}
float fine(float f){return 1.-smoothstep(.25,.7,f);}
float flower(vec2 q,float s,float n){float r=length(q)/s,t=atan(q.y,q.x);float f=r-(.68+.32*cos(t*n));return aa(f)*(1.-aa(abs(r-.34)-.07));}
float mango(vec2 q,float s){q/=s;q.x+=.42*q.y*q.y*sign(q.y+.2)-.05;float w=.62-.42*smoothstep(-.7,1.,q.y);
  float r=length(vec2(q.x/w,q.y*.98));float a=aa(abs(r-.88)-.10),b=aa(r-.5);
  return max(a,b*(1.-aa(length(q-vec2(0,-.18))-.13)));}
float leafrow(vec2 q){float s=sin(q.x*PI*2.)*.22;float l=ln(q.y-s,.045);vec2 g=vec2(fract(q.x*2.)-.5,q.y+(mod(floor(q.x*2.),2.)*2.-1.)*.12);
  return max(l,flower(g*vec2(.5,1.),.17,5.));}
vec2 cell(vec2 q,out vec2 id){id.y=floor(q.y);q.x+=mod(id.y,2.)*.5;id.x=floor(q.x);return fract(q)-.5;}
// returns: x = zari mask, y = second colour mask, z = shade offset
vec3 field(vec2 q){
  vec2 id,c; vec3 r=vec3(0);
  if(pat<.5) return r;
  if(pat<1.5){c=cell(q*vec2(7.,7.),id);r.x=flower(c,.2,6.);}                       // butti
  else if(pat<2.5){vec2 d=q*vec2(6.,4.4);c=cell(d,id);                            // jaal brocade
    float l=abs(tri(d.x+d.y*.5+.0)-.5+.12*sin(d.y*PI*2.));
    float g=abs(abs(c.x)*1.+abs(c.y)-.5+.05*cos(c.x*PI*4.));
    r.x=max(aa(g-.035),flower(c,.29,8.));r.x=max(r.x,mango(vec2(c.x,c.y)*1.,.0001+.0)*.0);}
  else if(pat<3.5){vec2 k=q*8.;float x=aa(tri(k.x)-.5),y=aa(tri(k.y)-.5);r.y=(x+y)*.5;     // checks
    r.x=max(ln(tri(k.x)-.02,.05),ln(tri(k.y)-.02,.05))*zon;}
  else if(pat<4.5){r.y=aa(tri(q.x*15.)-.42);}                                      // stripes
  else if(pat<5.5){float k=q.x*16.;float s=mod(floor(k),2.)*2.-1.;                 // herringbone
    float f=fwidth(q.y*46.+s*fract(k)*3.);r.y=mix(.5,aa(tri(q.y*46.+s*(fract(k)-.5)*3.)-.5),fine(f));}
  else if(pat<6.5){c=cell(q*vec2(5.,4.4),id);c.x*=mod(id.x+id.y,2.)<1.?1.:-1.;r.x=mango(c,.33);}   // mango
  else if(pat<7.5){vec2 d=q*9.;c=cell(d,id);float R=length(c);                     // bandhani
    float t=atan(c.y,c.x);r.y=aa(abs(R-.32)-.06)*aa(tri(t/PI*6.)-.62);r.y=max(r.y,aa(R-.075));
    vec2 e=fract(d*2.+.25)-.5;r.y=max(r.y,aa(length(e)-.07)*.0);}
  else if(pat<8.5){vec2 d=q*vec2(5.,4.);c=cell(d,id);                               // ikat
    float j=.035*sin(q.y*190.)+.025*sin(q.x*330.+q.y*80.);
    float g=abs(c.x)+abs(c.y)+j;r.y=max(smoothstep(.04,-.04,abs(g-.36)-.055),smoothstep(.05,-.05,g-.16));
    r.x=0.;}
  else if(pat<9.5){r.y=ln(tri(q.x*13.),.035)*.85;}                                  // pinstripe
  else if(pat<10.5){vec2 k=q*22.;vec2 f=fract(k),i=floor(k);                       // houndstooth
    bool X=mod(i.x,2.)<1.,Y=mod(i.y,2.)<1.;float tw=step(.5,fract((k.x+k.y)*1.));
    r.y=X&&Y?1.:(X||Y?tw:0.);r.y=mix(r.y,.5,1.-fine(fwidth(k.x)));}
  else if(pat<11.5){vec2 d=q*5.;vec2 g=vec2(d.x+d.y,d.x-d.y);float e=min(tri(g.x),tri(g.y)); // quilt
    r.z=smoothstep(0.,.55,e)*.9-.75*smoothstep(.10,0.,e);r.x=0.;}
  else if(pat<12.5){float k=q.x*7.;float m=tri(k);r.y=max(aa(m-.34),ln(m-.55,.05)); // wide band stripe
    r.x=ln(m-.42,.035);}
  else {vec2 k=q*5.;float a=tri(k.x),b=tri(k.y);                                    // glen check
    float s=aa(tri(q.x*60.)-.5),u=aa(tri(q.y*60.)-.5);float f=fine(fwidth(q.x*60.));
    float gx=step(a,.5),gy=step(b,.5);r.y=mix(.35*(gx+gy),mix(.0,1.,s*gx*.5+u*gy*.5),f);r.x=0.;
    r.z=-.25*max(ln(a-.03,.03),ln(b-.03,.03));}
  return r;
}
vec3 border(float d,float y){ // d 0..1 across border, y along it
  float r=0.;
  r=max(r,aa(d-.07));r=max(r,ln(d-.14,.018));r=max(r,ln(d-.70,.02));r=max(r,ln(d-.76,.012));
  float s=.5;vec2 q=vec2(fract(y*4.)-.5,(d-.42)*1.05);q.x*=1.25;
  r=max(r,mango(vec2(q.x,q.y),.27));
  r=max(r,flower(vec2((fract(y*4.+.5)-.5)*1.25,d-.42),.085,5.));
  r=max(r,aa(d-1.+.2*tri(y*12.))*aa(.78-d));
  return vec3(r,1.,0.);
}
vec3 pallu(float k,float x){ // k 0..1 down the end panel
  float r=0.;
  float b=k*5.;float i=floor(b),f=fract(b);
  r=max(r,ln(min(f,1.-f),.035));
  if(i==0.)r=max(r,aa(tri(x*14.)-f*1.05));
  else if(i==1.)r=max(r,leafrow(vec2(x*5.,(f-.5)*1.)));
  else if(i<4.){float g=(k*5.-2.)/2.;r*=(i==2.&&f<.5)||(i==3.&&f>.5)?1.:0.;
    vec2 q=vec2((fract(x*6.)-.5)*1.1,.5-g);r=max(r,mango(q,.4));
    r=max(r,flower(vec2((fract(x*6.+.5)-.5)*1.1,g-.5),.11,6.));}
  else r=max(r,aa(tri(x*30.)-.55)*step(.2,f)*step(f,.8));
  return vec3(r,1.,0.);
}
void main(){
  vec2 q=uv*dim; vec3 m=field(q);
  float d=min(uv.x,1.-uv.x)*dim.x, k=(uv.y-(1.-pl))/max(pl,1e-4);
  if(shape<.5)d=min(uv.y,1.-uv.y)*dim.y;
  float inb=0.;
  if(pl>0.&&k>0.){m=pallu(k,q.x);inb=1.;}
  if(bw>0.&&d<bw){m=border(d/bw,shape<.5?q.x:q.y);inb=1.;}
  if(fringe>0.&&uv.y>.955){float t=tri(uv.x*70.);if(t>.55)discard;}
  if(inb>.5)m.x*=step(.01,zon);
  vec3 n=normalize(N); vec3 V=normalize(vec3(0,0,3.6)-P); if(dot(n,V)<0.)n=-n;
  vec2 g=q*vec2(260.,260.); float wf=fine(max(fwidth(g.x),fwidth(g.y)));
  float weave=(sin(g.x*PI)*sin(g.y*PI))*wf; n=normalize(n+Tu*weave*.10);
  float slub=.5+.5*sin(q.y*410.+4.*sin(q.x*9.)); 
  vec3 L=normalize(vec3(-.55,.75,.8)),L2=normalize(vec3(.8,.1,.45)),h=normalize(L+V),h2=normalize(L2+V);
  float nl=dot(n,L),df=clamp(nl*.62+.38,0.,1.);df*=df*.55+.45;
  float th=dot(Tu,h),an=pow(max(0.,1.-th*th),18.)*smoothstep(-.1,.6,nl);
  float sp=pow(max(0.,dot(n,h)),22.),sp2=pow(max(0.,dot(n,h2)),12.);
  float fr=pow(1.-max(0.,dot(n,V)),2.2);
  vec3 c=body*body; vec3 e=edge*edge;
  c=mix(c,mix(c,e,.55),shot*fr*1.6);
  c=mix(c,e,clamp(m.y,0.,1.)); c*=1.+m.z*.55+weave*.10;
  float zm=clamp(m.x,0.,1.); vec3 z=zari*zari;
  float ao=smoothstep(-.34,.16,H)*.55+.45; if(shape<.5)ao=1.;
  vec3 col=c*(df*1.45+.16)*ao;
  vec3 si=mix(vec3(1.),c/(max(c.r,max(c.g,c.b))+.05),.62);
  col+=si*sheen*(sp*.42+an*.16+sp2*.15)*ao*(.25+.75*max(c.r,max(c.g,c.b)));
  vec3 zc=z*(.24+df*.95)*ao+z*1.25*(sp+.35*sp2+.25*an)*ao; zc*=.86+.14*slub*wf;
  col=mix(col,zc,zm);
  col+=c*fr*.18*sheen;
  col=col/(1.+.22*col); 
  float al=1.; if(fade>0.){al=smoothstep(0.,.02,uv.x)*smoothstep(1.,.98,uv.x);}
  o=vec4(sqrt(max(col,0.))*al,al);
}`;
const NAMES=['T','A','shape','pos','rot','size','body','edge','zari','pat','bw','pl','sheen','shot','zon','fringe','fade','dim'];
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const PAT={plain:0,butti:1,jaal:2,check:3,stripe:4,herringbone:5,mango:6,bandhani:7,ikat:8,pinstripe:9,houndstooth:10,quilt:11,band:12,glen:13};
const SHAPE={flow:0,drape:1,swirl:2,throw:3};
const ZARI={gold:'#e8bf62',silver:'#dfe3e8',copper:'#d98a5b',none:'#000000'};
function make(canvas,nx=200,ny=150){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
  if(!gl)return null;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
  const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  gl.useProgram(p);const U={};for(const n of NAMES)U[n]=gl.getUniformLocation(p,n);
  const v=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint32Array(nx*ny*6);let k=0;
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){v[k++]=i/nx;v[k++]=j/ny}
  k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;ix.set([a,b,a+1,a+1,b,b+1],k);k+=6}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const col=c=>typeof c==='string'?hex(c):c;
  return {
    size(w,h){if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}},
    clear(){gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)},
    layer(){gl.clear(gl.DEPTH_BUFFER_BIT)},
    draw(s,t){
      const shape=SHAPE[s.shape]??1,zon=s.zari==='none'?0:1;
      const dim=s.dim||(shape===1?[1,1.6]:shape===0?[3,1.4]:shape===2?[2.62,2.46]:[1.9,2.1]);
      gl.uniform1f(U.T,t);gl.uniform1f(U.A,canvas.width/canvas.height);gl.uniform1f(U.shape,shape);
      gl.uniform3fv(U.pos,s.pos||[0,0,0]);gl.uniform4fv(U.rot,s.rot||[0,0,0,1]);gl.uniform2fv(U.size,s.size||[1,1]);
      gl.uniform3fv(U.body,col(s.body));gl.uniform3fv(U.edge,col(s.edge||s.body));gl.uniform3fv(U.zari,hex(ZARI[s.zari]||ZARI.gold));
      gl.uniform1f(U.pat,PAT[s.pat]||0);gl.uniform1f(U.bw,s.bw||0);gl.uniform1f(U.pl,s.pl||0);gl.uniform1f(U.sheen,s.sheen??1);
      gl.uniform1f(U.shot,s.shot||0);gl.uniform1f(U.zon,zon);gl.uniform1f(U.fringe,s.fringe||0);gl.uniform1f(U.fade,s.fade||0);gl.uniform2fv(U.dim,dim);
      gl.drawElements(gl.TRIANGLES,ix.length,gl.UNSIGNED_INT,0);
    }};
}
return {make,hex,ZARI,PAT};
})();
