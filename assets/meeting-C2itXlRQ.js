import{j as U}from"./index-DtsTzzQ0.js";import{gameLibrary as P}from"./game-BiAaZxr6.js";import{m as G}from"./actors-D1BabgMR.js";import{M as y,J as A,o as C,E as B,i as D,G as V,j as X,k as R,l as Y}from"./three-Ddud0kz7.js";import"./preload-helper-DMGCcr4D.js";import"./GLTFLoader-DRNjMpVT.js";import"./lowerShoes-BG-LkQNY.js";import"./crest-BisTxZq_.js";const Z=`
 vec2 p=(vMapUv-vec2(.5,0.))*236.;
 vec4 paint;
 vec2 dx=dFdx(vMapUv), dy=dFdy(vMapUv);
 if(abs(p.x)<41. && p.y>14. && p.y<61.){
   float jaw=voice.x;
   float narrow=voice.y;
   float u=p.x/(.92-.23*narrow);
   float t=clamp(abs(u)/31.1,0.,1.);
   float f=1.-t*t;
   float mid=44.4+6.25*t*t+.53*u/31.1;
   float top=mid+3.2*f, bottom=mid-7.75*f*f;
   float smile=mid-(1.3+3.1*narrow+1.5*jaw)*t*t;
   float a=smile+2.7*jaw*f, b=smile-11.8*jaw*f*(1.+.3*t*t);
   float spread=smoothstep(0.,2.,a-b);
   float y=p.y;
   float remap=y>=smile?top+1.1+max(0.,y-a):bottom-.96+min(0.,y-b);
   // The upper teeth remain on their original curve and have a maximum
   // height, unlike the flexible mouth interior and lower lip.
   float bite=min(6.1,(a-b)*.55)*(1.-smoothstep(15.,25.,abs(u)));
   float teeth=smoothstep(.15,.46,jaw)*smoothstep(0.,.75,a-y)*smoothstep(0.,.62,bite-(a-y));
   if(teeth>0.)remap=top-(a-y);
   float blend=(1.-smoothstep(32.,40.,abs(p.x)))*smoothstep(14.,29.,y)*(1.-smoothstep(54.,61.,y));
   vec2 uv=vMapUv+blend*vec2(u-p.x,remap-y)/236.;
   paint=textureGrad(map,uv,dx,dy);
   float aa=clamp(118.*length(vec2(dx.y,dy.y)),.25,1.6);
   float room=max(b-y,y-a);
   float aperture=(1.-smoothstep(.38-aa,.72+aa,room))*(1.-smoothstep(29.9,31.7,abs(u)));
   vec3 inside=mix(vec3(.23,.041,.065),vec3(.085,.012,.028),spread);
   float tongue=1.-smoothstep(0.,.32*(a-b)+.01,y-b);
   inside=mix(inside,vec3(.69,.185,.194),tongue*spread);
   inside=mix(inside,paint.rgb,teeth);
   paint.rgb=mix(paint.rgb,inside,aperture);
 } else {
   paint=textureGrad(map,vMapUv,dx,dy);
 }
 diffuseColor*=paint;
`,I=`
 vec2 coord=vMapUv;
 float x=fract(coord.x*2.);
 float close=voice.z;
 float interior=(1.-smoothstep(.182,.322,abs(x-.46)))*(1.-smoothstep(.66,.79,coord.y));
 coord.x-=(coord.x<.5?-1.:1.)*voice.w*.042*interior;
 float lid=.355+.082*(1.-pow(abs(2.*x-1.),2.))+.04*x;
 coord.y=(coord.y-lid)/(1.-.88*close)+lid;
 vec4 ink=texture2D(map,coord);
 ink.a*=step(0.,coord.y)*step(coord.y,1.);
 ink.rgb=mix(ink.rgb,vec3(.05,.012,.034),smoothstep(.43,.9,close));
 diffuseColor*=ink;
`;function J(c,i,o,m,n){["Face","Eyes","Curls","jacket","Frame"].includes(i)&&(c.customProgramCacheKey=()=>"class14.teacher."+i,c.onBeforeCompile=e=>{e.uniforms.voice={value:o},e.uniforms.chest={value:m},e.uniforms.turn={value:n};const l=`uniform vec4 voice;
`;if(e.vertexShader=l+`uniform mat4 chest,turn;
`+e.vertexShader,e.fragmentShader=l+e.fragmentShader,i==="Face"){const s=`varying vec3 faceN; varying vec3 faceToEye; varying float bridge;
`;e.vertexShader=s+e.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float influence=(1.-smoothstep(25.,53.,position.y))*smoothstep(5.,74.,position.z);
       transformed.y-=7.4*voice.x*influence;
       transformed.z-=1.35*voice.x*influence;
       faceN=normalize(normalMatrix*normal);
       faceToEye=-(modelViewMatrix*vec4(transformed,1.)).xyz;
       bridge=(1.-smoothstep(6.,13.,abs(position.x)))*smoothstep(61.,68.,position.y)*
          (1.-smoothstep(82.,98.,position.y))*smoothstep(98.,106.,position.z);
     `),e.fragmentShader=s+e.fragmentShader.replace("#include <map_fragment>",Z).replace("#include <opaque_fragment>",`
         vec3 n=normalize(faceN);
         float edge=abs(dot(n,normalize(faceToEye)));
         float light=smoothstep(-.32,.45,dot(n,normalize(vec3(-.44,.66,.53))));
         outgoingLight*=mix(vec3(.95,.81,.83),vec3(1.,1.,.99),light);
         outgoingLight*=mix(vec3(1.),vec3(.55,.27,.20),(1.-smoothstep(.1,.58,edge))*bridge);
         #include <opaque_fragment>
       `)}else if(i==="Frame")e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       if(position.y>124. && position.z<98.){
          float lift=voice.x*1.58-voice.z*1.66;
          transformed.y+=lift*(1.-.57*smoothstep(12.,76.,abs(position.x)));
          transformed.z+=.22*max(0.,lift);
       }
      `);else if(i==="Eyes")e.fragmentShader=e.fragmentShader.replace("#include <map_fragment>",I);else if(i==="Curls"){const s=`varying vec3 curlN;
`;e.vertexShader=s+e.vertexShader.replace("#include <morphtarget_vertex>",`
       #include <morphtarget_vertex>
       float hold=smoothstep(1.21,1.45,transformed.y);
       transformed=mix(transformed,(turn*vec4(transformed,1.)).xyz,hold);
       transformed=(chest*vec4(transformed,1.)).xyz;
       curlN=normalize(normalMatrix*mat3(chest)*mix(normal,mat3(turn)*normal,hold));
     `),e.fragmentShader=s+e.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 n=normalize(curlN);
       float rim=(1.-smoothstep(.03,.49,abs(n.z)))*smoothstep(-.64,.82,n.y);
       outgoingLight=outgoingLight*1.06+rim*vec3(.046,.032,.046);
       #include <opaque_fragment>
     `)}else e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float rise=smoothstep(.68,1.04,position.y);
       transformed=mix(position,(chest*vec4(position,1.)).xyz,rise);
     `),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 base=diffuseColor.rgb;
       vec3 dir=vec3(.24,.64,.12);
       float strength=dot(outgoingLight,dir)/max(.0001,dot(base,dir));
       float sun=smoothstep(.65,1.04,strength);
       vec3 cloth=mix(vec3(.71,.745,.875),vec3(1.,.983,.945),sun);
       outgoingLight=mix(cloth*base,clamp(outgoingLight,base*.43,base*1.08),.245);
       #include <opaque_fragment>
     `)})}const{sin:a}=Math,S=D.smoothstep;function x(c,i){const o=c-i;return S(o,0,.067)*(1-S(o,.09,.205))}function K(c,i){const o=new y,m=new y,n=new A,e=new y,l=new y,s=new B,f=[],v=new Set;let u=!1;if(c.traverse(r=>{if(!(r instanceof C))return;const p=r.userData.role;if(p==="jacket"&&!u&&(e.fromArray(r.userData.pivot),u=!0),p==="Face"){const d=r.parent;f[d.parent.userData.level]=d}(p==="Face"||p==="Curls")&&!r.geometry.attributes.normal&&r.geometry.computeVertexNormals(),!v.has(r.material)&&(v.add(r.material),i&&r.material.map&&(r.material.map.anisotropy=2),J(r.material,p,n,o,m))}),!u||!f.length)throw Error("缺少班会角色姿态");function h(r,p,d){const t=Math.max(r,0),b=S(p,.02,.87),E=b*(.81+.14*a(t*23.7)+.05*a(t*13.1+.8)),F=b*(.53+.3*a(t*11.5+.3)+.16*a(t*21.65)),g=t%14.5,L=x(g,2.22)+x(g,5.41)+.76*x(g,5.73)+x(g,10.09)+x(g,13.56),_=a(2.53*t+.6*a(.74*t)),k=.47*a(4.17*t)+.29*a(6.263*t)+.24*a(2.5*t),N=.62*a(t*1.07+.15)+.23*a(t*1.97+.34)+.13*a(t*4.93);n.set(E,F,L,N);const j=.65*a(t*1.07-.4)+.35*a(t*.637+.36),q=.008*a(t*1.43)+.005*a(t*.64+.4),T=.059*j;o.makeRotationFromEuler(s.set(.011*_+.008*k,T,q,"YXZ"));const w=o.elements;o.setPosition(-.97*w[4],.97*(1-w[5])+.0031*_,-.97*w[6]),m.makeRotationFromEuler(s.set(.051+.055*k+.008*b,.21*j-.043,.078+.038*a(t*1.18+1.2),"YXZ"));const z=m.elements;m.setPosition(-1.445*z[4],1.445*(1-z[5]),-1.445*z[6]),l.multiplyMatrices(o,m).multiply(e);const M=f[d];l.decompose(M.position,M.quaternion,M.scale)}return h}async function ae(c){const i=await fetch(U("actors/meeting.glb"));if(!i.ok)throw Error("班会人物载入失败");const o=await P(await i.arrayBuffer());o.change("jacket",0);const m=K(o.model,c),n=new V,{x:e,z:l,yaw:s}=G;n.name="NPC_T01",n.position.set(e,0,l),n.rotation.y=s,n.add(o.model);const f=new X(1,18).rotateX(-Math.PI/2),v=new Float32Array(f.attributes.position.count*4);v.set([1,1,1,.54]),f.setAttribute("color",new R(v,4));const u=new C(f,new Y({color:4405331,transparent:!0,depthWrite:!1,vertexColors:!0}));u.scale.set(.42,1,.28),u.position.set(0,.012,.036),n.add(u);let h=0;return{node:n,box:{x:e,z:l,y:.84,w:.54,d:.48,h:1.68},update(r,p,d){h=p;const t=Math.hypot(d.x-e,d.z-l);o.update("jacket",t*(c?1.45:1)),m(r,h,o.level)},stats:()=>({level:o.level,mouth:h})}}export{ae as speaker};
