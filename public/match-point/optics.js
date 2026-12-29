// Intersezioni in metri nello stesso sistema di riferimento di flight.js.
// L'ottica è decentrata per tenere il soggetto distante dai testi.
export const vertex = `#version 300 es
out vec2 screen;
void main() {
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  screen=vec2(p.x,1.-p.y);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;

export const common = `#version 300 es
precision highp float;
in vec2 screen;
out vec4 result;
uniform sampler2D stands, dirt, wool;
uniform vec3 eye, ball;
uniform mat3 camera;
uniform vec4 focus; // centro immagine della palla, raggio e distanza
uniform vec4 shot;  // azimut, elevazione, avanzamento, secondi
uniform vec2 size;
uniform vec3 spin;  // angolo di rotazione e compressione alle collisioni
uniform vec4 print1, print2;
const float F = 1.36;
const float PI = 3.14159265;
const float R = .0335;
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float grain(vec2 q){
  vec3 p=fract(vec3(q.xyx)*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
mat2 turn(float a){float c=cos(a),s=sin(a); return mat2(c,s,-s,c);}
float coverage(float d,float w){return 1.-smoothstep(-w,w,d);}
float gauss(vec2 x){return exp(-dot(x,x));}
`;

export const ground = `
// Il dettaglio fine sfuma fuori dal piano di fuoco, quello ampio resta visibile.
float lineDistance(vec2 p){
  p=abs(p);
  float sides=min(abs(p.x-4.115),abs(p.x-5.485))-.025;
  float lines=min(max(sides,p.y-11.885),max(abs(p.y-11.885)-.04,p.x-5.51));
  lines=min(lines,max(abs(p.y-6.4)-.025,p.x-4.14));
  lines=min(lines,max(p.x-.025,p.y-6.4));
  return min(lines,max(p.x-.025,abs(p.y-11.80)-.08));
}
vec3 surfaceColor(vec2 pos,float depth,float slope){
  float footprint=max(1.,depth*1760./(F*size.y));
  float coc=min(5.,abs(1./depth-1./focus.w)*1.41);
  float lod=log2(footprint) + .73*coc;
  vec3 dust=textureLod(dirt, pos*1.98,lod).rgb;
  vec3 chips=textureLod(dirt, turn(.82)*pos*.58+.33, max(0.,lod-.75)).rgb;
  vec3 rake=textureLod(dirt,vec2(pos.x*.047,pos.y*.46)+.45, max(0.,lod-1.25)).rgb;
  float tint=textureLod(dirt,pos*.068,max(3.,.58*lod)).r;
  float intensity=clamp(1. + (tint-.72)*.81 + (rake.g-.28)*.60 + (chips.r-.71)*.32,.67,1.3);
  vec3 clay=(dust*.81+chips*.19)*vec3(.93,.88,.84)*intensity;
  float roll=sin(pos.x*1.6+pos.y*.68)*.045+sin(pos.x*3.2-pos.y*1.36)*.034;
  clay*=.975+roll;
  float depthBlur=depth*(.00075+.00059*coc)/max(slope,.19);
  float edge=lineDistance(pos)+(dust.r-.68)*.006;
  float white=coverage(edge,depthBlur);
  vec3 chalk=vec3(.91,.855,.769)*(.79+.26*dust.r+.15*(chips.r-.61));
  clay=mix(clay,chalk,white*(1.-.33*smoothstep(.04,.26,depthBlur)));
  float light= .65+.36*gauss((pos-vec2(-1.,1.))*vec2(.17,.072))
               +.14*gauss((pos-vec2(4.,-7.))*.19);
  float h=max(0.,ball.y-R);
  vec2 off=pos-ball.xz;
  float shadow=gauss(off/(.031+.15*h))*exp(-h*17.);
  shadow+=.69*gauss((off+vec2(.76,.45)*ball.y)/(.047+.26*h))*exp(-h*4.);
  shadow+=.5*gauss((off-vec2(.6,.64)*ball.y)/(.044+.24*h))*exp(-h*5.);
  clay*=light*(1.-min(.86,shadow));
  clay*=1.-.15*exp(-abs(pos.y)*1.8);
  clay*=1.-.29*gauss((pos-print1.xy)/vec2(.036,.064))*print1.z;
  clay*=1.-.29*gauss((pos-print2.xy)/vec2(.036,.064))*print2.z;
  float gleam=pow(1.-slope,4.)*(.25+sat((dust.g-.24)*2.));
  clay+=vec3(.15,.102,.069)*gleam;
  return mix(clay,vec3(.11,.105,.114),.38*smoothstep(3.,16.,depth));
}

// Rete con freccia centrale, maglie annodate, fascia e nastro centrale.
vec3 tennisNet(vec3 sky,vec3 dir,float depth){
  if(abs(dir.z)<.00001) return sky;
  float t=-eye.z/dir.z;
  if(t<=0.||t>depth) return sky;
  vec2 q=eye.xy+t*dir.xy;
  float top=.914+.156*sq(q.x/6.4);
  float y=top-q.y;
  if(abs(q.x)>6.49||y<-.1||q.y<0.)return sky;
  float blur=t*(.83/size.y+min(.005,.00091*abs(1./t-1./focus.w)));
  float pole=coverage(abs(abs(q.x)-6.4)-.041,blur)*smoothstep(-.075,-.04,y);
  vec2 holes=abs(fract(vec2(q.x,y/top)*vec2(23.44,22.)+.5)-.5);
  float thread=min(holes.x,holes.y);
  float netWidth= .00145 + .0012*(1.-smoothstep(.02,.09,max(holes.x,holes.y)));
  float visibility=min(1.,netWidth/max(.0001,blur)+.09);
  float mesh=coverage(thread*.043-netWidth,blur)*visibility*step(0.,y);
  float tape=coverage(abs(y-.028)-.028,blur);
  float band=coverage(abs(q.x)-.026,blur)*step(0.,y);
  vec3 net=mix(sky,vec3(.034,.042,.054),mesh);
  float seam=coverage(abs(y-.046)-.001,blur);
  vec3 canvas=vec3(.895,.883,.84)*(.96-.27*seam-.20*smoothstep(.022,.055,y));
  net=mix(net,canvas,max(tape,band));
  return mix(net,vec3(.02,.048,.045)+.21*exp(-sq((abs(q.x)-6.421)*150.)),pole);
}

vec3 arena(vec3 dir,float aspect){
  float base=focus.y-F*tan(shot.y)+min(.18,F*eye.y/14.);
  float plane=max(.51,base-.014);
  float pan=smoothstep(.03,.51,shot.z);
  float uvX=(screen.x-focus.x)*mix(1.0,.95,pan)+.5-(shot.x+.13)*.65;
  // Raccordo tra le tribune sull'asse centrale dei proiettori.
  uvX=(.078*pan)+(1.-.156*pan)*(1.-abs(mod(uvX,2.)-1.));
  float uvY=.826+(screen.y-base)*.826/plane;
  if(aspect<=1.) uvY=.826+(screen.y-base)*2.65;
  float depth=eye.y/max(.0001,-dir.y);
  uvY+=.016*pan*(1.-smoothstep(.0,.075,min(uvX,1.-uvX)))*(1.-smoothstep(.25,.68,uvY));
  float transition=smoothstep(base-.015,base+.016,screen.y);
  vec3 scene=vec3(0.);
  if(transition<1.){
    vec2 uv=vec2(uvX,clamp(uvY,.013,.82));
    float blur=clamp(1.75+.32/focus.w+.50*(1.-aspect),1.95,4.0);
    vec3 stadium=textureLod(stands,uv,blur).rgb;
    float luminance=dot(stadium,vec3(.21,.72,.07));
    stadium*=.49+.76*smoothstep(.28,.92,luminance);
    stadium*=mix(vec3(.64,.74,.92),vec3(1.),smoothstep(.13,.5,luminance));
    stadium+=vec3(.005,.013,.024);
    scene=mix(vec3(.019,.033,.055),stadium,smoothstep(-.30,.064,uvY));
  }
  if(transition>0.){
    vec2 pos=eye.xz+depth*dir.xz;
    vec3 clay=surfaceColor(pos,depth,sat(-normalize(dir).y));
    float ambient=smoothstep(base,base+.14,screen.y);
    clay*=mix(.67,1.,ambient);
    scene=mix(scene,clay,transition);
  }
  return tennisNet(scene,dir,depth);
}
`;

// L'equazione implicita della cucitura viene valutata in coordinate locali.
// Il gradiente sulla sfera fornisce lo spessore anche quando il solco è di taglio.
export const felt = `
vec3 local(vec3 n){
  n.yz=turn(-shot.y)*n.yz;
  n.xz=turn(-shot.x-.13)*n.xz;
  n.yz=turn(-spin.x-1.86)*n.yz;
  n.xy=turn(-.44)*n.xy;
  n.yz=turn(.48)*n.yz;
  n.xz=turn(-.85)*n.xz;
  return n;
}
vec3 world(vec3 n){
  n.xz=turn(.85)*n.xz;
  n.yz=turn(-.48)*n.yz;
  n.xy=turn(.44)*n.xy;
  n.yz=turn(spin.x+1.86)*n.yz;
  n.xz=turn(shot.x+.13)*n.xz;
  n.yz=turn(shot.y)*n.yz;
  return n;
}
vec3 feltMap(vec3 v,float level){
  vec3 weight=pow(abs(v),vec3(4.));
  weight/=dot(weight,vec3(1.));
  return textureLod(wool,v.yz*.53+.5,level).rgb*weight.x
       + textureLod(wool,v.zx*.53+.5,level).rgb*weight.y
       + textureLod(wool,v.xy*.53+.5,level).rgb*weight.z;
}
vec3 tennisBall(vec3 scene, vec2 q){
  float squash=spin.z;
  q.y+=squash*.135;
  q/=vec2(1.+.066*spin.y+.077*squash,1.+.061*spin.y-.135*squash);
  float rad=length(q);
  if(rad>1.072)return scene;
  float px=1./(focus.z*size.y);
  float a=atan(q.y,q.x);
  float fuzz=textureLod(wool,vec2(a*.78+shot.x*.3,rad*.58+spin.x*.01),.9).g;
  float edge=1.+(fuzz-.82)*.042;
  float feather=coverage(rad-edge,max(.006,px));
  float z=sqrt(max(.0,1.-dot(q,q)));
  float ratio=R/focus.w;
  vec3 normal=normalize(vec3(q*(1.-ratio*z),z+ratio*(1.-z*z)));
  vec3 v=local(normal);
  float lod=clamp(log2(401.*px)-.42,0.,3.9);
  vec3 tex=feltMap(v,lod);
  vec3 fiber=feltMap(vec3(v.z,-v.x,v.y)*1.62,lod+.7);
  float brightness=(tex.r-.79)*.87+(tex.g-.855)*1.35+(fiber.r-.79)*.47;
  float seam=v.x*v.y-.09821*v.z-.16315*v.z*v.z*v.z;
  vec3 grad=vec3(v.y,v.x,-.09821-.48945*v.z*v.z);
  grad-=v*dot(grad,v);
  float dist=abs(seam)/max(.04,length(grad));
  dist+=(fiber.r-.8)*.04+(tex.g-.85)*.026;
  float rubber=coverage(dist-.047,max(.0045,px*.62));
  float recess=exp(-sq((dist-.053)/.018));
  float bevel=sign(seam)*recess;
  float detail=grain(gl_FragCoord.xy)-.5;
  vec3 woolNormal=normalize(normal+vec3(brightness,detail*.12,-brightness)*.29
                              -.32*world(normalize(grad))*bevel);
  vec3 key=normalize(vec3(-.62,.92,.34));
  vec3 back=normalize(vec3(.89,.41,-.24));
  vec3 n=woolNormal;
  float sun=pow(sat(.12+.88*dot(n,key)),.78);
  float rim=pow(sat(dot(normal,back)),1.6);
  float border=pow(1.-z,2.1);
  float light=.33+.694*sun+.337*rim;
  light*=1.-.09*spin.y;
  vec3 base=mix(vec3(.806,.904,.046),tex,.59);
  base+=vec3(.11,.087,.13)*brightness;
  base*=1.+.34*brightness;
  base=mix(base,vec3(.94,.91,.799)*(1.+brightness*.24),rubber);
  vec3 col=base*light*(1.-recess*.29);
  col+=vec3(.22,.123,.039)*pow(sat(-n.y),3.)*(.75+.25*sun);
  col+=vec3(.069,.083,.069)*sun;
  col+=vec3(.24,.25,.226)*rim;
  col+=vec3(.79,.81,.62)*border*max(.20,.36+.26*n.y+.36*rim);
  col+=vec3(.042,.043,.037)*detail*(1.-rubber*.56);
  float occlusion=exp(-max(0.,ball.y/R-1.)*1.25)*smoothstep(.66,1.,-normal.y);
  col*=1.-.72*occlusion;
  float strand=grain(vec2(floor((a+sin(rad*21.)*.015)*1049.),floor(rad*52.)));
  float fray=coverage(rad-(.998+.04*strand*strand),.004)*strand;
  vec3 hairs=col+vec3(.125,.133,.035)*(1.+normal.y);
  vec3 outColor=mix(scene,hairs,fray*.88);
  return mix(outColor,col,feather);
}
`;

export const composite = `
void main(){
  float aspect=size.x/size.y;
  vec2 view=(screen-focus.xy)*vec2(aspect,-1.);
  vec3 ray=camera*vec3(view/F,-1.);
  vec3 col=arena(ray,aspect);
  col=racket(col,ray);
  col=tennisBall(col,view/focus.z);
  float vignette=dot(screen-.5,screen-.5);
  col*=1.-.84*vignette;
  col+=vec3(.004,.008,.014);
  col+=.014*(grain(gl_FragCoord.xy)-.5);
  result=vec4(col,1.);
}
`;
