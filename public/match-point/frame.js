// Sezione bombata del telaio sul piano tangente dell'ovale. Spessore,
// normali, vernice e riflessi dipendono dall'inclinazione rispetto alla lente.
export const frame = `
uniform vec4 head;
uniform vec2 grip;
vec3 localRacket(vec3 v){
  v.xz=turn(head.w)*v.xz;
  v.xy=turn(grip.x)*v.xy;
  return v;
}

vec3 strings(vec3 scene, vec2 q, float blur, float edge) {
  vec2 stepSize=vec2(.0149,.01625);
  vec2 cells=q/stepSize+vec2(.5,0.);
  vec2 delta=(fract(cells+.5)-.5)*stepSize;
  float parity=mod(dot(floor(cells+.5),vec2(1.)),2.);
  if(abs(q.x)>.118)delta.x=.05;
  if(abs(q.y)>.15)delta.y=.05;
  bool mainStr=abs(delta.x)<abs(delta.y);
  if(max(abs(delta.x),abs(delta.y))<.00076)mainStr=parity<.5;
  float d=mainStr ? delta.x : delta.y;
  float width=.00063;
  float mask=coverage(abs(d)-width,blur)*min(1.,.00103/blur);
  float relief=clamp(d/width,-1.,1.);
  float key=mainStr?.44:.68;
  float variation=.5+.5*cos((mainStr ? cells.y+floor(cells.x+.5):cells.x+floor(cells.y+.5))*PI);
  float l=.397+key*sqrt(max(0.,1.-relief*relief))+.24*exp(-sq((relief+.5)*5.));
  l*=.87+.13*variation;
  l*=1.-.56*exp(-max(0.,-edge)*110.);
  l*=1.-.68*gauss(q/.043)*grip.y;
  vec3 nylon=vec3(.91,.855,.705)*l+vec3(.025,.037,.048);
  return mix(scene,nylon,mask);
}

vec3 racket(vec3 scene,vec3 dir) {
  if(shot.w>.036)return scene;
  vec3 v=localRacket(eye-head.xyz);
  vec3 d=localRacket(dir);
  if(d.z>=-.05)return scene;
  float depth=-v.z/d.z;
  if(depth<=0.)return scene;
  vec2 q=v.xy+depth*d.xy;
  vec2 radii=vec2(.137,.175);
  vec2 uv=q/radii;
  float rho=length(uv);
  vec2 n=normalize(uv/radii);
  float edge=(rho-1.)/max(.01,length(uv/radii)/max(rho,.001));
  float blur=depth*(.62/size.y + min(.0038,abs(1./focus.w-1./depth)*.00104));
  float normalSlope=dot(d.xy,n)/d.z;
  float halfWidth=sqrt(.0078*.0078+sq(normalSlope*.0125));
  float delta=abs(edge)-halfWidth;
  vec3 color=scene;
  if(edge<0.){
    float tension=sq(max(0.,1.-rho*rho));
    vec2 weave=q - d.xy/d.z * (.008*grip.y*tension);
    color=strings(color,weave,blur*.78,edge);
  }
  if(delta<blur*2.){
    float a=1./sq(.0125)+sq(normalSlope/.0078);
    float b=normalSlope*edge/sq(.0078);
    float c=sq(edge/.0078)-1.;
    float z=(sqrt(max(0.,b*b-a*c))-b)/a;
    float radial=edge+normalSlope*z;
    vec2 at=q+z*d.xy/d.z;
    vec3 surface=normalize(vec3(n*radial/sq(.0078),z/sq(.0125)));
    vec3 reflected=reflect(normalize(d),surface);
    vec3 light=normalize(localRacket(camera*vec3(-.72,.87,.41)));
    float ndl=sat(dot(surface,light));
    float spec=pow(sat(dot(reflected,light)),22.);
    float softbox=exp(-sq((reflected.y-.16)*11.))*sat(.5+reflected.z);
    float along=atan(at.y/radii.y,at.x/radii.x);
    float u=radial/.0078;
    float weave=sin(along*495.+u*28.)*sin(along*495.-u*28.);
    vec3 paint=vec3(.055,.078,.099)*(.68+.74*ndl+weave*.12);
    float side=coverage(abs(u+.72)-.093,.055);
    float badge=coverage(abs(along-2.14)-.48,.018)*coverage(abs(u+.03)-.44,.05);
    float pin=coverage(abs(u-.39)-.034,.055)*smoothstep(-.4,.8,at.y*8.);
    paint=mix(paint,vec3(.73,.86,.07)*(.62+.52*ndl),max(max(side,badge),pin));
    float stringEnd=abs(at.y)>.116 ? abs(fract(at.x/.0149)-.5) : abs(fract(at.y/.01625+.5)-.5);
    float hole=length(vec2(stringEnd*6.9,(u+.62)*4.3));
    float grommet=coverage(hole-.9,.24);
    paint=mix(paint,vec3(.017,.018,.022)+.14*exp(-sq((hole-.69)*7.)),grommet);
    vec3 reflection=textureLod(stands,vec2(.5+reflected.x*.5,.45-reflected.y*.42),3.8).rgb;
    float fresnel=pow(1.-sat(dot(-normalize(d),surface)),3.);
    vec3 coat=paint+(.15+.45*fresnel)*reflection;
    coat+=vec3(.84,.923,1.)*(.56*softbox+.85*spec+.175*ndl*ndl)*(1.-grommet);
    coat+=.19*vec3(.41,.19,.09)*max(0.,-reflected.y);
    color=mix(color,coat,coverage(delta,blur));
  }
  // Cuore a doppio stelo e manico.
  if(q.y<-.122 && edge>0.){
    float heart=abs(q.x)+.51*(-.126-q.y)-.088;
    float arms=abs(heart)-.008;
    float shaft=abs(q.x)-.014;
    float handle=max(shaft,max(q.y+.28,-q.y-.51));
    float rim=max(arms,max(q.y+.122,-q.y-.29));
    vec3 stem=vec3(.033,.044,.058)+.28*exp(-sq((heart+.003)*400.));
    if(handle<rim)stem=mix(vec3(.042,.07,.075),vec3(.72,.74,.71)*(.775+.18*cos(q.y*425.+q.x*51.)),step(.34,-q.y));
    color=mix(color,stem,coverage(min(rim,handle),blur));
  }
  return mix(color,scene,smoothstep(.011,.036,shot.w));
}
`;
