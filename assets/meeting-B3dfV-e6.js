import{G as P,b as U}from"./index-DlJIeEh3.js";import{M as S,k as M,aq as G,aA as B,Y as O,G as V,ao as I,B as X,E as Y}from"./three-DrL9uCEv.js";import{m as R}from"./actors-D4V2Nu3N.js";const E=["blouse","jacket","red"],q=[2.8,7,17];function W(p,s=-1){let o=0;for(;o<q.length&&p>q[o]*(s<=o&&s>=0?1.08:1);)o++;return o}async function Z(p){const o=(await new P().parseAsync(p,"")).scene,i=o.getObjectByName("T01_Library").children.map(a=>{const e=new Map;a.traverse(n=>{if(!(n instanceof S))return;const d=n.userData.role;n.name=d,(d==="Lens"||d==="Eyes")&&(n.renderOrder=d==="Lens"?2:1,n.material.depthWrite=!1,n.material.forceSinglePass=!0,d==="Eyes"&&(n.material.alphaTest=.06)),d==="Curls"&&(n.material.name="Midnight plum"),n.material.map&&(n.material.map.anisotropy=4),e.set(d,n)});const c=e.get("Face").parent,g=e.get("Curls").morphTargetInfluences,r=E.map(n=>e.has(n)?new M().fromArray(e.get(n).userData.pivot):null);return{group:a,meshes:e,head:c,weights:g,poses:r}});if(i.length!==4||i.some(({group:a},e)=>a.userData.level!==e))throw Error("Invalid T01 LOD library");let m=-1,t,u=0;function f(a,e){if(a===t&&e===m)return!1;const c=E.indexOf(a);if(c<0||!i[e]?.poses[c])throw Error("Unknown T01 variant");m=e,t=a;for(const[h,{group:b}]of i.entries())b.visible=h===e;const{poses:g,meshes:r,head:n,weights:d,group:z}=i[e];g[c].decompose(n.position,n.quaternion,n.scale);for(const h of E){const b=r.get(h);b&&(b.visible=h===a)}return d&&(d[0]=+(c===1),d[1]=+(c===2)),u=0,z.traverseVisible(h=>{h instanceof S&&(u+=h.geometry.index.count/3)}),!0}function v(){const a=i[0].meshes.get("Face").material;for(const e of i)e.meshes.get("Face").material=a}function x(){const a=new Set;o.traverse(e=>{e instanceof S&&(a.add(e.geometry),a.add(e.material),e.material.map&&a.add(e.material.map))}),o.removeFromParent(),a.forEach(e=>e.dispose())}function y(a,e){return f(a,W(e,m))}return f(i[0].poses[0]?"blouse":"jacket",0),{model:o,change:f,update:y,dispose:x,shareFace:v,get level(){return m},get triangles(){return u}}}const K=`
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
`,H=`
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
`;function J(p,s,o,i,m){["Face","Eyes","Curls","jacket","Frame"].includes(s)&&(p.customProgramCacheKey=()=>"class14.teacher."+s,p.onBeforeCompile=t=>{t.uniforms.voice={value:o},t.uniforms.chest={value:i},t.uniforms.turn={value:m};const u=`uniform vec4 voice;
`;if(t.vertexShader=u+`uniform mat4 chest,turn;
`+t.vertexShader,t.fragmentShader=u+t.fragmentShader,s==="Face"){const f=`varying vec3 faceN; varying vec3 faceToEye; varying float bridge;
`;t.vertexShader=f+t.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float influence=(1.-smoothstep(25.,53.,position.y))*smoothstep(5.,74.,position.z);
       transformed.y-=7.4*voice.x*influence;
       transformed.z-=1.35*voice.x*influence;
       faceN=normalize(normalMatrix*normal);
       faceToEye=-(modelViewMatrix*vec4(transformed,1.)).xyz;
       bridge=(1.-smoothstep(6.,13.,abs(position.x)))*smoothstep(61.,68.,position.y)*
          (1.-smoothstep(82.,98.,position.y))*smoothstep(98.,106.,position.z);
     `),t.fragmentShader=f+t.fragmentShader.replace("#include <map_fragment>",K).replace("#include <opaque_fragment>",`
         vec3 n=normalize(faceN);
         float edge=abs(dot(n,normalize(faceToEye)));
         float light=smoothstep(-.32,.45,dot(n,normalize(vec3(-.44,.66,.53))));
         outgoingLight*=mix(vec3(.95,.81,.83),vec3(1.,1.,.99),light);
         outgoingLight*=mix(vec3(1.),vec3(.55,.27,.20),(1.-smoothstep(.1,.58,edge))*bridge);
         #include <opaque_fragment>
       `)}else if(s==="Frame")t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       if(position.y>124. && position.z<98.){
          float lift=voice.x*1.58-voice.z*1.66;
          transformed.y+=lift*(1.-.57*smoothstep(12.,76.,abs(position.x)));
          transformed.z+=.22*max(0.,lift);
       }
      `);else if(s==="Eyes")t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",H);else if(s==="Curls"){const f=`varying vec3 curlN;
`;t.vertexShader=f+t.vertexShader.replace("#include <morphtarget_vertex>",`
       #include <morphtarget_vertex>
       float hold=smoothstep(1.21,1.45,transformed.y);
       transformed=mix(transformed,(turn*vec4(transformed,1.)).xyz,hold);
       transformed=(chest*vec4(transformed,1.)).xyz;
       curlN=normalize(normalMatrix*mat3(chest)*mix(normal,mat3(turn)*normal,hold));
     `),t.fragmentShader=f+t.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 n=normalize(curlN);
       float rim=(1.-smoothstep(.03,.49,abs(n.z)))*smoothstep(-.64,.82,n.y);
       outgoingLight=outgoingLight*1.06+rim*vec3(.046,.032,.046);
       #include <opaque_fragment>
     `)}else t.vertexShader=t.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       float rise=smoothstep(.68,1.04,position.y);
       transformed=mix(position,(chest*vec4(position,1.)).xyz,rise);
     `),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 base=diffuseColor.rgb;
       vec3 dir=vec3(.24,.64,.12);
       float strength=dot(outgoingLight,dir)/max(.0001,dot(base,dir));
       float sun=smoothstep(.65,1.04,strength);
       vec3 cloth=mix(vec3(.71,.745,.875),vec3(1.,.983,.945),sun);
       outgoingLight=mix(cloth*base,clamp(outgoingLight,base*.43,base*1.08),.245);
       #include <opaque_fragment>
     `)})}const{sin:l}=Math,L=O.smoothstep;function w(p,s){const o=p-s;return L(o,0,.067)*(1-L(o,.09,.205))}function Q(p,s){const o=new M,i=new M,m=new G,t=new M,u=new M,f=new B,v=[],x=new Set;let y=!1;if(p.traverse(e=>{if(!(e instanceof S))return;const c=e.userData.role;if(c==="jacket"&&!y&&(t.fromArray(e.userData.pivot),y=!0),c==="Face"){const g=e.parent;v[g.parent.userData.level]=g}(c==="Face"||c==="Curls")&&!e.geometry.attributes.normal&&e.geometry.computeVertexNormals(),!x.has(e.material)&&(x.add(e.material),s&&e.material.map&&(e.material.map.anisotropy=2),J(e.material,c,m,o,i))}),!y||!v.length)throw Error("缺少班会角色姿态");function a(e,c,g){const r=Math.max(e,0),n=L(c,.02,.87),d=n*(.81+.14*l(r*23.7)+.05*l(r*13.1+.8)),z=n*(.53+.3*l(r*11.5+.3)+.16*l(r*21.65)),h=r%14.5,b=w(h,2.22)+w(h,5.41)+.76*w(h,5.73)+w(h,10.09)+w(h,13.56),j=l(2.53*r+.6*l(.74*r)),C=.47*l(4.17*r)+.29*l(6.263*r)+.24*l(2.5*r),N=.62*l(r*1.07+.15)+.23*l(r*1.97+.34)+.13*l(r*4.93);m.set(d,z,b,N);const T=.65*l(r*1.07-.4)+.35*l(r*.637+.36),A=.008*l(r*1.43)+.005*l(r*.64+.4),D=.059*T;o.makeRotationFromEuler(f.set(.011*j+.008*C,D,A,"YXZ"));const k=o.elements;o.setPosition(-.97*k[4],.97*(1-k[5])+.0031*j,-.97*k[6]),i.makeRotationFromEuler(f.set(.051+.055*C+.008*n,.21*T-.043,.078+.038*l(r*1.18+1.2),"YXZ"));const _=i.elements;i.setPosition(-1.445*_[4],1.445*(1-_[5]),-1.445*_[6]),u.multiplyMatrices(o,i).multiply(t);const F=v[g];u.decompose(F.position,F.quaternion,F.scale)}return a}async function oe(p){const s=await fetch(U("actors/meeting.glb"));if(!s.ok)throw Error("班会人物载入失败");const o=await Z(await s.arrayBuffer());o.change("jacket",0);const i=Q(o.model,p),m=new V,{x:t,z:u,yaw:f}=R;m.name="NPC_T01",m.position.set(t,0,u),m.rotation.y=f,m.add(o.model);const v=new I(1,18).rotateX(-Math.PI/2),x=new Float32Array(v.attributes.position.count*4);x.set([1,1,1,.54]),v.setAttribute("color",new X(x,4));const y=new S(v,new Y({color:4405331,transparent:!0,depthWrite:!1,vertexColors:!0}));y.scale.set(.42,1,.28),y.position.set(0,.012,.036),m.add(y);let a=0;return{node:m,box:{x:t,z:u,y:.84,w:.54,d:.48,h:1.68},update(e,c,g){a=c;const r=Math.hypot(g.x-t,g.z-u);o.update("jacket",r*(p?1.45:1)),i(e,a,o.level)},stats:()=>({level:o.level,mouth:a})}}export{oe as speaker};
