import{i as e,m as t,o as n,r,t as i,u as a}from"./draws-Cgyxn1-S.js";import{B as o,G as s,H as c,K as l,S as u,T as d,V as f,W as p,Z as m,_ as h,at as g,d as _,i as v,o as y,q as b,t as x,u as S,v as C,w}from"./pipelines-x2LChFkd.js";import{wt as T}from"./three.core-eemv3NAv.js";var E={action:`动作`,slowMotion:`慢放`,boxes:`碰撞箱`,copy:`复制位置`,screenshot:`截图`,next:`换画面`};function D(e,i){let o=m(`section`),s=new Map;function c(t){if(t===`feedback`)return i.feedback();if(t===`relax`||t===`intro`)return i.perform(t);r(e,t)}for(let e of n){let n=m(`section`);function r(e){let r=document.createTextNode(E[e]??a[e].name),i=m(`button`,e===`next`?`next`:``,r);e!==`next`&&i.prepend(t(e)),i.tabIndex=-1,i.onclick=()=>c(e),n.append(i),s.set(e,{button:i,text:r})}for(let t of e)r(t),t===`lens`&&r(`next`);o.append(n)}return{panel:o,update(e){if(o.hidden=!e.text,e.text){s.get(`action`).text.data=e.playback?`逐帧`:E.action,s.get(`next`).button.hidden=!e.lens;for(let[t,{button:n}]of s)n.classList.toggle(`on`,!!(t===`slowMotion`?e.playback:e[t]))}}}}function O(t,n){let{canvas:r}=t,i=new AbortController,a={signal:i.signal,capture:!0,passive:!1},o=!1,s=0;function c(e){if(!o)return;e.stopPropagation();let n=document.pointerLockElement?t.debug.split+e.movementX/r.clientWidth:e.clientX/r.clientWidth;t.debug.split=Math.max(.02,Math.min(.98,n))}r.addEventListener(`pointerdown`,e=>{t.debug.lens&&e.button===0&&(o=!0,e.preventDefault(),e.stopPropagation(),document.pointerLockElement||c(e))},a),window.addEventListener(`pointermove`,c,a),window.addEventListener(`pointerrawupdate`,e=>{o&&e.stopPropagation()},a);for(let e of[`pointerup`,`pointercancel`,`blur`])window.addEventListener(e,()=>{o=!1},a);return r.addEventListener(`wheel`,n=>{if(!t.debug.lens||!n.deltaY||(n.preventDefault(),n.stopPropagation(),n.timeStamp-s<100))return;s=n.timeStamp;let r=e.length-1;t.setDebug({lens:1+(t.debug.lens-1+Math.sign(n.deltaY)+r)%r})},a),{set(t){t.lens||(o=!1),n.textContent=t.lens?e[t.lens]:t.playback===`slow`?`慢放`:t.playback?`逐帧`:``},dispose(){i.abort()}}}var k=class{frames=[];constructor(e,t){this.gpu=e,this.canvas=t,t.width=600,t.height=98,this.context=t.getContext(`2d`),e.features.has(`timestamp-query`)&&(this.query=e.createQuerySet({type:`timestamp`,count:5}),this.result=e.createBuffer({size:40,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.buffers=Array.from({length:3},()=>e.createBuffer({size:40,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})))}prepare(e){for(this.begin=performance.now(),this.frame={time:e,values:null},this.frames.push(this.frame);this.frames[0].time<e-5;)this.frames.shift();if(!this.query)return;this.read=this.buffers.find(e=>e.mapState===`unmapped`);let t=e=>this.read&&{querySet:this.query,endOfPassWriteIndex:e};this.start=this.read&&{querySet:this.query,beginningOfPassWriteIndex:0},this.material=t(1),this.light=t(2),this.air=t(3),this.end=t(4)}resolve(e){this.read&&(e.resolveQuerySet(this.query,0,5,this.result,0),e.copyBufferToBuffer(this.result,0,this.read,0,40))}submittedFrame(){let{read:e,frame:t}=this;t&&(this.query?e&&e.mapAsync(GPUMapMode.READ).then(()=>{let n=new BigUint64Array(e.getMappedRange());t.values=[1,2,3,4].map(e=>Number(n[e]-n[e-1])/1e6),e.unmap()}):t.values=[performance.now()-this.begin])}paint(){let e=this.context,t=this.frames.at(-1)?.time,n=[];for(let{time:e,values:r}of this.frames){if(!r)continue;let i=Math.max(0,599-Math.floor((t-e)*120)),a=r.reduce((e,t)=>e+t,0);(!n[i]||n[i].sum<a)&&(n[i]={values:r,sum:a})}let r=94/Math.min(50,Math.max(16.67,...n.map(e=>e.sum).filter(Boolean)));e.clearRect(0,0,600,98);let i=0;n.forEach(({values:t},n)=>{let a=98;for(let[o,s]of t.entries()){e.fillStyle=[`#54cad5`,`#f2c46b`,`#9699ea`,`#ec829e`][o];let t=s*r;e.fillRect(Math.max(i,n-5),a-t,Math.min(n-i+1,6),t),a-=t}i=n+1}),e.fillStyle=`#ffffff66`,e.fillRect(0,98-8.33*r,600,1)}async dispose(){if(this.query){await this.gpu.queue.onSubmittedWorkDone(),this.query.destroy(),this.result.destroy();for(let e of this.buffers)e.destroy()}}},A=`@group(0) @binding(49) var<storage,read> transitions:array<vec2u>;
@group(0) @binding(50) var<storage,read> roots:array<u32>;

// 复用主通道的投影方式。植被预写深度输出带 invariant，建筑不带。
struct ObjectID {
  @builtin(position) clip:vec4f,
  @location(0) @interpolate(flat) id:vec2u,
}
struct PlantID {
  @builtin(position) @invariant clip:vec4f,
  @location(0) @interpolate(flat) id:vec2u,
}
fn instanceID(encoded:EncodedCorner)->vec2u{
  let index=encoded.source.x&OBJECT_INDEX;
  let state=transitions[index].y;
  let rank=select(state&15u,(state>>4u)&15u,bitcast<f32>(encoded.source.y)<0.);
  return vec2u(1u+rank,roots[index]);
}
@vertex fn instanceVertex(input:EncodedCorner)->ObjectID{
  let point=buildingPoint(decodeCorner(input,false));
  return ObjectID(point.clip,instanceID(input));
}
@vertex fn vegetationVertex(input:EncodedCorner)->PlantID{
  let point=plantCorner(decodeCorner(input,true));
  return PlantID(point.clip,instanceID(input));
}
@fragment fn identify(@location(0) @interpolate(flat) id:vec2u)->@location(0) vec2u{
  return id;
}
`;async function j(e,t,n){let{gpu:r,scene:i}=e,a=i.batches.filter(e=>e[5]||e[6]),o=a.reduce((e,t)=>e+t[4],0),s=r.createBuffer({size:o*80,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),c=r.createCommandEncoder(),l=0;for(let t of a)c.copyBufferToBuffer(e.world.matrices,t[3]*80,s,l,t[4]*80),l+=t[4]*80;r.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let u=new Float32Array(s.getMappedRange()),d=new Set(i.lawnBatches),f=new Map,p=new Float32Array(e.count),m=[],h=new Uint32Array(e.count),g=0,_=e=>Math.hypot(u[g+e],u[g+e+1],u[g+e+2]);for(let e of a)for(let t=e[3];t<e[3]+e[4];t++,g+=20){if(h[t]=1,!d.has(u[g+11])&&(e[6]||i.treeLevels[u[g+11]]))continue;let n=_(0),r=_(4),a=_(8);p[t]=Math.max(n,r,a)/Math.min(n,r),m.push(p[t]);let o=u[g+12],s=u[g+13],c=u[g+14],l=Math.floor(o/8)*1024+Math.floor(s/8);f.has(l)||f.set(l,[]),f.get(l).push({x:o,y:s,z:c,i:t})}s.destroy(),m.sort((e,t)=>e-t);let v=m[Math.floor(m.length/4)],y=m[Math.floor(m.length*3/4)],b=1.5*(y-v),x=y+b;for(let e=0;e<p.length;e++){let t=p[e]-x;t>0&&(h[e]+=Math.ceil(255*Math.min(1,t/b)))}let S;return()=>{let e=t.position;if(!(S&&S.distanceTo(e)<2)){S=e.clone();for(let n=Math.floor(e.x/8)-2;n<=Math.floor(e.x/8)+2;n++)for(let r=Math.floor(e.y/8)-2;r<=Math.floor(e.y/8)+2;r++){let e=n*1024+r,i=f.get(e);if(i){for(let e of i){let n=t.body.floor(e,t.body.stepHeight,t.body.height);if(n===void 0)continue;let r=e.z-n;r>t.body.clearance&&(h[e.i]=257),r<-t.body.clearance&&(h[e.i]=258)}f.delete(e)}}for(let e of a)r.queue.writeBuffer(n,e[3]*4,h,e[3],e[4])}}}function M(e,t,n){let{gpu:r}=e,a=r.createBuffer({size:e.count*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),s={0:e.view.uniform,34:e.world.geometry.table,40:e.world.matrices,49:e.lodTransitions,50:a},c=o(r,t[0],s),l=o(r,t[1],{...s,44:e.tracks.view}),u,d,f;function p(){let t=new Set(e.scene.passableBatches);for(let n of t){let t=e.scene.batches[n];r.queue.writeBuffer(a,t[3]*4,new Uint32Array(t[4]).fill(0xffffffff))}for(let[n,[r]]of e.scene.lod.entries())t.has(r)&&t.add(e.scene.batches.length+n);return t}return{draw(r,o,s){s.plants&&(d??=j(e,n,a).then(e=>u=e),u?.()),s.collision&&(f??=p());let m=r.beginRenderPass({colorAttachments:[{view:o,loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:e.post.depth,depthReadOnly:!0,stencilReadOnly:!0}}),h=i(e,m),g=s.lens===8;if(g||s.plants){m.setPipeline(t[1]),m.setBindGroup(0,l);for(let[t,n]of e.rows.entries())(n[5]||n[6])&&h(t)}if(g||s.collision){if(m.setPipeline(t[0]),m.setBindGroup(0,c),g)for(let[t,n]of e.rows.entries())!n[5]&&!n[6]&&h(t);else for(let e of f)h(e)}m.end()},async dispose(){await d,a.destroy()}}}var N=e=>new T().setFromMatrixPosition(e.matrixWorld);function P(e,t,n,r,i=0){e.push(t.x,t.y,t.z,r,n.x,n.y,n.z,i)}function F(e){let t=[],n=e.camera.position,r=e.overlay.clone().invert(),i=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,a])=>{let o=new T(i,a,0).applyMatrix4(r);return P(t,n,o,11),o.sub(n).divideScalar(e.camera.far)});for(let r of[1,4,16,64,e.camera.far]){let e=i.map(e=>n.clone().addScaledVector(e,r));for(let n=0;n<4;n++)P(t,e[n],e[(n+1)%4],11)}return t}function I(e,t,n){let r=e.skeleton.bones.indexOf(t),{position:i,skinIndex:a}=e.geometry.attributes,o=-1/0,s=[];for(let t=0;t<i.count;t++){if(a.getX(t)!==r)continue;let c=i.getY(t)*(n?1:-1);c<o||(c>o&&(s.length=0),o=c,s.push({mesh:e,i:t}))}return s}var L=({mesh:e,i:t})=>e.getVertexPosition(t,new T).applyMatrix4(e.matrixWorld),R=e=>e.reduce((e,t)=>e.add(t),new T).divideScalar(e.length);function z(e,t){let n=e.map(e=>e.clone().setZ(t)).sort((e,t)=>e.x-t.x||e.y-t.y);function r(){let e=[];for(let t of n){for(;e.length>1;){let n=e.at(-2),r=e.at(-1);if((r.x-n.x)*(t.y-n.y)>(r.y-n.y)*(t.x-n.x))break;e.pop()}e.push(t)}return e.pop(),e}let i=r();return n.reverse(),i.concat(r())}function B({model:e,support:t}){let{root:n,rig:r,rigidBoxes:i}=e,a=[],o=[];if(i){let e=n.getObjectByProperty(`isSkinnedMesh`,!0),t=e=>n.getObjectByName(e),r=t(`hips`),i=t(`head`),s=(t,n)=>{let r=I(e,t,n);return a.push([t,r]),r};a.push([r,i]),s(i,!0);for(let e of[`L`,`R`]){let n=t(`arm`+e),c=t(`leg`+e),l=t(`knee`+e);a.push([i,n],[r,c],[c,l]),s(n,!1),o.push({sole:s(l,!1)})}}else n.traverse(e=>{e.isBone&&e.parent?.isBone&&(!r||/^Bip001_(Spine\d*|Neck|Head|[LR]_(Clavicle|UpperArm|Forearm|Hand|Thigh|Calf|Foot|Toe0))$/.test(e.name))&&a.push([e.parent,e])}),t&&o.push(...t.legs.filter(e=>e.sole.length));return{pairs:a,feet:o,down:[]}}var V=.01;function H(e,t){let n=new WeakMap,r=[],{body:i}=t;function a(e,t,n,a){let o=n.sole.map(L),s=o.reduce((e,t)=>e.z<t.z?e:t),c=i.floor(s,2*i.clearance,2*i.clearance);if(c===void 0||a.motion.air||a.support&&!n.contact){e.down[t]=null;return}let l=e.down[t],u=c+i.clearance;(!l||a.snap)&&(l=e.down[t]={outline:z(o,u),vertex:o.indexOf(s),tail:[s.clone().setZ(u)],slip:0},r.push(l),r.length>36&&r.shift());let d=o[l.vertex].setZ(u),f=d.distanceTo(l.tail[0]);l.slip=Math.max(l.slip,f),f>V&&d.distanceTo(l.tail.at(-1))>V&&l.tail.push(d)}return()=>{let t=[];for(let r of e.onScreen){n.has(r)||n.set(r,B(r));let e=n.get(r);for(let[n,r]of e.pairs){let e=N(n),i=Array.isArray(r)?R(r.map(L)):N(r);e.equals(i)||P(t,e,i,8)}e.feet.forEach((t,n)=>a(e,n,t,r))}for(let{outline:e,tail:n,slip:i}of r){let r=i/V;for(let n=0;n<e.length;n++)P(t,e[n],e[(n+1)%e.length],9,r);for(let e=1;e<n.length;e++)P(t,n[e-1],n[e],10,r)}return t}}function U(e,t,n,r){let{gpu:i,world:a}=e,l=[],u,d={0:e.view.uniform,55:n},f,p,m,h,g,v,y,b,S,C,w,T,E,D,O,k,A=0,j=!1,N=(e,t,n=`rgba16float`,r=0)=>{let a=s(i,e,n,...t,r);return l.push(a),a},P=(e,t)=>N(e,f.input,t).createView(),F=(e,t)=>N(e,f.output,t).createView();function I(){for(let e of l)e.destroy();l.length=0,T=O=k=null,D?.dispose(),D=null,h=p=m=g=v=y=b=S=C=w=null,j=!1}let L=(e,t)=>o(i,e,{...d,...t});return{prepare(t,n){if(f!==e.post&&(I(),f=e.post),t.flicker||(j=!1),t.light||t.collision||t.lens||t.plants||t.flicker||t.action){h??=N(`原画面`,f.output,navigator.gpu.getPreferredCanvasFormat(),GPUTextureUsage.COPY_DST),p??=P(`深度差与人物遮罩`),m??=P(`碰撞深度`,`depth32float`),g??=P(`入射光与材质`),v??=P(`实体表面`,`r32uint`),w??=P(`实例档位与植被偏差`,`rg32uint`),t.flicker&&(y??=[F(`亮度历史`),F(`闪烁累积`)]),n.set([t.lens,t.split,+t.plants,+t.flicker,0,0,f.quality===3&&f.input[0]===f.output[0]?-1:1,+(j&&!e.cut),e.onScreen.length,+t.action,+t.freeze,e.history.delta],36);let r=432*Math.max(1,e.onScreen.length);(!u||u.size<r)&&(u?.destroy(),u=i.createBuffer({size:r,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}))}},get depth(){return m},get mask(){return p},surface(n,a,o){if((a.plants||a.lens===8||a.collision)&&(D??=M(e,t.identify,r)).draw(n,w,a),a.action){T||(T=x.map(e=>P(`动作蒙皮`,e)),E=P(`动作深度`,_(i)));let t=n.beginRenderPass({colorAttachments:T.map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),depthStencilAttachment:{view:E,depthLoadOp:`clear`,depthStoreOp:`discard`,depthClearValue:0,...i.features.has(`depth32float-stencil8`)?{stencilClearValue:1,stencilLoadOp:`clear`,stencilStoreOp:`discard`}:{}}});t.executeBundles(e.onScreen.map(e=>e.skin.base)),t.end()}if(a.light||a.lens)for(let[t,r]of e.onScreen.entries()){let e=t*27*16;n.copyBufferToBuffer(r.skin.light.slots[40],0,u,e,416),i.queue.writeBuffer(u,e+416,r.skin.light.data,0,4)}let s=n.beginRenderPass({colorAttachments:[g,v].map(e=>({view:e,loadOp:`clear`,storeOp:`store`}))});s.setPipeline(t.inspect),s.setBindGroup(0,L(t.inspect,{...o,2:f.color,3:f.sampleDepth,5:f.surfaces[0].view,16:f.surfaces[1].view,20:e.maps.ground,56:u})),s.draw(3),s.end()},resolve(n,r,s,l){c(n,t.compare,L(t.compare,{2:f.sampleDepth,3:m,4:v}),p);let u=l%2;if(!r.lens)return;let d=g;if(r.lens===7||r.lens===9){C??=P(`反射贡献`);let e=f.airSlots(u),r=Object.fromEntries([0,1,3,4,6,7,12,16,17,19,27,39,41,42].map(t=>[t,e[t]]));c(n,t.reflect,o(i,t.reflect,r),C),d=C}if(r.lens>3&&r.lens!==6&&r.lens!==8){let l=r.lens>=9&&r.lens!==11;l?(O??=P(`关闭单项后的输入`),k??=[F(`分屏历史 A`),F(`分屏历史 B`)]):b??=F(`对照 HDR`);let p=l?O:b;if(S??=F(`对照显示色`,navigator.gpu.getPreferredCanvasFormat()),c(n,t.alternative,L(t.alternative,{23:e.bilinear,24:f.current,25:d}),p),l){let e=s.filter(u,p,k[1-u]);p=k[u],c(n,s.resolve,o(i,s.resolve,e),p)}c(n,e.pipes.finish,o(i,e.pipes.finish,[e.view.uniform,e.bilinear,p,f.halo,a.grade,e.exposure,f.color]),S)}},draw(n,r,a,s){n.copyTextureToTexture({texture:r},{texture:h},f.output);let l={...d,5:h.createView(),7:p,23:e.bilinear};a.flicker&&(c(n,t.flicker,o(i,t.flicker,{...l,21:s,22:y[A]}),y[1-A]),A=1-A,j=!0);let u={...l,9:e.exposure,22:y?.[A]??g,25:g,26:S??g,27:w,30:T?.[0]??g,31:T?.[1]??v};return c(n,t.display,o(i,t.display,u),r.createView()),{...d,7:p,9:e.exposure,23:e.bilinear,25:g}},dispose(){I(),u?.destroy()}}}var W=`struct Inspection {
  vp: mat4x4f,
  feet: vec4f,
  size: vec4f, // 输出宽、高、碰撞、照度
  probe: vec4f,
  right: vec4f,
  up: vec4f,
  layers: vec4f, // 分屏通道、分界、植被、闪烁
  history: vec4f, // 时域运动方向、保留历史
  actors: vec4f, // 人数、动作、冻结、帧间隔
}
@group(0) @binding(55) var<uniform> debug: Inspection;
`,G=`// 每个可见角色的 26 个 vec4 直接复制自 ActorLighting，保留三个高度的时域滤波。
struct ActorReading {
  projection: mat4x4f, axis: vec4f, levels: vec4f, forward: vec4f, up: vec4f,
  probes: array<vec4f,18>, center:vec4f,
}
@group(0) @binding(56) var<storage,read> people: array<ActorReading>;

fn personLight(p:vec3f,n:vec3f) -> vec3f {
  var j=0u;
  var closest=1e8;
  for(var k=0u;k<u32(debug.actors.x);k++){
    let d=distance(people[k].center.xyz,p);
    if(d<closest){j=k;closest=d;}
  }
  let h=people[j].levels;
  let high=p.z>h.y;
  let interval=select(h.xy,h.yz,high);
  let f=smoothstep(interval.x,interval.y,p.z);
  var incoming=vec3f(0.);
  for(var axis=0u;axis<3u;axis++){
    let a=select(0u,6u,high)+2u*axis+u32(n[axis]<0.);
    incoming+=mix(people[j].probes[a].rgb,people[j].probes[a+6u].rgb,f)*n[axis]*n[axis];
  }
  return incoming;
}

struct Analysis {
  @location(0) value:vec4f, // 分屏通道和不含材质的场景线性照度
  @location(1) bits:u32, // 透光件覆盖前保留几何法线和材质号
}
@fragment fn inspect(i:Quad)->Analysis{
  let ip=vec2i(i.clip.xy);
  let z=textureLoad(depth,ip,0);
  let words=textureLoad(materialData,ip,0).xy;
  let channel=u32(debug.layers.x);
  var result=Analysis(vec4f(0.),words.y);
  if(z==0. || (channel==0u && debug.size.w==0.)){return result;}
  let base=textureLoad(baseColor,ip,0);
  let s=readSurface(base,words);
  let actor=words.y==SKIN_SURFACE;
  let face=select(s.face,s.material.normal,actor);
  let world=worldAt(i.uv,z);
  let delta=scene.eye.xyz-world.xyz;
  let dist=length(delta);
  var value=vec3f(0.);
  var lux=0.;
  if(channel==1u){value=pow(s.material.color,vec3f(1./2.2));}
  if(channel==2u){value=s.material.normal*.5+.5;}
  if(channel==3u){value=vec3f(s.material.roughness);}
  if(debug.size.w>0. || (channel>=4u && channel<=6u)){
    let visibility=lighting(world.xyz,face,dist,s.tag>=FOLIAGE_GRASS)*actorVisibility(world.xyz,face);
    let direct=scene.daylight.rgb*sat(dot(scene.sun.xyz,face))*visibility;
    var ambient=vec3f(0.);
    // 只使用几何法线，不让木纹、地砖法线或材质的颜色进入测光。
    if(actor){ambient=personLight(world.xyz,face);}
    else{ambient=surfaceBounce(s.tag,world.xyz,face,face).rgb*actorAmbient(world.xyz,face);}
    lux=brightness(direct+ambient);
    if(channel==4u){value=direct;}
    if(channel==5u){value=ambient;}
    if(channel==6u){value=vec3f(visibility);}
  }
  if(!actor && (channel==10u || channel>=12u)){
    let other=illuminateSurface(i,z,base,words,channel!=10u,channel!=12u,channel!=13u);
    value=other.color.rgb-textureLoad(rawColor,ip,0).rgb;
  }
  result.value=vec4f(value,lux);
  return result;
}

// 和空气合成读取同一帧的 info、滤波后的反射金字塔、局部探针和透光件响应。
@fragment fn inspectReflection(i:Quad)->@location(0) vec4f{
  let ip=vec2i(i.clip.xy);
  let z=textureLoad(depth,ip,0);
  if(scene.effects.w==0. || z==0.){return vec4f(0.);}
  let world=worldAt(i.uv,z);
  let dir=normalize(world.xyz-scene.eye.xyz);
  let value=indirectSpecular(ip,world,dir);
  let diff=aerialPerspective(value,i.uv,world,dir,length(world.xyz-scene.eye.xyz))-aerialPerspective(vec3f(0.),i.uv,world,dir,length(world.xyz-scene.eye.xyz));
  return vec4f(diff,1.);
}
`,K=`@group(0) @binding(21) var velocity:texture_2d<f32>;
@group(0) @binding(22) var history:texture_2d<f32>;
@group(0) @binding(23) var linear:sampler;
@group(0) @binding(24) var inputColor:texture_2d<f32>;
@group(0) @binding(25) var component:texture_2d<f32>;
@group(0) @binding(26) var compared:texture_2d<f32>;
@group(0) @binding(27) var ids:texture_2d<u32>;

// 原生膨胀给的是当前减历史，FSR 给的是历史减当前。
@fragment fn flicker(i:Quad)->@location(0) vec4f{
  let ip=coord(i.uv);
  let mv=textureLoad(velocity,select(vec2i(i.uv*scene.screen.xy),ip,debug.history.z<0.),0).xy*debug.history.z;
  let prev=i.uv+mv;
  let before=textureSampleLevel(history,linear,prev,0.);
  let z=textureLoad(surfaces,ip,0).x;
  let light=brightness(textureLoad(picture,vec2i(i.clip.xy),0).rgb);
  let p=position(i.uv,CLIP_NEAR/z-CLIP_NEAR/CLIP_FAR);
  let expected=(scene.previous*vec4f(p,1.)).w;
  let valid=debug.history.w>0. && all(prev>=vec2f(0.)) && all(prev<vec2f(1.)) &&
    (scene.fade.z==2. || abs(expected-before.z)<max(.08,.035*z));
  let change=abs(light-before.x);
  let score=max(0.,change-.009);
  // 平方差随时间衰减。保留短时峰值，使偶发单帧白点也能看见。
  let energy=mix(before.y,score*score,1.-exp(-5.*debug.actors.w));
  let peak=max(before.w*exp(-2.*debug.actors.w),score);
  return vec4f(light,select(0.,energy,valid),z,select(0.,peak,valid));
}

@fragment fn alternative(i:Quad)->@location(0) vec4f{
  let channel=u32(debug.layers.x);
  let uv=select(i.uv+temporalJitter(scene.vp),i.uv,channel>=9u&&channel!=11u);
  let value=textureSampleLevel(component,linear,uv,0.).rgb;
  let raw=textureSampleLevel(inputColor,linear,uv,0.).rgb;
  var color=value;
  if(channel==9u){color=raw-value;}
  if(channel==10u || channel>=12u){color=raw+value;}
  if(channel==11u){color=raw;}
  return vec4f(max(color,vec3f(0.)),1.);
}
`,q=`@group(0) @binding(30) var figure:texture_2d<f32>;
@group(0) @binding(31) var skinWords:texture_2d<u32>;
@group(0) @binding(2) var sceneZ: texture_depth_2d;
@group(0) @binding(3) var physicsZ: texture_depth_2d;
@group(0) @binding(4) var material: texture_2d<u32>;
@group(0) @binding(5) var picture: texture_2d<f32>;
@group(0) @binding(7) var surfaces: texture_2d<f32>;
@group(0) @binding(9) var<storage,read> exposure: f32;

@vertex fn physics(@location(0) p: vec3f) -> @builtin(position) vec4f {
  return scene.vp * vec4f(p,1.);
}

fn position(uv: vec2f,z: f32) -> vec3f {
  let q = scene.inv * vec4f(uv*vec2f(2.,-2.)+vec2f(-1.,1.),z,1.);
  return q.xyz/q.w;
}

// 两次光栅化使用完全相同的投影。沿几何法线量间隙，避免掠射时把毫米放大成米。
@fragment fn compareDepth(i: Quad) -> @location(0) vec4f {
  let ip=vec2i(i.clip.xy);
  let z=textureLoad(sceneZ,ip,0);
  let d=viewDepth(z);
  let bits=textureLoad(material,ip,0).x;
  if(bits==SKIN_SURFACE){return vec4f(d,0.,0.,1.);}
  let tag=bits>>24u;
  if(debug.size.z==0. || tag>=128u || tag==28u || tag==29u || tag==59u || tag==80u){
    return vec4f(d,0.,0.,0.);
  }
  let c=textureLoad(physicsZ,ip,0);
  let cd=viewDepth(c);
  let normal=expandNormal(vec2f(vec2u(bits,bits>>8u)&vec2u(255u))/127.-1.);
  let ray=(position(i.uv,z)-scene.eye.xyz)/d;
  let diff=(cd-d)*abs(dot(normal,ray));
  let gap=select(0.,clamp(diff,-4.,4.),min(cd,d)<11. && max(c,z)>0.);
  return vec4f(d,gap,normal.z,0.);
}

fn coord(uv: vec2f) -> vec2i {
  return clamp(vec2i((uv+temporalJitter(scene.vp))*scene.screen.xy),vec2i(0),vec2i(scene.screen.xy)-1);
}

// 摄影伪色。以 18% 灰为零档，底部图例和画面共用同一分段。
fn falseColor(t: f32) -> vec3f {
  let colors=array(vec3f(.21,.075,.36),vec3f(.20,.22,.61),vec3f(.20,.46,.72),
    vec3f(.35,.56,.62),vec3f(.51,.64,.55),vec3f(.67,.72,.50),
    vec3f(.99,.83,.26),vec3f(1.,.50,.13),vec3f(.99,.115,.14));
  let u=clamp(t*8.,0.,8.);
  let j=min(7,u32(u));
  return mix(colors[j],colors[j+1],u-f32(j));
}
fn stopAt(p: vec2i) -> f32 {
  let uv=(vec2f(p)+.5)/debug.size.xy+temporalJitter(scene.vp);
  let lux=textureSampleLevel(component,linear,uv,0.).w;
  return log2(max(lux,.000001))+exposure;
}
fn blur(p:vec2i)->f32 {
  return (stopAt(p)*4.+stopAt(p+vec2i(-3,0))+stopAt(p+vec2i(3,0))+
    stopAt(p+vec2i(0,3))+stopAt(p+vec2i(0,-3)))*.125;
}
fn ramp(ev: f32) -> f32 {return sat((ev+5.)/9.);}

@fragment fn display(i: Quad) -> @location(0) vec4f {
  let p=vec2i(i.clip.xy);
  let rgb=textureLoad(picture,p,0).rgb;
  let pixel=coord(i.uv);
  let s=textureLoad(surfaces,pixel,0);
  let world=position((vec2f(pixel)+.5)/scene.screen.xy,1./s.x*CLIP_NEAR-CLIP_NEAR/CLIP_FAR);
  var color=mix(rgb,vec3f(brightness(rgb)),.7);
  if(debug.size.w>0.){
    // 在显示分辨率下低通，地砖纹理的单像素噪声不单独描线。
    let ev=stopAt(p);
    let filtered=blur(p);
    let slope=vec2f(dpdx(filtered),dpdy(filtered));
    let tangent=vec2i(round(vec2f(-slope.y,slope.x)*5./max(.00001,length(slope))));
    let level=round(filtered);
    let span=max(abs(blur(p+tangent)-level),abs(blur(p-tangent)-level));
    let contour=abs(filtered-level)/max(.0001,fwidth(filtered));
    color=falseColor(ramp(ev));
    color*=1.-.34*(1.-smoothstep(.18,1.05,contour))*smoothstep(.009,.035,fwidth(filtered))*(1.-smoothstep(.10,.23,span));
    let halfWidth=min(206.,debug.size.x*.24);
    let q=i.clip.xy-vec2f(debug.size.x*.5,debug.size.y-37.);
    if(abs(q.y)<6. && abs(q.x)<halfWidth+1.){
      color=select(falseColor(.5+.5*q.x/halfWidth),vec3f(.045),abs(q.y)>4.5||abs(q.x)>halfWidth);
    }
    if(q.y< -5. && q.y>= -15.){
      let v=stopAt(vec2i(debug.size.xy*.5));
      if(abs(q.x-(2.*ramp(v)-1.)*halfWidth)<-.65*(q.y+5.)){color=vec3f(1.);}
    }
  }
  let channel=u32(debug.layers.x);
  if(channel!=0u){
    let selected=textureLoad(component,pixel,0).rgb;
    color=rgb;
    if(i.uv.x>=debug.layers.y){
      color=select(textureLoad(compared,p,0).rgb,selected,channel<=3u || channel==6u);
    }
    if(abs(i.uv.x-debug.layers.y)*debug.size.x<1.){color=vec3f(.96);}
  }
  if(debug.layers.w>0.){
    let m=textureLoad(history,p,0);
    let heat=sat(max(sqrt(m.y)*10.,m.w*3.4));
    color=mix(vec3f(.012,.017,.028),falseColor(heat),smoothstep(.003,.13,heat));
    color=mix(color,vec3f(1.),smoothstep(.64,1.,heat));
  }
  let item=textureLoad(ids,pixel,0).xy;
  if(debug.layers.z>0. && item.y>0u && item.y<=258u && s.w<.5){
    color=vec3f(brightness(rgb))*vec3f(.78,.93,.82);
    let issue=item.y-1u;
    if(issue>0u){
      var tint=mix(vec3f(.99,.69,.12),vec3f(.98,.12,.43),f32(issue)/255.);
      if(issue==256u){tint=vec3f(.15,.77,1.);}
      if(issue==257u){tint=vec3f(1.,.25,.08);}
      color=mix(color,tint,.86);
    }
  }
  if(channel==8u && i.uv.x>=debug.layers.y){
    color=array(vec3f(.18,.77,.54),vec3f(.23,.55,1.),vec3f(.96,.69,.11),vec3f(.87,.18,.43))[min(3u,item.x-1u)]*(.55+.45*brightness(rgb));
    if(item.x==0u){color=vec3f(.2*brightness(rgb));}
  }
  if(debug.size.z>0.){
    let grid=abs(fract(world.xy*2.+.5)-.5)/max(vec2f(.0001),fwidth(world.xy*2.));
    let line=1.-smoothstep(.18,1.,min(grid.x,grid.y));
    let fade=1.-smoothstep(4.,11.,s.x);
    if(s.z>.7 && abs(s.y)<.055){
      color=mix(color,vec3f(.28,.98,.8),.43*line*fade);
    }
    if(abs(s.y)>.045 && item.y!=0xffffffffu){
      // 去掉像素轮廓处的半透明缝隙。正误差为看得见但没有对应碰撞的表面。
      var gap=abs(s.y);
      for(var j=0u;j<4u;j++){
        let off=array(vec2i(2,0),vec2i(-2,0),vec2i(0,2),vec2i(0,-2))[j];
        gap=min(gap,sign(s.y)*textureLoad(surfaces,pixel+off,0).y);
      }
      let issue=select(vec3f(1.,.62,.04),vec3f(1.,.09,.39),s.y>0.);
      color=mix(color,issue,.87*smoothstep(.045,.07,gap));
    }
  }
  if(debug.actors.y>0.){
    let skin=textureLoad(figure,pixel,0);
    if(textureLoad(skinWords,pixel,0).y==SKIN_SURFACE){
      color=mix(color,skin.rgb*1.32,.48);
    }
  }
  return vec4f(color,1.);
}
`,J=`struct Segment {
  @builtin(position) clip: vec4f,
  @location(0) @interpolate(linear) offset: vec2f,
  @location(1) @interpolate(flat) kind: f32,
  @location(2) @interpolate(flat) width: f32,
  @location(3) @interpolate(flat) tone: f32,
}
fn corner(j: u32) -> vec2f {
  return array(vec2f(0,-1),vec2f(1,-1),vec2f(0,1),vec2f(0,1),vec2f(1,-1),vec2f(1,1))[j];
}
// 在近裁面截断，再向两侧扩一像素，片元按到线心的距离计算覆盖率。
fn stroke(a: vec3f,b: vec3f,kind: f32,width: f32,tone: f32,j: u32) -> Segment {
  var start=debug.vp*vec4f(a,1.);
  var end=debug.vp*vec4f(b,1.);
  if(max(start.w,end.w)<CLIP_NEAR){return Segment();}
  if(start.w<CLIP_NEAR){start=mix(start,end,(CLIP_NEAR-start.w)/(end.w-start.w));}
  if(end.w<CLIP_NEAR){end=mix(end,start,(CLIP_NEAR-end.w)/(start.w-end.w));}
  let delta=(end.xy/end.w-start.xy/start.w)*debug.size.xy*.5;
  let len=length(delta);
  let uv=corner(j);
  let q=mix(start,end,uv.x);
  let offset=uv.y*(width+.7);
  let shift=vec2f(-delta.y,delta.x)/max(.001,len)*offset*2./debug.size.xy;
  return Segment(vec4f(q.xy+shift*q.w,q.zw),vec2f(offset,uv.x*len),kind,width,tone);
}
@vertex fn wire(@location(0) a: vec4f,@location(1) b: vec4f,@builtin(vertex_index) j:u32) -> Segment {
  let step=a.w==1. && max(a.z,b.z)>debug.feet.z+.015 && max(a.z,b.z)<=debug.feet.z+debug.feet.w && min(a.z,b.z)-b.w>debug.feet.z-.12;
  let kind=select(a.w,5.,step);
  return stroke(a.xyz,b.xyz,kind,select(select(.66,1.85,kind==8.||kind==10.||kind==11.),5.,kind==6.),b.w,j);
}
@fragment fn wireColor(i: Segment) -> @location(0) vec4f {
  let kind=i.kind;
  let colors=array(vec3f(.15,.79,1.),vec3f(.28,1.,.68),vec3f(1.),vec3f(1.,.05,.04),vec3f(.08,.32,1.),vec3f(1.,.88,.15));
  var rgb=colors[min(5u,u32(kind))];
  var alpha=sat(i.width+.5-abs(i.offset.x));
  if(kind>=2. && kind<=4.){return vec4f(rgb,alpha);}
  let d=1./i.clip.w;
  let surface=textureLoad(surfaces,coord(i.clip.xy/debug.size.xy),0);
  let z=surface.x;
  if(kind==8.){
    rgb=mix(vec3f(.32,.98,1.),vec3f(.035,.14,.18),smoothstep(.85,1.5,abs(i.offset.x)));
  }
  if(kind==9. || kind==10.){
    rgb=select(vec3f(.1,1.,.68),mix(vec3f(1.,.56,.06),vec3f(1.,.04,.32),1.-1./max(1.,i.tone)),i.tone>1.);
  }
  if(kind==11.){return vec4f(vec3f(1.,.78,.11),alpha*.9);}
  if(kind==6.){
    rgb=select(falseColor(i.tone),vec3f(1.,.07,.18),i.tone<0.);
    rgb=mix(rgb,vec3f(.09,.11,.16),smoothstep(3.45,4.5,abs(i.offset.x)));
  }
  if(kind==7.){
    rgb=mix(vec3f(.97,1.,.74),vec3f(.09,.12,.17),smoothstep(i.width-1.25,i.width-.45,abs(i.offset.x)));
    if(surface.w>.5){return vec4f(rgb,alpha*.82);}
  }
  if(kind<2.||kind==5.){
    alpha*=.94*(1.-smoothstep(2.,11.,d));
    if(d>z+.045){alpha*=.0725*(1.-smoothstep(4.,6.,d))*step(.5,fract(i.offset.y/9.));rgb*=.44;}
  }else if(d>z+.1){alpha*=.24;}
  return vec4f(rgb,alpha);
}
`,Y=`// 六向辐照度沿球体的世界法线重建，方向和人物 probeLobe 相同。
struct Sphere {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) @interpolate(flat) index: u32,
  @location(2) @interpolate(flat) selected: f32,
}
@group(0) @binding(10) var<storage,read_write> links: array<vec4f,8>;
@group(0) @binding(11) var<storage,read> activePoints: array<vec4f,8>;

fn gridKey(p: vec3u) -> u32 {
  let cell=p>>vec3u(2u);
  if(any(cell>=LIGHT_SHAPE)){return 0u;}
  return lightIndex(p,lightBlock(cell));
}

// 与人物共用逐列寻层和遮挡。只连接脚部实际参与插值的角点。
@compute @workgroup_size(8)
fn gatherLinks(@builtin(local_invocation_index) i:u32) {
  let point=(debug.probe.xyz-LIGHT_ORIGIN)/LIGHT_PITCH;
  let step=(vec3u(i)>>vec3u(0,1,2))&vec3u(1u);
  let base=vec3u(floor(point))+vec3u(step.xy,0);
  let layer=actorLayers(base);
  let p=vec3u(base.xy,u32(i32(base.z)+layer[step.z]));
  let key=gridKey(p);
  var weight=0.;
  if(key!=0u){
    let walls=localLight.probes[key-1u].walls;
    if((walls&0x800000u)==0u){
      let f=vec3f(fract(point.xy),(fract(point.z)-f32(layer.x))/f32(layer.y-layer.x));
      let w=select(1.-f,f,step!=vec3u(0u));
      let bounds=(vec3u(walls)>>vec3u(0,8,16))&vec3u(255u);
      weight=w.x*w.y*w.z*probeVisibility(bounds,point-vec3f(p),vec3f(0.));
    }
  }
  links[i]=vec4f(LIGHT_ORIGIN+vec3f(p)*LIGHT_PITCH,weight);
}

@vertex fn connector(@builtin(vertex_index) j:u32,@builtin(instance_index) i:u32) -> Segment {
  let q=activePoints[i];
  if(debug.probe.w==0. || q.w<.0001){return Segment();}
  var total=0.;
  for(var k=0u;k<8u;k++){total+=activePoints[k].w;}
  return stroke(debug.probe.xyz,q.xyz,7.,1.4+3.*q.w/max(.015625,total),0.,j);
}

@vertex fn ball(@builtin(vertex_index) j:u32,@builtin(instance_index) i:u32) -> Sphere {
  let forward=normalize(vec2f(-debug.right.y,debug.right.x));
  let anchor=debug.probe.xyz+vec3f(forward,0.)*select(2.5,0.,debug.probe.w>0.);
  let center=round((anchor-LIGHT_ORIGIN)/LIGHT_PITCH);
  var node=center+vec3f(vec3u(i%7u,i/7u%7u,i/49u))-vec3f(3.,3.,2.);
  let linked=i>=245u;
  if(linked){
    let entry=activePoints[i-245u];
    if(debug.probe.w==0. || entry.w<.0001){return Sphere();}
    node=round((entry.xyz-LIGHT_ORIGIN)/LIGHT_PITCH);
  }
  let key=gridKey(vec3u(node));
  if(key!=0u && (localLight.probes[key-1u].walls&0x800000u)!=0u){return Sphere();}
  // 逐列跨层插值已经补齐的留空区，不当作缺测。
  if(key==0u && probeLayer(vec3u(node),-1)>=0 && probeLayer(vec3u(node),1)>=0){return Sphere();}
  let p=LIGHT_ORIGIN+node*LIGHT_PITCH;
  let delta=p-anchor;
  if(!linked){
    // 只画人物周围的取样截面，避免后方几排样点盖住人物。
    let section=abs(dot(delta.xy,normalize(vec2f(-debug.right.y,debug.right.x))));
    if(length(delta.xy)>1.85 || section>.396 || delta.z<-.6){return Sphere();}
  }
  let q=debug.vp*vec4f(p,1.);
  if(q.w<.62){return Sphere();}
  let uv=corner(j)*2.-vec2f(1.,0.);
  let radius=select(.074,.089,linked);
  let clip=debug.vp*vec4f(p+radius*(debug.right.xyz*uv.x+debug.up.xyz*uv.y),1.);
  return Sphere(clip,uv,key,f32(linked));
}

@fragment fn shadeBall(i: Sphere) -> @location(0) vec4f {
  let d=length(i.uv);
  let aa=max(.002,fwidth(d));
  if(d>1.){discard;}
  let z=textureLoad(surfaces,coord(i.clip.xy/debug.size.xy),0).x;
  if(1./i.clip.w>z+.08 && i.selected==0.){discard;}
  let opacity=sat((1.-d)/aa);
  if(i.index==0u){
    return vec4f(1.,.055,.085,opacity*smoothstep(.61,.78,d));
  }
  let toward=normalize(cross(debug.right.xyz,debug.up.xyz));
  let n=debug.right.xyz*i.uv.x+debug.up.xyz*i.uv.y+toward*sqrt(max(0.,1.-d*d));
  let incident=probeLight(i.index-1u,n);
  let exposed=incident*exp2(exposure);
  let color=pow(exposed/(1.+brightness(exposed)),vec3f(1./2.2));
  let edge=select(vec3f(.055,.095,.12),vec3f(1.,.98,.71),i.selected>.5);
  return vec4f(mix(color,edge,smoothstep(1.-2.2*aa,1.-aa,d)),opacity);
}

// 稀疏地读表面照度。以皮肤标记而非人物矩形为遮罩，背后的墙不参与亮度。
struct Reading { count:atomic<u32>, sum:atomic<u32>, sample:f32, gap:f32 }
@group(0) @binding(12) var<storage,read_write> reading: Reading;
@compute @workgroup_size(8,8)
fn measure(@builtin(global_invocation_id) id:vec3u){
  let uv=(vec2f(id.xy)+.5)/vec2f(192.,112.);

  let mask=textureLoad(surfaces,coord(uv),0);
  // 仅记录玩家身边的蒙皮像素。第一人称下没有自己的蒙皮，改用脚部六向入射光。
  if(debug.probe.w>0. && mask.w>.5){
    let p=position(uv,CLIP_NEAR/mask.x-CLIP_NEAR/CLIP_FAR);
    if(distance(p.xy,debug.feet.xy)<max(.85,debug.right.w)){
      atomicAdd(&reading.count,1u);
      atomicAdd(&reading.sum,u32(sat(.18*textureLoad(component,coord(uv),0).w*exp2(exposure))*65535.));
    }
  }
  if(all(id.xy==vec2u(0))){
    if(debug.probe.w==0.){
      var total=0.;
      for(var i=0u;i<6u;i++){
        var n=vec3f(0.);
        n[i/2u]=select(1.,-1.,i%2u==1u);
        total+=brightness(actorBounce(debug.probe.xyz,n));
      }
      let amount=total*exp2(exposure)/6.;
      atomicStore(&reading.count,1u);
      atomicStore(&reading.sum,u32(sat(amount*.18)*65535.));
    }
    reading.sample=stopAt(vec2i(debug.size.xy*.5));
    reading.gap=textureLoad(surfaces,coord(vec2f(.5)),0).y;
  }
}
`;function X(e,t){let n=[],r=new Map,i=new Map;function a(e,t){let r=e[t],a=e[t+1],o=e[t+2],s=(Math.round(r*1e3)*1048576+Math.round(a*1e3))*131072+Math.round(o*1e3),c=i.get(s);return c||(c={x:r,y:a,z:o,id:i.size},i.set(s,c)),n.push(r,a,o),c}function o(e,t,n,i,a){let o=Math.min(e.id,t.id)*4294967296+Math.max(e.id,t.id),s=r.get(o);s?(s.paired=!0,Math.abs(n.dot(s.normal))<.997&&(s.crease=!0),i&&(s.walk=!0,s.rise=a)):r.set(o,{a:e,b:t,normal:n,walk:i,rise:a,crease:!1,paired:!1})}let s=new T,c=new T(14,14,8);e.world.collidersWithAabbIntersectingAabb(t,c,e=>{if(e.isSensor()||!e.isEnabled())return!0;let n=e.vertices(),r=e.indices();for(let e=0;e<r.length;e+=3){let i=3*r[e],c=3*r[e+1],l=3*r[e+2];if(Math.min(n[i],n[c],n[l])>t.x+13||Math.max(n[i],n[c],n[l])<t.x-13||Math.min(n[i+1],n[c+1],n[l+1])>t.y+13||Math.max(n[i+1],n[c+1],n[l+1])<t.y-13||Math.min(n[i+2],n[c+2],n[l+2])>t.z+13||Math.max(n[i+2],n[c+2],n[l+2])<t.z-13)continue;let u=a(n,i),d=a(n,c),f=a(n,l),p=new T().subVectors(d,u).cross(s.subVectors(f,u)).normalize(),m=Math.max(u.z,d.z,f.z)-Math.min(u.z,d.z,f.z),h=p.z>=Math.SQRT1_2;o(u,d,p,h,m),o(d,f,p,h,m),o(f,u,p,h,m)}return!0});function l(e,t,n){let r=e.boundary??=[],i=new T().subVectors(t,e),a=i.length();i.normalize();for(let e of r)Math.abs(a-e.length)>.08||i.dot(e.dir)<.9998||(n.paired=e.edge.paired=!0);r.push({dir:i,length:a,edge:n})}for(let e of r.values())e.paired||(l(e.a,e.b,e),l(e.b,e.a,e));let u=[];for(let{a:e,b:t,paired:n,crease:i,walk:a,rise:o}of r.values())(!n||i)&&u.push(e.x,e.y,e.z,+!!a,t.x,t.y,t.z,o);return{triangles:new Float32Array(n),edges:new Float32Array(u)}}function Z(e,t,n){let r=[];function i(e,t,n){r.push(...e,n,...t,0)}function a(e,n,r){let{mob:a,body:o,playerScale:s=1}=e.model,{yaw:c,pitch:l,mode:u}=n,d=u===`sneak`||u===`sneaking`,f=r?t.body.width:o?.width??a?.width??.6*s,p=r?t.body.height:o?.height??a?.height??(d?1.5:1.8)*s,m=r?t.height:o?.eye??a?.eye??(d?1.27:1.62)*s,{x:h,y:g,z:_}=r&&t.seat?t.position:e.feet,v=f*.5,y=(e,t)=>{let n=[[h-v,g-v,e],[h+v,g-v,e],[h+v,g+v,e],[h-v,g+v,e]];for(let e=0;e<4;e++)i(n[e],n[(e+1)%4],t);return n},b=y(_,2),x=y(_+p,2);for(let e=0;e<4;e++)i(b[e],x[e],2);let S=r?t.anchor?_+m:t.eye.z:_+m-(u===`sit`?e.model.sitDrop??0:0);y(S,3);let C=2*Math.cos(l);i([h,g,S],[h+C*Math.sin(c),g+C*Math.cos(c),S+2*Math.sin(l)],4)}e.actor.visible&&a(e.actor,t.actorPose(),!0);for(let{actor:e,pose:t}of n.values())e?.visible&&a(e,t,!1);return r}async function ee(e,t){let n=p(e,l+d+w+u+C+h+W+q+J+Y+K,`空间校对`),r=p(e,y()+W+G,`照度和缓冲区`),i=navigator.gpu.getPreferredCanvasFormat(),a={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}},o=(t,r,o=[])=>e.createRenderPipelineAsync({label:t,layout:`auto`,vertex:{module:n,entryPoint:t,buffers:o},fragment:{module:n,entryPoint:r,targets:[{format:i,blend:a}]}}),s=t=>e.createComputePipelineAsync({layout:`auto`,compute:{module:n,entryPoint:t}}),[c,m,g,b,x,T,E,D,O,k,j,M]=await Promise.all([e.createRenderPipelineAsync({label:`碰撞深度`,layout:`auto`,vertex:{module:n,entryPoint:`physics`,buffers:[{arrayStride:12,attributes:[{shaderLocation:0,offset:0,format:`float32x3`}]}]},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}),f(e,n,`compareDepth`,`rgba16float`),f(e,n,`display`,i),o(`wire`,`wireColor`,[{arrayStride:32,stepMode:`instance`,attributes:[0,1].map(e=>({shaderLocation:e,offset:16*e,format:`float32x4`}))}]),o(`connector`,`wireColor`),o(`ball`,`shadeBall`),s(`gatherLinks`),s(`measure`),f(e,r,`inspect`,`rgba16float`,`r32uint`),f(e,r,`inspectReflection`,`rgba16float`),f(e,n,`flicker`,`rgba16float`),f(e,n,`alternative`,`rgba16float`)]);return{identify:await function(e,t){let n=p(e,S(t)+A,`可见实例`);return Promise.all([`instanceVertex`,`vegetationVertex`].map(t=>e.createRenderPipelineAsync({layout:`auto`,vertex:{module:n,entryPoint:t,buffers:v},fragment:{module:n,entryPoint:`identify`,targets:[{format:`rg32uint`}]},depthStencil:{format:_(e),depthWriteEnabled:!1,depthCompare:`equal`}})))}(e,t),physics:c,compare:m,display:g,wire:b,connector:x,ball:T,gather:E,measure:D,inspect:O,reflect:k,flicker:j,alternative:M}}function te(e,t,n,r){let{gpu:i,ctx:a,world:s,view:c}=e,l=a.getConfiguration(),u=GPUBufferUsage,d=(e,t)=>i.createBuffer({size:e,usage:t}),f=d(192,u.UNIFORM|u.COPY_DST),p=d(128,u.STORAGE),m=d(16,u.STORAGE|u.COPY_SRC|u.COPY_DST),h=d(16,u.MAP_READ|u.COPY_DST),g=new Float32Array(48),_={0:c.uniform,55:f},v=[],y,x,S,C=U(e,n,f,t),w=e=>!!(e?.light||e?.collision||e?.lens||e?.plants||e?.flicker||e?.action),T,E,D,O,k,A,j,M,N,P=i.createTexture({size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING});function I(){C.prepare(T,g),e.overlay.toArray(g);let n=t.anchor??t.position;g.set([n.x,n.y,n.z,t.body.stepHeight],16),g.set([...e.post.output,+T.collision,+T.light],20);let r=e.onScreen.includes(e.actor)&&e.actor.skin.light.data;g.set(r?[r[0],r[1],r[2]-Math.max(.12,r[6]-r[2]),1]:[n.x,n.y,n.z+.15*t.body.height,0],24);let a=e.camera.matrixWorld.elements;g.set(a.slice(0,3),28),g[31]=t.body.width,g.set(a.slice(4,7),32),g[35]=t.body.height,i.queue.writeBuffer(f,0,g)}function L(r){let a=e.camera.position;if(!A||A.distanceTo(a)>2||j!==e.hiddenParts){let n=X(t.body,a);A=a.clone(),j=e.hiddenParts,D?.destroy(),O?.destroy(),D=b(i,n.triangles,u.VERTEX),O=b(i,n.edges,u.VERTEX)}let s=r.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:C.depth,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`}});s.setPipeline(n.physics),s.setBindGroup(0,o(i,n.physics,[c.uniform])),s.setVertexBuffer(0,D),s.draw(D.size/12),s.end()}function R(e,t,n,r=1,a=1){let s=e.beginComputePass();s.setPipeline(t),s.setBindGroup(0,o(i,t,n)),s.dispatchWorkgroups(r,a),s.end()}function z(e,t){let n=v.at(-1),r=n?.point.distanceTo(e);if(r<.065)return;let i=r>1,a=v.findLast(t=>t.point.distanceTo(e)>.28),o=!i&&a&&a.value>.012&&t<a.value*.7,s=o&&!n.drop;v.push({point:e,value:t,drop:o,cut:s,jump:i}),v.length>240&&v.shift()}function B(){let n=T.boxes?Z(e,t,r):[];y&&n.push(...y),x&&n.push(...x());for(let e=1;e<v.length;e++){let t=v[e-1],r=v[e];if(r.cut||r.jump)continue;let i=t.cut||v[e+1]?.cut?-1:Math.max(0,(Math.log2(Math.max(.001,r.value)/.18)+5)/9);n.push(t.point.x,t.point.y,t.point.z+.045,6,r.point.x,r.point.y,r.point.z+.045,i)}if(!n.length)return;let a=new Float32Array(n);return(!k||k.size<a.byteLength)&&(k?.destroy(),k=d(a.byteLength*2,u.VERTEX|u.COPY_DST)),i.queue.writeBuffer(k,0,a),n.length/8}return{get frozen(){return!!y&&S===e.maps},set(n){n.lens>=9&&n.lens!==T?.lens&&e.invalidate(),!n.freeze&&y&&(y=null,S=null,e.invalidate()),n.action?x??=H(e,t):x=null,w(T)!==w(n)&&a.configure({...l,usage:l.usage|(w(n)?GPUTextureUsage.COPY_SRC:0)}),T=n,T.light||(v.length=0)},surface(t,n){(w(T)||T.boxes||T.freeze)&&(I(),T.freeze&&(!y||S!==e.maps)&&(y=F(e),S=e.maps),w(T)&&(T.collision&&L(t),C.surface(t,T,n)))},resolve(e,t,n){w(T)&&(E=t.motionAt(n%2),C.resolve(e,T,t,n))},lines(r){if(!w(T)&&!T.boxes&&!T.freeze)return;let c=a.getCurrentTexture(),l=c.createView(),u={..._,7:C.mask??P.createView()};if(w(T)){let i=C.draw(r,c,T,E);!N&&(T.light||T.text&&T.collision)&&(r.clearBuffer(m),R(r,n.measure,{...i,6:s.irradiance,12:m,19:e.probeSampler,28:s.regions},24,14),r.copyBufferToBuffer(m,0,h,0,16),M=t.anchor?e.actor.feet.clone():t.position.clone())}T.light&&R(r,n.gather,{55:f,10:p,28:s.regions});let d=r.beginRenderPass({label:`调试线框`,colorAttachments:[{view:l,loadOp:`load`,storeOp:`store`}]}),g=(e,t,n,r)=>{d.setPipeline(e),d.setBindGroup(0,o(i,e,t)),r&&d.setVertexBuffer(0,r),d.draw(6,n)};T.collision&&g(n.wire,u,O.size/32,O);let v=B();if(v&&g(n.wire,u,v,k),T.light){let t={...u,11:p};g(n.connector,t,8),g(n.ball,{...t,9:e.exposure,28:s.regions},253)}d.end()},read(e){if(!M)return;let t=M;M=null,N=h.mapAsync(GPUMapMode.READ).then(()=>{let n=h.getMappedRange(),[r,i]=new Uint32Array(n),[,,a,o]=new Float32Array(n);T.light&&r&&z(t,i/r/65535),e(a,o),h.unmap(),N=null})},async dispose(){y&&e.invalidate(),w(T)&&a.configure(l),await N,C.dispose(),P.destroy();for(let e of[f,p,m,h,D,O,k])e?.destroy()}}}var Q=e=>Math.round(e*180/Math.PI),$=e=>e.toFixed(2);function ne(e,t,n,r,i){let a=te(t,e,n,r),o=m(`div`),s=m(`output`),c=m(`canvas`),l=m(`b`),u=D(t,i),d=m(`aside`,`diagnostics`,o,s,l,u.panel),f=t.budget,p=O(t,l),h,_,v=!1,y,b,x=0,S,C;function w(e,n=!1){e.text&&!y?.text&&(t.budget=h=new k(t.gpu,c)),!e.text&&y?.text&&(t.budget=f,h.dispose(),h=null),y=e,p.set(e),u.update(e),v=n,o.replaceChildren(),s.textContent=``,a.set(y),x=0}return{...a,get frozen(){return a.frozen},get freezing(){return y.freeze&&!a.frozen},get poseDelta(){return _},advance(e){return _=y.playback===`slow`?e*.1:y.playback===`step`?v?1/60:0:void 0,v=!1,_},choose:w,update:function(){a.read((e,t)=>{S=e,C=t});let n=performance.now();if(!y.text||n<x)return;x=n+140;let r=document.getElementById(`fps`).textContent,i=e.position.toArray().map($).join(`  `),l=(Q(t.prevYaw)%360+360)%360;if(o.replaceChildren(...[r+`   `+g[t.graphics.quality],`XYZ  `+i,`朝向  `+l+`° / `+Q(t.prevPitch)+`°`].map(e=>m(`span`,``,e))),o.append(c),h.paint(),(y.light||y.collision||y.plants||y.lens||y.flicker)&&!b){let e=y;b=t.pick(.5,.5).then(t=>{if(b=null,e!==y)return;let n=``;y.light&&S!==void 0?n=$(S)+` EV`:y.collision&&C!==void 0?n=$(C*100)+` cm`:t&&(n=`LOD `+t.rank),s.textContent=t?t.name+`  M`+t.material+` #`+t.instance+`  `+n:``})}},start(e){document.body.append(d),w(e)},close(){return d.remove(),p.dispose(),h&&(t.budget=f,h.dispose()),a.dispose()}}}export{ee as compile,ne as open};