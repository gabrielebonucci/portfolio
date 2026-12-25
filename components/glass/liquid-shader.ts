export const VERTEX = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`

// A wall of square tiles. Each one turns in 3D around its own axis and carries on its faces:
// blue (light sections), night (dark sections), or white with blue letters (under the pointer).
// Lengths are in "screen heights", y goes down like in CSS.
export const FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uRes;uniform float uTime,uScroll,uHasText,uReveal,uDark,uCell,uWave,uEnd;
uniform vec3 uPoint[3];uniform sampler2D uText;
out vec4 color;
const float PI=3.14159265;

float hash(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}

// Simplex noise (Ashima Arts, MIT), used only for the grain
vec3 permute(vec3 x){return mod(((x*34.)+1.)*x,289.);}
float snoise(vec2 v){
  const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);
  vec2 i=floor(v+dot(v,C.yy)),x0=v-i+dot(i,C.xx),i1=x0.x>x0.y?vec2(1.,0.):vec2(0.,1.);
  vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod(i,289.);
  vec3 q=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));
  vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m*=m;m*=m;
  vec3 x=2.*fract(q*C.www)-1.,h=abs(x)-.5,a0=x-floor(x+.5);
  m*=1.79284291400159-.85373472095314*(a0*a0+h*h);
  return 130.*dot(m,vec3(a0.x*x0.x+h.x*x0.y,a0.yz*x12.xz+h.yz*x12.yw));
}

// Two grainy lights in opposite corners, after the "corners" shape of Paper Shaders' Grain Gradient (Apache-2.0)
vec3 grain(vec2 p){
  float w=uRes.x/uRes.y,t=.1*(uTime+7.);
  vec2 s=vec2(p.x-w*.5,.5-p.y)/min(w,1.)*.6,o=vec2(.5);
  vec2 move=vec2(.1+.1*sin(3.*t),.2-.1*sin(5.25*t));
  vec2 a=smoothstep(vec2(0.),o,s+move),b=smoothstep(vec2(0.),o,1.-s);
  float v=1.-a.x*a.y*b.x*b.y;
  s=-s;move.y=.2-.1*cos(5.25*t);
  a=smoothstep(vec2(0.),o,s+move);b=smoothstep(vec2(0.),o,1.-s);
  v=1.-smoothstep(0.,1.,v-a.x*a.y*b.x*b.y);
  vec2 g=p*uRes.y*.7;
  float n=snoise(g*.5);
  v+=.23*(n*snoise(g*.2)+.15)+.8*max(0.,.75*n-.4);
  v=clamp(v-.166,0.,1.);
  vec3 c=mix(vec3(.043,.059,.333),vec3(.150,.205,.965),smoothstep(.15,.85,clamp(v*2.,0.,1.)));
  c=mix(c,vec3(.290,.390,1.),smoothstep(.15,.85,clamp(v*2.-1.,0.,1.)));
  return mix(vec3(.027,.039,.200),c,smoothstep(0.,.7,clamp(v*3.,0.,1.)));
}

// Moving light under water: a few folded sine waves, no textures
vec3 field(vec2 p,float dark){
  vec2 q=p*1.25+vec2(0.,uScroll*.55);
  float t=uTime*.11;
  for(float i=1.;i<5.;i++){
    q.x+=.62/i*sin(i*1.55*q.y+t*1.3+i*1.9);
    q.y+=.55/i*cos(i*1.35*q.x-t+i*.7);
  }
  float a=.5+.5*sin(q.x*1.5+q.y*.7);
  float b=.5+.5*sin(q.y*1.9-q.x*.6+1.3);
  vec3 night=vec3(.028,.040,.215),blue=vec3(.150,.205,.965),sky=vec3(.225,.400,1.);
  vec3 c=mix(night,blue,smoothstep(.02,.72,a));
  c=mix(c,sky,smoothstep(.62,1.,b)*smoothstep(.35,.95,a)*.62);
  c*=.80+.26*smoothstep(0.,1.,b);
  // The first screen gets the grain; further down the calm water comes back
  float top=uHasText*(1.-smoothstep(.25,.8,uScroll));
  if(top>0.)c=mix(c,grain(p),top);
  return mix(c,mix(vec3(.018,.026,.130),c,.30),dark);
}

float words(vec2 p){
  if(uHasText<.5)return 0.;
  p.y+=uScroll;
  if(p.y<0.||p.y>1.)return 0.;
  return texture(uText,vec2(p.x/(uRes.x/uRes.y),p.y)).a;
}

void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uRes.y;
  float w=uRes.x/uRes.y;
  // The wall is centred, so the tiles are cut the same way on both sides
  vec2 o=vec2(mod(w,uCell)*.5,0.);
  vec2 id=floor((p-o)/uCell),f=(p-o)/uCell-id-.5,mid=(id+.5)*uCell+o;
  float h=hash(id),along=(mid.x/w*.72+mid.y*.42);

  // How far each tile has turned: 0 = front, 1 = the other side
  float tone=smoothstep(0.,1.,clamp((uDark*1.75-along-h*.16)/.42,0.,1.));
  float turn=0.;
  for(int i=0;i<3;i++){
    vec3 b=uPoint[i];
    if(b.z>.004)turn=max(turn,1.-smoothstep(b.z*.62,b.z*1.06,length(mid-b.xy)+(h-.5)*.05));
  }
  // White tiles only behind the title: the text below it stays on blue
  turn*=1.-smoothstep(uEnd-.03,uEnd+.01,mid.y+uScroll);
  // A wave that crosses the wall now and then: each tile makes a full turn and lands on the same side
  float ride=clamp((uWave*1.75-along-h*.16)/.34,0.,1.);
  float spin=ride*ride*(3.-2.*ride);
  // Entrance: the wall opens and the title is on the other side
  float open=smoothstep(0.,1.,clamp((uReveal*1.7-along-h*.14)/.5,0.,1.));

  float a=PI*(tone+turn+(1.-open)+2.*spin);
  float s=sin(a),k=cos(a);
  float moving=abs(s);
  float side=k<0.?-1.:1.;
  vec3 c;
  if(moving<.012){
    vec2 at=p;
    bool white=turn>.5;
    float ink=open>.5?words(at):0.;
    c=white?mix(vec3(.965,.972,1.),vec3(.150,.205,.965),ink):mix(field(at,step(.5,tone)),vec3(1.),ink);
    // The turned tiles stay a little apart, so they read as pieces
    vec2 g=abs(f);
    float px=1./(uCell*uRes.y);
    if(white)c*=1.-.13*smoothstep(.5-2.2*px,.5-.4*px,max(g.x,g.y));
  }else{
    // Perspective of a square turning around its vertical axis
    float X=f.x/(k-f.x*s*.85),z=1.+X*s*.85,Y=f.y*z;
    vec2 q=vec2(X,Y);
    vec2 e=abs(q)-.5+.06;
    float d=length(max(e,0.))+min(max(e.x,e.y),0.)-.06;
    if(z<=0.||abs(k)<.004)d=1.;
    float px=1.4/(uCell*uRes.y);
    // Behind the tile: the dark gap
    vec3 gap=mix(vec3(.030,.040,.235),vec3(.010,.014,.075),max(uDark,.25));
    gap*=.75+.5*clamp(.5-f.y,0.,1.);
    vec2 at=mid+vec2(q.x*side,q.y)*uCell;
    bool white=turn>.5;
    float ink=open>.5?words(at):0.;
    vec3 face=white?mix(vec3(.965,.972,1.),vec3(.150,.205,.965),ink):mix(field(at,step(.5,tone)),vec3(1.),ink);
    if(open<=.5)face=vec3(.10,.14,.72);
    // Light: a flash runs over the face while it turns, the far edge gets darker
    face*=1.-.42*moving*(.55+.45*q.x*side);
    face+=vec3(.62,.72,1.)*pow(max(0.,1.-abs(q.x*side*.9+q.y*.5+cos(a)*.8)),7.)*moving*.85;
    // Glass border
    float edge=smoothstep(-.055,-.004,d);
    face+=vec3(.55,.68,1.)*edge*moving*.45;
    c=mix(face,gap,smoothstep(-px,px,d));
  }
  // A touch of noise so the gradients never show bands
  c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
  color=vec4(c,1.);
}`
