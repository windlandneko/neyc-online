import{r as e,t}from"./zstddec-Z8qnrh-7.js";import{Et as n,Ot as r,at as i,it as a,q as o}from"./three.core-a5yGSFa0.js";var s=globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1,c=[`低`,`中`,`高`,`极高`],l=[60,90,120,144,180,0],u={scale:{title:`渲染倍率`,min:.33,max:1,step:.01,unit:`%`},fov:{title:`视野（FOV）`,min:45,max:105,unit:`°`},sensitivity:{title:`转向灵敏度`,min:10,max:250,unit:`%`}};function d(e,t){e.quality=t,e.scale=[.5,.55,.6,1][t];for(let n of[`shadows`,`plants`,`ground`,`occlusion`,`atmosphere`,`reflections`])e[n]=t}function f(e){try{return localStorage.getItem(`neyc:`+e)}catch{return null}}function p(e,t){try{localStorage.setItem(`neyc:`+e,t)}catch{}}var m=[`quality`,`scale`,`cap`,`fov`,`sensitivity`,`vignette`,`wind`];function h(e=s){let t=JSON.parse(f(`display`)),n=globalThis.matchMedia?.(`(prefers-reduced-motion: no-preference)`).matches,r={fresh:!t,cap:e?60:120,fov:68,sensitivity:100,vignette:!0,wind:!e&&!!n};d(r,t?.quality??(e?0:2));for(let e of m)t&&e in t&&(r[e]=t[e]);return r}function g(e){e.fresh=!1,p(`display`,JSON.stringify(e,m))}function _(e,t=innerWidth,n=innerHeight,r=devicePixelRatio){let i=e===0?Math.min(r,1920/t,1080/n):r;return[Math.round(t*i),Math.round(n*i)]}var v,y=0;function b(e,t){let n=v.createGain(),r=v.currentTime;return n.gain.setValueAtTime(e,r),n.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(v.destination),n}function x(e,t,n,r,i){let a=v.currentTime,o=v.createOscillator();o.type=e,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(n,a+r),o.connect(b(i,r)),o.start(a),o.stop(a+r)}function S(e,t,n,r){let i=v.currentTime,a=v.createBuffer(1,Math.ceil(v.sampleRate*n),v.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;let s=v.createBufferSource();s.buffer=a;let c=v.createBiquadFilter();c.type=`bandpass`,c.Q.value=.8,c.frequency.setValueAtTime(e,i),c.frequency.exponentialRampToValueAtTime(t,i+n),s.connect(c).connect(b(r,n)),s.start(i)}var C={move(){x(`sine`,1900,1300,.024,.03),S(5200,3600,.008,.05)},pick(){x(`triangle`,540,380,.075,.09),S(3200,1800,.014,.08)},back(){x(`triangle`,380,230,.09,.08),S(1900,900,.018,.06)},open(){x(`sine`,120,62,.16,.2),S(420,1700,.17,.07)}};function w(e){if(f(`ui-sound`)===`off`)return;let t=performance.now();e===`move`&&t-y<38||(y=t,v??=new AudioContext,C[e]())}function T(e,t=``,...n){let r=document.createElement(e);return t&&(r.className=t),r.append(...n),r}function E(e){let t=T(`span`);return t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}" /></svg>`,t.firstChild}function D(e,t,n){let r=T(`button`,`arrow`,E(e<0?`m15 5-7 7 7 7`:`m9 5 7 7-7 7`));return r.type=`button`,r.tabIndex=-1,r.ariaLabel=t,r.onclick=()=>n(e),r}var O=()=>document.activeElement?.matches(`input:not([type="range"]), textarea`);function k(e,t=``,n=`div`){let r=T(n,`row`);return r.tabIndex=0,r.dataset.note=t,r.append(e instanceof Node?e:T(`span`,``,e)),r.addEventListener(`pointermove`,e=>{e.pointerType!==`mouse`||r.contains(document.activeElement)||O()||(r.focus({preventScroll:!0}),w(`move`))}),r}function A(e,t,n,r){let i=k(e,r),a=T(`output`),o=0;return i.update=e=>{o=e,a.value=t[e]},i.step=e=>{i.update((o+e+t.length)%t.length),w(`pick`),n(o)},i.append(T(`div`,`pick`,D(-1,e+`，上一项`,i.step),a,D(1,e+`，下一项`,i.step))),i.press=()=>i.step(1),i}function j(e,t,n,r){let i=N(e,function(){i.update(!t),n(t)},{note:r,end:T(`span`,`switch`)});return i.role=`switch`,i.update=e=>{t=!!e,i.ariaChecked=String(t)},i.step=e=>{t!==e>0&&i.click()},i.update(t),i}function M(e,{min:t,max:n,step:r=1,stride:i=r},a,o,s){let c=k(e,s),l=T(`input`);Object.assign(l,{type:`range`,min:t,max:n,step:r,tabIndex:-1,ariaLabel:e});let u=T(`output`);c.update=e=>{l.valueAsNumber=e,u.value=a(l.valueAsNumber),l.style.setProperty(`--amount`,(l.valueAsNumber-t)/(n-t))};let d=e=>{c.update(l.valueAsNumber),o(l.valueAsNumber,e)};return l.oninput=()=>d(!1),l.onchange=()=>d(!0),c.step=e=>{l.valueAsNumber+=e*i,d(!0)},c.append(T(`div`,`gauge`,l,u)),c}function N(e,t,{note:n,end:r}={}){let i=k(e,n,`button`);return i.type=`button`,r&&i.append(...[r].flat()),i.onclick=()=>{w(`pick`),t()},i}function P(e,t,n){let r=k(e,n);return r.append(t),r.press=()=>t.focus(),r.onclick=()=>t.focus(),r}function F(e){let t=T(`div`,`rows`),n=T(`p`,`note`);return e.append(t,n),e.addEventListener(`focusin`,e=>{n.textContent=e.target.closest(`.row`)?.dataset.note??``}),t}var I=`
struct Quad { @builtin(position) clip: vec4f, @location(0) uv: vec2f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Quad {
  let p = vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Quad(vec4f(p*2.-1.,0.,1.),vec2f(p.x,1.-p.y));
}
`;function L(e,t,n){let r=e.createBuffer({size:t.byteLength,usage:n,mappedAtCreation:!0});return new Uint8Array(r.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),r.unmap(),r}function R(e,t,n,r,i,a=0){return e.createTexture({label:t,format:n,size:[r,i],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|a})}function z(e,t,n){let r=e.createShaderModule({label:n,code:t});return r.getCompilationInfo().then(e=>{for(let t of e.messages)console[t.type===`error`?`error`:`warn`](n,t.lineNum,t.linePos,t.message)}),r}function B(e,t,n,...r){return e.createRenderPipelineAsync({label:n,layout:`auto`,vertex:{module:t,entryPoint:`quad`},fragment:{module:t,entryPoint:n,targets:r.map(e=>({format:e}))}})}function V(e,t,n,r,i){let a=e.beginRenderPass({label:t.label,timestampWrites:i,colorAttachments:[{view:r,loadOp:`clear`,storeOp:`store`}]});a.setPipeline(t),a.setBindGroup(0,n),a.draw(3),a.end()}function H(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(n).flatMap(([e,t])=>t?[{binding:Number(e),resource:t instanceof GPUBuffer?{buffer:t}:t}]:[])})}function ee(e,t,n,r,i){let a=e.createCommandEncoder(),o=a.beginComputePass({label:`分层贴图`});o.setPipeline(t);for(let a of r){let r=i===void 0?a.depthOrArrayLayers:1,s=e=>a.createView({baseMipLevel:e,mipLevelCount:1,dimension:`2d-array`,baseArrayLayer:i??0,arrayLayerCount:r}),c=s(0);for(let i=1;i<a.mipLevelCount;i++){let l=s(i);o.setBindGroup(0,H(e,t,[n,c,l])),o.dispatchWorkgroups(Math.ceil(Math.max(1,a.width>>i)/8),Math.ceil(Math.max(1,a.height>>i)/8),r),c=l}}o.end(),e.queue.submit([a.finish()])}var U=16,te=49,ne=715;function re(e,t,n,i,s=.2,c=1470){let l=new a(-t,t,t,-t,s,c);l.coordinateSystem=r,l.position.copy(n).addScaledVector(e,ne),l.lookAt(n),l.updateMatrixWorld(),l.updateProjectionMatrix();let u=new o().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);for(let e of[12,13])u.elements[e]=2*Math.round(u.elements[e]*i*.5)/i;return{eye:l.position,vp:u,size:[i,i],pixelsPerMeter:i/(2*t)}}function ie(e,t){let n=15*t,r=new o;return e?r.set(0,-1,0,0,U,0,0,-n,0,0,1,0,0,0,0,1):(r.elements[5]=U,r.elements[13]=n,r)}var ae=class{vp=new o;projection=new n;uv=new Float32Array(4);update(e,t,n){let r=this.projection.copy(t).applyMatrix4(this.vp),i=r.x*.5,a=-r.y*.5,o=Math.abs(i)>Math.abs(a),s=(o?i:a)*U,c=this.uv;if(!this.camera||Math.abs(s)>2||r.z<1/3||r.z>2/3)return this.camera=re(e,te,t,n,ne-160,875),this.vp.copy(this.camera.vp),c.set([0,0,.5,.5]),{camera:this.camera};if(c[2]=.5+i,c[3]=.5+a,Math.abs(s)<.75)return;let l=Math.sign(s),u=+!o,d=l/U;c[u]=(1+c[u]+d)%1,c[u+2]-=d,this.vp.elements[12+u]+=(o?-2:2)*d;let f=[c[0]*n,c[1]*n];return l>0&&(f[u]=(f[u]+n-n/U)%n),{camera:{...this.camera,vp:ie(o,l).multiply(this.vp)},column:o,start:f}}},oe=class{window=new ae;constructor(e,t,n,r){this.size=r,this.map=R(e,`近景日影`,n,r,r),this.view=this.map.createView(),r!==1&&(this.band=R(e,`日影增量`,n,r,r/U),this.bandView=this.band.createView(),this.start=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=H(e,t,[this.bandView,this.start]))}draw(e,t,n){let{sun:r,gpu:i,pipes:a,close:o}=e,s=this.window.update(r,n,this.size);if(!s)return;let{camera:c,column:l,start:u}=s;if(e.draw(t,o,c,u?this.bandView:this.view,null,1),!u)return;i.queue.writeBuffer(this.start,0,new Uint32Array([...u,Number(l),0]));let d=t.beginRenderPass({label:`写回近景日影`,colorAttachments:[],depthStencilAttachment:{view:this.view,depthLoadOp:`load`,depthStoreOp:`store`}}),f=this.size;l?d.setScissorRect(u[0],0,f/U,f):d.setScissorRect(0,u[1],f,f/U),d.setPipeline(a.sunStrip),d.setBindGroup(0,this.group),d.draw(3),d.end()}destroy(){this.start?.destroy(),this.band?.destroy(),this.map.destroy()}},se=`// 每个线程编码 4×4 像素。普通图集用 BC7 模式 6，标高或遮挡深度有变化时
// 用模式 5 独立存储第四通道，避免阴影边缘改变反射距离。
// 位布局见 https://learn.microsoft.com/windows/win32/direct3d11/bc7-format-mode-reference
@group(0) @binding(0) var source: texture_2d_array<f32>;
@group(0) @binding(1) var<storage, read_write> blocks: array<vec4u>;

fn endpoint(color: vec4f) -> vec4u {
  let v = clamp(color, vec4f(0.), vec4f(1.)) * 255.;
  // 同一端点的四个通道共享最低位。透明与不透明的边界必须能精确落在 0、255。
  let low = u32(round(v.a)) & 1u;
  let rounded = round((v - f32(low)) * .5);
  return 2u * vec4u(clamp(rounded, vec4f(0.), vec4f(127.))) + low;
}

fn encodeBlock(id: vec3u, separate: bool) {
  let size = textureDimensions(source);
  let corner = 4u * id.xy;
  if (any(corner >= size)) { return; }

  var samples: array<vec4f, 16>;
  var sum = vec4f(0.);
  var minA = 1.;
  var maxA = 0.;
  for (var i = 0u; i < 16u; i++) {
    let p = min(size - 1u, corner + vec2u(i & 3u, i >> 2u));
    let c = textureLoad(source, p, id.z, 0);
    minA = min(minA, c.a);
    maxA = max(maxA, c.a);
    samples[i] = c;
    sum += c;
  }
  let mean = sum / 16.;
  let independent = separate && maxA > minA;
  var covariance: mat4x4f;
  for (var i = 0u; i < 16u; i++) {
    var d = samples[i] - mean;
    if (independent) { d.a = 0.; }
    covariance += mat4x4f(d * d.x, d * d.y, d * d.z, d * d.w);
  }
  var axis = covariance[0];
  for (var i = 1u; i < 4u; i++) {
    let col = covariance[i];
    if (dot(col,col) > dot(axis,axis)) { axis = col; }
  }
  axis = covariance * axis;
  axis *= inverseSqrt(max(dot(axis,axis), 1e-20));
  var lo = 0.;
  var hi = 0.;
  var projections: array<f32, 16>;
  for (var i = 0u; i < 16u; i++) {
    let t = dot(samples[i] - mean, axis);
    projections[i] = t;
    lo = min(t, lo);
    hi = max(t, hi);
  }
  // 第一个索引只有三位。必要时对调两端，省去的最高位恒为零。
  let flip = projections[0] > (lo + hi) * .5;
  let pitch = ((size.x + 63u) / 64u) * 16u;
  let block = (id.z * ((size.y + 3u) / 4u) + id.y) * pitch + id.x;
  let start = select(lo, hi, flip);
  let end = select(hi, lo, flip);
  if (independent) {
    let reverseA = samples[0].a > .5 * (minA + maxA);
    let p = vec2f(start, select(minA, maxA, reverseA));
    let signum = select(vec2f(3.), vec2f(-3.), vec2<bool>(flip, reverseA));
    let scale = signum / max(vec2f(hi - lo, maxA - minA), vec2f(1.e-8));
    var indices = vec2u(0);
    for (var i = 0u; i < 16u; i++) {
      let t = vec2f(projections[i], samples[i].a);
      let pair = vec2u(round(clamp((t - p) * scale, vec2f(0.), vec2f(3.))));
      // 两组索引分别省去第一个像素的最高位。
      if (i == 0u) { indices = min(pair, vec2u(1u)); }
      else { indices |= pair << vec2u(2u * i - 1u); }
    }
    let a = vec3u(round(clamp(mean.rgb + axis.rgb * start, vec3f(0.), vec3f(1.)) * 127.));
    let b = vec3u(round(clamp(mean.rgb + axis.rgb * end, vec3f(0.), vec3f(1.)) * 127.));
    let alpha = vec2u(round(vec2f(p.y, select(maxA, minA, reverseA)) * 255.));
    blocks[block] = vec4u(
      32u | (a.r << 8u) | (b.r << 15u) | (a.g << 22u) | (b.g << 29u),
      (b.g >> 3u) | (a.b << 4u) | (b.b << 11u) | (alpha.x << 18u) | (alpha.y << 26u),
      (alpha.y >> 6u) | (indices.x << 2u),
      (indices.x >> 30u) | (indices.y << 1u)
    );
    return;
  }
  let a = endpoint(mean + axis * start);
  let b = endpoint(mean + axis * end);
  let scale = select(15., -15., flip) / max(hi - lo, 1e-8);
  var indices = vec2u(0u);
  for (var i = 0u; i < 8u; i++) {
    let t = vec2f(projections[i], projections[i + 8u]);
    var pair = vec2u(round(clamp((t - start) * scale, vec2f(0.), vec2f(15.))));
    if (i == 0u) { pair.x = min(pair.x, 7u); }
    indices |= pair << vec2u(i * 4u);
  }

  // 7 位模式标记、8 个 7 位分量、2 个端点最低位、63 位索引。
  let x = a >> vec4u(1u);
  let y = b >> vec4u(1u);
  blocks[block] = vec4u(
    64u | (x.r << 7u) | (y.r << 14u) | (x.g << 21u) | (y.g << 28u),
    (y.g >> 4u) | (x.b << 3u) | (y.b << 10u) | (x.a << 17u) | (y.a << 24u) | (a.a << 31u),
    (b.a & 1u) | ((indices.x & 7u) << 1u) | (indices.x & 0xfffffff0u),
    indices.y
  );
}

@compute @workgroup_size(8, 8)
fn encode(@builtin(global_invocation_id) id: vec3u) {
  encodeBlock(id, false);
}

@compute @workgroup_size(8, 8)
fn encodeLight(@builtin(global_invocation_id) id: vec3u) {
  encodeBlock(id, true);
}
`;function ce(e,t=`encode`){return e.createComputePipelineAsync({label:`图集 BC7`,layout:`auto`,compute:{module:z(e,se,`图集 BC7`),entryPoint:t}})}function le(e,t,n,r){return e.createTexture({label:t,size:n,mipLevelCount:r,format:`bc7-rgba-unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})}function ue(e,t,n,r=t.height,i=1){let{width:a,mipLevelCount:o,label:s}=t,c=e.createTexture({label:s+` 上传`,size:[a,r,i],mipLevelCount:o,format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),l=0,u=Array.from({length:o},(e,t)=>{let n=Math.ceil(Math.max(1,a>>t)/4),o=Math.ceil(Math.max(1,r>>t)/4),s=256*Math.ceil(n/16),c=l;return l+=s*o*i,{mipLevel:t,w:n,h:o,offset:c,bytesPerRow:s}}),d=e.createBuffer({label:s+` 压缩块`,size:l,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});return{texture:t,source:c,write(t,r,i=1,a=0){n&&o>1&&ee(e,r.mip,n,[c]),this.compress(t,r,i,a)},compress(r,{bc7:a,bc7Light:o},s=1,l=0){let f=n?a:o,p=e.createCommandEncoder(),m=p.beginComputePass({label:`图集 BC7`});m.setPipeline(f);for(let t of u){let{mipLevel:n,w:r,h:a,offset:o,bytesPerRow:l}=t;t.group??=e.createBindGroup({layout:f.getBindGroupLayout(0),entries:[{binding:0,resource:c.createView({dimension:`2d-array`,baseMipLevel:n,mipLevelCount:1})},{binding:1,resource:{buffer:d,offset:o,size:l*a*i}}]}),m.setBindGroup(0,t.group),m.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(a/8),s)}m.end();for(let{mipLevel:e,w:n,h:i,offset:a,bytesPerRow:o}of u)p.copyBufferToTexture({buffer:d,offset:a,bytesPerRow:o,rowsPerImage:i},{texture:t,mipLevel:e,origin:[0,l,r]},[4*n,4*i,s]);e.queue.submit([p.finish()])},dispose(){c.destroy(),d.destroy()}}}function de(e,t,n,r,i,a,o){let s=[r,r,i],c=o.bc7Light?le(e,t,s,a):e.createTexture({label:t,size:s,mipLevelCount:a,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),l=i===1&&o.bc7Light?Math.min(r,512):r,u=o.bc7Light?Math.min(8,i):i,d=o.bc7Light&&ue(e,c,null,l,u);for(let t=0;t<i;t+=u){let s=Math.min(u,i-t);for(let u=0;u<r;u+=l){let f=0;for(let o=0;o<a;o++){let a=r>>o,p=f+(t*a+u)*a*4;e.queue.writeTexture({texture:d?.source??c,mipLevel:o},n,{offset:p,bytesPerRow:a*4,rowsPerImage:a},[a,l>>o,s]),f+=i*a*a*4}d?.write(t,o,s,u)}}return d?.dispose(),c}var W=[`smallPages`,`mediumPages`,`pages`,`widePages`,`treePages`,`grassPages`],et=[23,11,16,25,38,41],tt=[`workCat`,`meet`,`foldWalk`,`trimGate`];function nt(e,t){for(let[n,r]of et.entries())e[r]=t[W[n]];return e}function rt({texturePages:e,nursery:t}){let n=new Map;for(let[t,{keys:r}]of e.entries())r.forEach((e,r)=>n.set(e,128*t+r));let r=new Float32Array(12),i=new Float32Array(8);return new Float32Array(t.flatMap(e=>[n.get(e.color),n.get(e.normal),e.cutoff,e.strength,...e.tint,e.roughness,e.transmission,e.bend,e.desaturation,e.shadow,e.cross,e.fade,+!!e.card,e.roughnessMin,e.occlusion,e.vertexDiffuse,e.capture,e.distanceFade,e.brightness,e.twoSided,e.offset,e.blend,...i,...e.grass??r,...r]))}function it(e){if(e?.length!==W.length)throw Error(`模型贴图分层表缺失，请重新导出`);let t=[],n=new Set;for(let[r,{keys:i}]of e.entries()){if(!i.length||i.length>128)throw Error(`贴图分层数量超出范围`);t.push(`@group(0) @binding(${et[r]}) var ${W[r]}: texture_2d_array<f32>;`);for(let[e,a]of i.entries()){if(!/^[a-zA-Z]\w*$/.test(a)||n.has(a))throw Error(`无效的贴图名 `+a);n.add(a),t.push(`const p_${a}:i32 = ${128*r+e};`)}}for(let e of tt)n.has(e)||t.push(`const p_${e}:i32 = 0;`);return t.join(`
`)+`
`}function at(e){let t=[];return`
    struct StepMap { layer: i32, pitch: f32, size: vec2f, start: u32, end: u32 }
    const stepMaps = array(${e.map(({layer:e,pitch:n=0,size:r=[0,0],inlays:i=[]})=>{let a=t.length;for(let e of i)t.push(`vec4f(${e})`);return`StepMap(p_${e}, ${n}, vec2f(${r}), ${a}u, ${t.length}u)`}).join(`, `)});
    const stepInlays = array(${t.join(`, `)});
  `}var ot=`// 在目标平面建投影，宽高、朝向与漫游相机使用相同的米制坐标。
// 起始近似正交，抬头过程中逐步过渡到玩家的实际垂直视野。
struct Flight {
  right: vec4f, // w 是画面宽高比
  up: vec4f, // w 是线稿中心的屏幕纵向偏移
  forward: vec4f, // w 为视野半角正切
  focus: vec4f, // w 为焦平面半高
  screen: vec4f, // 分辨率、像素比、飞行进度
  drawing: vec4f, // x 为笔序进度
}
@group(0) @binding(0) var<uniform> camera: Flight;

fn project(p:vec3f) -> vec4f {
  let q = p - camera.focus.xyz;
  let w = camera.focus.w + dot(q,camera.forward.xyz)*camera.forward.w;
  return vec4f(dot(q,camera.right.xyz)/camera.right.w,
               dot(q,camera.up.xyz)+camera.up.w*w,
               .06*camera.forward.w,w);
}

// 负起点表示楼身和檐口一起抬升。消隐面和边线用相同的高度。
fn raised(p:vec3f, timing:vec2f) -> vec3f {
  let h=smoothstep(-timing.x,abs(timing.y),camera.drawing.x);
  return vec3f(p.xy,p.z*h);
}

@vertex fn cover(@location(0) point:vec3f,@location(1) timing:vec2f) -> @builtin(position) vec4f {
  if (camera.drawing.x<abs(timing.x)) { return vec4f(0.,0.,2.,1.); }
  return project(select(point,raised(point,timing),timing.x<0.));
}

struct Stroke {
  @builtin(position) clip:vec4f,
  @location(0) @interpolate(linear) offset:f32,
  @location(1) @interpolate(flat) ink:vec4f,
  @location(2) @interpolate(linear) age:f32,
  @location(3) @interpolate(flat) shade:f32,
}

@vertex fn edge(@location(0) a:vec3f,@location(1) b:vec3f,@location(2) timing:vec2f,@builtin(vertex_index) id:u32) -> Stroke {
  let now=camera.drawing.x;
  let start=abs(timing.x);
  let end=abs(timing.y);
  let hidden=Stroke(vec4f(0.,0.,2.,1.),0.,vec4f(0.),0.,0.);
  if (now<=start) { return hidden; }
  let lift=timing.x<0.;
  let amount=clamp((now-start)/max(end-start,.00001),0.,1.);
  var p=project(select(a,raised(a,timing),lift));
  var q=project(select(mix(a,b,amount),raised(b,timing),lift));
  // 投影除法之前先把越过相机近面的线段裁掉。
  if (p.w<p.z && q.w<q.z) {
    return hidden;
  }
  if (p.w<p.z) { p=mix(p,q,(p.z-p.w)/(q.w-p.w)); }
  if (q.w<q.z) { q=mix(q,p,(q.z-q.w)/(p.w-q.w)); }
  let direction = (q.xy/q.w-p.xy/p.w)*camera.screen.xy;
  let normal = vec2f(-direction.y,direction.x)/max(length(direction),.0001);
  let color = array<vec4f,3>(vec4f(.635,.718,.839,1.),
                              vec4f(.545,.651,.824,.825),
                              vec4f(.961,.969,1.,1.325))[id/6u];
  // 线宽以画面中的校园大小为准。
  let plan=min(camera.screen.y*1.49,camera.screen.x*1.52);
  let unit=max(plan/3360.,.32*camera.screen.z);
  let halfWidth = color.w*unit*(1.10+smoothstep(.5,.95,camera.screen.w)*.27);
  let corner = array<vec2f,6>(vec2f(0.,-1.),vec2f(1.,-1.),vec2f(0.,1.),
                              vec2f(0.,1.),vec2f(1.,-1.),vec2f(1.,1.))[id%6u];
  var point=mix(p,q,corner.x);
  let offset = (halfWidth+.8)*corner.y;
  let delta = normal*offset*2./camera.screen.xy;
  point=vec4f(point.xy+delta*point.w,point.zw);
  let age=now-mix(start,min(now,end),corner.x);
  let shade=select(1.,mix(.58,1.,smoothstep(.05,.4,camera.screen.w)),timing.y<0.);
  let fade=select(1.,smoothstep(0.,.14,amount),lift);
  return Stroke(point,offset,vec4f(color.rgb,halfWidth),select(age,.1,lift),shade*fade);
}

@fragment fn stroke(s:Stroke) -> @location(0) vec4f {
  let t=camera.screen.w;
  let width=camera.screen.x;
  let height=camera.screen.y;
  let plan=min(height*1.49,width*1.52);
  let radius=length((s.clip.xy-camera.screen.xy*vec2f(.5,.43))/vec2f(min(width*.51,plan*.50),plan*.30));
  let border=mix(1.-smoothstep(.35,1.04,radius),1.,smoothstep(.04,.38,t));
  let distance=1./(s.clip.w*camera.forward.w);
  let haze=1.-.8*smoothstep(55.,290.,distance)*smoothstep(.63,.94,t);
  let tip=1.-smoothstep(0.,.012,s.age);
  let opacity=clamp(s.ink.w+.5+.13*tip-abs(s.offset),0.,1.)*border*haze*s.shade;
  return vec4f(mix(s.ink.rgb,vec3f(1.),.54*tip)*opacity,opacity);
}
`;async function st(e,t){let n=z(e,ot,`校园线稿进场`),r={shaderLocation:0,offset:0,format:`float32x3`},i={shaderLocation:1,offset:12,format:`float32x2`},a={format:`depth32float`,depthCompare:`greater-equal`},o={operation:`add`,srcFactor:`one`,dstFactor:`one-minus-src-alpha`},[s,c]=await Promise.all([e.createRenderPipelineAsync({label:`线稿遮挡面`,layout:`auto`,vertex:{module:n,entryPoint:`cover`,buffers:[{arrayStride:20,attributes:[r,i]}]},depthStencil:{...a,depthWriteEnabled:!0,depthBias:-4,depthBiasSlopeScale:-1.5}}),e.createRenderPipelineAsync({label:`线稿轮廓`,layout:`auto`,vertex:{module:n,entryPoint:`edge`,buffers:[{arrayStride:32,stepMode:`instance`,attributes:[r,{shaderLocation:1,offset:12,format:`float32x3`},{...i,shaderLocation:2,offset:24}]}]},fragment:{module:n,entryPoint:`stroke`,targets:[{format:t,blend:{color:o,alpha:o}}]},depthStencil:{...a,depthWriteEnabled:!1}})]);return{walls:s,lines:c,format:t}}var ct=[{arrayStride:8,attributes:[{shaderLocation:0,offset:0,format:`sint16x4`}]}];function lt(e){return`
  const palette=array(${e.map(e=>`0x`+e+`u`).join(`,`)});
  @group(0) @binding(0) var<uniform> vp:mat4x4f;
  struct Surface {
    @builtin(position) clip:vec4f,
    @location(0) @interpolate(flat) color:vec4f,
    @location(1) world:vec3f,
  }
  @vertex fn plan(@location(0) p:vec4i)->Surface{
    let pos=vec3f(vec2f(p.xy)/64.,f32(p.z)*.0058);
    let rgb=palette[p.w];
    let c=vec3f(vec3u(rgb>>16u,(rgb>>8u)&255u,rgb&255u))/255.;
    return Surface(vp*vec4f(pos,1.),vec4f(c,select(0.,1.,p.w>=16)),pos);
  }`}var ut=`${lt([`6e8277`,`4f715a`,`c6b399`,`d9d6cf`,`cdcac6`,`c0928e`,`bb9790`,`94afa6`,`87a189`,`628da6`,`9fa4aa`,`bbbaba`,`a6a7aa`,`fffef6`,`ddad59`,`fffaf0`,`aba8ad`,`9e9ea5`,`aaa8a4`,`b9aca5`])}
  @fragment fn ink(i:Surface)->@location(0) vec4f{
    let n=normalize(cross(dpdx(i.world),dpdy(i.world)));
    let sun=vec3f(-.67,.54,.5);
    let shade=.86+.12*dot(sun,n)+.12*abs(n.z);
    let detail=mix(1.,shade,i.color.a);
    let c=i.color.rgb*detail;
    let mist=smoothstep(70.,210.,1./max(i.clip.w,.00001));
    return vec4f(mix(c,vec3f(.64,.644,.657),mist*.19),1.);
  }`;function dt(e,t,a,s){let c=t.getContext(`webgpu`),l=navigator.gpu.getPreferredCanvasFormat();c.configure({device:e,format:l,alphaMode:`opaque`});let u=e.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),d=H(e,s,[u]),f=new o,p=new i(36,1,.4,1500);p.coordinateSystem=r,p.up.set(0,0,1);let m=document.querySelector(`#north`),h=new n,g=new n,_=1/0,v=1/0,y=1/0,b=-1/0,x=new Float32Array(16),S,C;new ResizeObserver(()=>{let{clientWidth:n,clientHeight:r}=t;n&&C!==r/n&&(C=r/n,t.width=640,t.height=Math.round(640*C),S?.destroy(),S=e.createTexture({size:[t.width,t.height],format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),p.aspect=1/C,p.fov=C>.8?46:36,p.updateProjectionMatrix(),_=1/0)}).observe(t);function w(n,r){if(!S)return;let{x:i,y:o,z:l}=r.eye,{yaw:T}=r;if(Math.abs(i-_)+Math.abs(o-v)+Math.abs(l-y)<.015&&Math.abs(b-T)<55e-5)return;_=i,v=o,y=l,b=T;let E=1+Math.max(0,l-5)/62,D=Math.sin(T),O=Math.cos(T),k=.83+Math.min(.67,Math.max(0,l-6)*.009),A=93*E,j=A*Math.tan(p.fov*Math.PI/360)*.607/Math.sin(k),M=A*Math.cos(k);p.position.set(i-D*M,o-O*M,A*Math.sin(k)),g.set(i+D*j,o+O*j,0),p.lookAt(g),p.updateMatrixWorld(),f.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),e.queue.writeBuffer(u,0,f.toArray(x));let N=n.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`,clearValue:[.44,.51,.47,1]}],depthStencilAttachment:{view:S.createView(),depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});N.setPipeline(s),N.setBindGroup(0,d),N.setVertexBuffer(0,a),N.draw(a.size/ct[0].arrayStride),N.end();let P=(1-h.set(i,o,0).project(p).y)*.5;t.parentElement.style.setProperty(`--player-y`,P*100+`%`);function F(e,t,n,r){let a=(t*O-n*D)*C,s=-(t*D+n*O)*Math.sin(k),c=Math.min(.5/Math.max(1e-6,Math.abs(a)),(s<0?P:1-P)/Math.max(1e-6,Math.abs(s))),l=.5+a*c,u=P+s*c;if(r){let e=h.set(i+t,o+n,0).project(p);e.z<1&&e.z>0&&Math.abs(e.x)<.985&&Math.abs(e.y)<.985&&(l=.5+.5*e.x,u=.5-.5*e.y);let r=Math.hypot(l-.5,(u-P)*C);r>1e-6&&r<.056&&(l=.5+(l-.5)*.056/r,u=P+(u-P)*.056/r)}return r&&Math.hypot(l-r.left,(u-r.top)*C)<.063&&(Math.abs(u-.5)>.46?l+=l>.5?-.069:.069:u+=(u>.5?-.069:.069)/C),e.style.left=100*l+`%`,e.style.top=100*u+`%`,{left:l,top:u}}let I=F(m,0,1);w.mark=(e,t)=>F(e,t.x-i,t.y-o,I)}return w}async function en(e){let t=[0,1,2].map(t=>e.createTexture({label:`实体遮挡 `+t,size:[512>>t*2,288>>t*2],format:`r32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView()),[n,r]=await Promise.all([!0,!1].map(t=>B(e,e.createShaderModule({code:I+`
  @group(0) @binding(0) var source:${t?`texture_depth_2d`:`texture_2d<f32>`};
  ${t?`@group(0) @binding(1) var point:sampler;`:``}
  @fragment fn reduce(i:Quad) -> @location(0) f32 {
    let p=vec2i(i.clip.xy);
    ${t?`
    let dim=vec2i(textureDimensions(source));
    let size=vec2i(512,288);
    let lo=p*dim/size;
    let hi=((p+1)*dim+size-1)/size;
    // 末对往回靠一格，不读相邻区域。覆盖宽或高仅一像素时只保留左列或上行。
    var z=vec4f(1.);
    for(var y=lo.y;y<hi.y;y+=2){
      for(var x=lo.x;x<hi.x;x+=2){
        let center=min(vec2i(x,y)+1,max(hi-1,lo+1));
        z=min(z,textureGather(source,point,vec2f(center)/vec2f(dim)));
      }
    }
    if(hi.x-lo.x==1){z=z.xxww;}
    if(hi.y-lo.y==1){z=z.wzzw;}
    return min(min(z.x,z.y),min(z.z,z.w));
    `:`
    let lo=p*4;
    var z=1.;
    for(var y=lo.y;y<lo.y+4;y++){
      for(var x=lo.x;x<lo.x+4;x++){
        z=min(z,textureLoad(source,vec2i(x,y),0).x);
      }
    }
    return z;
    `}
  }`}),`reduce`,`r32float`))),i=e.createSampler(),a=t.slice(1).map((n,i)=>[r,H(e,r,[t[i]]),n]);return{levels:t,setup(r){let o=H(e,n,[r,i]);return e=>{V(e,n,o,t[0]);for(let t of a)V(e,...t)}}}}var tn=2**18,nn=540/Math.tan(34*Math.PI/180),rn=0,an=1,on=2,sn=3,cn=4,ln=5,un=6,dn=7,er=8;function tr(e){let t=e.batches.map(e=>e.slice()),n=Object.entries(e.treeLevels),r=t.length*12,i=new Uint32Array(r+n.reduce((e,[,t])=>e+4*t.levels.length,0)),a=new Map(n.map(([e])=>[Number(e),[Number(e)]])),o=new Float32Array(i.buffer),s=new Set(e.lawnBatches),c=new Set,l=new Set(e.panes),u=new Set(e.litter),d=new Set(e.meshletBatches),f=new Set([...u,...e.cutouts]);for(let[n,r,s,c,l,u]of e.lod){let e=n*12;if(a.has(n)){a.get(n).push(t.length),t.push([r,s,t[n][2],0,l,1,t[n][6]]);continue}let d=e;for(;i[d];)d++;i[d]=t.length,o[d+4]=c/nn,u||(i[e+(d===e?3:7)]=t.length),f.has(n)&&f.add(t.length),t.push([r,s,t[n][2],0,l,t[n][5],t[n][6]])}let p=new Set,m=new Set,h=[[],[]];for(let[t,n]of e.batches.entries()){let g=t*12;if(a.has(t)){let l=a.get(t),{levels:u,height:d,card:f,tuft:_,crown:v,top:y,pruned:b}=e.treeLevels[t];i.set([r/4,u.length],g),v!==null&&p.add(l[u[v][0]]),b&&(f||y)&&(p.add(l[b]),i[g+7]=l[b]);let x=Math.min(2,v??u.length-1);for(let e=0;e<x;e++)m.add(l[u[e][0]]);if(o[g+4]=d,_){o[g+5]=_;for(let e of l)c.add(e)}o.set(n.slice(7),g+8),i[g+11]=s.has(t)?on:er;let S=new Set;for(let[e,n,a,c]of u)i.set([l[e],l[c]],r),o.set([n,a],r+2),s.has(t)||S.add(l[c]),r+=4;for(let e of h)e.push(...S);continue}let _=rn;d.has(t)?_=dn:l.has(t)?_=ln:n[6]?_=cn:n[5]?_=an:u.has(t)&&(_=sn,o[g+4]=1/nn),_===rn&&f.has(t)&&(_=un);let v=i[g+3]||t,y=_===an?v:i[g+7]||v,b=_===an?t:y;h[0].push(b),h[1].push(y);let x=i[g+2]||i[g+1]||i[g];x&&b!==x&&h[0].push(x),x&&y!==x&&h[1].push(x),i[g+3]=b,i[g+7]=y,o.set(n.slice(7),g+8),i[g+11]=_}return{rows:t,lod:i,arrange:function(n){let r=e.batches.length;for(let[i,a]of t.entries()){let t=i<e.batches.length?i:e.lod[i-e.batches.length][0];d.has(t)?a[3]=t:(a[3]=r,r+=c.has(i)?Math.min(a[4]*(n?5:1),tn):a[4])}return r},cutouts:f,shadowLOD:h,crowns:p,closePlants:m}}function*nr({segments:e,pages:t,size:n,stride:r}){let i=0;for(let a of t){let t=e[i][2],o=(e[a]?.[2]??n)-t;yield{base:t/r,stride:r,size:o,segments:e.slice(i,a)},i=a}}function*rr(e){for(let[t,n]of Object.entries(e))if(t===`geometry`)for(let e of nr(n))yield[t,e];else yield[t,n]}function ir(e,t,n,r){let i=[],a=new Uint32Array(e.length*6);for(let[o,[,s,,c]]of e.entries()){let{stream:e,offset:l}=t.locations.get(o);i.push(e),a.set([s,0,r[o],l,n?c:0,c],o*6)}return{commands:a,streams:i}}function ar(e,t,{scene:n,sampler:r,depth:i,materialData:a,size:o,allocate:s}){let c=Math.min(3,1+Math.floor(Math.log2(Math.max(...o)))),l=s(`遮蔽线性视深`,o,`r16float`,c),u=Array.from({length:c},(e,t)=>l.createView({baseMipLevel:t,mipLevelCount:1})),d=[`遮蔽历史 A`,`遮蔽历史 B`].map(e=>s(e,o,`rg16float`).createView()),f=s(`地平线遮蔽`,o,`r8unorm`).createView(),p=s(`遮蔽边缘`,o,`r8unorm`).createView();function m(t,n,...r){let i=H(e,t,n),a=r.map(e=>({view:e,loadOp:`clear`,storeOp:`store`}));return e=>{let n=e.beginRenderPass({label:t.label,colorAttachments:a});n.setPipeline(t),n.setBindGroup(0,i),n.draw(3),n.end()}}let h=[m(t.aoPrefilter,{2:i},u[0])];for(let e=1;e<c;e++)h.push(m(t.aoReduce,{5:u[e-1]},u[e]));h.push(m(t.aoMain,{0:n,2:i,5:l.createView(),16:a},f,p));let[g,_]=d,v=m(t.aoTemporal,{0:n,1:r,3:g,4:f,5:u[0]},_),y=m(t.aoDenoiseHalf,{4:_,6:p},f,g),b=m(t.aoDenoiseHalfFinal,{4:f,5:u[0],6:p},_);return{visibility:_,draw(e){for(let t of h)t(e);v(e),y(e),b(e)}}}var G=`// 光照 A 为 0 时代表动态牌面，.5～1 编码地面人物透光率，负值代表叶片，1 是静态实体，2 加不透明度代表透光件。
// 蒙皮 A 的整数部分选择显示变换，小数部分保存运动类别。
const paneLayer = 2.;
const actorMask = 3.;

fn actorSurface(tag: f32) -> bool {
  return (tag > 0. && tag < .5) || (tag > 1. && tag < paneLayer);
}
const mixedSurface = vec2u(0xffffffffu, 0u);

struct Instance { model:mat4x4f, bounds:vec4f }

struct Scene {
  vp:mat4x4f,
  inv:mat4x4f,
  previous:mat4x4f,
  closeLight:mat4x4f,
  sunLight:mat4x4f,
  eye:vec4f,
  sun:vec4f,
  screen:vec4f, // 输入宽高、原生快速收敛权重、焦距（像素）
  planes:array<vec4f,6>,
  fade:vec4f, // 换档进度、切镜标记、镜头状态（1 在动，2 静止并沿用遮挡图，3 静止但遮挡图要更新）、帧号
  plazaFrame:vec4f,
  plazaWest:vec4f,
  plazaEast:vec4f,
  plazaEnds:vec4f,
  plazaTile:vec4f,
  effects:vec4f,
  daylight:vec4f,
  detail:vec4f,
  hiddenA:vec4f,
  hiddenB:vec4f,
  landingU:vec4f,
  landingV:vec4f,
  ground:vec4f,
  wearFrame:vec4f,
  lawn:vec4f,
  plazaSouth:vec4f,
  hiddenRange:vec4f,
  gateUV:vec4f,
  skyR:vec4f,
  skyG:vec4f,
  skyB:vec4f,
  weather:vec4f, // 大气档位、帧间秒数、原生历史无效权重、首次或传送时重置测光
  groundField:vec4f,
  wind:vec4f, // 地面风向、当前与上一帧的播放秒数
  shadowWindow:vec4f, // 循环图原点、眼点在局部日影中的位置
  quality:vec2f, // 档位、内部倍率
  nearDepthRange:f32, // 近景日影光向纵深（米）
  treeWind:vec3f, // 风强、当前和上一帧树木风动时间
  clearingAt:vec4f, // 俯视时要看清的场地：中心、长轴方向
  clearing:vec4f, // 半长、半宽、地面高度、是否启用
}
@group(0) @binding(0) var<uniform> scene:Scene;
// 投影抖动会把当前矩阵的 X、Y 行沿 W 行平移。相机的朝向不影响这两个量。
fn temporalJitter(vp: mat4x4f) -> vec2f {
  let w = vec3f(vp[0].w, vp[1].w, vp[2].w);
  let x = vec3f(vp[0].x, vp[1].x, vp[2].x);
  let y = vec3f(vp[0].y, vp[1].y, vp[2].y);
  return vec2f(dot(x, w), dot(y, w)) * vec2f(.5, -.5) / dot(w, w);
}

fn sat(x:f32) -> f32 { return clamp(x,0.,1.); }
fn brightness(c:vec3f) -> f32 {return dot(c,vec3f(.2126,.7152,.0722));}

// XeGTAO SpatioTemporalNoise。64×64 Hilbert 序列每帧平移，64 帧一轮。
fn spatioTemporalNoise(pixel: vec2u, frame: u32) -> vec2f {
  var p = vec2i(pixel & vec2u(63u));
  var index = 0u;
  for (var step = 32i; step > 0; step /= 2) {
    let rx = u32((p.x & step) != 0);
    let ry = u32((p.y & step) != 0);
    index += u32(step * step) * ((3u * rx) ^ ry);
    if (ry == 0u) {
      if (rx != 0u) {
        p = 63 - p;
      }
      p = p.yx;
    }
  }
  index += 288u * (frame % 64u);
  return fract(0.5 + vec2f(0.7548776865, 0.5698403120) * f32(index));
}

fn noise21(p:vec2f) -> f32 {
  var v=fract(vec3f(p.xyx)*.1031);
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}

// 可见流的低 22 位索引物体，接着是分株间距（厘米）和方向，最高两位标记植被类型。
const OBJECT_INDEX = 0x003fffffu;
const SPRIG_INSTANCE = 0x40000000u;
const TURF_INSTANCE = 0x80000000u;

fn skyUV(dir:vec3f) -> vec2f {
  return vec2f(fract(.5-atan2(dir.y,dir.x)*.159155),clamp(asin(clamp(dir.z,0.,1.))*.63662,.001,.999));
}

fn skyDiffuse(n: vec3f) -> vec3f {
  let dir = vec4f(n, 1.);
  return max(vec3f(0.), vec3f(dot(scene.skyR, dir), dot(scene.skyG, dir), dot(scene.skyB, dir)));
}

// WebGPU 主视图使用反向深度。与 PerspectiveCamera 的近远裁面一致。
const CLIP_NEAR = .044;
const CLIP_FAR = 1650.;
fn viewDepth(z: f32) -> f32 {
  return CLIP_NEAR / mix(CLIP_NEAR / CLIP_FAR, 1., z);
}

// GTAO 半径同时供采样和漫射光合成使用。
// 地表和植被的光照已含纹素以上的遮挡，只补近处接触。其余表面靠 62.5 厘米一格的光照场，
// 桌椅这类比格子小的遮挡全由这里补，半径不能小于场的两格。
const AO_RADIUS = 4.;
const AO_MAX_PIXELS = 48.;
const AO_FIELD_RADIUS = 2.;
const AO_FIELD_PIXELS = 256.;
fn horizonRadius(pixelWidth: f32, mapped: bool) -> f32 {
  let near = min(AO_RADIUS, AO_MAX_PIXELS * pixelWidth);
  return select(max(near, min(AO_FIELD_RADIUS, AO_FIELD_PIXELS * pixelWidth)), near, mapped);
}
`,or=`struct Draw { count:u32, activeCount:atomic<u32>, first:u32, base:i32, firstInstance:u32, start:u32 }
struct Level {
  batch:vec3u, nearShadow:u32,
  feature:vec3f, farShadow:u32,
  extent:vec3f, kind:u32,
}
const SOLID=0u;
const CANOPY=1u;
const TURF=2u;
const LITTER=3u;
const SPRIG=4u;
const GLASS=5u;
const CLUSTERED=7u;
const TREE=8u;
struct Transition { blend:f32, stamp:u32 }
@group(0) @binding(1) var<storage,read> objects:array<Instance>;
@group(0) @binding(2) var<storage,read_write> draws:array<Draw>;
struct Visible { source:u32, fade:f32, slot:u32 }
@group(0) @binding(3) var<storage,read_write> visible:array<Visible>;
@group(0) @binding(4) var<storage,read> levels:array<vec4u>;
@group(0) @binding(5) var<storage,read_write> states:array<Transition>;
@group(0) @binding(9) var<storage,read> roots:array<u32>;

// 求包围球的投影切线。沿每个屏幕轴，切点相对球心投影的偏移 t 满足
// (clip.w / radius)² t² = |axis - t * w|²。直接用本帧矩阵，含宽高比和抖动。
fn sphereRect(clip:vec4f,radius:f32)->vec4f{
  let rows=transpose(scene.vp);
  let w=rows[3].xyz;
  let p=clip.xy/clip.w;
  let x=rows[0].xyz-p.x*w;
  let y=rows[1].xyz-p.y*w;
  let a=radius*radius/(clip.w*clip.w-radius*radius*dot(w,w));
  let shift=-a*vec2f(dot(x,w),dot(y,w));
  let center=(p+shift)*vec2f(.5,-.5)+.5;
  let extent=.5*sqrt(shift*shift+a*vec2f(dot(x,x),dot(y,y)));
  return vec4f(center-extent,center+extent);
}

fn emit(batch:u32,source:u32,fade:f32){
  let slot=draws[batch].start+atomicAdd(&draws[batch].activeCount,1u);
  visible[slot]=Visible(source,fade,slot);
}

fn emitGrass(batch:u32,source:u32,fade:f32,shrink:u32){
  let offset=atomicAdd(&draws[batch].activeCount,1u);
  if(offset>=tuftSlots){atomicSub(&draws[batch].activeCount,1u); return;}
  let slot=draws[batch].start+offset;
  visible[slot]=Visible(source,fade,slot|(shrink<<22u));
}

// 同一株的两级共用进度。低两个半字节存到达级和出发级，帧号加一，零表示从未入镜。
struct History { origin:u32, goal:u32, blend:f32, initial:bool }
fn historyOf(index:u32)->History{
  let state=states[index];
  let last=(state.stamp>>8u)-1u;
  let initial=state.stamp==0u || scene.fade.y>0. || ((u32(scene.fade.w)+16384u-last)%16384u)>6u;
  return History((state.stamp>>4u)&15u,state.stamp&15u,state.blend,initial);
}

fn hysteresis(h:History,beyond:bool)->f32{
  return select(select(.945,1.055,beyond),1.,h.initial);
}

fn boundary(h:History,rank:u32)->f32{
  return hysteresis(h,h.goal>rank);
}

struct Change { first:u32, second:u32, weight:f32 }
fn changeLevel(index:u32,h:History,destination:u32,instant:bool,step:f32)->Change{
  var start=h.origin;
  var goal=h.goal;
  var t=h.blend;
  if(h.initial || instant){
    start=destination;
    goal=destination;
    t=1.;
  }else if(goal!=destination){
    if(start==destination){
      // 刚越过回差带便折返时，让原先那两级沿同一条曲线倒放。
      start=goal;
      goal=destination;
      t=1.-t;
    }else if(t>=1.){
      start=goal;
      goal=destination;
      t=0.;
    }
  }
  t=min(1.,t+step);
  if(t>=1.){start=goal;}
  states[index]=Transition(t,((u32(scene.fade.w)+1u)<<8u)|(start<<4u)|goal);
  return Change(start,goal,select(smoothstep(0.,1.,t),0.,start==goal));
}

fn plantChange(index:u32,h:History,destination:u32)->Change{
  // 画面常量按建筑的 180 毫秒计，植被换级用 300 毫秒。
  return changeLevel(index,h,destination,false,scene.fade.x*.6);
}

// 普通桌面 LODBias.All，主相机与日影使用同一份预制体。
fn plantBias()->f32{
  return vec4f(2.,1.5,1.,1.)[u32(scene.quality.x)];
}

// 一株的相邻级别在同一张噪声图上分配互补区间，末级的交叉面和叶冠也在其中。
fn treePart(batch:u32,index:u32,lo:f32,hi:f32){
  if(hi<=lo){return;}
  let band=select(bitcast<f32>(pack2x16float(vec2f(lo,hi))),0.,lo==0. && hi==1.);
  emit(batch,index,band);
}

// 俯视踢球时，挡在镜头和球场之间的树淡出。把树干上几处沿视线投到地面，看离场地还有几个冠幅。
fn unveiled(b:vec4f,crown:f32)->f32{
  if(scene.clearing.w==0.){return 1.;}
  let axis=scene.clearingAt.zw;
  let eye=scene.eye.xyz-vec3f(scene.clearingAt.xy,scene.clearing.z);
  let tree=b.xyz-vec3f(scene.clearingAt.xy,scene.clearing.z);
  var gap=1.;
  for(var i=-2;i<=2;i++){
    let height=tree.z+f32(i)*.4*b.w;
    let t=eye.z/max(eye.z-height,1.);
    let p=mix(eye.xy,tree.xy,t);
    let past=max(abs(vec2f(dot(p,axis),dot(p,vec2f(-axis.y,axis.x))))-scene.clearing.xy,vec2f(0.));
    gap=min(gap,length(past)/(crown*t));
  }
  return smoothstep(.5,1.,gap);
}

fn treeCoverage(index:u32,level:Level,fraction:f32,shadow:bool,keep:f32){
  let screenHeight=select(scene.screen.y/scene.quality.y,scene.previous[1].x,shadow);
  if(fraction*screenHeight<2.){return;}
  let height=fraction*scene.detail.y/plantBias();
  let last=level.batch.x+level.batch.y-1u;
  var upper=1.;
  var start=0.;
  for(var i=level.batch.x;i<last;i++){
    let row=levels[i];
    let lower=bitcast<f32>(row.z);
    if(height>lower){
      if(shadow){emit(row.y,index,0.);return;}
      let width=bitcast<f32>(row.w);
      let end=mix(lower,upper,width);
      if(height>=end){treePart(row.x,index,0.,keep);return;}
      start=smoothstep(lower,end,height);
      treePart(row.x,index,0.,min(start,keep));
      if(i+1u<last){
        treePart(levels[i+1u].x,index,start,keep);
        return;
      }
      break;
    }
    upper=lower;
  }
  if(shadow){emit(levels[last].y,index,0.);return;}

  // 树自身上轴的投影缩短到冠幅以内时，逐步让俯视叶冠占据竖片失去的投影。
  // 相机转头不改变单株的视线，斜坡、倾斜树干和非等比缩放都按实例计算。
  if(level.farShadow!=0u){
    let tree=objects[index];
    let view=normalize(scene.eye.xyz-tree.bounds.xyz);
    let up=tree.model[2].xyz;
    let across=cross(up,view);
    var share=0.;
    if(length(across)>0.){
      let side=normalize(across);
      let axes=vec2f(dot(tree.model[0].xyz,side),dot(tree.model[1].xyz,side));
      let width=2.*length(axes*level.extent.xy);
      share=smoothstep(0.,width,level.feature.x*length(across));
    }
    let split=mix(start,1.,share);
    let pixels=u32(clamp(round(fraction*scene.screen.y),1.,255.));
    treePart(level.farShadow,index|(pixels<<22u),split,keep);
    treePart(levels[last].x,index,start,min(split,keep));
  }else{
    treePart(levels[last].x,index,start,keep);
  }
}

fn drawChange(ids:vec4u,source:u32,change:Change){
  emit(ids[change.first],source,-change.weight);
  if(change.weight>0.){emit(ids[change.second],source,change.weight);}
}

fn canopyCoverage(index:u32,batch:u32,level:Level,height:f32){
  let ids=vec4u(batch,level.batch);
  let limits=vec4f(1.,.6,.3,.15)*(plantBias()/3.75);
  let h=historyOf(index);
  var rank=0u;
  while(rank<3u && ids[rank+1u]!=0u){
    if(draws[ids[rank]].base>=0 && height>limits[rank+1u]*boundary(h,rank)){break;}
    rank++;
  }
  let unloaded=draws[ids[h.origin]].base<0 || draws[ids[h.goal]].base<0;
  drawChange(ids,index,changeLevel(index,h,rank,unloaded,scene.fade.x*.6));
}

fn grassCoverage(source:u32,level:Level,height:f32,spacing:u32){
  let index=source&OBJECT_INDEX;
  let h=historyOf(index);
  let last=level.batch.y-1u;
  var rank=0u;
  while(rank<last && height<bitcast<f32>(levels[level.batch.x+rank].z)*boundary(h,rank)){rank++;}
  let change=plantChange(index,h,rank);
  // 草皮边界只收低草尖。槽号高十位传缩短比例，分株和正在过渡的两级同步收低。
  let end=levels[level.batch.x+last];
  let lower=bitcast<f32>(end.z);
  let shrink=u32(round((1.-smoothstep(lower,lower*(1.+bitcast<f32>(end.w)),height))*1023.));
  let count=select(1u,5u,spacing>0u);
  for(var k=0u;k<count;k++){
    let stem=source | (k<<27u) | (spacing<<22u);
    emitGrass(levels[level.batch.x+change.first].x,stem,-change.weight,shrink);
    if(change.weight>0.){emitGrass(levels[level.batch.x+change.second].x,stem,change.weight,shrink);}
  }
}

fn instance(i:u32,primary:bool){
  let model=objects[i].model;
  // 源物体编号在主视图、拾取及两级阴影中一致。
  let id=model[3].w;
  if(scene.detail.z>0. && id>0.){
    if(id>=scene.hiddenRange.x && id<=scene.hiddenRange.y){return;}
    if(id>=scene.hiddenRange.z && id<=scene.hiddenRange.w){return;}
    if(any(scene.hiddenA==vec4f(id))||any(scene.hiddenB==vec4f(id))){return;}
  }
  let batch=u32(model[2].w);
  let a=levels[batch*3u];
  let limits=levels[batch*3u+1u];
  let bounds=levels[batch*3u+2u];
  let level=Level(a.xyz,a.w,bitcast<vec3f>(limits.xyz),limits.w,bitcast<vec3f>(bounds.xyz),bounds.w);
  let turf=level.kind==TURF;
  let shadow=scene.eye.w!=0.;
  if(!shadow && (level.kind==CLUSTERED)!=primary){return;}
  if(shadow && (turf || level.kind==SPRIG || level.kind==GLASS)){return;}
  var source=i;
  var height=0.;
  var spacing=0u;
  if(turf){
    let d=distance(scene.eye.xyz,objects[i].bounds.xyz);
    let span=length(model[0].xyz);
    var size=level.feature.x*max(span,length(model[2].xyz));
    if(level.feature.y>0.){
      size=level.feature.y*span;
      // 根点方向各不相同，沿坡面分出四丛。最远一档和中心一起淡出。
      if(scene.lawn.w>0. && size>.15){spacing=u32(floor(size*39.));}
    }
    // 单级落叶没有远级卡片。整片缩到短草换卡的屏高时，单片叶已经接近像素大小。
    if(level.batch.y==1u){size/=3.;}
    height=size*scene.lawn.y*scene.screen.w/(scene.screen.y*d*plantBias());
    if(height<=bitcast<f32>(levels[level.batch.x+level.batch.y-1u].z)){return;}
    if(scene.lawn.x<1. && noise21(model[3].xy)>scene.lawn.x){return;}
    source|=TURF_INSTANCE;
  }else if(level.kind==SPRIG){
    if(distance(scene.eye.xyz,model[3].xyz)>model[0].w*scene.detail.x){return;}
    source|=SPRIG_INSTANCE;
  }
  var b=objects[i].bounds;
  b.w+=f32(spacing)*.01;
  let axes=transpose(mat3x3f(model[0].xyz,model[1].xyz,model[2].xyz));
  for(var j=0u;j<6u;j++){
    // 近景日影将光源近平面之前的投影物压到平面上，保留四侧和远面。
    if(scene.eye.w==1. && j==5u){continue;}
    let plane=scene.planes[j];
    let distance=dot(plane,vec4f(b.xyz,1.));
    if(distance < -b.w){return;}
    if(turf && distance<0. && -distance>dot(abs(axes*plane.xyz),level.extent)+.03+f32(spacing)*.01){return;}
    // 近景日影每次只更新一条窄带，球体相交时再检查实际宽度。
    if(shadow && distance<0. && -distance>dot(abs(axes*plane.xyz),level.extent)+.001){return;}
  }

  // 阴影相机正交投影，screen.w 是每米纹素数。主视图为当前输入分辨率的像素焦距。
  if(shadow){
    if(b.w*scene.screen.w<.65){return;}
    if(level.kind==TREE){
      let view=scene.previous[0];
      let height=level.feature.x*length(model[2].xyz)*view.w;
      treeCoverage(i,level,height/distance(b.xyz,view.xyz),true,1.);
      return;
    }
    var idShadow=select(level.nearShadow,level.farShadow,scene.eye.w==2.);
    if(draws[idShadow].base<0){
      for(var k=0u;k<3u;k++){if(level.batch[k]!=0u){idShadow=level.batch[k];}}
    }
    emit(idShadow,source,0.);
    return;
  }
  let clip=scene.vp*vec4f(b.xyz,1.);
  var front=max(clip.w-b.w,.001);
  let quality=u32(scene.quality.x);
  let minRadius=vec4f(4.,2.2,1.35,.7)[quality];
  if(level.kind!=TREE && b.w*scene.screen.w<front*minRadius){return;}
  if(turf || level.kind==SPRIG){
    if(front>3.6 && hidden(sphereRect(clip,b.w+.28),front)){return;}
  }else{
    // 长墙、屋檐和栏杆的球心常落在遮挡物外。按实例的三个局部轴缩紧视深和屏幕包围框，
    // 用最近端作分母使投影只会偏大，另留出风摆幅度。
    let rows=transpose(scene.vp);
    let w=rows[3].xyz;
    front=max(front,clip.w-dot(abs(axes*w),level.extent)-.05);
    if(front>3.6){
      let p=clip.xy/clip.w;
      let x=rows[0].xyz-p.x*w;
      let y=rows[1].xyz-p.y*w;
      let halfSize=(vec2f(dot(abs(axes*x),level.extent),dot(abs(axes*y),level.extent))+
        .05*vec2f(length(x),length(y)))/front;
      if(any(abs(p)>1.+halfSize)){return;}
      let uv=p*vec2f(.5,-.5)+.5;
      if(!primary && hidden(vec4f(uv-.5*halfSize,uv+.5*halfSize),front)){return;}
    }
  }
  if(turf){
    grassCoverage(source,level,height,spacing);
    return;
  }
  var keep=1.;
  if(level.kind==TREE || level.kind==CANOPY){
    keep=unveiled(b,.5*length(level.extent.xy)*length(model[0].xyz));
    if(keep==0.){return;}
  }
  if(level.kind==TREE){
    let height=level.feature.x*length(model[2].xyz);
    treeCoverage(i,level,height*scene.screen.w/(scene.screen.y*distance(b.xyz,scene.eye.xyz)),false,keep);
    return;
  }
  if(level.batch[0]==0u){emit(batch,source,0.);return;}
  let extent=level.extent;
  if(level.kind==CANOPY && extent.z>=1.2 && extent.x+extent.y<=3.5*extent.z){
    let height=2.*extent.z*length(model[2].xyz);
    canopyCoverage(i,batch,level,height*scene.screen.w/(scene.screen.y*distance(b.xyz,scene.eye.xyz)));
    return;
  }
  // 取实例最长轴，避免非等比缩放的栏杆或枝条过早丢失细节。
  let x=model[0].xyz;
  let y=model[1].xyz;
  let z=model[2].xyz;
  let scale=sqrt(max(dot(x,x),max(dot(y,y),dot(z,z))));
  var feature=level.feature*scale;
  if(level.kind==CANOPY){
    // 阔叶还受整冠像素半径限制。小树不必为零散叶卡维持整树高细节。
    feature=min(feature,b.w/vec3f(96.,46.,26.))*scene.detail.y;
  }
  if(level.kind==LITTER){feature.x*=scene.ground.y;}
  // screen.w 是当前内部像素焦距。切换尺度只乘一次画质系数，改变渲染比例会自然重选。
  let pixels=feature*(scene.screen.w/front)*vec4f(.36,.42,.53,1.)[quality];
  let h=historyOf(i);
  var destination=0u;
  for(var j=0u;j<3u;j++){
    if(level.batch[j]!=0u && pixels[j]<boundary(h,j)){destination=j+1u;}
  }
  let ids=vec4u(batch,level.batch);
  // 中间级未驻留时先用相邻的细一级，避免从原级直接跳到末级。
  if(destination>0u && draws[ids[destination]].base<0 && draws[ids[destination-1u]].base>=0){destination--;}
  var skipNear=draws[batch].base<0;
  for(var k=0u;k<3u;k++){
    if(level.batch[k]!=0u && draws[level.batch[k]].base<0){skipNear=true;}
  }
  while(draws[ids[destination]].base<0){destination+=1u;}
  let instant=primary || level.kind==SOLID || skipNear;
  let step=select(scene.fade.x,scene.fade.x*.6,level.kind==CANOPY);
  drawChange(ids,source,changeLevel(i,h,destination,instant,step));
}


@compute @workgroup_size(128)
fn selectRoots(@builtin(global_invocation_id) tid:vec3u){
  if(tid.x<arrayLength(&roots)){instance(roots[tid.x],true);}
}

@compute @workgroup_size(128)
fn cull(@builtin(global_invocation_id) tid:vec3u){
  let i=tid.x+u32(scene.lawn.z);
  if(i<arrayLength(&objects)){instance(i,false);}
}
`,sr=`@group(0) @binding(6) var fineMask:texture_2d<f32>;
@group(0) @binding(7) var mediumMask:texture_2d<f32>;
@group(0) @binding(8) var coarseMask:texture_2d<f32>;

// 反向深度金字塔。选覆盖格不超过 16 个的最细层，任何一个纹素露空就保留物件。
fn cellCount(lo:vec2i,hi:vec2i)->i32{
  let span=hi-lo+1;
  return span.x*span.y;
}
fn hidden(rect:vec4f,front:f32)->bool{
  let size=vec2i(textureDimensions(fineMask));
  let guard=select(.25,1.,scene.fade.z==2.);
  let lo=clamp(vec2i(rect.xy*vec2f(size)-guard),vec2i(0),size-1);
  let hi=clamp(vec2i(rect.zw*vec2f(size)+guard),vec2i(0),size-1);
  let step=select(select(16,4,cellCount(lo/4,hi/4)<=16),1,cellCount(lo,hi)<=16);
  let first=lo/step;
  let last=hi/step;
  if(cellCount(first,last)>48){return false;}
  let limit=.9995*(front-.012);
  let depth=CLIP_NEAR*(CLIP_FAR-limit)/(limit*(CLIP_FAR-CLIP_NEAR));
  for(var y=first.y;y<=last.y;y++){
    for(var x=first.x;x<=last.x;x++){
      if(step==1){
        if(textureLoad(fineMask,vec2i(x,y),0).x<=depth){return false;}
      }else if(step==4){
        if(textureLoad(mediumMask,vec2i(x,y),0).x<=depth){return false;}
      }else if(textureLoad(coarseMask,vec2i(x,y),0).x<=depth){return false;}
    }
  }
  return true;
}
`,cr=`// 世界空间静态簇。start 和 count 都以该原型本档的索引数为单位。
struct Meshlet {
  center:vec3f, row:u32,
  extent:vec3f, cone:u32,
  start:u32, count:u32, padding:vec2u,
}
struct Row { count:u32, instances:u32, first:u32, base:i32, firstInstance:u32, start:u32 }
struct Compact { count:u32, instances:u32, first:u32, base:i32, firstInstance:u32 }
struct Job { source:u32, destination:u32, count:u32, row:u32 }
struct Queue { count:atomic<u32>, jobs:array<Job> }
struct Grid { x:u32, y:atomic<u32>, z:u32, retry:atomic<u32> }
struct Deferred { count:atomic<u32>, ids:array<u32> }
struct Work { words:atomic<u32>, ranges:array<u32> }
@group(0) @binding(1) var<storage,read> clusters:array<Meshlet>;
@group(0) @binding(2) var<storage,read> selected:array<Row>;
@group(0) @binding(3) var<storage,read_write> offsets:array<atomic<u32>>;
@group(0) @binding(4) var<storage,read_write> compact:array<Compact>;
@group(0) @binding(5) var<storage,read_write> deferred:Deferred;
@group(0) @binding(9) var<storage,read_write> queue:Queue;
@group(0) @binding(10) var<storage,read_write> grid:Grid;
@group(0) @binding(11) var<storage,read_write> work:Work;
@group(0) @binding(12) var<storage,read_write> groups:atomic<u32>;

@group(0) @binding(13) var<storage,read> batches:array<u32>;

// 仅初始化时扫一遍。导出时同一档的簇相邻，各行记录首尾位置，零长度的行不参与。
@compute @workgroup_size(128)
fn indexClusters(@builtin(global_invocation_id) tid:vec3u){
  let i=tid.x;
  if(i>=arrayLength(&clusters)){return;}
  let row=clusters[i].row;
  if(clusters[i].start==0u){work.ranges[2u*row]=i;}
  if(i+1u==arrayLength(&clusters) || clusters[i+1u].row!=row){work.ranges[2u*row+1u]=i+1u;}
}

// 只调度本档，每 64 个簇分给一个工作组。复查直接沿用筛出的簇号。
@compute @workgroup_size(128)
fn advance(@builtin(global_invocation_id) tid:vec3u){
  let row=tid.x;
  if(row>=arrayLength(&selected) || selected[row].instances==0u){return;}
  let begin=work.ranges[row*2u];
  let end=work.ranges[row*2u+1u];
  if(end==0u){return;}
  let n=(end-begin+63u)/64u;
  let offset=arrayLength(&selected)+atomicAdd(&groups,n);
  for(var j=0u;j<n;j++){
    work.ranges[(offset+j)*2u]=begin+64u*j;
    work.ranges[(offset+j)*2u+1u]=end;
  }
}

// 包围盒沿屏幕轴展开。近裁面相交时直接放行，避免透视除法低估所占面积。
fn covered(m:Meshlet,vp:mat4x4f)->bool{
  let clip=vp*vec4f(m.center,1.);
  let rows=transpose(vp);
  let w=rows[3].xyz;
  let front=clip.w-dot(m.extent,abs(w));
  if(front<.12){return false;}
  let p=clip.xy/clip.w;
  let halfSize=vec2f(dot(m.extent,abs(rows[0].xyz-p.x*w)),
                     dot(m.extent,abs(rows[1].xyz-p.y*w)))/front;
  let uv=p*vec2f(.5,-.5)+.5;
  return hidden(vec4f(uv-.5*halfSize,uv+.5*halfSize),front);
}

fn enqueue(m:Meshlet){
  let dst=atomicAdd(&offsets[m.row],m.count);
  let j=atomicAdd(&queue.count,1u);
  queue.jobs[j]=Job(selected[m.row].first+m.start,dst,m.count,m.row);
  if((j&63u)==0u){atomicAdd(&grid.y,1u);}
}

@compute @workgroup_size(64)
fn classify(@builtin(workgroup_id) group:vec3u,@builtin(local_invocation_index) lane:u32){
  let start=(arrayLength(&selected)+group.x)*2u;
  let i=work.ranges[start]+lane;
  if(i>=work.ranges[start+1u]){return;}
  let m=clusters[i];
  for(var j=0u;j<6u;j++){
    let plane=scene.planes[j];
    if(dot(plane,vec4f(m.center,1.))+dot(abs(plane.xyz),m.extent)<0.){return;}
  }
  if(m.cone!=0u){
    let cone=unpack4x8snorm(m.cone);
    let d=m.center-scene.eye.xyz;
    if(dot(d,cone.xyz)>length(d)*cone.w+length(m.extent)){return;}
  }
  if(scene.fade.y==0. && covered(m,scene.previous)){
    if(scene.fade.z==2.){return;}
    let k=atomicAdd(&deferred.count,1u);
    deferred.ids[k]=i;
    if((k&127u)==0u){atomicAdd(&grid.retry,1u);}
    return;
  }
  enqueue(m);
}

// 补画只访问上帧挡掉的簇。其余簇已画过或被当前视锥、背面锥剔除。
@compute @workgroup_size(128)
fn reveal(@builtin(global_invocation_id) tid:vec3u){
  if(tid.x>=atomicLoad(&deferred.count)){return;}
  let m=clusters[deferred.ids[tid.x]];
  if(!covered(m,scene.vp)){enqueue(m);}
}

// 每道命令按原型顺序分配索引段，避免等深的重叠面随线程先后换色。
// 复查时重新计数，沿用本帧同一份顶点和实例地址。
@compute @workgroup_size(64)
fn batchIndices(@builtin(global_invocation_id) tid:vec3u){
  let i=tid.x;
  if(i>=arrayLength(&compact)){return;}
  var count=0u;
  for(var j=batches[i];j<batches[i+1u];j++){
    let row=batches[j];
    let n=atomicExchange(&offsets[row],count);
    count+=n;
  }
  let first=atomicAdd(&work.words,count);
  compact[i]=Compact(count,1u,first,0,0u);
  for(var j=batches[i];j<batches[i+1u];j++){
    let row=batches[j];
    atomicAdd(&offsets[row],first);
  }
}
`,lr=`// 大索引流按显卡单个 storage 绑定限制分成相邻两片，不复制源数据。
struct Job { source:u32, destination:u32, count:u32, row:u32 }
struct Queue { count:u32, jobs:array<Job> }
@group(0) @binding(0) var<storage,read> queue:Queue;
@group(0) @binding(1) var<storage,read> low:array<u32>;
@group(0) @binding(2) var<storage,read> high:array<u32>;
@group(0) @binding(3) var<storage,read_write> outputIndices:array<u32>;

struct Row { count:u32, instances:u32, first:u32, base:u32, firstInstance:u32, start:u32 }
@group(0) @binding(4) var<storage,read> offsets:array<u32>;
@group(0) @binding(5) var<storage,read> selected:array<Row>;
@group(0) @binding(6) var<storage,read> wide:array<u32>;

fn readWord(i:u32)->u32{
  let boundary=arrayLength(&low);
  if(i<boundary){return low[i];}
  return high[i-boundary];
}

@compute @workgroup_size(64)
fn compactIndices(@builtin(workgroup_id) group:vec3u,@builtin(local_invocation_index) lane:u32){
  let i=group.y*64u+group.x;
  if(i>=queue.count){return;}
  let job=queue.jobs[i];
  let first=offsets[job.row]+job.destination;
  let base=selected[job.row].base;
  let full=wide[job.row]!=0u;
  for(var k=lane;k<job.count;k+=64u){
    let src=job.source+k;
    var index=readWord(select(src>>1u,src,full));
    if(!full){index=(index>>((src&1u)*16u))&65535u;}
    outputIndices[first+k]=base+index;
  }
}
`,ur=`// 漫反射颜色与 AO 占 4 字节。着色法线供高光和反射，几何法线独立用于投影偏移与烘焙图定位。
// 叶片与建材共用两个附件，屏幕空间着色只执行一次，裁掉的叶卡不再计算光照。
struct Material {
  color: vec3f,
  normal: vec3f,
  roughness: f32,
  metal: f32,
  ao: f32,
  f0: f32,
}

struct GBuffer {
  @location(0) color: vec4f,
  @location(1) packed: vec2u,
}

struct Surface {
  material: Material,
  face: vec3f,
  tag: u32,
}

// 普通表面每轴只用 0…254。两个 255 代表要在同深度下单独着色的蒙皮表面。
const SKIN_SURFACE = 0xffffu;
const MOVING = 78u;
const FOLIAGE_GRASS = 128u;
const FOLIAGE_TREE = 129u;
const FOLIAGE_HEDGE = 130u;
const FOLIAGE_PALM = 131u;
const leafTransmission = .28;
const hedgeTransmission = .16;

fn pbr(color: vec3f, normal: vec3f, rough: f32, metal: f32, ao: f32) -> Material {
  return Material(color, normal, rough, metal, ao, .04);
}

fn dielectric(color: vec3f, normal: vec3f, rough: f32) -> Material {
  return pbr(color, normal, rough, 0., 1.);
}

fn foldOct(v: vec2f) -> vec2f {
  return (1. - abs(v.yx)) * select(vec2f(-1.), vec2f(1.), v >= vec2f(0.));
}

fn octahedron(n: vec3f) -> vec2f {
  let v = n.xy / max(dot(abs(n), vec3f(1.)), 1.e-8);
  return select(v, foldOct(v), n.z < 0.);
}

fn expandNormal(v: vec2f) -> vec3f {
  let z = 1. - abs(v.x) - abs(v.y);
  return normalize(vec3f(select(v, foldOct(v), z < 0.), z));
}

fn normalWord(n: vec3f, value: f32) -> u32 {
  let xy = vec2u(round(octahedron(n) * 2047.) + 2047.);
  return xy.x | (xy.y << 12u) | (u32(round(sat(value) * 255.)) << 24u);
}

// 两个 32 位字分别存 12+12+8 位和 8+8+8+8 位。对称量化保留正交墙面与地板的精确法线。
fn writeSurface(m: Material, face: vec3f, tag: u32) -> GBuffer {
  let faceXY = vec2u(round(octahedron(face) * 127.) + 127.);
  let rough = u32(round(sat(m.roughness) * 255.));
  // 金属用底色着色，非金属记录自己的正入射反射率。二者共享一个字节。
  let response = select(min(127., m.f0 * 500.), 128. + m.metal * 127., m.metal > 0.);
  let a = normalWord(m.normal, response / 255.);
  let b = faceXY.x | (faceXY.y << 8u) | (rough << 16u) | (tag << 24u);
  return GBuffer(vec4f(sqrt(max(vec3f(0.), m.color * .5)), m.ao), vec2u(a, b));
}

// 动着的物体把面法线的两个字节让给编号，受光时查到前后两帧的位移。面法线改用着色法线。
fn writeMoving(m: Material, slot: u32) -> GBuffer {
  var result = writeSurface(m, m.normal, MOVING);
  result.packed.y = (result.packed.y & 0xffff0000u) | slot;
  return result;
}

// 叶片的底色 A 留给透射。材质字节的最高位标记植被，低两位区分四种叶面，
// 中间五位记录叶丛内的遮蔽率。普通表面的材质号仍可使用 0…127。
fn writeLeaf(color: vec3f, n: vec3f, face: vec3f, kind: u32, rough: f32, transmission: f32,
             visibility: f32, windDelta: f32) -> GBuffer {
  let shade = u32(round((1. - sat(visibility)) * 31.));
  var result = writeSurface(dielectric(color, n, rough), face, kind | (shade << 2u));
  result.color.a = transmission;
  // 叶面高光由透射模型单独求值，空出的 F0 字节存沿风位移。一个码为 1/8192 米。
  let travel = u32(128. + round(clamp(windDelta * 8192., -127., 127.)));
  result.packed.x = (result.packed.x & 0xffffffu) | (travel << 24u);
  return result;
}

fn shadingNormal(word: u32) -> vec3f {
  let packed = vec2u(word, word >> 12u) & vec2u(4095u);
  return expandNormal(vec2f(packed) / 2047. - 1.);
}

// 草坪、沥青和室外铺装接收自己的近场图。齐平的井盖、树篦和路缘本身是遮挡物。
fn groundReceiver(k: u32) -> bool {
  return k == 6u || k == 9u || k == 19u || (k >= 22u && k <= 26u) || (k >= 67u && k <= 69u);
}

fn aoMapped(k: u32) -> bool {
  return k >= FOLIAGE_GRASS || groundReceiver(k);
}

fn readSurface(color: vec4f, data: vec2u) -> Surface {
  let faceXY = vec2f(vec2u(data.y, data.y >> 8u) & vec2u(255u)) / 127. - 1.;
  let rough = f32((data.y >> 16u) & 255u) / 255.;
  let response = f32(data.x >> 24u);
  let metal = max(0., response - 128.) / 127.;
  let f0 = select(response * .002, .04, response >= 128.);
  var kind = data.y >> 24u;
  var visibility = color.a;
  if (kind >= FOLIAGE_GRASS) {
    visibility = 1. - f32((kind >> 2u) & 31u) / 31.;
    kind &= 0x83u;
  }
  let m = Material(2. * color.rgb * color.rgb, shadingNormal(data.x), rough, metal, visibility, f0);
  return Surface(m, select(expandNormal(faceXY), m.normal, kind == MOVING), kind);
}

// 先完成直接光、间接漫反射和透明混合。反射合成读取最近一层的法线、
// 粗糙度、RGB 镜面响应和环境亮度，水面与不透明建材走同一条路径。

struct LitSurface {
  @location(0) color: vec4f,
  @location(1) reflection: vec2u,
}

fn lit(color: vec3f) -> LitSurface {
  return LitSurface(vec4f(color, 1.), vec2u(0u));
}

fn reflectionData(n: vec3f, rough: f32, weight: vec3f, diffuse: vec3f) -> vec2u {
  let response = vec4f(weight, .5 * brightness(diffuse));
  return vec2u(normalWord(n, rough), pack4x8unorm(sqrt(max(response, vec4f(0.)))));
}
`,dr=`fn fifth(x: f32) -> f32 {
  let x2 = x * x;
  return x2 * x2 * x;
}

// 日光强度已除 π，和 GGX 的 1/π 抵消。将相关 Smith 遮蔽与投影余弦合并。
fn ggx(nh: f32, nv: f32, nl: f32, rough: f32) -> f32 {
  let alpha = max(.085, rough * rough);
  let a2 = alpha * alpha;
  let t = 1. - nh * nh * (1. - a2);
  let gv = nl * sqrt(nv * nv * (1. - a2) + a2);
  let gl = nv * sqrt(nl * nl * (1. - a2) + a2);
  return .5 * nl * a2 / (t * t * max(gv + gl, 1.e-5));
}

// 对 GGX 环境反射积分的双项拟合。对应反射图集的粗糙度与 Schlick F0。
fn envBrdf(f0: vec3f, rough: f32, nv: f32) -> vec3f {
  let c = vec4f(1., .0425, 1.04, -.04) - rough * vec4f(1., .0275, .572, -.022);
  let grazing = min(c.x * c.x, exp2(-9.28 * nv)) * c.x + c.y;
  let ab = c.zw + vec2f(-1.04, 1.04) * grazing;
  return max(vec3f(0.), f0 * ab.x + sat(50. * f0.g) * ab.y);
}

// 多次散射的彩色漫反射补偿，与镜面入射的方向遮蔽分别求值。
fn diffuseOcclusion(color: vec3f, visibility: f32) -> vec3f {
  let a = 2.0404 * color - .3324;
  let b = .6417 - 4.7951 * color;
  let c = 2.7552 * color + .6903;
  return max(vec3f(visibility), ((a * visibility + b) * visibility + c) * visibility);
}

fn specularOcclusion(nv: f32, rough: f32, visibility: f32) -> f32 {
  return sat(pow(nv + visibility, exp2(-16. * rough - 1.)) - 1. + visibility);
}
`,ei=`@group(0) @binding(6) var irradiance:texture_2d_array<f32>;
@group(0) @binding(19) var probeSampler:sampler;

// 体素图的 RGB 是二倍漫反射，alpha 保存天光可见度。开放空间的上半球
// 在法线 n 上的余弦权重是 (1 + n.z) / 2，避免把竖墙的侧光削弱两次。
fn campusBounce(p: vec3f, n: vec3f, face: vec3f, plant: bool) -> vec3f {
  let point = p + select(face * 1.08, vec3f(0.), plant);
  let coord = vec3f(point.xy / 640. + .5, point.z / 32.);
  let coverage = (1. - smoothstep(26., 32., point.z)) *
    (1. - smoothstep(274., 288., max(abs(point.x), abs(point.y))));
  let base = sampleCampusIrradiance(coord, 0.);
  var field = base;
  if (scene.effects.z > 1.5 && coverage > 0.) {
    field = sampleCampusDirectional(coord, base, n);
    field.a = sat(field.a / max(.2, .5 + .5 * n.z));
  }
  let daylight = skyDiffuse(n) * mix(1., field.a, coverage);
  return daylight + .5 * field.rgb;
}

fn indirect(p: vec3f, n: vec3f, face: vec3f, plant: bool) -> vec3f {
  return indirectField(p, n, face, plant).rgb;
}
`,K=4096,ti=e=>Math.ceil(e/128)*2;function ni(e,t,n,r,i){let a=t*4,o=0;for(let t=0;t<e.length;){if(!(t&63)&&r[t>>6]){let n=Math.min(t+64,e.length);for(;t<n;t+=4)e[t]=e[t+3]=0,e[t+1]=e[t+2]=128;continue}let s=t;for(let r=0;r<4;r++,t++){let c=t>=4?e[t-4]:0,l=t>=a?e[t-a]:0,u=t>=a+4?e[t-a-4]:0,d=r===1||r===2,f=n&&!d?Math.max(Math.min(c,l),Math.min(Math.max(c,l),c+l-u)):c+l>>1,p=Math.max(Math.abs(c-u),Math.abs(l-u)),m=r<3&&(d?e[s]:f)>=24?3:1,h=32-Math.clz32(d?p+o:p),g=d?c+l&1:f===0||f===128||f===255,_=30*r+h+(m>1?20:g?10:0);e[t]=f+m*i(_,t,f,m),r===0&&(o=Math.abs(e[t]-f))}}}function ri(e){for(let t=0;t<e.length;t+=4){let n=e[t];e[t]=e[t+1]+n-128,e[t+1]=n,e[t+2]+=n-128}return e}var ii=new Uint32Array(120*K);function ai(e,t,n,r){let i=new Uint16Array(e.buffer,e.byteOffset,30720),a=e.subarray(i.byteLength,i.byteLength+ti(t.length)),o=i.byteLength+a.length;if(o+4>e.length||e.length%2)throw Error(`光照分块长度不符`);let s=new Uint16Array(e.buffer,e.byteOffset+o,(e.length-o)/2);for(let e=0;e<120;e++){let t=0;for(let n=0;n<256;n++){let r=i[e*256+n];if(!r)continue;let a=n|r-1<<8|t<<20;ii.fill(a,e*K+t,e*K+t+r),t+=r}if(t===0)ii.fill(0,e*K,(e+1)*K);else if(t!==4096)throw Error(`光照频数表不符`)}let c=s[0]*65536+s[1],l=2;if(ni(t,n,r,a,e=>{let t=c&4095,n=ii[e*K+t],r=(n>>>8&4095)+1;return(c=(c>>>12)*r+t-(n>>>20))<32768&&(c=c<<16|s[l++]),n<<24>>24}),c!==32768||l!==s.length)throw Error(`光照码流不完整`);ri(t)}function oi(e,t,n,r,i){ai(e,new Uint8Array(t,n,i),r,!1)}function si(e){let[t,n,r,i,a]=new Uint32Array(e.buffer,e.byteOffset,5);if(!t||t%4||t>256*1024**2||!n||r>1)throw Error(`光照图集尺寸不符`);let o=20+i+a,s=new Uint8Array(i+t+a);return s.set(e.subarray(20,20+i)),s.set(e.subarray(20+i,o),i+t),ai(e.subarray(o),s.subarray(i,i+t),n,r),s}var ci;async function li(n,r){if(!ci){let e=new t;ci=e.init().then(()=>e)}let i=r??await e(n),[a,o]=await Promise.all([ci,i.arrayBuffer()]),s=a.decode(new Uint8Array(o));if(typeof Worker>`u`)return si(s);let c=new Worker(new URL(new URL(`light-worker-BFvcN-7P.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{return await new Promise((e,t)=>{c.onmessage=({data:t})=>e(t),c.onerror=e=>t(Error(e.message)),c.postMessage(s,[s.buffer])})}finally{c.terminate()}}var q={source:`校园 · 校舍与室外环境 · 12-25 06:13:46`,pitch:.625,wallReach:1.5,bias:.38,origin:[-239.783125,-232.236875,-2.329375],shape:[222,191,14],blocks:62024,points:2412547,pages:24,coverage:{objects:6109,triangles:17381825,edges:238732,contact:106678,sealed:768},bake:`全量`},ui=320,di=64,J=ui**2*4,ea=`
  const LIGHT_ORIGIN = vec3f(${q.origin.join(`,`)});
  const LIGHT_PITCH = ${q.pitch};
  const LIGHT_BIAS = ${q.bias};
  const LIGHT_WALL_REACH = ${q.wallReach};
  const LIGHT_SHAPE = vec3u(${q.shape.map(e=>e+`u`).join(`,`)});
`;function ta(e){let t=e-(e>>>1&0x55555555);return((t=(t&858993459)+(t>>>2&858993459))+(t>>>4)&0xf0f0f0f)*16843009>>>24}function na({shape:e,blocks:t,points:n,pages:r},i,a=0){let[o,s,c]=e;if(e.length!==3||![...e,t,n,r].every(e=>Number.isSafeInteger(e)&&e>0)||t>o*s*c||n>64*t||i.byteLength!==t*12+r*6*J||r!==Math.ceil(n*4/J))throw Error(`校舍光场与分块尺寸不符`);let l=new Uint32Array(o*s*c*3+a),u=new Uint32Array(i.buffer,i.byteOffset,t*3),d=1,f=-1;for(let e=0;e<u.length;e+=3){let t=u[e],n=u[e+1],r=u[e+2];if(t<=f||t>=o*s*c||!(n|r))throw Error(`校舍光场分块缺失或重复`);l[t*3]=d,l[t*3+1]=n,l[t*3+2]=r,d+=ta(n)+ta(r),f=t}if(d!==n+1)throw Error(`校舍光场样点数不符`);return l}function ra({points:e,pages:t},n){for(let r=0;r<6;r++){let i=r*t*J,a=i+e*4;for(let e=i;e<a;e+=4){if(!n[e]||!n[e+1]||!n[e+2]){let t=[`+X`,`-X`,`+Y`,`-Y`,`+Z`,`-Z`][r];throw Error(`校舍光场缺失，点号 `+((e-i)/4+1)+` 朝 `+t)}n[e]--,n[e+1]--,n[e+2]--}}}async function ia(e,t){if(e.byteLength!==di*J)throw Error(`全校光场层数不符`);let n=await li(new URL(new URL(`indirect-CTCTpJ8D.zst`,import.meta.url).href,``+import.meta.url),t),{points:r,pages:i,blocks:a}=q,o=na(q,n,r*7),s=o.subarray(-r*7),c=n.subarray(a*12);ra(q,c);let l=new Uint32Array(c.buffer,c.byteOffset,c.byteLength/4),u=i*ui**2;for(let e=0;e<r;e++){let t=e*7;s[t]=l[e]>>>24|l[e+2*u]>>>24<<8|l[e+4*u]>>>24<<16;for(let n=0;n<6;n++)s[t+1+n]=l[e+n*u]&0xffffff}return{bytes:e,depth:di,regions:o}}var aa=`struct LightBlock {
  first: u32,
  lo: u32,
  hi: u32,
}

struct LightProbe {
  walls: u32,
  faces: array<u32, 6>,
}

struct LocalLight {
  cells: array<LightBlock, LIGHT_SHAPE.x * LIGHT_SHAPE.y * LIGHT_SHAPE.z>,
  probes: array<LightProbe>,
}

@group(0) @binding(28) var<storage,read> localLight: LocalLight;

fn sampleCampusPages(uv: vec3f, first: f32, mip: f32) -> vec4f {
  // XY 仍用硬件双线性，Z 在同一组的 16 层内插值，不跨方向取样。
  let z = clamp(uv.z * 16. - .5, 0., 15.);
  let lo = floor(z);
  let a = textureSampleLevel(irradiance, probeSampler, uv.xy, u32(first + lo), mip);
  let b = textureSampleLevel(irradiance, probeSampler, uv.xy, u32(first + min(lo + 1., 15.)), mip);
  return mix(a, b, fract(z));
}

fn sampleCampusIrradiance(uv: vec3f, mip: f32) -> vec4f {
  return sampleCampusPages(uv, 0., mip);
}

// 三线性取样后减去字节编码的零点，再按接收面的法线评估一阶项。
fn sampleCampusDirectional(uv: vec3f, field: vec4f, n: vec3f) -> vec4f {
  let x = (sampleCampusPages(uv, 16., 0.) * 255. - 128.) / 127.;
  let y = (sampleCampusPages(uv, 32., 0.) * 255. - 128.) / 127.;
  let z = sampleCampusPages(uv, 48., 0.);
  let dz = (z.rgb * 255. - 128.) / 127.;
  let reflected = field.rgb + x.rgb * n.x + y.rgb * n.y + dz * n.z;
  let sky = .5 * (z.a + dot(vec3f(x.a, y.a, field.a), n));
  return vec4f(max(vec3f(0.), reflected), clamp(sky, 0., 1.));
}

fn decodeIrradiance(value: vec3f) -> vec3f {
  // 255 是烘焙时预留的上界，块端点舍入时也不能让分母归零。
  let encoded = min(value, vec3f(254. / 255.));
  let square = encoded * encoded;
  return square / (1. - square);
}

// 块内位序为 Z、Y、X。0 代表建筑采样带以外，黑色辐照度仍有独立点号。
fn lightBlock(p: vec3u) -> LightBlock {
  return localLight.cells[(p.z * LIGHT_SHAPE.y + p.y) * LIGHT_SHAPE.x + p.x];
}

fn lightIndex(p: vec3u, block: LightBlock) -> u32 {
  let local = p & vec3u(3u);
  let bit = local.x + local.y * 4u + local.z * 16u;
  let word = select(block.lo, block.hi, bit >= 32u);
  let flag = 1u << (bit & 31u);
  if ((word & flag) == 0u) { return 0u; }
  return block.first + select(0u, countOneBits(block.lo), bit >= 32u) + countOneBits(word & (flag - 1u));
}

// 格点到受光面的线段若跨过楼板或墙，权重在该面上收掉。
// 交线处沿视线判断可见侧，留出几厘米消化法线和墙距量化误差。
// 这里用实际几何法线。贴图法线仅用于求同一点的六向入射光。
fn probeVisibility(bounds: vec3u, ray: vec3f, toEye: vec3f) -> f32 {
  let floors = select(bounds.x & 15u, bounds.x >> 4u, ray.z > 0.);
  var weight = 1.;
  if (floors < 15u) {
    let bias = .063 * sign(ray.z) * clamp(toEye.z * 4., -1., 1.);
    weight *= smoothstep(-.045, .045, f32(floors) / 14. - abs(ray.z) - bias);
  }
  if (bounds.y != 255u || (bounds.z & 127u) != 127u) {
    let angle = f32(bounds.y) * .0245436926;
    let axis = vec2f(cos(angle), sin(angle));
    let intoWall = dot(axis, ray.xy) + .056 * clamp(dot(axis, toEye.xy) * 4., -1., 1.);
    weight *= smoothstep(-.035, .035, f32(bounds.z & 127u) * (LIGHT_WALL_REACH / 127.) - intoWall);
  }
  return weight;
}

fn indirectField(p: vec3f, n: vec3f, face: vec3f, plant: bool) -> vec4f {
  return sampleField(p, n, face, plant, false);
}

// 人物在格点之间移动。受光方向只选六向辐照度，不把衣服表面当成墙面推开取样位置。
fn actorBounce(p: vec3f, n: vec3f) -> vec3f {
  return sampleField(p, n, vec3f(0.), false, true).rgb;
}

// 每块四层，每层 16 位。从当前层沿同一列找最近的已烘焙点，
// 空块整块跳过。遇到实体点同样停下，交给遮挡判定，不能跨墙取光。
fn probeLayer(node: vec3u, step: i32) -> i32 {
  var cell = node >> vec3u(2u);
  let bit = (node.x & 3u) + 4u * (node.y & 3u);
  let first = node.z & 3u;
  var mask = select((2u << first) - 1u, 15u << first, step > 0);
  while (all(cell < LIGHT_SHAPE)) {
    let block = lightBlock(cell);
    let lo = block.lo >> bit;
    let hi = block.hi >> bit;
    let layers = mask & ((lo & 1u) | (((lo >> 16u) & 1u) << 1u) |
                         ((hi & 1u) << 2u) | (((hi >> 16u) & 1u) << 3u));
    if (layers != 0u) {
      let z = select(firstLeadingBit(layers), firstTrailingBit(layers), step > 0);
      return abs(i32(cell.z * 4u + z) - i32(node.z));
    }
    cell.z = u32(i32(cell.z) + step);
    mask = 15u;
  }
  return -1;
}

// 上下两端都在烘焙区才跨空层插值。开敞边缘仍与室外光场衔接。
fn actorLayers(base: vec3u) -> vec2i {
  let down = probeLayer(base, -1);
  let up = probeLayer(base + vec3u(0,0,1), 1);
  return select(vec2i(0,1), vec2i(-down,1+up), down >= 0 && up >= 0);
}

fn probeLight(k: u32, n: vec3f) -> vec3f {
  let side = vec3u(0, 2, 4) + select(vec3u(0), vec3u(1), n < vec3f(0.));
  let x = unpack4x8unorm(localLight.probes[k].faces[side.x]).rgb;
  let y = unpack4x8unorm(localLight.probes[k].faces[side.y]).rgb;
  let z = unpack4x8unorm(localLight.probes[k].faces[side.z]).rgb;
  let basis = n * n;
  return basis.x * decodeIrradiance(x) + basis.y * decodeIrradiance(y) +
    basis.z * decodeIrradiance(z);
}

// 平面相交处，原位置可能贴在两道遮挡上。从法线偏移后的格内位置重查可见性，
// 仅在受光面前方选点，按可见度和到偏移位置的距离排序。
fn visibleNeighbor(grid: vec3f, point: vec3f, face: vec3f) -> u32 {
  let lo = vec3i(floor(grid));
  var best = 0.;
  var selected = 0u;
  for (var corner = 0u; corner < 8u; corner++) {
    let node = vec3u(lo) + ((vec3u(corner) >> vec3u(0, 1, 2)) & vec3u(1u));
    let id = node >> vec3u(2u);
    if (any(id >= LIGHT_SHAPE) || dot(vec3f(node) - point, face) <= 0.) { continue; }
    let key = lightIndex(node, lightBlock(id));
    if (key == 0u) { continue; }
    let walls = localLight.probes[key - 1u].walls;
    if ((walls & 0x800000u) != 0u) { continue; }
    let bounds = (vec3u(walls) >> vec3u(0u, 8u, 16u)) & vec3u(255u);
    let ray = grid - vec3f(node);
    let score = probeVisibility(bounds, ray, vec3f(0.)) / (1. + dot(ray, ray));
    if (score > best) {
      best = score;
      selected = key;
    }
  }
  return selected;
}

fn sampleField(p: vec3f, n: vec3f, face: vec3f, plant: bool, actor: bool) -> vec4f {
  let point = (p - LIGHT_ORIGIN) / LIGHT_PITCH;
  let grid = point + face * LIGHT_BIAS;
  // 绿化受风摆动，在室外连续场里取光。建筑边缘与室外场沿格点平滑衔接。
  if (plant || any(grid < vec3f(-1.)) || any(grid >= vec3f(LIGHT_SHAPE * 4u))) {
    return vec4f(campusBounce(p, n, face, plant), 0.);
  }
  let lo = vec3i(floor(grid));
  let frac = fract(grid);
  var total = 0.;
  var coverage = 0.;
  var light = vec3f(0.);
  // 同块与跨块都逐点查表，空块掩码为零。避免相邻片元在块边界走不同的循环。
  for (var corner = 0u; corner < 8u; corner++) {
    let shift = (vec3u(corner) >> vec3u(0, 1, 2)) & vec3u(1u);
    var node = vec3u(lo) + shift;
    var delta = select(1. - frac, frac, shift != vec3u(0u));
    if (actor) {
      let layer = actorLayers(vec3u(node.xy, u32(lo.z)));
      let height = (frac.z - f32(layer.x)) / f32(layer.y - layer.x);
      node.z = u32(lo.z + layer[shift.z]);
      delta.z = select(1.-height, height, shift.z == 1u);
    }
    let id = node >> vec3u(2u);
    if (any(id >= LIGHT_SHAPE)) { continue; }
    let block = lightBlock(id);
    let key = lightIndex(node, block);
    if (key == 0u) { continue; }
    let blend = delta.x * delta.y * delta.z;
    // 墙内点也在采样带里。遮挡只改变局部插值权重，不能把外场光引进屋。
    coverage += blend;
    let walls = localLight.probes[key - 1u].walls;
    if ((walls & 0x800000u) != 0u) { continue; }
    let bounds = (vec3u(walls) >> vec3u(0u, 8u, 16u)) & vec3u(255u);
    let ray = point - vec3f(node);
    var weight = blend;
    if (actor) {
      // 镜头转到墙的另一侧时，人物仍在原处。只按格点至人物的线段判遮挡。
      weight *= probeVisibility(bounds, ray, vec3f(0.));
    } else {
      let side = smoothstep(0., .11, -dot(ray, face));
      weight *= side * probeVisibility(bounds, ray + .075 * face, scene.eye.xyz - p);
    }
    light += weight * probeLight(key - 1u, n);
    total += weight;
  }
  // 沿用人物取光的最小权重。缺失的份额只由同侧可见点补足。
  let minimum = 1. / 64.;
  if (!actor && coverage > 0. && total < minimum) {
    var key = visibleNeighbor(grid, point, face);
    if (key == 0u) {
      // 墙角或褶面法线可能指进相邻实体。沿视线退回可见空间，仍按墙距和楼板筛点。
      let eye = (scene.eye.xyz - p) / LIGHT_PITCH;
      let view = eye / max(1., length(eye));
      key = visibleNeighbor(point + view, point, view);
    }
    if (key != 0u) { light += (minimum - total) * probeLight(key - 1u, n); }
  }
  let local = light / max(total, minimum);
  if (coverage > .9999) { return vec4f(local, 0.); }
  return vec4f(mix(campusBounce(p, n, face, plant), local, smoothstep(0., 1., coverage)), 0.);
}
`,oa=`@group(0) @binding(13) var compare: sampler_comparison;
@group(0) @binding(14) var nearMap: texture_depth_2d;
@group(0) @binding(15) var farMap: texture_depth_2d;
@group(0) @binding(18) var shadowSampler: sampler;

// 与 Renderer.shadowCamera 的正交投影一致。主相机反向 Z，阴影图用普通 Z。
const NEAR_SHADOW_WIDTH = 98.0;
const FAR_SHADOW_WIDTH = 830.0;
const SHADOW_DEPTH_RANGE = 1469.8;
const HIGH_SHADOW_RADIUS = 4.2;
const ULTRA_SHADOW_RADIUS = 10.0;
const SHADOW_TENT_GUARD = 2.0;
const SHADOW_BLOCKER_OFFSETS = array(
  vec2i(-1, -1), vec2i(1, -1), vec2i(1, 1), vec2i(-1, 1), vec2i(0, 0),
);

fn shadowPosition(view: mat4x4f, p: vec3f) -> vec3f {
  let clip = view * vec4f(p, 1.0);
  return vec3f(clip.xy * vec2f(0.5, -0.5) + 0.5, clip.z);
}

fn shadowContains(p: vec3f, size: vec2f, guard: f32) -> bool {
  let border = guard / size;
  return p.z >= 0.0 && p.z <= 1.0 && all(p.xy >= border) && all(p.xy <= 1.0 - border);
}

struct ShadowTentAxis {
  positions: vec2f,
  weights: vec2f,
}

// 将三纹素宽三角核的覆盖面积两两配对，一次线性比较恰好合并一对权重。
fn shadowTentAxis(x: f32) -> ShadowTentAxis {
  let center = floor(x + 0.5);
  let offset = x - center;
  let tip = 0.5 * (offset + 0.5) * (offset + 0.5);
  let leftCut = min(0.0, offset);
  let rightCut = max(0.0, offset);
  let innerLeft = 1.0 - offset - leftCut * leftCut;
  let innerRight = 1.0 + offset - rightCut * rightCut;
  let left = tip - offset + innerLeft;
  let right = innerRight + tip;
  return ShadowTentAxis(
    center + vec2f(-1.5 + innerLeft / left, 0.5 + tip / right),
    vec2f(left, right) / 2.25,
  );
}

fn shadowTent(tex: texture_depth_2d, uv: vec2f, size: vec2f, receiver: f32) -> f32 {
  let x = shadowTentAxis(uv.x * size.x);
  let y = shadowTentAxis(uv.y * size.y);
  let a = textureSampleCompareLevel(tex, compare, vec2f(x.positions.x, y.positions.x) / size, receiver);
  let b = textureSampleCompareLevel(tex, compare, vec2f(x.positions.y, y.positions.x) / size, receiver);
  let c = textureSampleCompareLevel(tex, compare, vec2f(x.positions.x, y.positions.y) / size, receiver);
  let d = textureSampleCompareLevel(tex, compare, vec2f(x.positions.y, y.positions.y) / size, receiver);
  return dot(y.weights, vec2f(dot(x.weights, vec2f(a, b)), dot(x.weights, vec2f(c, d))));
}

fn nearBlockerGap(uv: vec2f, size: vec2f, receiver: f32, ultra: bool) -> f32 {
  let spacing = select(1, 2, ultra);
  let count = select(4u, 5u, ultra);
  // 每个搜索点一次取齐四个邻居。先逐纹素判断遮挡，避免把背景插值成近处的遮挡物。
  let pixel = uv * size - 0.5;
  let center = floor(pixel) + 1.0;
  var gap = vec4f(0.0);
  var blockers = vec4f(0.0);
  for (var i = 0u; i < count; i++) {
    let offset = vec2f(SHADOW_BLOCKER_OFFSETS[i] * spacing);
    let depth = textureGather(nearMap, shadowSampler, (center + offset) / size);
    let distance = (receiver - depth) * scene.nearDepthRange;
    let hit = select(vec4f(0.0), vec4f(1.0), distance > vec4f(0.021));
    gap += hit * min(distance, vec4f(44.0));
    blockers += hit;
  }

  // 在纹素中心间连续插值四次搜索的结果，半影半径不再整格跳变。
  let f = fract(pixel);
  let mean = gap / max(blockers, vec4f(1.0));
  return mix(mix(mean.w, mean.z, f.x), mix(mean.x, mean.y, f.x), f.y);
}

fn nearShadowDisk(uv: vec2f, size: vec2f, receiver: f32, radius: f32, count: u32) -> f32 {
  var direction = vec2f(1.0, 0.0);
  let turn = mat2x2f(-0.737369, 0.67549, -0.67549, -0.737369);
  let invCount = 1.0 / f32(count);
  let span = radius / size;
  var visibility = 0.0;
  for (var i = 0u; i < count; i++) {
    let offset = direction * span * sqrt((f32(i) + 0.5) * invCount);
    visibility += textureSampleCompareLevel(nearMap, compare, uv + offset, receiver);
    direction = turn * direction;
  }
  return visibility * invCount;
}

fn nearSunShadow(p: vec3f, size: vec2f, slope: f32, dist: f32, plant: bool, quality: f32) -> f32 {
  let ultra = quality > 2.5 && (!plant || dist < 12.0);
  // 旧投影的接收偏移先折算成米，缩短纵深后仍保持原来的距离。
  let bias = select(0.000012 + slope * 0.000017, 0.0000045 + slope * 0.000008, ultra);
  let receiver = p.z - bias * (SHADOW_DEPTH_RANGE / scene.nearDepthRange);
  if (plant && dist > 8.0 && !ultra) {
    return textureSampleCompareLevel(nearMap, compare, p.xy, receiver);
  }
  if (quality <= 1.5 || (plant && !ultra)) {
    return shadowTent(nearMap, p.xy, size, receiver);
  }

  // 方向光的半影半径等于遮挡间距乘太阳角半径的小角近似。
  let gap = nearBlockerGap(p.xy, size, receiver, ultra);
  let maxRadius = select(HIGH_SHADOW_RADIUS, ULTRA_SHADOW_RADIUS, ultra);
  let radius = min(0.5 * scene.daylight.w * gap * size.x / NEAR_SHADOW_WIDTH, maxRadius);
  if (radius <= 1.0) {
    return shadowTent(nearMap, p.xy, size, receiver);
  }

  let soft = nearShadowDisk(p.xy, size, receiver, radius, select(8u, 12u, ultra));
  let weight = smoothstep(1.0, 1.6, radius);
  if (weight < 1.0) {
    return mix(shadowTent(nearMap, p.xy, size, receiver), soft, weight);
  }
  return soft;
}

fn farSunShadow(p: vec3f, size: vec2f, slope: f32, single: bool) -> f32 {
  let texel = FAR_SHADOW_WIDTH / size.x;
  let receiver = p.z - texel * (.38 + slope * .62) / SHADOW_DEPTH_RANGE;
  if (single) {
    return textureSampleCompareLevel(farMap, compare, p.xy, receiver);
  }
  return shadowTent(farMap, p.xy, size, receiver);
}

fn lighting(p: vec3f, n: vec3f, dist: f32, plant: bool) -> f32 {
  let quality = scene.effects.y;
  let slope = 1.0 - sat(dot(n, scene.sun.xyz));
  var nearPos = vec3f(0.0);
  var nearSize = vec2f(1.0);
  var nearEdge = 0.5;
  var hasNear = false;
  var farWeight = 1.0;
  if (quality > 0.5 && scene.eye.z < 94.0) {
    let offset = (0.016 + 0.026 * slope) * select(1.0, 0.48, quality > 2.5);
    nearPos = shadowPosition(scene.closeLight, p + n * offset);
    nearSize = vec2f(textureDimensions(nearMap));
    let fromEye = abs(nearPos.xy - scene.shadowWindow.zw);
    nearEdge = max(fromEye.x, fromEye.y);
    // 额外一纹素留给硬件线性比较的足迹。地图采样边界内才取遮挡深度。
    let guard = select(SHADOW_TENT_GUARD, HIGH_SHADOW_RADIUS + 1.0, quality > 1.5);
    let nearGuard = select(guard, ULTRA_SHADOW_RADIUS + 1.0, quality > 2.5);
    hasNear = shadowContains(nearPos, nearSize, nearGuard);
    // 在逻辑图内判边，再换到物理图。远近过渡跟随眼点，不随整格更新跳变。
    nearPos = vec3f(fract(nearPos.xy + scene.shadowWindow.xy), nearPos.z);
    let edge = smoothstep(0.36, 0.43, nearEdge);
    let range = smoothstep(35.0, 62.0, dist);
    let height = smoothstep(75.0, 94.0, scene.eye.z);
    farWeight = max(edge, max(range, height));
    if (hasNear && farWeight == 0.0) {
      return nearSunShadow(nearPos, nearSize, slope, dist, plant, quality);
    }
  }

  let farSize = vec2f(textureDimensions(farMap));
  let normalBias = (FAR_SHADOW_WIDTH / farSize.x) * (.36 + .57 * slope);
  let farPos = shadowPosition(scene.sunLight, p + n * normalBias);
  if (!shadowContains(farPos, farSize, SHADOW_TENT_GUARD)) {
    if (hasNear) {
      // 全校图无数据时仍保留局部影子，只在接近局部图边缘时淡出。
      let local = nearSunShadow(nearPos, nearSize, slope, dist, plant, quality);
      return mix(local, 1.0, smoothstep(0.36, 0.43, nearEdge));
    }
    return 1.0;
  }

  let far = farSunShadow(farPos, farSize, slope, quality < 0.5 || plant || dist > 150.0);
  if (!hasNear || farWeight >= 1.0) {
    return far;
  }
  let near = nearSunShadow(nearPos, nearSize, slope, dist, plant, quality);
  return mix(near, far, farWeight);
}
`,sa=`@group(0) @binding(8) var ambientMap: texture_2d<f32>;

// 先用深度挑出当前表面的邻域，避免窗框和叶缘把半分辨率遮蔽抹到背景。
fn ambientVisibility(ip: vec2i, z: f32) -> f32 {
  let dim = vec2i(textureDimensions(ambientMap));
  let p = (vec2f(ip) + .5) * .5 - .5;
  let f = fract(p);
  var weight = 0.;
  var sum = 0.;
  for (var y = 0; y < 2; y++) {
    for (var x = 0; x < 2; x++) {
      let corner = vec2i(x, y);
      let tap = clamp(vec2i(floor(p)) + corner, vec2i(0), dim - 1);
      let sample = textureLoad(ambientMap, tap, 0).xy;
      let uv = select(1. - f, f, corner == vec2i(1));
      let dz = (sample.y - z) / max(.04, .024 * z);
      let w = uv.x * uv.y / (1. + dz * dz);
      sum += w * sample.x;
      weight += w;
    }
  }
  return (sum + .006) / (weight + .006);
}
`,ca=`struct ActorSun {
  vp: mat4x4f,
  // 正交投影宽度、接触遮蔽人数、球数。
  span: vec4f,
  bounds: vec4f, // 人物中心和接触遮蔽半径的平方
  feet: array<vec4f,8>,
  balls: array<vec4f,8>, // 球心和半径
}
@group(0) @binding(36) var<uniform> actorSun: ActorSun;
@group(0) @binding(37) var actorDepth: texture_depth_2d;

// 球的影子和贴地的暗部直接按球求，不占影子图。半影随离地高度变宽，高过二十来米就淡掉。
fn ballVisibility(p: vec3f) -> f32 {
  var open = 1.;
  for (var j = 0; j < i32(actorSun.span.z); j++) {
    let ball = actorSun.balls[j];
    let d = ball.xyz - p;
    let along = dot(d, scene.sun.xyz);
    if (along <= 0.) { continue; }
    let blur = along * scene.daylight.w * .5 + .002;
    let away = sqrt(max(0., dot(d,d) - along * along));
    let cover = min(1., (ball.w * ball.w) / (blur * blur));
    open *= 1. - cover * (1. - smoothstep(ball.w - blur, ball.w + blur, away));
  }
  return open;
}

fn ballAmbient(p: vec3f, n: vec3f) -> f32 {
  var open = 1.;
  for (var j = 0; j < i32(actorSun.span.z); j++) {
    let ball = actorSun.balls[j];
    let d = ball.xyz - p;
    let d2 = dot(d,d);
    if (d2 < 1.) { open *= 1. - sat(dot(n,d) * inverseSqrt(d2) * ball.w * ball.w / d2); }
  }
  return open;
}

// 用竖直胶囊最近截面的投影立体角近似半球遮蔽。贴地时最强，起跳后自然淡出。
fn actorAmbient(p: vec3f, n: vec3f) -> f32 {
  let delta = p - actorSun.bounds.xyz;
  var open = ballAmbient(p,n);
  if (dot(delta,delta) >= actorSun.bounds.w) { return open; }
  for (var j = 0; j < i32(actorSun.span.y); j++) {
    let feet = actorSun.feet[j];
    let r = feet.w * .12;
    var d = feet.xyz - p;
    d.z += clamp(-d.z, r, feet.w * .65);
    let d2 = dot(d,d);
    if (d2 > 2.25) { continue; }
    let distance = max(sqrt(d2),r);
    let projected = (r*r)/(distance*distance) * sat(dot(n,d)/distance);
    open *= 1. - projected * (1. - smoothstep(1.,2.25,d2));
  }
  return open;
}

// 与 shadowTent 相同的三角核。斜面上每个纹素的接收深度不同，不能先做双线性比较。
fn actorWeights(t: f32) -> vec4f {
  let tip = .5 * (t + .5) * (t + .5);
  let left = min(0.,t);
  let right = max(0.,t);
  return vec4f(tip-t,1.-t-left*left,1.+t-right*right,tip)/2.25;
}

fn actorVisibility(p: vec3f, n: vec3f) -> f32 {
  let open = ballVisibility(p);
  if (actorSun.span.x == 0. || open == 0.) { return open; }
  let size = vec2f(textureDimensions(actorDepth));
  let q = shadowPosition(actorSun.vp,p);
  if (!shadowContains(q, size, SHADOW_TENT_GUARD)) { return open; }
  // 正交光空间下，由几何法线求接收平面的 dz/d纹素。只留浮点深度的舍入误差。
  let span = actorSun.span.x;
  let normal = (actorSun.vp * vec4f(n,0.)).xy * vec2f(.5,-.5) * span;
  let slope = normal * (span / (size.x * SHADOW_DEPTH_RANGE * max(.08,dot(n,scene.sun.xyz))));
  let center = floor(q.xy*size + .5);
  let t = q.xy*size - center;
  let wx = actorWeights(t.x);
  let wy = actorWeights(t.y);
  var visible = 0.;
  for (var j=0; j<4; j++) {
    let x = (j & 1)*2;
    let y = j & 2;
    let corner = vec2f(f32(x),f32(y)) - 1.;
    let depths = textureGather(actorDepth,shadowSampler,(center+corner)/size).wzxy;
    let z = q.z - 2.4e-7 + dot(slope,corner-t);
    let plane = z + slope.x*vec4f(-.5,.5,-.5,.5) + slope.y*vec4f(-.5,-.5,.5,.5);
    let weights = vec2f(wx[x],wx[x+1]).xyxy * vec2f(wy[y],wy[y+1]).xxyy;
    visible += dot(weights,vec4f(depths >= plane));
  }
  return visible * open;
}
`,la=`const leafScatter = .64;
const leafDiffuseWrap = .24;
const hedgeDiffuseWrap = .14;
const leafTransmissionLimit = .14;
const hedgeTransmissionLimit = .07;
const transmissionFadeNear = 50.;
const transmissionFadeFar = 60.;
const transmissionInvPi = .318309886;

fn leafForwardPhase(viewToLight: f32) -> f32 {
  let alignment = sat(-viewToLight);
  let spread = 1. - leafScatter * alignment * alignment;
  return (1. - leafScatter) / (spread * spread);
}

// V 指向相机，N 是朝相机一侧的单位法线。底色来自已经裁剪的模型材质。
fn foliageLight(s: Surface, p: vec3f, V: vec3f, dist: f32, ao: f32, strength: f32, bounceOn:bool, shadowsOn:bool) -> vec3f {
  let kind = s.tag;
  // 叶脉和折痕参与受光，几何法线只负责阴影偏移。
  let N = s.material.normal;
  let albedo = s.material.color;
  let L = scene.sun.xyz;
  let normalToLight = dot(N, L);
  // 按来光侧取阴影偏移，双面叶背仍从光源方向接收同一份可见度。
  let shadowNormal = select(-s.face, s.face, dot(s.face, L) >= 0.);
  let sun = scene.daylight.rgb * select(1.,lighting(p, shadowNormal, dist, true) * actorVisibility(p, shadowNormal),shadowsOn);
  // 两种遮蔽都能看到同一片邻叶，取较强的一项。
  let visibility = min(s.material.ao, ao);
  if (kind == FOLIAGE_GRASS) {
    let response = u32(round(255. * s.material.roughness));
    if (response == 255u) {
      // 贴地落叶与脚下水平面共享天光，只叠加屏幕空间遮蔽。叶脉仍参与日光明暗。
      let vertical = vec3f(0., 0., 1.);
      let ground = surfaceBounce(kind, p, vertical, vertical).rgb;
      return albedo * (select(vec3f(0.),ground * ao,bounceOn) + sun * sat(normalToLight));
    }
    let subsurface = f32(response >> 3u) / 31.;
    let direct = f32(response & 7u) / 7.;
    // 叶背也接收上方天光，日光沿用校园叶片的包裹漫射和透射相位。
    let up = vec3f(N.xy, abs(N.z));
    let bounce = surfaceBounce(kind, p, mix(N, up, subsurface), N).rgb * visibility;
    let wrap = leafDiffuseWrap * subsurface;
    let diffuse = sat(normalToLight + wrap) / (1. + 2. * wrap);
    let back = mix(sat(-normalToLight), sat(.5 - normalToLight) * leafForwardPhase(dot(V, L)), subsurface);
    return albedo * (select(vec3f(0.),bounce,bounceOn) + sun * (direct * diffuse + strength * back));
  }

  let front = surfaceBounce(kind, p, N, N).rgb * visibility;

  let hedge = kind == FOLIAGE_HEDGE;
  let wrap = select(leafDiffuseWrap, hedgeDiffuseWrap, hedge);
  let limit = select(leafTransmissionLimit, hedgeTransmissionLimit, hedge);
  // 叶片厚度未单独贴图，透射沿用线性底色，限制高亮叶片的最大透射量。
  let peak = max(albedo.r, max(albedo.g, albedo.b));
  let distanceFade = select(1., 1. - smoothstep(transmissionFadeNear, transmissionFadeFar, dist), kind != FOLIAGE_TREE);
  let transmitted = albedo * (min(strength, limit / max(.01, peak)) * distanceFade);

  // sat(x + w) 在 [-1, 1] 上的积分为 .5 + w。加宽受光范围时保持漫射总量。
  let diffuse = albedo * sat(normalToLight + wrap) / (1. + 2. * wrap);
  let phase = leafForwardPhase(dot(V, L));
  let directThrough = transmitted * (sat(.5 - normalToLight) * phase);

  // 校园的低档探针无方向采样，两侧共享一次读取。高档在背面方向再评估。
  let backWeight = sat(dot(V, N)) * transmissionInvPi;
  var back = front;
  if (scene.effects.z > 2.5 && dist < transmissionFadeFar && backWeight > 0.) {
    back = indirect(p, -N, -N, true) * visibility;
  }
  // 细叶法线的方向有离散度，粗糙度越大，掠角高光越分散。
  let rough = s.material.roughness;
  let H = normalize(V + L);
  let nv = sat(dot(N, V));
  let nl = sat(normalToLight);
  let fresnel = mix(.035, 1. - rough, fifth(1. - sat(dot(H, V))));
  let spec = fresnel * ggx(sat(dot(H, N)), nv, nl, rough) * nv * nl;
  // 粗糙叶片的宽反射瓣复用同向环境光。掠射处保留亮边，不为细碎叶片追踪屏幕反射。
  let envF = envBrdf(vec3f(.035), rough, nv);
  let ambient = mix(albedo, vec3f(1.), envF) * front + transmitted * back * backWeight;
  return select(vec3f(0.),ambient,bounceOn) + sun * (diffuse + directThrough + spec);
}
`,ua=`// 只看本组占用的负编号。墙砖、坐席等材质各自已有 normal.w 的含义。
fn hasExtra(i:Pixel)->bool{
  return (i.tag==25u && i.variant>=-4 && i.variant<=-1)
      || (i.tag==0u && (i.variant==-4 || (i.variant>=-15 && i.variant<=-8)))
      || (i.tag==16u && i.variant>=-7 && i.variant<=-5);
}

fn extraSurface(i:Pixel,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,N:vec3f,
                scanX:vec3f,scanY:vec3f)->Material{
  if(i.tag==16u){
    // 旧场脱漆仅作用于有该坐标的地块。新疆部使用原图左下保留区。
    let wear=sportsMap(vec2f(0.,1.),i.uv,dx,dy);
    let scuffUV=fract(i.band.xy*.68);
    let scuff=sportsMap(vec2f(1.),scuffUV,scanX.xy*.68,scanY.xy*.68).b;
    let red=vec3f(.481952,.163641,.139022);
    let green=vec3f(.069727,.284452,.22331);
    let base=select(i.base,select(red,green,i.variant==-7),i.variant!=-5);
    var color=mix(mix(base,red,wear.r),vec3f(.528,.445,.345),wear.b);
    color*=1.-.51*scuff*sat(1.1*wear.g+.14);
    if(i.variant!=-5){
      let bump=original(p_antiSlip,i.band.xy/.512,scanX.xy/.512,scanY.xy/.512).g;
      let coverage=.84*mix(.07,.82,sat((bump-.07)/.27))*(1.-wear.g);
      color=mix(color,i.base,sat(coverage*2.68));
    }
    // 主着色器随后统一用 sportsFinish 读取防滑面颜色、粗糙度与法线。
    return dielectric(color,N,.78);
  }
  if(i.tag==0u && i.variant==-15){return bedSoil(i,N,px,py,dx,dy);}
  if(i.tag==0u && i.variant==-14){return deckBoard(i,N,px,py,dx,dy);}
  if(i.tag==0u && i.variant==-13){
    return dielectric(original(p_hallVeneer,i.uv,dx,dy),N,.49);
  }
  if(i.tag==0u && i.variant==-12){
    // 台前过道与逐排踏面共用短绒。R 明度、G 起伏、B 粗糙度，压亮带略平。
    let pile=original(p_hallCarpet,i.uv,dx,dy);
    let n=detailNormal(N,px,py,p_hallCarpet,1u,i.uv,dx,dy,pile.g,.0014);
    return dielectric(i.base*(2.*pile.r),n,pile.b);
  }
  if(i.tag==0u && i.variant==-11){
    // 座椅底壳用线性原图，限制在两像素留边内，避免边沿跨到另一侧。
    let uv=clamp(i.uv,vec2f(2./256.),vec2f(254./256.));
    let shell=original(p_hallSeat,uv,dx,dy);
    let n=detailNormal(N,px,py,p_hallSeat,0u,uv,dx,dy,shell.r,.008);
    return dielectric(shell,n,.38);
  }
  if(i.tag==0u && i.variant==-10){
    // 小报告厅斜板和风口平带，斜排近邻孔距约8.6毫米。远处由缩略层收合细孔。
    let shade=original(p_hallPunch,i.uv,dx,dy).r;
    let n=detailNormal(N,px,py,p_hallPunch,0u,i.uv,dx,dy,shade,.00075);
    return dielectric(i.base*shade,n,.42);
  }
  if(i.tag==0u && i.variant==-9){
    // U105 横槽木板已烘成线性 RGB。保留 448×480 毫米循环，红通道兼作近景孔槽高度。
    let panel=original(p_groovedWood,i.uv,dx,dy);
    let n=detailNormal(N,px,py,p_groovedWood,0u,i.uv,dx,dy,panel.r,.004);
    return dielectric(panel,n,.48);
  }
  if(i.tag==0u && i.variant==-8){
    // 科高景墙正面和两端的拉槽方向由石块的局部展开决定。远景收至平均明度。
    let a=i.uv.x*349.06585;
    let show=1.-smoothstep(.0015,.010,length(vec2f(dx.x,dy.x)));
    let tint=mix(.88,.66+.34*sat((sin(a)+.94)/1.29),show);
    let n=relief(N,px,py,dx,dy,vec2f(.30*cos(a)*show,0.));
    return dielectric(i.base*tint,n,.795);
  }
  if(i.tag==0u){
    let soil=linearize(atlas(loam,i.uv,dx,dy));
    let field=original(p_loamField,i.uv,dx,dy);
    let normal=relief(N,px,py,dx,dy,(field.xy-.5)*2.);
    return dielectric(soil,normal,field.b);
  }
  var uv=i.uv;
  var sx=dx;
  var sy=dy;
  if(i.variant==-2){
    // 新疆部放射石板的弧心偏移已在提取时扣除。逐像素换算角度，避免大三角跨缝插值。
    let p=i.uv;
    let r=max(length(p),.001);
    let scale=vec2f(32.42,.995444)/1.52;
    uv=vec2f(atan2(p.y,p.x),r)*scale-vec2f(0.,27.9023/1.52);
    let tangent=vec2f(-p.y,p.x)/(r*r);
    sx=vec2f(dot(dx,tangent),dot(dx,p)/r)*scale;
    sy=vec2f(dot(dy,tangent),dot(dy,p)/r)*scale;
  }
  // R 乘逐板底色，G 为真实高度，B 为粗糙度。逐板色差按 paving.tiled 的两组幅度。
  let pebbles=i.variant==-4;
  let layer=select(p_graniteTiles,p_pebbles,pebbles);
  let stone=original(layer,uv,sx,sy);
  let shift=select(select(.061,.042,i.variant==-1),0.,pebbles);
  let gain=1.+shift*(2.*noise21(floor(uv*4.))-1.);
  let color=i.base*(1.59*gain*stone.r);
  let normal=detailNormal(N,px,py,layer,1u,uv,sx,sy,stone.g,select(.51*.0075,.009,pebbles));
  return dielectric(color,normal,stone.b);
}
`,da=`// 松土的团粒，粗的一两厘米，细的两三毫米。
fn clods(p:vec2f)->f32{
  return .34*fbm2(p*57.)+.36*fbm2(p.yx*131.+4.)+.30*fbm2(p*290.+9.);
}

// 花池裸土。两组错角样片按低频斑块交替，看不出平铺。踩实处发白，低洼和树荫处返潮。
fn bedSoil(i:Pixel,N:vec3f,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f)->Material{
  let p=i.uv;
  let turn=mat2x2f(.8,-.6,.6,.8);
  let pick=smoothstep(.40,.60,.7*fbm2(p*.83+3.1)+.3*fbm2(p*2.9));
  let a=p/1.27;
  let b=turn*p/.91+vec2f(.37,.71);
  let bx=turn*dx/.91;
  let by=turn*dy/.91;
  let first=linearize(original(p_bedSoil,a,dx/1.27,dy/1.27));
  let second=linearize(original(p_bedSoil,b,bx,by));
  let tone=mix(first,second,pick)/vec3f(.3154,.2557,.1979);
  let one=original(p_bedSoilField,a,dx/1.27,dy/1.27);
  let two=original(p_bedSoilField,b,bx,by);
  let slope=mix(one.xy*2.-1.,(two.xy*2.-1.)*turn,pick);
  // 样片里的深色碎石收成土块，不留发蓝的黑点。
  let grain=pow(max(tone,vec3f(.05)),vec3f(.72));
  // 团粒小于一个像素时收掉，免得远处闪。
  let span=max(length(dx),length(dy));
  let near=1.-smoothstep(.003,.012,span);
  let lump=clods(p);
  let rise=vec2f(clods(p+vec2f(.0009,0.)),clods(p+vec2f(0.,.0009)))-lump;
  let cavity=mix(1.,mix(.66,1.16,smoothstep(.30,.66,lump)),near);
  let gray=vec3f(brightness(grain));
  let damp=smoothstep(.44,.70,.62*fbm2(p*.61+11.7)+.28*fbm2(p*1.9+5.)+.10*fbm2(p*7.3));
  let crust=smoothstep(.45,.75,.6*fbm2(p*1.3+31.)+.4*fbm2(p*4.7));
  let base=mix(vec3f(.236,.139,.088),vec3f(.120,.066,.040),damp*.85)*(.86+.28*crust);
  // 晒干的碎屑，浅黄发白，成片地撒着。
  let litter=near*smoothstep(.86,.93,fbm2(p*117.+21.))*smoothstep(.45,.70,fbm2(p*3.7+2.));
  let color=mix(mix(gray,grain,.5)*base*cavity,vec3f(.40,.29,.18),.6*litter);
  let normal=relief(N,px,py,dx,dy,slope*1.7-rise*(near*3.6));
  return dielectric(color,normal,mix(mix(.86,.98,one.z),.74,damp*.7));
}

// 旧木平台。板号决定取样位置和新旧，节疤让木纹绕行，板边积灰。
fn deckBoard(i:Pixel,N:vec3f,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f)->Material{
  let width=.0888;
  let id=floor(i.uv.x);
  let across=fract(i.uv.x);
  let q=vec2f(across*width,i.uv.y);
  let du=vec2f(dx.x*width,dx.y);
  let dv=vec2f(dy.x*width,dy.y);
  let shift=vec2f(noise21(vec2f(id,3.7)),noise21(vec2f(id,19.3)));
  let age=noise21(vec2f(id,41.9));
  // 每 0.38 米一格，约四成格子里有一个节疤。
  let cell=floor(q.y/.38);
  let k=vec3f(noise21(vec2f(id*7.+1.,cell)),noise21(vec2f(id*3.+5.,cell+.5)),noise21(vec2f(cell*5.,id+9.)));
  let delta=q-vec2f(mix(.16,.84,k.x)*width,(cell+mix(.15,.85,k.y))*.38);
  let size=mix(.0028,.0078,fract(k.x*7.31+k.y));
  let r=length(delta*vec2f(1.,.66))/size;
  let knot=step(.60,k.z);
  let bend=knot*size*1.5*exp(-.13*r*r)*sign(delta.x);
  let uv=vec2f((q.x-bend)/.49,q.y/.752)+shift;
  let gx=du/vec2f(.49,.752);
  let gy=dv/vec2f(.49,.752);
  let tone=sat((brightness(linearize(atlas(wood,uv,gx,gy)))-.03)/.21);
  let field=original(p_scanWood,uv,gx,gy);
  let gray=sat(.62*age+.55*fbm2(vec2f(q.y*1.1,id*1.7))-.08);
  let light=mix(vec3f(.48,.355,.215),vec3f(.375,.345,.295),gray);
  let dark=mix(vec3f(.145,.080,.038),vec3f(.112,.092,.070),gray);
  var color=mix(dark,light,smoothstep(.02,.82,tone))*mix(.80,1.12,shift.y);
  color*=1.-knot*.34*exp(-.22*r*r);
  color=mix(color,vec3f(.040,.021,.011),knot*(1.-smoothstep(.55,1.05,r)));
  // 灰土卡在板边，沿缝时断时续。走得多的地方磨得亮，水边和桌下颜色沉。
  let edge=min(across,1.-across)*width;
  let grime=exp(-edge/.0042)*(.35+.65*fbm2(vec2f(q.y*13.,id*3.7)));
  let stain=smoothstep(.50,.78,.65*fbm2(i.world.xy*.77)+.35*fbm2(i.world.xy*3.1));
  color*=(1.-.66*grime)*(1.-.24*stain);
  let normal=relief(N,px,py,du,dv,(field.xy*2.-1.)*1.05);
  return dielectric(color,normal,sat(mix(.50,.80,field.z)+.10*grime+.07*stain));
}
`,eo=`// 石阶局部 UV 与石缝图对齐。嵌带按采样范围与矩形的交叠面积抗锯齿。
fn stepInlay(tile:StepMap,uv:vec2f,dx:vec2f,dy:vec2f)->f32{
  let size=tile.size;
  let p=uv*size;
  let span=max((abs(dx)+abs(dy))*size,vec2f(1.));
  var area=0.;
  for(var j=tile.start;j<tile.end;j++){
    let rect=stepInlays[j];
    let overlap=max(vec2f(0.),min(p+.5*span,rect.zw)-max(p-.5*span,rect.xy));
    area+=overlap.x*overlap.y;
  }
  return sat(area/(span.x*span.y));
}

fn stepPlane(p:vec3f,n:vec3f)->vec2f{
  return select(select(p.yz,p.xz,n.y>n.x),p.xy,n.z>=max(n.x,n.y));
}

fn stepSurface(i:Pixel,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,N:vec3f)->Material{
  let tile=stepMaps[i32(round(i.band.z*127.))];
  let layer=tile.layer;
  let field=original(layer,i.uv,dx,dy);
  // 石阶的本地竖轴与世界竖轴一致。用物件水平旋转恢复石样的米制投影。
  let axisX=vec2f(cos(i.band.w),sin(i.band.w));
  let rot=mat2x2f(axisX,vec2f(-axisX.y,axisX.x));
  let axis=abs(vec3f(N.xy*rot,N.z));
  let q=stepPlane(vec3f(i.band.xy,i.world.z),axis);
  let qx=stepPlane(vec3f(px.xy*rot,px.z),axis);
  let qy=stepPlane(vec3f(py.xy*rot,py.z),axis);
  let uv=q/.73;
  let sx=qx/.73;
  let sy=qy/.73;
  let stone=original(p_landingStone,uv,sx,sy);
  let grain=mix(.811,1.189,sat((linearize(stone.rrr).r-.043)/.368));
  let rough=mix(field.b,mix(.458,.782,sat((stone.g-.46)/.27)),.44);
  // 原模型的浅灰侧壁与暖色踏板各有一套色阶和石粒密度。
  let wall=i.base.r<1.14*i.base.b;
  var color=i.base*field.g*grain;
  if(tile.start<tile.end){
    color*=mix(vec3f(1.),vec3f(.85,.46,.38),stepInlay(tile,i.uv,dx,dy));
  }
  let footprint=max(length(px),length(py));
  let close=1.-smoothstep(.006,.035,footprint);
  var normal=N;
  if(close>0.){
    // R 为原槽起伏，斑点石 B 为石样高度。用屏幕相邻采样的实长差恢复法线。
    let seam=vec2f(original(layer,i.uv+dx,dx,dy).r,original(layer,i.uv+dy,dx,dy).r);
    let crystal=vec2f(original(p_landingStone,uv+sx,sx,sy).b,original(p_landingStone,uv+sy,sx,sy).b);
    var dh=.00048*.72*(seam-field.r)+.00062*.84*(crystal-stone.b);
    let fine=1.-smoothstep(.001,.009,footprint);
    if(fine>0.){
      let scale=select(112.,98.,wall);
      let noise=vec2f(fbm2((q+qx)*scale),fbm2((q+qy)*scale))-fbm2(q*scale);
      dh+=noise*select(.00076,.00036,wall)*.35*fine;
    }
    if(tile.pitch>0. && N.z<.35){
      let pitch=tile.pitch;
      let frequency=6.2831853/pitch;
      let visible=1.-smoothstep(.001,.5*pitch,max(abs(px.z),abs(py.z)));
      let phase=i.world.z*frequency+fbm2(q*64.);
      color*=1.+.128*sin(phase)*visible;
      dh+=.00029*.69*visible*(sin(phase+vec2f(px.z,py.z)*frequency)-sin(phase));
    }
    let gx=cross(py,N);
    let gy=cross(N,px);
    let det=dot(px,gx);
    if(abs(det)>1e-10){normal=normalize(N-(gx*dh.x+gy*dh.y)*(close/det));}
  }
  return dielectric(color,normal,rough);
}
`,to=`// 只扰动30米磨损层。偏移随垂直方向慢变，导数同走形变，斜看时 mip 仍按实际脚印选择。
fn roadWear(point:vec2f,dx:vec2f,dy:vec2f,roll:mat2x2f)->vec3f{
  let frequency=vec2f(.031,.047);
  let amplitude=vec2f(5.5,3.7);
  let phase=vec2f(point.y,-point.x)*frequency;
  let offset=sin(phase)*amplitude;
  let slope=cos(phase)*amplitude*frequency;
  let du=dx+vec2f(dx.y,-dx.x)*slope;
  let dv=dy+vec2f(dy.y,-dy.x)*slope;
  return roadLinear(original(p_roadBed,roll*(point+offset)/30.,roll*du/30.,roll*dv/30.));
}

// Blender 组输入包含实例覆盖值。板材的 depth 是切线法线强度，其他样片用毫米起伏。
struct ScanProfile {
  tag: f32,
  span: f32,
  depth: f32,
  low: f32,
  high: f32,
  metal: f32,
  dark: f32,
  light: f32,
}

@group(0) @binding(33) var<storage, read> scans: array<ScanProfile>;

// 返回明度、粗糙度和高度对屏幕两轴的变化量。只在近处读相邻高度样点。
fn scanPlane(layer:i32,uv:vec2f,dx:vec2f,dy:vec2f)->vec4f{
  let texel=original(layer,uv,dx,dy);
  var tone=texel.r;
  var rough=texel.b;
  var height=1u;
  if(layer==p_landingStone){
    // 沿用门前平台的斑点石，原有通道为 sRGB 灰度、粗糙度、高度。
    tone=sat((linearize(texel).r-.043)/.368);
    rough=sat((texel.g-.46)/.27);
    height=2u;
  }
  let footprint=max(length(dx),length(dy));
  var delta=vec2f(0.);
  if(footprint<.04){
    let shift=vec2f(max(1./1024.,footprint*.64),0.);
    let du=original(layer,uv+shift,dx,dy)[height]-texel[height];
    let dv=original(layer,uv+shift.yx,dx,dy)[height]-texel[height];
    let slope=vec2f(du,dv)*((1.-smoothstep(.012,.04,footprint))/shift.x);
    delta=vec2f(dot(slope,dx),dot(slope,dy));
  }
  return vec4f(tone,rough,delta);
}

// 对局部米制坐标作 BOX 投影，斜面在主轴两侧按主档的 0.14 混合宽度过渡。
// 直墙、顶面等只会进一个分支。局部坐标省去了给整栋楼逐面附加 UV。
fn scanBox(layer:i32,p:vec3f,dx:vec3f,dy:vec3f,side:f32)->vec4f{
  let axis=side*cross(dx,dy);
  let size=abs(axis);
  let peak=max(max(size.x,size.y),size.z);
  if(peak<1e-14){return vec4f(.5,.5,0.,0.);}
  let blend=max(vec3f(0.),size/peak-(1.-.14)/(1.+.14));
  let weight=blend/dot(blend,vec3f(1.));
  var value=vec4f(0.);
  if(weight.x>0.){
    let flip=vec2f(sign(axis.x),1.);
    value+=weight.x*scanPlane(layer,p.yz*flip,dx.yz*flip,dy.yz*flip);
  }
  if(weight.y>0.){
    let flip=vec2f(-sign(axis.y),1.);
    value+=weight.y*scanPlane(layer,p.xz*flip,dx.xz*flip,dy.xz*flip);
  }
  if(weight.z>0.){
    let flip=vec2f(sign(axis.z),1.);
    value+=weight.z*scanPlane(layer,p.xy*flip,dx.xy*flip,dy.xy*flip);
  }
  return value;
}

fn scanSurface(i:Pixel,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,N:vec3f,
               scanX:vec3f,scanY:vec3f)->Material{
  let spec = scans[u32(round(i.band.w * 127.))];
  let tag = u32(spec.tag);
  var normal=N;
  var gain=1.;
  var rough=0.;
  if(tag>=117u){
    let stone=tag==118u;
    let field=original(select(p_scanWood,p_scanGranite,stone),i.uv,dx,dy);
    var rgb=vec3f(0.);
    if(stone){
      rgb=original(p_scanGraniteTone,i.uv,dx,dy);
    }else{
      rgb=atlas(wood,i.uv,dx,dy);
    }
    let tone=sat((brightness(linearize(rgb))-.024)/select(.231,.194,stone));
    gain = mix(spec.dark, spec.light, tone);
    rough=mix(spec.low,spec.high,field.b);
    let xy=field.rg*2.-1.;
    let z=sqrt(max(0.,1.-dot(xy,xy)));
    let slope=xy*spec.depth/max(.2,mix(1.,z,spec.depth));
    normal=relief(N,px,py,dx,dy,slope);
  }else{
    // 110 复用门前平台的斑点石。
    let layer=array<i32,10>(
    p_scanPlaster, p_scanStucco, p_scanConcrete, p_landingStone, p_scanPowder, p_scanSteel, p_scanAluminium, p_scanRubber, p_scanPlastic, p_scanCloth)[tag-107u];
    let u=cross(py,N);
    let v=cross(N,px);
    let det=dot(px,u);
    let field=scanBox(layer,i.band.xyz/spec.span,scanX/spec.span,scanY/spec.span,sign(det));
    gain = mix(spec.dark, spec.light, field.x);
    rough=mix(spec.low,spec.high,field.y);
    // 高度按毫米转米，保留 Blender Bump 的 0.84 强度。
    let gradient=(field.z*u+field.w*v)*(.00084*spec.depth);
    normal=normalize(N-sign(det)*gradient/max(abs(det),1e-10));
  }
  return pbr(i.base*gain,normal,rough,spec.metal,1.);
}

// 这些面还承担横幅、积灰、分格、开孔、反射或透光等独立功能。
// 保留原标记与 UV，在合成底色上读取扫描层。未使用样片的同类面 W 为零。
fn isScanCoat(k:u32)->bool{
  switch k{
    case 8u,14u,29u,38u,43u,44u,45u,51u,52u,57u,80u,81u,94u,95u,104u,121u,122u: {return true;}
    default: {return false;}
  }
}

fn scanCoat(i:Pixel,color:vec3f,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,
            N:vec3f,scanX:vec3f,scanY:vec3f)->Material{
  var sample=i;
  sample.base=color;
  return scanSurface(sample,px,py,dx,dy,N,scanX,scanY);
}

// 遮阳网和教室白纱各自保留原材质的不透明度。
fn scanNet(i:Pixel,N:vec3f,V:vec3f,open:f32,px:vec3f,py:vec3f,
           scanX:vec3f,scanY:vec3f)->vec4f{
  // 白纱没有布料扫描组。0 对应檐口灰泥，不能当作织纹。
  var cloth=dielectric(i.base,N,.96);
  if(i.band.w>0.){
    cloth=scanCoat(i,i.base,px,py,vec2f(0.),vec2f(0.),N,scanX,scanY);
  }
  let L=scene.sun.xyz;
  let light=1.+.42*(abs(dot(cloth.normal,L))-abs(dot(N,L)));
  let sheen=.04*ggx(sat(dot(cloth.normal,normalize(V+L))),sat(dot(cloth.normal,V)),sat(dot(cloth.normal,L)),cloth.roughness);
  return vec4f(cloth.color*(.47+.53*open)*light+scene.daylight.rgb*open*sheen,i.uv.x);
}
`,no=`// 行管中心石材投影。原节点绕 Z 转 0.25 弧度，水平图幅 2.4 米，竖向 1 米。
fn curbBox(p:vec3f,axis:vec3f)->vec2f{
  let q=mat2x2f(.9689124,.247404,-.247404,.9689124)*p.xy/2.4;
  let a=abs(axis);
  if(a.z>=max(a.x,a.y)){return vec2f(sign(axis.z)*q.x,q.y);}
  if(a.y>a.x){return vec2f(-sign(axis.y)*q.x,p.z);}
  return vec2f(sign(axis.x)*q.y,p.z);
}

// 仅沿缘石里程移相，展开图的 V 仍对齐顶面和两侧底边的水线。
fn curbPhase(distance:f32)->vec2f{
  let slow=distance*.43;
  let fast=distance*1.17;
  return vec2f(.34*sin(slow)+.073*sin(fast),1.+.1462*cos(slow)+.08541*cos(fast));
}

// 铸件的细砂眼取自铁板底色的线性明度。另一路锈皮读取独立的高度图。
fn plateNormal(n:vec3f,px:vec3f,py:vec3f,uv:vec2f,dx:vec2f,dy:vec2f,
               height:f32,depth:f32)->vec3f{
  let size=max(length(dx),length(dy));
  if(size>.025){return n;}
  let h=vec2f(max(1./1536.,.7*size),0.);
  let sx=brightness(linearize(original(p_plateTone,uv+h,dx,dy)))-height;
  let sy=brightness(linearize(original(p_plateTone,uv+h.yx,dx,dy)))-height;
  return relief(n,px,py,dx,dy,-vec2f(sx,sy)*(depth/h.x)*(1.-smoothstep(.009,.025,size)));
}

fn curbSurface(i:Pixel,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,N:vec3f,
               scanX:vec3f,scanY:vec3f)->Material{
  let role=round(i.band.w*127.);
  var color=i.base;
  var normal=N;
  var rough=.86;
  var metal=0.;
  var uv=i.uv;
  var du=dx;
  var dv=dy;
  // 路缘沿实测展开图采样，铸件和补边砂浆才需要实例旋转。
  if(i.tag!=123u){
    let angle=6.2831853*i.uv.x;
    let c=cos(angle);
    let s=sin(angle);
    let rot=mat2x2f(c,s,-s,c);
    uv=rot*i.band.xy+vec2f(1.79,-2.047)*i.uv.x;
    du=rot*scanX.xy;
    dv=rot*scanY.xy;
  }
  if(i.tag==125u){
    let seed=i.uv.x;
    let composite=role==1.;
    let polish=role==2.;
    let plate=uv+vec2f(.461,.53);
    let coarse=uv/2.2+vec2f(.325,.69);
    let iron=linearize(original(p_plateTone,plate,du,dv));
    let level=original(p_plateHeight,plate,du,dv).r;
    let oxide=linearize(original(p_coarseTone,coarse,du/2.2,dv/2.2));
    let pit=original(p_coarseHeight,coarse,du/2.2,dv/2.2).r;
    let dark=select(.621,.736,composite);
    let gain=mix(dark,1.116,sat((level-.16)/.593));
    let speck=select(.448,.31,polish)*sat((.07-iron.b)/.066);
    let rust=select(.413,.275,polish)*sat((.412-level)/.305);
    let contact=max(max(speck,rust),.805*sat((.511-pit)/.053));
    let cover=contact*select(mix(.75,1.14,seed),mix(.246,.413,seed),composite);
    color=mix(color*gain,oxide,cover)*mix(1.067,.906,seed);
    rough=mix(select(.702,.487,polish),.942,sat(cover/.79));
    metal=select(select(.20,.42,polish),0.,composite);
    normal=detailNormal(N,px,py,p_coarseHeight,0u,coarse,du/2.2,dv/2.2,pit,.69*.0031);
    normal=plateNormal(normal,px,py,plate,du,dv,brightness(iron),.65*select(.0062,.0055,composite));
  }else{
    let curb=i.tag==123u;
    let office=!curb && role>0.;
    var depth=.65*.008;
    var limits=vec4f(.041,.228,.291,1.883);
    if(curb){
      uv=i.uv/2.4+vec2f(.172,.358);
      du=dx/2.4;
      dv=dy/2.4;
      depth=.67*.0035;
      limits=vec4f(.037,.239,.85,2.26);
    }else if(office){
      let axis=cross(scanX,scanY)*sign(dot(cross(px,py),N));
      uv=curbBox(i.band.xyz,axis);
      du=curbBox(scanX,axis);
      dv=curbBox(scanY,axis);
      let split=role==2.;
      depth=.71*select(.004,.014,split);
      limits=select(vec4f(.04,.214,.62,1.38),vec4f(.037,.249,.22,2.16),split);
      rough=select(select(.53,.62,role==3.),.84,split);
    }else{
      uv=uv/2.4+vec2f(.504,.718);
      du/=2.4;
      dv/=2.4;
    }
    let tone=brightness(linearize(original(p_granularTone,uv,du,dv)));
    let gain=mix(limits.z,limits.w,sat((tone-limits.x)/(limits.y-limits.x)));
    normal=heightNormal(N,px,py,p_granularHeight,uv,du,dv,depth);
    if(curb){
      // 全段连续展开，V 从顶面中心向两边的立面量取。实切凹槽只补槽泥与矿粒。
      let scale=vec2f(1./1.536,1./.544);
      let phase=curbPhase(i.uv.x);
      let strip=(i.uv+vec2f(phase.x,0.))*scale+vec2f(0.,.5);
      let stretch=scale*vec2f(phase.y,1.);
      let stripX=dx*stretch;
      let stripY=dy*stretch;
      let stone=original(p_curbMineral,strip,stripX,stripY);
      // 泥、断口与石面各有自己的三角面。米制里程只用来展开纹理，不推断缝宽。
      let footprint=max(length(px),length(py));
      let fine=1.-smoothstep(.002,.013,footprint);
      let grit=stone.r;
      color*=gain*grit;
      rough=stone.b;
      normal=detailNormal(normal,px,py,p_curbMineral,1u,strip,stripX,stripY,stone.g,.65*.00165);
      // 沿石脚接触带取附近土壤和路面浮灰。顶面和上口不受侧面水线影响。
      let wall=1.-smoothstep(.15,.72,abs(N.z));
      // 石顶半宽约 9 cm，车道露高约 10 cm。石脚浮灰的边界跟随骨料。
      let foot=wall*smoothstep(.145,.19,abs(i.uv.y)+.04*(stone.g-.5));
      let bed=role==1. || role==127.;
      if(foot>0. || bed){
        let site=mat2x2f(.876727,.480989,-.480989,.876727);
        let at=site*(i.world.xy+.11*N.xy);
        let soil=linearize(atlas(loam,at*.5,site*px.xy*.5,site*py.xy*.5));
        let earth=lawnCover(at);
        var dust=mix(vec3f(.267,.215,.177),soil,.37+.5*earth);
        let speckle=sat(.52+.52*earth+1.4*(tone-.13)+.45*(stone.g-.5));
        // 灰土与凹进的截面是真实窄面，按像素足迹衰减，顶面不插入端部阴影。
        let coverage=sat(.009/max(footprint,.009));
        let deposit=select(foot*speckle,coverage,bed);
        if(bed){dust*=mix(.37,.78,speckle)*select(1.,.55,role==127.);}
        color=mix(color,dust*grit,deposit);
        rough=mix(rough,.96,deposit);
      }else if(role==2.){
        color*=.78+.36*stone.g;
        rough=.96;
      }else if(role>=3. && fine>0.){
        let center=(role-2.5)/62.;
        let u=fract((i.uv.x-center)*.5+.5)*2.-1.;
        let side=select(1.,-1.,fract(center*7.3)<.5);
        let v=side*i.uv.y;
        let bend=.22*v+.005*sin(v*94.+center*41.)+.002*sin(v*330.);
        let line=abs(u-bend+.0016*(stone.g-.5));
        let width=max(.0006,footprint*.65);
        let split=(1.-smoothstep(0.,width,line))*min(1.,.00085/width);
        color*=1.-.72*split*smoothstep(-.04,.054,v)*fine;
      }
    }else{
      color*=gain;
    }
  }
  return pbr(color,normal,rough,metal,1.);
}
`,ro=`// 高中绿带沿楼轴贴图，分区草量沿校园轴。根盘图已有草土色，只乘 N001 的细纹。
fn turfSample(world:vec2f,uv:vec2f,dx:vec2f,dy:vec2f)->GroundSample{
  let extent=vec2f(100.,28.);
  let root=original(p_turfBed,(uv+vec2f(54.,23.))/extent,dx/extent,dy/extent);
  let noise=vec2f(fbm2(uv*.79),fbm2(uv.yx*.79+12.1));
  let tile=(uv+noise*.27)*.5;
  let grass=linearize(atlas(lawn,tile,dx*.5,dy*.5));
  let field=normalAtlas(tile,dx*.5,dy*.5);
  let color=root*mix(vec3f(1.),grass*vec3f(10.26,6.68,18.55),.92);
  let xy=mat2x2f(.876727,.480989,-.480989,.876727)*world;
  let cover=lawnCover(xy);
  let soil=original(p_loamField,tile,dx*.5,dy*.5);
  let earth=linearize(atlas(loam,tile,dx*.5,dy*.5));
  let detail=mix(soil,field,cover);
  return GroundSample(mix(earth,lawnTint(color)*lawnCanopy,cover),(detail.xy*2.-1.)*1.12,detail.b,lawnGloss(cover));
}
`,io=`// 扫描表前三项依次是檐口、木蜡油和浅花岗岩，见 scan_maps.prepare。
// 木盖石脚和板材需要两套展开，保留原扫描 UV。
fn trimBand(v:Corner)->vec4f{
  let kind=round(v.normal.w*127.);
  if(kind<6. || kind>10.){return vec4f(v.local,kind);}
  let packed=vec3u(round(v.color.rgb*255.));
  let high=vec2u(packed.b&15u,packed.b>>4u);
  let weather=vec2f(packed.rg+high*256u)/4095.;
  return vec4f(weather,abs(v.b.w),kind);
}

// 存放第二套 UV 的五种板材，以木蜡油 1–4 和浅花岗岩的线性原色取回。
const trimBoards=array<vec3f,5>(
  vec3f(.180144,.056374,.016988),
  vec3f(.133209,.037029,.008373),
  vec3f(.106156,.028991,.008373),
  vec3f(.166872,.051122,.016988),
  vec3f(.605484,.573159,.481952)
);

fn trimSurface(i:Pixel,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,N:vec3f,
               scanX:vec3f,scanY:vec3f)->Material{
  let k=u32(round(i.band.w));
  var color=i.base;
  var normal=N;
  var rough=.63;
  var metal=0.;
  if(k==0u){
    let paint=original(p_trimFront,i.uv,dx,dy);
    color*=paint.r*mix(vec3f(1.),vec3f(1.,.865,.71),sat((paint.b-.91)/.09));
    normal=detailNormal(N,px,py,p_trimFront,1u,i.uv,dx,dy,paint.g,.035);
    rough=paint.b;
  }else if(k==1u){
    let chips=original(p_trimMusic,i.uv,dx,dy);
    var wall=i;
    wall.band.w=0.;
    wall.base=mix(mix(color,vec3f(.239,.199,.15),chips.r),vec3f(.50,.379,.256),chips.b);
    let coat=scanSurface(wall,px,py,dx,dy,N,scanX,scanY);
    let n=detailNormal(coat.normal,px,py,p_trimMusic,1u,i.uv,dx,dy,chips.g,.00085*.59);
    return dielectric(coat.color,n,coat.roughness);
  }else if(k==2u){
    // 并行板肋的 16 行完全相同，只让沿板宽的投影参与选级。
    let uv=vec2f(i.uv.x,.5);
    let sx=vec2f(dx.x,0.);
    let sy=vec2f(dy.x,0.);
    let standing=original(p_trimDome,uv,sx,sy);
    color*=standing.g;
    rough=standing.b;
    metal=.46;
    normal=detailNormal(N,px,py,p_trimDome,0u,uv,sx,sy,standing.r,.024*.87);
  }else if(k==3u){
    let lamp=original(p_trimLed,i.uv,dx,dy);
    let film=fbm2(i.band.xz*vec2f(7.5,.51)*3.2);
    color=mix(vec3f(.018,.017,.019),vec3f(.052,.046,.051),film)*lamp.r;
    rough=lamp.b;
    normal=detailNormal(N,px,py,p_trimLed,1u,i.uv,dx,dy,lamp.g,.00036*.48);
  }else if(k==13u){
    // 教室分格图的三通道依次为内场边界和两向嵌条的有符号距离，单位米。
    let field=(original(p_trimGrid,i.uv,dx,dy)-.5)*.20;
    let joint=min(abs(field.x),max(-field.x,min(abs(field.y),abs(field.z))));
    let span=max(.0001,max(length(px),length(py)));
    let cover=sat((.0015+.5*span-joint)/span)-sat((.5*span-.0015-joint)/span);
    let line=cover*(1.-smoothstep(.03,.09,span));
    let uv=fract(i.uv*27.)*(464./512.)+24./512.;
    let scale=27.*464./512.;
    let grain=original(p_trimClass,uv,dx*scale,dy*scale);
    color=mix(grain,vec3f(.29,.20,.09),line);
    metal=line;
    rough=.27;
  }else if(k==14u){
    let stone=page(linearWrap,p_trimLibrary,i.uv,dx,dy);
    color=stone.rgb;
    rough=.27;
    metal=stone.a;
  }else if(k==15u){
    // dp149 教室一。沿用米黄磨石内区，按未折回的导数采样，避开四周的金条。
    let span=464./512.;
    let uv=fract(i.uv)*span+24./512.;
    let grain=page(linearWrap,p_trimClass,uv,dx*span,dy*span).rgb;
    color=max(grain*.565+vec3f(.104,.181,.272),
              grain*vec3f(6.315,5.565,4.465)-vec3f(3.576,2.444,1.452));
    rough=.27;
  }else if(k==16u){
    // 陶艺室沿墙粉红带和中央浅色地共用骨料，纵向避开金条。
    let span=vec2f(1.,464./512.);
    let uv=fract(i.uv)*span+vec2f(0.,24./512.);
    let stone=page(linearWrap,p_trimLibrary,uv,dx*span,dy*span);
    color=stone.rgb*vec3f(1.06,.71,.798);
    rough=.27;
    metal=stone.a;
  }else if(k==17u){
    let stone=page(linearWrap,p_trimClass,i.uv,dx,dy);
    let warm=stone.rgb*vec3f(1.19,.995,.721)-vec3f(.339,.17,.063);
    color=max(warm+stone.a*vec3f(-.449,-.174,.217),vec3f(.025,.022,.018));
    rough=.17;
  }else if(k==18u){
    // 南门的顶皮和东檐立面共用一张预乘了覆盖率的线性颜色图。
    let paint=page(linearWrap,p_trimGate,i.uv,dx,dy);
    color=color*(1.-paint.a)+paint.rgb;
    rough=.81;
  }else{
    var wear=vec3f(0.,0.,.5);
    if(k>=6u && k<=10u){
      var board=i;
      board.band.w=select(1.,2.,k==10u)/127.;
      board.base=trimBoards[k-6u]*i.band.z;
      let grain=scanSurface(board,px,py,dx,dy,N,scanX,scanY);
      color=grain.color;
      normal=grain.normal;
      rough=grain.roughness;
      wear=original(p_trimBox,i.band.xy,scanX.xy,scanY.xy);
    }else if(k==4u){
      wear=original(p_trimBox,i.uv,dx,dy);
    }else{
      // 延用银杏直道灰石板的近景颗粒。方箱以外的滴痕不循环平铺。
      let p=i.world;
      let plane=select(select(p.yz,p.xz,abs(N.y)>abs(N.x)),p.xy,abs(N.z)>.72);
      let grains=fbm2(plane*132.)-.5;
      let fleck=fbm2(plane*21.)-.5;
      let mottle=fbm2(plane*.46)-.5;
      let footprint=max(length(px),length(py));
      let dirt=(.38*grains+.2*fleck)*(1.-smoothstep(.003,.041,footprint));
      color*=1.+dirt+fleck*.079+mottle*.12;
      if(any(i.uv<vec2f(0.)) || any(i.uv>vec2f(1.))){
        return dielectric(color,N,.68);
      }
      wear=original(p_trimDrip,i.uv,dx,dy);
    }
    color*=mix(vec3f(1.),vec3f(.23,.197,.155),wear.g);
    color=mix(color,vec3f(.266,.166,.079),wear.r);
    rough=sat(rough+.63*wear.b-.315);
  }
  return pbr(color,normal,rough,metal,1.);
}
`,ao=`// 原图高度对屏幕两轴的变化量，近看才追加邻点采样。
fn detailNormal(n:vec3f,px:vec3f,py:vec3f,layer:i32,channel:u32,
    uv:vec2f,dx:vec2f,dy:vec2f,height:f32,depth:f32)->vec3f{
  let size=max(length(dx),length(dy));
  if(size>.025){return n;}
  let delta=max(1./1536.,size*.7);
  let u=original(layer,uv+vec2f(delta,0.),dx,dy)[channel]-height;
  let v=original(layer,uv+vec2f(0.,delta),dx,dy)[channel]-height;
  let gradient=vec2f(u,v)*depth*(1.-smoothstep(.009,.025,size))/delta;
  let a=cross(py,n);
  let b=cross(n,px);
  let det=dot(px,a);
  let dh=dot(gradient,dx)*a+dot(gradient,dy)*b;
  return normalize(n-sign(det)*dh/max(abs(det),1.e-10));
}

// 独立高度图在远处没有法线贡献，连中心采样也省掉。
fn heightNormal(n:vec3f,px:vec3f,py:vec3f,layer:i32,
    uv:vec2f,dx:vec2f,dy:vec2f,depth:f32)->vec3f{
  if(max(length(dx),length(dy))>.025){return n;}
  return detailNormal(n,px,py,layer,0u,uv,dx,dy,original(layer,uv,dx,dy).r,depth);
}

struct BarkResult {
  color:vec3f,
  normal:vec3f
}

fn barkSurface(i:Pixel,n:vec3f,px:vec3f,py:vec3f,sx:vec3f,sy:vec3f)->BarkResult{
  let z=i.uv.x;
  let seed=i.uv.y;
  let axis=abs(cross(sx,sy));
  let top=axis.z>max(axis.x,axis.y);
  let side=axis.x>axis.y;
  let q=select(select(i.band.xz,i.band.yz,side),i.band.xy,top);
  let dx=select(select(sx.xz,sx.yz,side),sx.xy,top)/2.15;
  let dy=select(select(sy.xz,sy.yz,side),sy.xy,top)/2.15;
  let uv=q/2.15;
  var pigment=linearize(original(p_bark,uv,dx,dy))*mix(vec3f(1.),min(vec3f(1.),i.base*2.7),.67);
  if((i.variant==2 || i.variant==3) && z<2.28){
    let wear=fbm2(q*vec2f(51.,9.));
    if(i.variant==3){
      pigment=mix(pigment,vec3f(.52,.526,.508),mix(.93,.035,sat((wear-.38)/.24)));
    }else{
      let limit=mix(1.06,1.24,seed)+.088*(sat((wear-.23)/.51)-.5);
      let paint=mix(.47,.957,sat((wear-.265)/.351))*mix(.68,1.,sat((z-.03)/.213));
      pigment=mix(pigment,vec3f(.638,.612,.568),smoothstep(-.004,.007,limit-z)*paint);
    }
  }
  return BarkResult(pigment,heightNormal(n,px,py,p_barkHeight,uv,dx,dy,.0055));
}

// 底色为 sRGB，凹凸、粗糙度和磨损图为线性数据。
fn roadLinear(c:vec3f)->vec3f{
  return select(pow((c+.055)/1.055,vec3f(2.4)),c/12.92,c<=vec3f(.04045));
}

// 视线在局部铺装坐标中的投影。以石粒的中位高程为零点，只在能分清骨料时
// 沿光线寻找表面，脚下的碰撞、补缝位置、井周和交通漆的边界保持地面坐标。
fn roadParallax(uv:vec2f,ray:vec2f,dx:vec2f,dy:vec2f)->vec2f{
  var level=.59;
  var offset=uv+ray*(level-.455);
  var gap=level-coveragePage(linearWrap,p_asphaltHeight,offset,dx,dy).r;
  let step=.056;
  for(var j=0;j<6;j++){
    if(gap<=0.){break;}
    level-=step;
    let next=offset-ray*step;
    let remaining=level-coveragePage(linearWrap,p_asphaltHeight,next,dx,dy).r;
    if(remaining<0.){return mix(offset,next,gap/(gap-remaining));}
    offset=next;
    gap=remaining;
  }
  return offset;
}

fn roadSurface(i:Pixel,base:vec3f,N:vec3f,px:vec3f,py:vec3f,sx:vec2f,sy:vec2f)->Material{
  let local=i.band.xy;
  let marking=i.tag==66u || i.tag==59u;
  let repair=i.variant==1;
  let a=select(-.22,.67,repair);
  let axis=mat2x2f(cos(a),sin(a),-sin(a),cos(a));
  var uv=axis*local/2.5+select(vec2f(0.),vec2f(.5,.13),repair);
  let dx=axis*sx/2.5;
  let dy=axis*sy/2.5;
  let size=max(length(dx),length(dy));
  let near=1.-smoothstep(.0016,.009,size);
  let view=normalize(scene.eye.xyz-i.world);
  let du=cross(py,N);
  let dv=cross(N,px);
  let det=dot(px,du);
  let inv=sign(det)/max(abs(det),1.e-12);
  if(!marking && scene.ground.x>=2. && near>0.){
    let tangent=(dot(view,du)*dx+dot(view,dv)*dy)*inv;
    let distance=select(.0074,.010,scene.ground.x>2.);
    let parallax=tangent*(near*distance/max(.18,dot(view,N)));
    uv=roadParallax(uv,parallax,dx,dy);
  }
  // 沥青的细粒会在移动时逐像素跳变，颜色、粗糙度和视差采同一原始足迹。
  let grain=roadLinear(textureSampleGrad(road,linearWrap,uv,dx,dy).rgb);
  let roughMap=coveragePage(linearWrap,p_asphaltRough,uv,dx,dy).r;
  var rough=mix(.494,.879,sat((roughMap-.885)/.037));
  var normal=N;
  var cavity=1.;
  if(size<.018){
    // 中心差分让凸部两侧都有坡度，真实凹孔削弱环境光。倾斜时保留短轴方向的细节。
    let d=vec2f(max(1./1536.,min(length(dx),length(dy))*.68),0.);
    let l=coveragePage(linearWrap,p_asphaltHeight,uv-d,dx,dy).r;
    let r=coveragePage(linearWrap,p_asphaltHeight,uv+d,dx,dy).r;
    let b=coveragePage(linearWrap,p_asphaltHeight,uv-d.yx,dx,dy).r;
    let t=coveragePage(linearWrap,p_asphaltHeight,uv+d.yx,dx,dy).r;
    let strength=select(.0105,.00058,marking)*(1.-smoothstep(.007,.018,size));
    let slope=vec2f(r-l,t-b)*(.5*strength/d.x);
    normal=normalize(N-(dot(slope,dx)*du+dot(slope,dy)*dv)*inv);
    if(!marking && near>0.){
      let height=coveragePage(linearWrap,p_asphaltHeight,uv,dx,dy).r;
      let lip=height-.25*(l+r+b+t);
      cavity+=near*clamp(4.8*lip+.82*(height-.45),-.46,.24);
    }
  }
  let roll=mat2x2f(.997953,.063956,-.063956,.997953);
  let wear=roadWear(local,sx,sy,roll);
  var age=original(p_roadAge,local/14.,sx/14.,sy/14.);
  // 主工程 HSV 饱和度 0.5，在原色和最大分量之间等量混合。
  let tinted=base*grain/vec3f(.099,.071,.051);
  let neutral=mix(tinted,vec3f(max(tinted.x,max(tinted.y,tinted.z))),.5);
  var color=mix(neutral,base,.29);
  if(marking){color=base*mix(.36,1.1,sat((brightness(grain)-.025)/.115));}
  color*=mix(.812,1.269,sat((brightness(wear)-.048)/.192));
  if(!marking){
    normal=detailNormal(normal,px,py,p_roadAge,0u,local/14.,sx/14.,sy/14.,age.r,.0031);
  }
  if(i.band.w>.5){
    let junction=local-vec2f(25.83001,63.91609);
    let angle=-2.590021;
    let turn=mat2x2f(cos(angle),sin(angle),-sin(angle),cos(angle));
    let site=turn*junction;
    let sealUV=(site+vec2f(6.5,1.4))/12.;
    age=mix(vec3f(1.),age,sat((length(site-vec2f(0.,4.25))-4.72)/1.37));
    color*=original(p_roadWheel,clamp((local+vec2f(240.,260.))/480.,vec2f(.001),vec2f(.999)),sx/480.,sy/480.);
    if(all(sealUV>=vec2f(0.)) && all(sealUV<=vec2f(1.))){
      let seal=original(p_roadSeal,sealUV,turn*sx/12.,turn*sy/12.);
      age*=seal;
      normal=detailNormal(normal,px,py,p_roadSeal,0u,sealUV,turn*sx/12.,turn*sy/12.,seal.r,.00384);
    }
  }
  // 井周主模的分级骨料。R 为色调倍率，G 为粗糙度增量，B 为米制高程。
  if(i.variant==126){
    let angle=2.312; // 主档的矢量旋转勾选了反向。
    let rot=mat2x2f(cos(angle),sin(angle),-sin(angle),cos(angle));
    let coord=rot*(local-vec2f(26.9728,62.87))/1.44+.5;
    let u=rot*sx/1.44;
    let v=rot*sy/1.44;
    let mineral=original(p_roadGrain,coord,u,v);
    color*=1.+.96*(2.*mineral.r-1.);
    rough+=.96*(mineral.g-.5);
    normal=detailNormal(normal,px,py,p_roadGrain,2u,coord,u,v,mineral.b,.006*.96*.72);
  }
  return pbr(color*age*max(1.,cavity),normal,clamp(rough,.44,.95),0.,min(1.,cavity));
}

fn sportsFinish(i:Pixel,base:vec3f,N:vec3f,px:vec3f,py:vec3f,sx:vec2f,sy:vec2f)->Material{
  let lawn=i.tag==27u;
  let scale=select(.512,.68,lawn);
  let layer=select(p_antiSlip,p_grassFibre,lawn);
  let uv=i.band.xy/scale;
  let dx=sx/scale;
  let dy=sy/scale;
  let fine=original(layer,uv,dx,dy);
  let normal=detailNormal(N,px,py,layer,1u,uv,dx,dy,fine.g,select(.000456,.002688,lawn));
  let gain=1.03+select(.83,.71,lawn)*(2.*fine.r-1.);
  return dielectric(base*gain,normal,mix(.54,.91,fine.b));
}
`,oo=`@group(0) @binding(1) var linearWrap:sampler;
@group(0) @binding(2) var leaves:texture_2d<f32>;
@group(0) @binding(4) var hedge:texture_2d<f32>;
@group(0) @binding(7) var grassCover:texture_2d<f32>;
@group(0) @binding(8) var lawn:texture_2d<f32>;
@group(0) @binding(9) var loam:texture_2d<f32>;
@group(0) @binding(10) var lawnField:texture_2d<f32>;

@group(0) @binding(17) var road:texture_2d<f32>;
@group(0) @binding(18) var leafSampler:sampler;
@group(0) @binding(20) var<storage,read> courses:array<vec4f>;
@group(0) @binding(21) var signs:texture_2d<f32>;
@group(0) @binding(22) var gate:texture_2d<f32>;
@group(0) @binding(24) var wood:texture_2d<f32>;

// 贴图名由导出清单转为常量，静态材质编译时即可选定分层图。
// FSR 的 log2(input/output)-1 等价于把采样梯度乘倍率的一半。
// 单独保留覆盖率贴图的原始梯度，避免树叶深度预绘与主绘制不一致。
fn mipScale() -> f32 { return select(1.,.5*scene.quality.y,scene.eye.w==0. && (scene.quality.x<3. || scene.quality.y<1.)); }
fn page(s:sampler,layer:i32,uv:vec2f,dx:vec2f,dy:vec2f)->vec4f{
  return coveragePage(s,layer,uv,dx*mipScale(),dy*mipScale());
}
fn coveragePage(s:sampler,layer:i32,uv:vec2f,dx:vec2f,dy:vec2f)->vec4f{
  if(layer<128){return textureSampleGrad(smallPages,s,uv,layer,dx,dy);}
  if(layer<256){return textureSampleGrad(mediumPages,s,uv,layer-128,dx,dy);}
  if(layer<384){return textureSampleGrad(pages,s,uv,layer-256,dx,dy);}
  if(layer>=640){return textureSampleGrad(grassPages,s,uv,layer-640,dx,dy);}
  if(layer>=512){return textureSampleGrad(treePages,s,uv,layer-512,dx,dy);}
  return textureSampleGrad(widePages,s,uv,layer-384,dx,dy);
}
fn original(layer:i32,uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  return page(linearWrap,layer,uv,dx,dy).rgb;
}
// 读取模型「铺地 · 转角排向」的坐标系，纹理微分与每条斜带一同旋转。
fn pavingAxis(p:vec2f)->mat3x2f{
  let frame=scene.plazaFrame;
  let ends=scene.plazaEnds;
  let axis=mat2x2f(frame.z,frame.w,-frame.w,frame.z);
  let pos=axis*(p-frame.xy);
  // P11 与北列登记的起缝不同。位移只作用于南列斜铺和直斜交界，轴带仍按原宽判定。
  let south=pos.x<=ends.w && pos.y<0.;
  let mirrored=vec2f(pos.x,abs(pos.y))+select(vec2f(0.),scene.plazaSouth.xy,south);
  let east=pos.x>ends.w && pos.x<ends.z;
  let west=pos.x<=ends.w && mirrored.x-mirrored.y>ends.x && abs(pos.y)>ends.y;
  if(!(east||west)){return mat3x2f(pos,axis[0],axis[1]);}
  let band=select(scene.plazaWest,scene.plazaEast,east);
  let rot=mat2x2f(band.z,band.w,-band.w,band.z);
  let direction=rot*mat2x2f(1.,0.,0.,select(-1.,1.,pos.y>=0.))*axis;
  let tile=rot*(mirrored-band.xy)+vec2f(select(scene.plazaTile.z,scene.plazaTile.w,east),0.);
  return mat3x2f(tile,direction[0],direction[1]);
}
// 对应 vertex-codec.js。实例第三列的 w 保留原型号，换档进度单独放在可见流第二个字。
@group(0) @binding(34) var<storage,read> vertexTable:array<vec2u>;
@group(0) @binding(40) var<storage,read> sourceObjects:array<Instance>;
struct EncodedCorner {
  @location(0) data:vec2u,
  @location(1) attributes:u32,
  @location(3) texturePoint:u32,
  @location(4) source:vec3u
}
// 兼容不支持 indirect-first-instance 的设备，槽号由剔除阶段随实例一起写入。
struct Visible { source:u32, fade:f32, slot:u32 }
@group(0) @binding(45) var<storage,read> instances:array<Visible>;
struct Corner {
  local:vec3f, normal:vec4f, color:vec4f, uv:vec2f,
  a:vec4f, b:vec4f, c:vec4f, d:vec4f,
  mover:f32,
}
fn vertexPoint(data:vec2u,cell:u32)->vec3f {
  let grid=bitcast<vec3i>(vec3u(cell<<24u,cell<<16u,cell<<8u))>>vec3u(24u);
  let local=vec3u(data.x,data.x>>16u,data.y)&vec3u(65535u);
  return vec3f(grid)*16.+vec3f(local)/4096.;
}
fn vertexUV(first:u32,word:u32)->vec2f {
  if(word<0x80000000u){
    return vec2f(vec2u(word&65535u,word>>16u))/vec2f(65535.,32767.);
  }
  if(word<0xc0000000u){
    return vec2f(bitcast<vec2i>(vec2u(word<<17u,word<<2u))>>vec2u(17u));
  }
  return bitcast<vec2f>(vertexTable[first+(word&0x3fffffffu)]);
}
fn decodeCorner(v:EncodedCorner, cover:bool)->Corner {
  let model=sourceObjects[v.source.x & OBJECT_INDEX].model;
  let header=vertexTable[u32(model[2].w)*2u];
  let cell=vertexTable[header.x+(v.data.y>>16u)];
  let rgba=cell.y;
  let n=expandNormal(unpack4x8snorm(v.attributes).zw);
  let face=vec4f(n,unpack4x8snorm(cell.x).w);
  var local=vertexPoint(v.data,cell.x);
  if(cover){local.z*=1.-f32(v.source.z>>22u)/1023.;}
  return placed(model,v.source,local,face,unpack4x8unorm(rgba),
    vertexUV(header.y,v.texturePoint),cover);
}
fn placed(model:mat4x4f,source:vec3u,local:vec3f,face:vec4f,color:vec4f,uv:vec2f,cover:bool)->Corner{
  var a=model[0];
  var b=model[1];
  var c=vec4f(model[2].xyz,bitcast<f32>(source.y));
  var d=model[3];
  // 动着的物体亮度取负，连编号一起存，见 writeMoving。
  var mover=0.;
  if(b.w<0.){
    mover=floor(-b.w/16.)+1.;
    b.w=-b.w-16.*(mover-1.);
  }
  let grass=source.x & 0xc0000000u;
  if(grass==SPRIG_INSTANCE){
    a.w*=scene.detail.x;
  }else if(cover && grass==TURF_INSTANCE){
    b.w = -b.w;
    let stem=(source.x>>27u)&7u;
    if(stem>0u){
      // 围绕同一根点错开朝向，偏移量已在撒点时按井盖与路缘净距收窄。
      let spacing=f32((source.x>>22u)&31u)*.01;
      let axis=select(a.xyz,b.xyz,stem>2u);
      d=vec4f(d.xyz+normalize(axis)*select(-spacing,spacing,(stem&1u)!=0u),d.w);
      let turn=select(vec2f(.6,.8),vec2f(-.8,.6),(stem&1u)==0u)*select(1.,-1.,stem>2u);
      let x=a.xyz*turn.x+b.xyz*turn.y;
      b=vec4f(b.xyz*turn.x-a.xyz*turn.y,b.w);
      a=vec4f(x,a.w);
    }
  }
  return Corner(local,face,color,uv,a,b,c,d,mover);
}
struct Pixel {
  clip:vec4f,
  world:vec3f,
  normal:vec3f,
  base:vec3f,
  uv:vec2f,
  tag:u32,
  fade:f32,
  band:vec4f,
  variant:i32,
  phase:f32
}

// 低 22 位定位可见实例，高十位查原型内的材质表。
fn faceKey(v:EncodedCorner)->u32{
  return (v.source.z&OBJECT_INDEX) | (v.attributes<<22u);
}
fn instanceCorner(key:u32,leaf:bool)->Corner{
  let item=instances[key&OBJECT_INDEX];
  let m=sourceObjects[item.source & OBJECT_INDEX].model;
  let code=key>>22u;
  var color:vec4f;
  var variant:f32;
  if(leaf && code<384u){
    let tag=vec3f(1.,4.,11.)[code>>7u];
    color=vec4f(0.,0.,0.,tag/255.);
    variant=(-1.-f32(code&127u))/127.;
  }else{
    let at=vertexTable[2u*u32(m[2].w)+1u].x;
    let material=vertexTable[at+code-select(0u,384u,leaf)];
    variant=unpack4x8snorm(material.x).x;
    color=unpack4x8unorm(material.y);
  }
  return placed(m,vec3u(item.source,bitcast<u32>(item.fade),item.slot),
    vec3f(0.),vec4f(0.,0.,0.,variant),color,vec2f(0.),leaf);
}
fn worldPoint(clip:vec4f)->vec3f{
  let xy=clip.xy/scene.screen.xy*vec2f(2.,-2.)+vec2f(-1.,1.);
  let p=scene.inv*vec4f(xy,clip.z,1.);
  return p.xyz/p.w;
}
fn objectPoint(v:Corner,p:vec3f)->vec3f{
  let x=v.a.xyz;
  let y=v.b.xyz;
  let z=v.c.xyz;
  let delta=p-v.d.xyz;
  let yz=cross(y,z);
  return vec3f(dot(delta,yz),dot(delta,cross(z,x)),dot(delta,cross(x,y)))/dot(x,yz);
}
// 不支持 depth-clip-control 的设备仅在近影管线按顶点压平。
override pancakeNear = false;
fn casterPosition(clip:vec4f)->vec4f{
  if(pancakeNear){return vec4f(clip.xy,max(clip.z,0.),clip.w);}
  return clip;
}

@vertex fn caster(@location(0) data:vec2u, @location(4) source:vec3u)->@builtin(position) vec4f{
  let m=sourceObjects[source.x & OBJECT_INDEX].model;
  let cell=vertexTable[vertexTable[u32(m[2].w)*2u].x+(data.y>>16u)];
  let p=m[3].xyz+mat3x3f(m[0].xyz,m[1].xyz,m[2].xyz)*vertexPoint(data,cell.x);
  return casterPosition(scene.vp*vec4f(p,1.));
}
fn axisNormal(a:vec3f)->vec3f{return a/max(1e-8,dot(a,a));}
fn transformCorner(v:Corner)->Pixel{
  let range=v.a.w;
  let root=v.d.xyz;
  let tag=u32(round(v.color.a*255.));
  var local=v.local;
  if(range>0.){
    local*=1.-smoothstep(range-2.,range,distance(root,scene.eye.xyz));
  }
  var p=root+mat3x3f(v.a.xyz,v.b.xyz,v.c.xyz)*local;
  let n=mat3x3f(axisNormal(v.a.xyz),axisNormal(v.b.xyz),axisNormal(v.c.xyz))*v.normal.xyz;
  var uv=v.uv;
  var band=vec4f(v.local,v.normal.w);
  let grass = tag == 4u;
  if(grass && root.z<-.73){
    // 香蒲和长草的根留在原坡面，叶尖沿实测坡向外垂。根系的局部上轴来自 incline 的割线。
    let uv=mat2x2f(.876727,.480989,-.480989,.876727)*root.xy;
    let stem=p-root;
    let normal=normalize(v.c.xyz);
    let bend=reedPatch(uv)*(1.-smoothstep(-.95,-.73,root.z));
    let down=vec3f(normal.xy,-dot(normal.xy,normal.xy)/normal.z);
    let moved=stem+down*bend*max(0.,stem.z)*(8.4/.77)/2.;
    p=root+moved*(length(stem)*inverseSqrt(max(1.e-12,dot(moved,moved))));
  }
  if (grass || tag == 11u || isLeafCutout(tag)) {
    // 微风位移小于近景阴影图的一个高档纹素，缓存日影沿用静止几何。
    var delta = 0.;
    if (scene.eye.w == 0. && any(scene.wind.xy != vec2f(0.))) {
      let tip = select(select(1., v.color.g, v.normal.w < 0.), 0., tag == 11u);
      let offset = breeze(p, root, grass, tip);
      p += vec3f(scene.wind.xy * offset.x, 0.);
      delta = offset.y - offset.x;
    }
    if (tag != 11u) { band.z = delta; }
  }
  if(tag==11u && v.normal.w>0.){
    let side=abs(v.normal.xy);
    band.w=side.x/max(side.x+side.y,1.e-6);
    uv=vec2f(p.z-root.z,noise21(root.xy));
  }
  return Pixel(scene.vp*vec4f(p,1.),p,normalize(n),v.color.rgb*v.color.rgb*abs(v.b.w),
    uv,tag,v.c.w,band,i32(round(v.normal.w*127.)),length(root));
}
fn plantCorner(v:Corner)->Pixel{
  var pixel=transformCorner(v);
  if (pixel.tag == 4u && v.b.w < 0. && scene.eye.w == 0. && pixel.world.z > v.d.z + .035) {
    pixel.world = pushGrass(pixel.world, v.d.xyz);
    pixel.clip = scene.vp * vec4f(pixel.world, 1.);
  }
  return pixel;
}
struct DepthPixel {
  @builtin(position) clip:vec4f,
  @location(0) world:vec3f,
  @location(1) uv:vec2f,
  @location(2) @interpolate(flat) kind:u32,
}
@vertex fn shadowVertex(encoded:EncodedCorner)->DepthPixel{
  let v=decodeCorner(encoded,false);
  let i=transformCorner(v);
  return DepthPixel(casterPosition(i.clip),i.world,i.uv,i.tag|(u32(i.variant)<<8u));
}
fn finishVertex(v:Corner, input:Pixel)->Pixel{
  var pixel=input;
  // 苗木保留原件的顶点参数，R 是叶片遮蔽，G 用于枝端风摆。
  if (pixel.variant < 0 && pixel.tag == 1u) { pixel.base = v.color.rgb; }
  // 树干、温室遮阳网和西廊天窗用局部坐标，叶卡和草只需草色系数。
  if (pixel.tag == 4u) {
    // 沿每株的上轴量草根高度，坡岸也从地表开始过渡。
    pixel.base = v.d.xyz;
    pixel.phase = length(v.c.xyz);
    pixel.band = vec4f(v.local.z * pixel.phase, v.local.x, pixel.band.z, v.local.y);
  } else if (pixel.tag == 36u) {
    pixel.band = vec4f(normalize(v.a.xy), 0., 0.);
  } else if(pixel.tag!=11u && pixel.tag!=52u && pixel.tag!=85u){
    let delta = select(0., pixel.band.z, v.b.w < 0. || isLeafCutout(pixel.tag));
    // 近叶按整株根点到相机的距离平方淡出透光，同一株共用一个权重。
    let eye = scene.eye.xyz - v.d.xyz;
    let through = 1. - smoothstep(2500., 3600., dot(eye, eye));
    pixel.band = vec4f(through, select(0., abs(v.b.w), v.b.w < 0.), delta, 1. - smoothstep(50., 60., length(eye)));
  }
  return pixel;
}
// 仅主视图使用打包时从截面量得的宽度。阴影的 caster 和 vertex 仍取原始位置。
fn lineDetail(v: Corner, input: Pixel) -> Pixel {
  var pixel = input;
  let key = vec2u(v.uv - 1024.);
  let frame = mat3x3f(v.a.xyz, v.b.xyz, v.c.xyz);
  let meters = pixel.clip.w / scene.screen.w;
  if (key.y >= 960u) {
    // 相邻两坡共用一个峰。按横向投影压低峰顶，保留拱盖沿坡的弧度。
    let eye = normalize(scene.eye.xyz - pixel.world);
    let width = f32(key.x) * .001 * length(cross(v.a.xyz, eye));
    let flat = 1. - smoothstep(1., 2., width / meters);
    pixel.world -= v.c.xyz * (flat * f32(key.y - 960u) * .002);
    pixel.clip = scene.vp * vec4f(pixel.world, 1.);
    if (abs(v.normal.z) > .45) {
      let plane = axisNormal(v.b.xyz) * v.normal.y + axisNormal(v.c.xyz) * v.normal.z;
      pixel.normal = normalize(mix(pixel.normal, normalize(plane), flat));
      pixel.band.w = 1. + flat;
    }
  } else {
    let code = (key.x >> 6u) + (key.y >> 6u) * 16u;
    let local = expandNormal(vec2f(key & vec2u(63u)) / 31. - 1.);
    let radial = frame * local;
    let width = f32(code % 192u) * .0005 * length(radial);
    var outward = normalize(radial);
    var projected = width;
    if (code >= 192u) {
      // 球网绳只有一张双面带，斜视时按横向投影补齐短缺的像素。
      let axis = frame * cross(v.normal.xyz, local);
      let across = cross(axis, scene.eye.xyz - pixel.world);
      let direction = across / max(length(across), 1.e-6);
      let angle = dot(outward, direction);
      outward = direction * sign(angle);
      projected *= abs(angle);
    }
    if (projected < meters) {
      let offset = scene.vp * vec4f(outward * (.5 * (meters - projected)), 0.);
      pixel.clip += vec4f(offset.xy, 0., 0.);
      pixel.band.w = projected / meters - 2.;
    } else {
      pixel.band.w = -1.;
    }
  }
  return pixel;
}

// 材质表里的变体逐面固定，墙面校准、退色和积灰等量仍须在三角形内插值。
struct SurfaceVertex {
  @builtin(position) clip:vec4f,
  @location(0) normal:vec2f,
  @location(1) uv:vec2f,
  @location(2) value:f32,
  @location(3) @interpolate(flat) key:u32,
}
struct LayerVertex {
  @builtin(position) clip:vec4f,
  @location(0) normal:vec2f,
  @location(1) uv:vec2f,
  @location(2) value:vec4f,
  @location(3) @interpolate(flat) key:u32,
}
fn buildingPoint(v:Corner)->Pixel{
  let i=transformCorner(v);
  if ((i.tag == 0u || i.tag == 12u || i.tag == 115u) && i.clip.w > 0. &&
      all(v.uv >= vec2f(1024.)) && all(v.uv < vec2f(2048.))) {
    var line = lineDetail(v,i);
    if (i.tag == 115u) {
      line.band.w = i.band.w;
      line.uv = vec2f(0.);
    }
    return line;
  }
  return i;
}
// 合批命令只给出原型号的高位。各顶点按原型号读取这帧选中的实例。
fn buildingSource(v:EncodedCorner)->EncodedCorner{
  if(v.source.x!=0xffffffffu){return v;}
  let id=v.source.z+((v.attributes>>10u)&63u);
  let item=instances[id];
  return EncodedCorner(v.data,v.attributes,v.texturePoint,vec3u(item.source,bitcast<u32>(item.fade),id));
}
@vertex fn layers(input:EncodedCorner)->LayerVertex{
  let encoded=buildingSource(input);
  let v=decodeCorner(encoded,false);
  let i=buildingPoint(v);
  let k=i.tag;
  var value=vec4f(i.base,i.band.w);
  if(k==127u && i.variant>=6 && i.variant<=10){value=trimBand(v);}
  if(k==63u){
    let bytes=round(v.color.rgb*255.);
    let high=round(v.normal.w*127.)+127.;
    value=vec4f((vec2f(bytes.x+256.*bytes.y,bytes.z+256.*high)-32700.)*.01,0.,0.);
  }
  if(k>=128u){
    let key=((k-128u)%64u)*255u+u32(i.variant+127);
    value=courses[key];
  }
  return LayerVertex(i.clip,octahedron(i.normal),i.uv,value,faceKey(encoded));
}
@vertex fn building(input:EncodedCorner)->SurfaceVertex{
  let encoded=buildingSource(input);
  let v=decodeCorner(encoded,false);
  let i=buildingPoint(v);
  let k=i.tag;
  // 绿篱、沥青无贴图展开，井盖在片元按模型位置展开。空出的量留给顶点颜色。
  var value=vec3f(i.uv,i.band.w);
  if(k==5u || k==9u){value=i.base;}
  if(k==70u){value=vec3f(i.base.rb,v.normal.w);}
  return SurfaceVertex(i.clip,octahedron(i.normal),value.xy,value.z,faceKey(encoded));
}
fn surfacePixel(input:SurfaceVertex)->Pixel{
  let v=instanceCorner(input.key,false);
  let k=u32(round(v.color.a*255.));
  var value=vec4f(v.color.rgb*v.color.rgb*abs(v.b.w),input.value);
  if(k==5u || k==9u){value=vec4f(input.uv,input.value,v.normal.w);}
  if(k==70u){value=vec4f(input.uv.x,0.,input.uv.y,input.value);}
  return layerPixel(LayerVertex(input.clip,input.normal,input.uv,value,input.key),v);
}
fn layerPixel(input:LayerVertex,v:Corner)->Pixel{
  let world=worldPoint(input.clip);
  let local=objectPoint(v,world);
  let tag=u32(round(v.color.a*255.));
  let variant=i32(round(v.normal.w*127.));
  let a=input.value;
  var pixel=Pixel(input.clip,world,expandNormal(input.normal),a.xyz,input.uv,tag,v.c.w,
    vec4f(local,a.w),variant,v.mover);
  if(tag==116u && variant<0){pixel.band.w=atan2(v.a.y,v.a.x);}
  if(tag==117u && variant<0){pixel.uv=v.d.xy;}
  if(tag==36u){pixel.band=vec4f(normalize(v.a.xy),0.,0.);}
  if(tag==70u||tag==6u||tag==30u){pixel.band.x=a.w;}
  if(tag==124u||tag==125u){pixel.uv=vec2f(noise21(v.d.xy),0.);}
  if(tag==127u){
    pixel.band=select(vec4f(local,f32(variant)),a,variant>=6 && variant<=10);
  }
  if(tag==65u || tag==70u){pixel.uv=local.xy/.716+.5;}
  if(tag==98u){pixel.band=vec4f(local.xy,a.w,atan2(v.a.y,v.a.x));}
  if(tag==105u||tag==106u){pixel.band=vec4f(input.uv,a.w,0.);}
  if(tag==63u){pixel.band=a;}
  let seat=v.a.w==0. && v.b.w>=2.;
  if(seat){pixel.base/=v.b.w;}
  if(tag==82u || tag==83u){
    pixel.band=select(vec4f(0.),vec4f(sat(v.b.w-2.),a.w*.508,local.xy),seat);
  }else if(tag==88u || tag==89u){
    pixel.band.x=a.w*1.27;
  }else if(tag==62u || tag==27u || tag==16u){
    pixel.band=vec4f(local.xy,v.a.xy);
    if(tag==16u){pixel.band.z=a.w;}
    if(tag==62u){pixel.uv=local.xy/vec2f(178.,100.)+.5;}
  }else if(tag>=128u){
    pixel.band=a;
    pixel.tag=select(34u,35u,tag>=192u);
  }
  return pixel;
}

fn paintCoverage(uv: vec2f, dx: vec2f, dy: vec2f) -> f32 {
  let inside = clamp(uv, vec2f(.00033), vec2f(.99967));
  let paint = original(p_gatePaint, inside, dx, dy).r;
  if (paint < .46) { discard; }
  return paint;
}

// 透明区的读数一致，主视图、太阳深度图和反馈射线都能穿过卷花。
fn ironMask(uv:vec2f,dx:vec2f,dy:vec2f)->vec4f{
  let scale=scene.gateUV.zw;
  let at=vec2f(0.,1.-scale.y)+uv*scale;
  let foil=textureSampleGrad(gate,linearWrap,at,dx*scale,dy*scale);
  if(foil.a<.38){discard;}
  return foil;
}
// 颜色通道是压圆截面高度。按当前面的屏幕导数还原 2 mm × 0.42 的法线偏转。
fn ironNormal(uv:vec2f,dx:vec2f,dy:vec2f,px:vec3f,py:vec3f,n:vec3f)->vec3f{
  let scale=scene.gateUV.zw;
  let at=vec2f(0.,1.-scale.y)+uv*scale;
  let tx=vec2f(1.,0.)/vec2f(textureDimensions(gate));
  let ty=vec2f(0.,1.)/vec2f(textureDimensions(gate));
  let sx=textureSampleGrad(gate,linearWrap,at+tx,dx*scale,dy*scale).r
        -textureSampleGrad(gate,linearWrap,at-tx,dx*scale,dy*scale).r;
  let sy=textureSampleGrad(gate,linearWrap,at+ty,dx*scale,dy*scale).r
        -textureSampleGrad(gate,linearWrap,at-ty,dx*scale,dy*scale).r;
  let slope=vec2f(sx,sy)*.00042*scale*vec2f(textureDimensions(gate));
  let a=cross(py,n);
  let b=cross(n,px);
  let det=dot(px,a);
  let grad=dot(slope,dx)*a+dot(slope,dy)*b;
  return normalize(n-grad*sign(det)/max(1.e-12,abs(det)));
}
// 球台网板沿物体 XZ 错列冲孔，直接复原模型的二值重复单元。孔径小于像素时渐收。
fn netHole(k:u32,uv:vec2f,dx:vec2f,dy:vec2f)->bool{
  if(k!=121u && k!=122u){return false;}
  let wide=k==122u;
  let pitch=vec2f(1.5,.105)/select(vec2f(128.,11.),vec2f(38.,3.),wide);
  let cell=(uv-vec2f(0.,.836))/pitch+vec2f(0.,.5);
  let shift=select(.5,0.,fract(cell.y*.5)<.5);
  let delta=(fract(cell+vec2f(shift,0.))-.5)*pitch;
  let radius=pitch.x*select(.24,.32,wide);
  let size=max(length(dx),length(dy));
  return length(delta)<radius*(1.-smoothstep(radius,2.*radius,size));
}
@fragment fn depthOnly(input:DepthPixel) {
  var i:Pixel;
  i.tag=input.kind&255u;
  i.variant=bitcast<i32>(input.kind)>>8u;
  i.world=input.world;
  i.uv=input.uv;
  let dx=dpdx(i.uv);
  let dy=dpdy(i.uv);
  if(i.tag==59u){_ = paintCoverage(i.uv,dx,dy);}
  if(i.tag==97u){_ = ironMask(i.uv,dx*.8,dy*.8);}
  if(netHole(i.tag,i.uv,dx,dy)){discard;}
  if(isLitter(i.tag) && !litterVisible(i.tag,i.uv,i.world)){discard;}
  leafShadow(i);
}

// 现场座面、看台立板和压顶共用的积灰衰减，距离由模型按凹面和滴水边写入。
fn runoff(uv:vec2f,meters:f32,reach:f32,limits:vec4f)->f32{
  let noise=.56*fbm2(uv)+.27*fbm2(uv*2.13)+.17*fbm2(uv*4.31);
  return sat(1.-meters/reach)*mix(limits.z,limits.w,sat((noise-limits.x)/(limits.y-limits.x)));
}
fn atlas(tex:texture_2d<f32>,uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  return textureSampleGrad(tex,linearWrap,uv,dx*mipScale(),dy*mipScale()).rgb;
}
fn normalAtlas(uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  return textureSampleGrad(lawnField,linearWrap,uv,dx*mipScale(),dy*mipScale()).rgb;
}
// 手动解码 sRGB，让同页的法线、粗糙度和透明度保留原值。
fn linearize(c: vec3f) -> vec3f {
  return c * (c * (c * .305306 + .682171) + .012523);
}

fn fadeAt(pos:vec2f,fade:f32){
  // 两档使用互补覆盖，深度照常写入。图案固定在屏幕上，不随帧随机闪烁。
  if(fade!=0.){
    let grain=fract(52.982*fract(dot(floor(pos),vec2f(.06711056,.00583715))));
    if((grain<abs(fade))!=(fade>0.)){discard;}
  }
}

fn fading(i:Pixel){
  fadeAt(i.clip.xy,i.fade);
}

// 叶片和草只查各自图集，避免在层叠的叶卡上执行建筑材质分支。
fn gradients(i: Pixel) -> Gradients {
  let px = dpdx(i.world);
  let py = dpdy(i.world);
  return Gradients(dpdx(i.uv), dpdy(i.uv), px, py, dpdx(i.band.xyz), dpdy(i.band.xyz), max(length(px), length(py)));
}

fn materialAt(i: Pixel, g: Gradients) -> GBuffer {
  let k = i.tag;
  let v = normalize(scene.eye.xyz - i.world);
  // 薄布的轮廓两面可见。按三角面区分正反，避免斜视时一条压痕中途翻面。
  var facing = v;
  if (k == 116u && i.variant < 0) {
    let face = cross(g.py, g.px);
    facing = select(-face, face, dot(face,v) >= 0.);
  }
  let n = normalize(select(-i.normal, i.normal, dot(i.normal, facing) >= 0.));
  if (k == 13u) {
    // 灯具的主瓣与 Cycles 共用功率和配光指数。HDR 强度按对数写入闲置的 A。
    var power = i.uv.x;
    if (i.variant > 0) { power += i.uv.y * pow(sat(-v.z), f32(i.variant)); }
    var output = writeSurface(dielectric(i.base, n, .5), n, k);
    output.color.a = log2(1. + power) / 12.;
    return output;
  }
  if (k == 21u) {
    // 棕榈裂片的折面和中脉直接来自模型。
    let uv = i.uv;
    let dx = g.dx;
    let dy = g.dy;
    let midrib = abs(uv.x - .5);
    let footprintU = max(abs(dx.x), abs(dy.x));
    let vein = (1. - smoothstep(.008, .035 + footprintU, midrib)) * (1. - smoothstep(.03, .18, footprintU));
    let tone = i.base * mix(.90, 1.05, uv.y) * (1. + .22 * vein);
    return writeLeaf(tone, n, n, FOLIAGE_PALM, .54, leafTransmission, 1., 0.);
  }
  if ((k > 0u && k <= 5u) || k == 18u) {
    return writeLeaf(i.base, n, n, FOLIAGE_TREE, .75, leafTransmission, 1., 0.);
  }
  if (k == 90u || k == 91u || k == 92u || k == 93u || k == 96u) {
    return writeSurface(dielectric(i.base, n, 1.), n, k);
  }
  let m = coatedMaterial(i, n, g);
  if (i.phase > 1.) { return writeMoving(m, u32(i.phase) - 1u); }
  // 正在动的琴件借用动态画面的材质号，不和前几帧平均。
  return writeSurface(m, n, select(k, 72u, i.phase > 0.));
}

// 整体不透明的批次无片元裁剪，便于 GPU 在执行材质前剔除被遮住的面。
@fragment fn surface(input: SurfaceVertex) -> GBuffer {
  let i=surfacePixel(input);
  return materialAt(i, gradients(i));
}

@fragment fn layered(input: LayerVertex) -> GBuffer {
  let i=layerPixel(input,instanceCorner(input.key,false));
  return materialAt(i, gradients(i));
}

@fragment fn cutout(input: LayerVertex) -> GBuffer {
  let i=layerPixel(input,instanceCorner(input.key,false));
  let g = gradients(i);
  fading(i);
  if ((i.tag == 0u || i.tag == 12u) && i.band.w < -1.) {
    fadeAt(i.clip.xy, i.band.w + 1.);
  }
  if (netHole(i.tag, i.uv, g.dx, g.dy)) { discard; }
  if (isLitter(i.tag) && !litterVisible(i.tag, i.uv, i.world)) { discard; }
  var pixel = i;
  if (i.tag == 59u) {
    pixel.base *= .73 + .27 * paintCoverage(i.uv, g.dx, g.dy);
  }
  if (i.tag == 97u) {
    let foil = ironMask(i.uv, g.dx * .8, g.dy * .8);
    pixel.base *= .62 + .38 * foil.r;
  }
  return materialAt(pixel, g);
}


struct Pane {
  @location(0) through: vec4f,
  @location(1) reflection: vec2u,
  @location(2) radiance: vec2u,
}

// 固定混合器逐色衰减背景。实体照明已读完法线和材质，复用这两个字存最近一层的出射光。
fn pane(through: vec3f, outgoing: vec3f, response: vec2u) -> Pane {
  let light = vec2u(pack2x16float(outgoing.rg), pack2x16float(vec2f(outgoing.b, 0.)));
  return Pane(vec4f(through, paneLayer + sat(1. - brightness(through))), response, light);
}

fn transparent(through: vec3f, outgoing: vec3f, n: vec3f, rough: f32, weight: vec3f, ambient: vec3f) -> Pane {
  if (scene.effects.w == 0.) {
    return pane(through, outgoing + weight * ambient, vec2u(0u));
  }
  return pane(through, outgoing, reflectionData(n, rough, weight, ambient));
}

// 与 academy.skylight_stains 的楼轴米制范围一致。两座方塔沿用原镀膜。
fn westRoofPatch(q:vec2f,center:vec2f,radii:vec2f)->f32{
  let v=(q-center)/radii;
  return 1.-smoothstep(.28,1.22,dot(v,v));
}
fn westRoofMask(xy:vec2f,footprint:f32)->f32{
  let x=xy.x;
  let y=xy.y;
  let q=xy+vec2f(.09*sin(7.*y+x)+.041*sin(17.*x-4.*y),
    .07*sin(6.*x-y)+.031*sin(14.*y+3.*x));
  var stain=0.;
  stain=max(stain,1.00*westRoofPatch(q,vec2f(-2.26,28.52),vec2f(1.01,0.79)));
  stain=max(stain,0.78*westRoofPatch(q,vec2f(-1.77,29.56),vec2f(1.04,0.98)));
  stain=max(stain,0.94*westRoofPatch(q,vec2f(0.68,28.23),vec2f(1.28,1.09)));
  stain=max(stain,0.38*westRoofPatch(q,vec2f(-0.25,29.27),vec2f(0.82,0.59)));
  stain=max(stain,0.65*westRoofPatch(q,vec2f(0.86,31.13),vec2f(1.03,1.13)));
  stain=max(stain,0.94*westRoofPatch(q,vec2f(0.62,32.57),vec2f(0.80,0.59)));
  stain=max(stain,0.93*westRoofPatch(q,vec2f(-2.71,31.06),vec2f(1.03,0.78)));
  stain=max(stain,0.87*westRoofPatch(q,vec2f(-2.54,32.59),vec2f(0.71,0.61)));
  stain=max(stain,0.67*westRoofPatch(q,vec2f(4.31,31.27),vec2f(0.94,0.82)));
  stain=max(stain,0.61*westRoofPatch(q,vec2f(4.14,32.59),vec2f(0.71,0.56)));
  stain=max(stain,0.42*westRoofPatch(q,vec2f(7.91,32.90),vec2f(0.69,0.61)));
  stain=max(stain,0.58*westRoofPatch(q,vec2f(-6.13,30.95),vec2f(0.62,0.96)));
  let grain=.69*fbm2(xy*51.)+.31*fbm2(xy*126.);
  let pores=smoothstep(.30,.56,grain);
  return stain*mix(pores,.72,smoothstep(.007,.042,footprint));
}

// 透光件使用与实体相同的间接光。保留最前层深度和着色法线供倒影与选取。
@vertex fn paneVertex(encoded:EncodedCorner)->SurfaceVertex{
  let v=decodeCorner(encoded,false);
  let i=transformCorner(v);
  return SurfaceVertex(i.clip,octahedron(i.normal),i.uv,v.normal.w,faceKey(encoded));
}

@fragment fn windowPane(input: SurfaceVertex) -> Pane {
  let i=surfacePixel(input);
  let p = i.world;
  let v = normalize(scene.eye.xyz - p);
  let px = dpdx(p);
  let py = dpdy(p);
  let lx = dpdx(i.band.xyz);
  let ly = dpdy(i.band.xyz);
  let face = normalize(i.normal) * select(-1., 1., dot(i.normal, v) >= 0.);
  let ambient = indirect(p, face, face, false);
  let openness = sat(brightness(ambient) / max(.03, brightness(skyDiffuse(face))));
  if (i.variant < 0 && (i.tag == 28u || i.tag == 37u)) {
    return facadeGlass(i, face, v, ambient, openness);
  }
  if (i.tag == 52u) {
    let cloth = scanNet(i, face, v, openness, px, py, lx, ly);
    return pane(vec3f(1. - cloth.a), cloth.rgb * cloth.a, vec2u(0u));
  }

  let n = face;
  let angle = fifth(1. - sat(dot(n, v)));
  let specular = vec3f(mix(.045, 1., angle));
  let r = reflect(-v, n);
  let highlight = pow(sat(dot(r, scene.sun.xyz)), 430.) * openness * scene.daylight.rgb;
  if (i.tag == 85u) {
    // 西廊和方塔共用镀膜。压条内侧占单片宽度的 7.7%，朝天面散射日光。
    let offset = abs(i.uv - .5);
    let fringe = .23 * sat((max(offset.x, offset.y) - .423) / .077);
    let clouding = .6 * fbm2(p.xy * 1.74) + .27 * fbm2(p.xy * 4.1) + .13 * fbm2(p.xy * 10.3);
    let haze = mix(.128, .435, sat((clouding + fringe - .29) / .54));
    let skySide = sat(n.z);
    let alpha = mix(mix(.35, .315, skySide) + haze * .69, .89, angle);
    let deposit = vec3f(.62, .59, .49) * (.055 + .82 * skySide) * haze;
    let coating = mix(vec3f(.73, .91, .99), vec3f(.92, .87, .68), clouding) * (1. - .65 * haze);
    let diffuse = ambient * .15 * skySide * (1. - .82 * haze);
    var stain = 0.;
    if (p.z < 15.) {
      stain = westRoofMask(i.band.xy, max(length(lx.xy), length(ly.xy)));
    }
    // 暖斑同时压低日光高光和环境倒影，保留镀膜在两座方塔上的原响应。
    let opacity = mix(alpha, .945, stain);
    let amber = vec3f(.41, .185, .042) * (.34 + .52 * skySide + .27 * openness);
    let film = coating * mix(1., .21, stain);
    let color = mix(deposit + diffuse, .945 * amber, stain) + film * highlight;
    return transparent(vec3f(1. - opacity), color, n, .12 + .31 * haze, specular * film, ambient);
  }
  if (i.tag == 87u) {
    return transparent(vec3f(.58), i.base * (.36 + .43 * openness) * .42, n, .19, specular * .42, ambient);
  }
  if (i.tag == 40u) {
    return transparent(vec3f(.28), vec3f(.45, .59, .69) * .72, n, .24, specular * .72, ambient);
  }
  let opacity = select(.38, select(.57, .89, i.base.r < .106), i.tag == 37u);
  let tint = mix(vec3f(.014, .026, .034), i.base, .075) * (.38 + .56 * openness);
  let alpha = mix(opacity, .9, angle);
  return transparent(vec3f(1. - alpha), tint * alpha + highlight, n, .105, specular, ambient);
}
`,so=`// 材质表中的图层对应本次导出的贴图页。树皮、叶片和草使用同一套叶面参数。
struct Plant {
  maps: vec4f,   // 底色层、法线层、透明阈值、法线强度
  tint: vec4f,   // 线性调色与粗糙度
  light: vec4f,  // 透射率、草法线上抬或远冠权重、灰度混合、投影裁剪
  clip: vec4f,   // 侧裁阈值、淡出、交叉面、粗糙度下限
  surface: vec4f, // 遮蔽、漫反射法线、卡片捕获模式或 47° 裁剪、距离衰减
  color: vec4f,  // 亮度倍率、双面法线、草根过渡或 0° 和 30° 裁剪
  low: vec4f,    // 远冠起始乘色与 60° 裁剪
  high: vec4f,   // 远冠终点乘色与 90° 裁剪
  ambient: vec4f,
  direct: vec4f,
  masks: vec4f,  // 漫射遮罩、透光遮罩、次表面强度、遮蔽类型（负为落叶，正为草丛）
  bias: array<vec4f, 3>, // 减片后两种株高、平视和顶视的叶色均值差
}

@group(0) @binding(30) var<storage, read> plants: array<Plant>;

// 材质表的两端分别存乔灌木和地被，编号与导出时的负数相对应。
fn plantAt(tag: u32, variant: i32) -> Plant {
  let index = u32(-1 - variant);
  return plants[select(index, arrayLength(&plants) - 1u - index, tag == 4u)];
}

fn plantCutout(k: u32, variant: i32) -> bool {
  return (k == 1u || k == 4u) && variant < 0;
}

// 两种株高分别在 0、30、47、60、90 度反解透明度阈值。
fn crownCut(cuts:vec4f,top:f32,slope:f32)->f32{
  var value=mix(cuts.x,cuts.y,smoothstep(0.,.5,slope));
  value=mix(value,cuts.z,smoothstep(.5,sin(radians(47.)),slope));
  value=mix(value,cuts.w,smoothstep(sin(radians(47.)),sin(radians(60.)),slope));
  return mix(value,top,smoothstep(sin(radians(60.)),1.,slope));
}

// 远冠修正只用于主画面和拾取。投影代理仍按自己的阈值裁剪。
fn prunedMaterial(source:Plant,pixels:f32)->Plant{
  var plant=source;
  let slope=sat(-scene.vp[2].w);
  let size=smoothstep(source.masks.z,60.,pixels);
  let cuts=mix(source.ambient,source.direct,size);
  let top=mix(source.masks.x,source.masks.y,size);
  plant.maps.z*=crownCut(cuts,top,slope);
  plant.light.y=1.;
  let a=source.bias[0];
  let b=source.bias[1];
  let c=source.bias[2];
  let flat=mix(a.xyz,vec3f(b.zw,c.x),size);
  let steep=mix(vec3f(a.w,b.xy),c.yzw,size);
  plant.low=vec4f(mix(flat,steep,slope*slope),1.);
  return plant;
}

fn crownMaterial(source: Plant, world: vec3f) -> Plant {
  if (source.low.w == 0.) { return source; }
  let slope = -scene.vp[2].w;
  let flat = smoothstep(0., .5, slope);
  let steep = smoothstep(sin(radians(60.)), 1., slope);
  let card = source.clip.z > 0.;
  var cutoff = mix(source.color.z, source.color.w, flat);
  if (!card) {
    cutoff = crownCut(vec4f(source.color.zw,source.surface.z,source.low.w),source.high.w,slope);
  }
  let far = smoothstep(150., 300., distance(scene.eye.xyz, world));
  let tint = mix(source.low.rgb, source.high.rgb, select(steep, flat, card));
  var plant = source;
  plant.tint = vec4f(source.tint.rgb * mix(vec3f(1.), tint, far), source.tint.w);
  plant.maps.z *= mix(1., cutoff, far);
  plant.light.y = far;
  return plant;
}

fn plantColor(s: sampler, plant: Plant, facing: f32, uv: vec2f, dx: vec2f, dy: vec2f) -> vec3f {
  let c = coveragePage(s, i32(plant.maps.x), uv, dx, dy);
  if (plant.maps.z == 0.) { return c.rgb; }
  var cutoff = select(plant.maps.z, plant.light.w, scene.eye.w != 0.);
  // 末几级 mip 的相邻叶面常有相同透明度。在叶图上固定交错噪声，避免整片同时被裁掉。
  if (plant.low.w > 0. && plant.light.y > 0.) {
    let cell = floor(uv * 2048.);
    let noise = fract(52.98291778564453 * fract(dot(cell, vec2f(.06711056, .00583715))));
    cutoff *= 1. + plant.light.y * .4 * (noise - .5);
  }
  if (plant.clip.x >= 0. && scene.eye.w == 0.) {
    let span = 1. - plant.clip.y;
    let weight = smoothstep(-span, span, abs(facing) - plant.clip.x);
    cutoff = mix(1.01, cutoff, weight);
  }
  if (c.a < cutoff) { discard; }
  return c.rgb / c.a;
}

// 正交化 UV 切线。叶簇的平滑法线沿树冠收拢，穿过接缝仍保留镜像方向。
fn cardNormal(n: vec3f, card: bool, rg: vec2f, strength: f32, px: vec3f, py: vec3f, dx: vec2f, dy: vec2f) -> vec3f {
  let mirror = sign(dx.x * dy.y - dx.y * dy.x);
  let u = (px * dy.y - py * dx.y) * mirror;
  let v = (py * dx.x - px * dy.x) * mirror;
  let t = u - n * dot(u, n);
  let tangent = t * inverseSqrt(max(1.e-20, dot(t, t)));
  let binormal = cross(n, tangent);
  var slope = rg * 2. - 1.;
  var z = sqrt(max(0., 1. - dot(slope, slope)));
  if (card) {
    // NRO 交叉面保留整个法线球，近景法线贴图只编码上半球。
    slope *= 2. * z;
    z = 2. * z * z - 1.;
  }
  let detail = tangent * slope.x + binormal * (slope.y * sign(dot(binormal, v)));
  return normalize(n * z + strength * detail);
}

// 原件的两个遮蔽球都在草丛的局部坐标中，缩短草叶后仍沿用同一组半径。
fn grassMask(p: vec3f, q: vec4f) -> f32 {
  let d = max(0., length(p + vec3f(0., 0., q.w)) - q.w);
  return sat(mix(q.z, 1., sat((d - q.x) * q.y)));
}

fn plantAlbedo(plant: Plant, rgb: vec3f) -> vec3f {
  let base = linearize(rgb) * plant.tint.rgb * plant.color.x;
  return mix(base, vec3f(brightness(base)), plant.light.z);
}

fn grassMaterial(i: Pixel, plant: Plant, rgb: vec3f, front: bool, face: vec3f, px: vec3f, py: vec3f, dx: vec2f, dy: vec2f) -> GBuffer {
  let view = normalize(scene.eye.xyz - i.world);
  let vertexNormal = normalize(i.normal);
  let facing = dot(vertexNormal, view);
  var albedo = plantAlbedo(plant, rgb);
  let detail = page(leafSampler, i32(plant.maps.y), i.uv, dx, dy);
  let card = plant.clip.z > 0.;
  // 草片的 V 轴朝向叶尖。先在切线空间上掰，再按正反面还原世界法线。
  let reverse = select((facing < 0.), !front, plant.masks.w > 0.);
  let flip = select(1., -1., plant.color.y > .5 && reverse);
  let rg = mix(detail.rg, vec2f(.5, 1.), plant.light.y);
  let normal = flip * cardNormal(vertexNormal, card, rg, flip * plant.maps.w, px, py, dx, dy);
  if (plant.masks.w < 0.) {
    // 草材质的次表面强度均小于满值，响应字节的满值留给落叶。法线图 A 不代表天光。
    return writeLeaf(albedo, normal, face, FOLIAGE_GRASS, 1., 0., 1., i.band.z);
  }
  let root = i.base;
  albedo = lawnTint(albedo);
  var weight = 1.;
  if (plant.color.w > 0. && i.band.x < plant.color.z + plant.color.w) {
    weight = sat((i.band.x - plant.color.z) / plant.color.w);
    albedo = mix(grassBase(root), albedo, weight);
  }
  var ao = mix(1., detail.a, plant.surface.x * weight);
  var sun = 1.;
  var through = .5 * plant.light.x * weight;
  if (plant.masks.w > 0.) {
    let local = vec3f(i.band.yw, i.band.x / i.phase);
    ao = grassMask(local, plant.ambient);
    let masks = grassMask(local, plant.direct) * mix(vec2f(1.), detail.aa, plant.masks.xy);
    sun = mix(1., max(masks.x, masks.y), weight);
    through *= 1. - abs(masks.x - masks.y);
  }
  // 草不参与镜面反射，用粗糙度字节传五位次表面强度和三位日光遮蔽。
  let scatter = (round(plant.masks.z * 31.) * 8. + round(sun * 7.)) / 255.;
  var result = writeLeaf(albedo, normal, face, FOLIAGE_GRASS, scatter, through, ao, i.band.z);
  // 沿风位移编码占 1 至 255。原材质启用防闪时用零标记取消历史锁定。
  if (plant.surface.y > .5) { result.packed.x &= 0xffffffu; }
  return result;
}

fn plantMaterial(i: Pixel, plant: Plant, albedo: vec3f, face: vec3f, px: vec3f, py: vec3f, dx: vec2f, dy: vec2f) -> GBuffer {
  let vertexNormal = normalize(i.normal);
  let detail = page(leafSampler, i32(plant.maps.y), i.uv, dx, dy);
  let card = plant.clip.z > 0.;
  let n = select(vertexNormal, face, plant.color.y > .5);
  if (i.tag == 11u) {
    let rg = select(detail.rg, vec2f(.5), abs(detail.rg * 2. - 1.) < vec2f(.012));
    let normal = cardNormal(n, false, rg, plant.maps.w, px, py, dx, dy);
    let rough = mix(plant.clip.w, plant.tint.a, detail.b);
    let ao = mix(1., detail.a, plant.surface.x);
    return writeSurface(pbr(min(albedo, vec3f(1.)), normal, rough, 0., ao), face, i.tag);
  }
  var normal = vertexNormal;
  if (plant.surface.y <= .5) {
    normal = cardNormal(n, card, detail.rg, plant.maps.w, px, py, dx, dy);
  }
  var visibility = i.base.r;
  var through = plant.light.x * (1. - detail.a);
  var rough = detail.b;
  var fade = i.band.x;
  if (card) {
    visibility = detail.a;
    let capture = plant.surface.z > .5;
    through = plant.light.x * select(detail.b, 1., capture);
    rough = select(.8, detail.b, capture);
    fade = i.band.w;
  }
  let sky = sat(mix(1., visibility, plant.surface.x));
  let transmission = through * mix(1., fade, plant.surface.w);
  return writeLeaf(min(albedo, vec3f(1.)), normal, face, FOLIAGE_TREE, mix(plant.clip.w, plant.tint.a, rough), transmission, sky, i.band.z);
}

struct Branch {
  scale: f32,
  transmission: f32,
  cutoff: f32,
  shadow: f32,
}

fn isBranch(tag: u32) -> bool {
  return tag == 1u;
}

fn isLeafCutout(tag: u32) -> bool {
  return isBranch(tag) || tag == 3u || tag == 74u;
}

// 自制乔木的缩略图没有校正覆盖率。按相邻两级 UV 网格分配裁剪阈值，避免叶缝在远处连成整片。
fn leafThreshold(cutoff:f32, uv:vec2f, dx:vec2f, dy:vec2f) -> f32 {
  let step = max(max(length(dx), length(dy)), 1./2048.);
  if (scene.eye.w != 0. || step < 1./1024.) { return cutoff; }
  let mip = log2(step);
  let grid = floor(uv * exp2(-floor(mip)));
  let a = noise21(grid);
  let b = noise21(floor(grid * .5));
  let w = smoothstep(.25, .75, fract(mip));
  let t = .5 + (mix(a,b,w)-.5) * inverseSqrt(w*w + (1.-w)*(1.-w));
  return mix(cutoff, clamp(t,.025,.975), smoothstep(-10.,-8.,mip));
}

// 同一张枝梢图集可供不同树种使用，裁剪和透射参数跟随 Blender 材质。
fn crownColor(s: sampler, tag: u32, variant: i32, uv: vec2f, dx: vec2f, dy: vec2f) -> vec3f {
  var tex: vec4f;
  var cutoff: f32;
  var scale = 1.;
  switch tag {
    case 1u: {
      let branch = branches[variant];
      cutoff = leafThreshold(branch.cutoff, uv, dx, dy);
      scale = branch.scale * (1. - branch.transmission);
      tex = textureSampleGrad(leaves, s, uv, dx, dy);
    }
    case 3u: {
      tex = textureSampleGrad(hedge, s, uv, dx, dy);
      cutoff = .36;
      scale = 4.; // 修剪绿篱的顶点色以四倍范围编码。
    }
    default: {
      let vein = page(s, p_foldedLeaves, uv, dx, dy).rg;
      if (vein.g < leafThreshold(.35, uv, dx, dy)) { discard; }
      return vein.rrr;
    }
  }
  if (tex.a < cutoff) { discard; }
  return tex.rgb * (scale / tex.a);
}

// 影图贴着光源纹素移动。去掉矩阵平移后，重新居中的重叠区域沿用同一组
// 覆盖样本。再按光线深度错开相位，重叠的多簇薄叶各自遮光。
fn shadowGrain(world: vec3f) -> f32 {
  var projection = scene.closeLight;
  if (scene.eye.w == 2.) { projection = scene.sunLight; }
  let uv = (projection * vec4f(world, 0.)).xy * (.5 * scene.screen.xy);
  let layer = floor(dot(world, scene.sun.xyz) * scene.screen.w);
  let phase = dot(floor(uv), vec2f(.06711056, .00583715)) + .75487767 * layer;
  return fract(52.9829178 * fract(phase));
}

fn leafShadow(i: Pixel) {
  // 遮光轮廓先在原图裁剪，再由阴影滤波统计覆盖，避免稀薄叶缝被低分辨率 mip 填死。
  let base = vec2f(0.);
  if (plantCutout(i.tag, i.variant)) {
    _ = plantColor(linearWrap, plantAt(i.tag, i.variant), 1., i.uv, base, base);
  } else if (isLeafCutout(i.tag)) {
    if (isBranch(i.tag) && shadowGrain(i.world) >= branches[i.variant].shadow) { discard; }
    _ = crownColor(linearWrap, i.tag, i.variant, i.uv, base, base);
  }
}

fn bark(i: Pixel, face: vec3f, px: vec3f, py: vec3f, sx: vec3f, sy: vec3f) -> GBuffer {
  if (i.tag == 11u && i.variant > 0) {
    let sample = barkSurface(i, face, px, py, sx, sy);
    return writeSurface(dielectric(sample.color, sample.normal, .91), face, i.tag);
  }
  let p = i.world;
  let plane = select(p.yz, p.xz, abs(face.y) > abs(face.x));
  var grain = .66 + .57 * fbm2(vec2f(plane.x * 35., p.z * 3.7));
  if (scene.detail.y > 1.) {
    let detail = fbm2(plane * vec2f(110., 7.) + 1.7 * fbm2(plane * vec2f(22., 5.)));
    grain *= .57 + .62 * smoothstep(.29, .77, detail);
    grain *= .54 + .46 * smoothstep(-.01, .95, p.z);
  }
  return writeSurface(dielectric(i.base * grain, face, .91), face, i.tag);
}

// 与原件一致，每株固定错开 2×2 像素格。深度、颜色和拾取共用同一覆盖区间。
fn treeFade(pos: vec2f, fade: f32, phase: f32) {
  if (fade == 0.) { return; }
  let band = unpack2x16float(bitcast<u32>(fade));
  let cell = floor((pos + phase) * .5);
  let noise = fract(52.98291778564453 * fract(dot(cell, vec2f(.06711056, .00583715))));
  if (noise < band.x || noise >= band.y) { discard; }
}

fn plantFade(pos: vec2f, fade: f32, phase: f32, tag: u32, variant: i32) {
  if (variant < 0 && (tag == 1u || tag == 11u)) {
    treeFade(pos, fade, phase);
  } else {
    fadeAt(pos, fade);
  }
}

// 平滑叶面会穿过八面体折缝，先解码再插值，侧裁和风摆都用原网格法线。
struct LeafVertex {
  @builtin(position) @invariant clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) leaf: vec2f,
  @location(3) @interpolate(flat) key: u32,
}

fn foliageVertex(v: Corner, key: u32) -> LeafVertex {
  let tag = u32(round(v.color.a * 255.));
  if (v.normal.w < 0. && (tag == 1u || tag == 11u)) {
    let r = mat3x3f(v.a.xyz, v.b.xyz, v.c.xyz) * v.local;
    let wind = treeWind(v, r);
    let p = v.d.xyz + r + wind.xyz;
    let n = mat3x3f(axisNormal(v.a.xyz), axisNormal(v.b.xyz), axisNormal(v.c.xyz)) * v.normal.xyz;
    return LeafVertex(scene.vp * vec4f(p, 1.), normalize(n), v.uv, vec2f(v.color.r, wind.w), key);
  }
  let i = plantCorner(v);
  let uv = select(i.uv, v.color.gb, tag == 5u);
  return LeafVertex(i.clip, i.normal, uv, vec2f(v.color.r, i.band.z), key);
}

@vertex fn crownVertex(encoded: EncodedCorner) -> LeafVertex {
  let source = encoded.source & vec3u(OBJECT_INDEX, 0xffffffffu, 0xffffffffu);
  let v = decodeCorner(EncodedCorner(encoded.data, encoded.attributes, encoded.texturePoint, source), false);
  return foliageVertex(v, faceKey(encoded));
}

@vertex fn planted(encoded: EncodedCorner) -> LeafVertex {
  return foliageVertex(decodeCorner(encoded, true), faceKey(encoded));
}

fn plantPixel(input: LeafVertex) -> Pixel {
  let v = instanceCorner(input.key,true);
  let tag = u32(round(v.color.a * 255.));
  let world = worldPoint(input.clip);
  let local = objectPoint(v, world);
  var i = Pixel(input.clip, world, input.normal, vec3f(input.leaf.x), input.uv,
    tag, v.c.w, vec4f(local,v.normal.w), i32(round(v.normal.w*127.)), length(v.d.xyz));
  if(i.variant>=0){i.base=v.color.rgb*v.color.rgb*abs(v.b.w);}
  if(tag==5u){let color=vec3f(input.leaf.x,input.uv);i.base=color*color*abs(v.b.w);}
  if(tag != 11u){i.band.z = input.leaf.y;}
  var point = v;
  point.color = vec4f(i.base,v.color.a);
  point.local = local;
  return finishVertex(point,i);
}

fn plantSample(i: Pixel, plant: Plant, dx: vec2f, dy: vec2f) -> vec3f {
  let facing = dot(normalize(i.normal), normalize(scene.eye.xyz - i.world));
  return plantColor(leafSampler, plant, facing, i.uv, dx, dy);
}

// 两遍共用 foliageVertex 的风摆和脚印变形。裁剪只需要贴图坐标、朝向和材质号。
struct LeafDepth {
  @builtin(position) @invariant clip: vec4f,
  @location(0) normal: vec3f,
  @location(1) uv: vec2f,
  @location(2) @interpolate(flat) key: u32,
}

@vertex fn depthPlant(encoded: EncodedCorner) -> LeafDepth {
  let i = foliageVertex(decodeCorner(encoded, true), faceKey(encoded));
  return LeafDepth(i.clip, i.normal, i.uv, i.key);
}

@fragment fn leafDepth(input: LeafDepth) {
  let dx = dpdx(input.uv) * .8;
  let dy = dpdy(input.uv) * .8;
  let item = instances[input.key & OBJECT_INDEX];
  let code = input.key >> 22u;
  let tag = vec3u(1u, 4u, 11u)[code >> 7u];
  if (item.fade != 0.) {
    let root = instanceCorner(input.key, true).d.xyz;
    plantFade(input.clip.xy, item.fade, length(root), tag, -1 - i32(code & 127u));
  }
  if (tag != 11u) {
    let plant = plantAt(tag, -1 - i32(code & 127u));
    let facing = dot(normalize(input.normal), normalize(scene.eye.xyz - worldPoint(input.clip)));
    _ = plantColor(leafSampler, plant, facing, input.uv, dx, dy);
  }
}

@fragment fn covered(input: LeafVertex, @builtin(front_facing) front: bool) -> GBuffer {
  let i = plantPixel(input);
  let dx = dpdx(i.uv) * .8;
  let dy = dpdy(i.uv) * .8;
  let px = dpdx(i.world);
  let py = dpdy(i.world);
  let face = normalize(select(-i.normal, i.normal, dot(i.normal, scene.eye.xyz - i.world) >= 0.));
  let plant = plantAt(i.tag, i.variant);
  let c = coveragePage(leafSampler, i32(plant.maps.x), i.uv, dx, dy);
  let rgb = c.rgb / select(c.a, 1., plant.maps.z == 0.);
  if (i.tag == 4u) { return grassMaterial(i, plant, rgb, front, face, px, py, dx, dy); }
  return plantMaterial(i, plant, plantAlbedo(plant, rgb), face, px, py, dx, dy);
}

@fragment fn crown(input: LeafVertex) -> GBuffer {
  let i = plantPixel(input);
  let dx = dpdx(i.uv) * .8;
  let dy = dpdy(i.uv) * .8;
  let px = dpdx(i.world);
  let py = dpdy(i.world);
  treeFade(i.clip.xy, i.fade, i.phase);
  let face = normalize(select(-i.normal, i.normal, dot(i.normal, scene.eye.xyz - i.world) >= 0.));
  let pixels = instances[input.key & OBJECT_INDEX].source >> 22u;
  let pruned = pixels != 0u && i.tag == 1u;
  var plant = plantAt(i.tag, i.variant);
  if (pruned) { plant = prunedMaterial(plant, f32(pixels)); }
  else { plant = crownMaterial(plant, i.world); }
  var albedo = plantAlbedo(plant, plantSample(i, plant, dx, dy));
  // Cook 的方差校正。均值差已含第零级均值减去减片均值乘根号保留率。
  if (pruned) { albedo = max(vec3f(0.), albedo * plant.masks.w + plant.low.rgb); }
  return plantMaterial(i, plant, albedo, face, px, py, dx, dy);
}

@fragment fn foliage(input: LeafVertex, @builtin(front_facing) front: bool) -> GBuffer {
  let i = plantPixel(input);
  let dx = dpdx(i.uv) * .8;
  let dy = dpdy(i.uv) * .8;
  let sx = dpdx(i.band.xyz);
  let sy = dpdy(i.band.xyz);
  let px = dpdx(i.world);
  let py = dpdy(i.world);
  plantFade(i.clip.xy, i.fade, select(i.phase, length(i.base), i.tag == 4u), i.tag, i.variant);
  let toEye = scene.eye.xyz - i.world;
  let face = normalize(select(-i.normal, i.normal, dot(i.normal, toEye) >= 0.));
  let k = i.tag;
  if (i.variant < 0 && (k == 1u || k == 4u || k == 11u)) {
    var plant = plantAt(k, i.variant);
    if (k != 4u) { plant = crownMaterial(plant, i.world); }
    let rgb = plantSample(i, plant, dx, dy);
    if (k == 4u) { return grassMaterial(i, plant, rgb, front, face, px, py, dx, dy); }
    return plantMaterial(i, plant, plantAlbedo(plant, rgb), face, px, py, dx, dy);
  }
  if (k == 11u || k == 0u) { return bark(i, face, px, py, sx, sy); }
  var albedo = i.base;
  if (isLeafCutout(k)) { albedo *= crownColor(leafSampler, k, i.variant, i.uv, dx, dy); }
  var kind = FOLIAGE_TREE;
  var through = leafTransmission;
  if (isBranch(k)) {
    through = branches[i.variant].transmission;
  } else if (k == 3u || k == 5u) {
    kind = FOLIAGE_HEDGE;
    through = hedgeTransmission;
  }
  if (kind == FOLIAGE_TREE) { through *= i.band.x; }
  return writeLeaf(albedo, face, face, kind, .75, through, 1., i.band.z);
}
`,co={pool:{m_Name:`Config_water_Map01_4`,largeWaveNormalTilling:.05000000074505806,normalTilling:.16300000250339508,largeWaveNormalScale:.15000000596046448,normalScale:.2199999988079071,flowDirectionVector2:[.10068219900131226,.8009074330329895],largeWaveInvDir:1,roughness:.03999999910593033,specular:.25,dirSpecNormalScaler:.5,causticOpacity:.6800000071525574,causticStartDepth:.6100000143051147},pond:{m_Name:`Config_water_Map01_5`,largeWaveNormalTilling:.25,normalTilling:.6,largeWaveNormalScale:.03,normalScale:.04,flowDirectionVector2:[1,.5],largeWaveInvDir:0,roughness:.03999999910593033,specular:.25,dirSpecNormalScaler:.9750000238418579,causticOpacity:.6800000071525574,causticStartDepth:.6100000143051147},river:{m_Name:`Config_water_Map01_5`,largeWaveNormalTilling:.03869999945163727,normalTilling:.1315000057220459,largeWaveNormalScale:.041999999433755875,normalScale:.05000000074505806,flowDirectionVector2:[1,.5],largeWaveInvDir:0,roughness:.03999999910593033,specular:.25,dirSpecNormalScaler:.9750000238418579,causticOpacity:.02800000086426735,causticStartDepth:.4359999895095825}},Y=256,lo=2048/Y,uo=1+Math.log2(Y);async function es(){let e=new URL(new URL(`水面法线频谱-DKuxwTfd.bin`,import.meta.url).href,``+import.meta.url);return new Float16Array(await(await fetch(e)).arrayBuffer())}function ts(e,t,n,r){let[i,a]=t.flowDirectionVector2.map(e=>2*e-1),o=new Float32Array(n.length*Y*Y*4),s=e=>e<Y/2?e:e-Y;for(let[c,l]of n.entries()){let n=c===2?Y*Y:0,u=c?t.normalScale:t.largeWaveNormalScale,d=!c&&t.largeWaveInvDir?-1:1,f=2*Math.PI/l;for(let t=0;t<Y;t++)for(let l=0;l<Y;l++){let p=s(l),m=s(t),h=Math.hypot(p,m);if(!h||h>=Y/2)continue;let g=h*f,_=Math.sign(p*i+m*a),v=Math.sqrt(9.81*g+73e-6*g**3),y=t*Y+l,b=4*(c*Y*Y+y);o[b]=e[2*(n+y)]*u/h,o[b+1]=e[2*(n+y)+1]*u/h,o[b+2]=-d*_*v-m*f*r}}return o}function ns({gpu:e,pipes:t,view:n,maps:r},i){let a=co[i.channel?`river`:i.lanes?`pool`:`pond`],o=[1/a.largeWaveNormalTilling,1/a.normalTilling];i.channel&&o.push(o[1]/lo);let s=ts(r.water.spectrum,a,o,i.flow),c=L(e,s,GPUBufferUsage.STORAGE),l=e.createBuffer({size:s.byteLength,usage:GPUBufferUsage.STORAGE}),u=e.createTexture({label:`风浪与毛细波斜率矩`,size:[Y,Y,2*o.length],format:`rgba16float`,mipLevelCount:uo,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),d=e=>u.createView({baseMipLevel:e,mipLevelCount:1}),f=H(e,t.fftRows,{0:n.uniform,30:c,31:l}),p=H(e,t.fftColumns,{31:l,32:d(0)}),m=Array.from({length:uo-1},(n,r)=>H(e,t.fftAverage,{32:d(r+1),33:d(r)})),h=e.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,maxAnisotropy:i.channel?4:1});return{config:a,periods:o,bindings:{33:u.createView(),34:h},update(e){let n=o.length,r=e.beginComputePass({label:`风浪谱`});r.setPipeline(t.fftRows),r.setBindGroup(0,f),r.dispatchWorkgroups(Y,n),r.setPipeline(t.fftColumns),r.setBindGroup(0,p),r.dispatchWorkgroups(Y,n),r.setPipeline(t.fftAverage);let i=Y;for(let e of m){i/=2;let t=Math.ceil(i/8);r.setBindGroup(0,e),r.dispatchWorkgroups(t,t,2*n)}r.end()},destroy(){c.destroy(),l.destroy(),u.destroy()}}}async function rs(e,t,n){let r={foam:new URL(new URL(`泡沫-C72fqEsQ.png`,import.meta.url).href,``+import.meta.url),bubbles:new URL(new URL(`气泡-BiUXEIlM.png`,import.meta.url).href,``+import.meta.url),crest:new URL(new URL(`浪尖-BUlAQHFY.png`,import.meta.url).href,``+import.meta.url),crown:new URL(new URL(`水冠-DDt7-Ok1.png`,import.meta.url).href,``+import.meta.url),splash:new URL(new URL(`飞溅-CO7JomsF.png`,import.meta.url).href,``+import.meta.url)},i=es(),a={};return await Promise.all(Object.entries(r).map(async([r,i])=>{let o=await createImageBitmap(await(await fetch(i)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),s=[o.width,o.height],c=e.createTexture({label:r,size:s,format:`rgba8unorm`,mipLevelCount:1+Math.log2(Math.max(...s)),usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});t.push(c),n.push(c),e.queue.copyExternalImageToTexture({source:o},{texture:c},s),o.close(),a[r]=c.createView()})),a.spectrum=await i,a}var is=64,as=class{events=new Float32Array(512);cursor=0;until=0;constructor({gpu:e,pipes:t,view:n,maps:r,world:i,bilinear:a,probeSampler:o},s,c,l,u){this.eventsBuffer=L(e,this.events,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),this.particles=e.createBuffer({size:65536,usage:GPUBufferUsage.STORAGE}),this.impacts=e.createBuffer({size:c[0]*c[1]*4,usage:GPUBufferUsage.STORAGE}),this.group=H(e,t.ballistic,{21:s,22:u,37:this.eventsBuffer,38:this.particles,40:this.impacts}),this.drawGroup=H(e,t.spray,{0:n.uniform,1:a,2:l,6:i.irradiance,19:o,21:s,28:i.regions,39:this.particles,43:r.water.crown,44:r.water.splash,45:r.water.crest})}emit(e,t,n,r,i,a,o,s){this.events.set([e,t,n,r,a,o,s,i],this.cursor*8),this.cursor=(this.cursor+1)%is,this.dirty=!0,this.until=r+1.1}step(e,t,n){if(this.active=n<this.until,!this.active)return;this.dirty&&=(e.gpu.queue.writeBuffer(this.eventsBuffer,0,this.events),!1);let r=t.beginComputePass({label:`水滴模拟`});r.setPipeline(e.pipes.ballistic),r.setBindGroup(0,this.group),r.dispatchWorkgroups(is),r.end()}draw(e){e.setBindGroup(0,this.drawGroup),e.draw(6,2048)}destroy(){this.eventsBuffer.destroy(),this.impacts.destroy(),this.particles.destroy()}},os=`// 一组水花的起点与出生时刻、水平速度、尺寸和来源（跳入、划水或离水）。
struct Burst { origin:vec4f, motion:vec4f }
struct Bead { position:vec4f, sprite:vec4f }
@group(0) @binding(37) var<storage,read> bursts:array<Burst>;
@group(0) @binding(38) var<storage,read_write> beads:array<Bead>;
@group(0) @binding(39) var<storage,read> drops:array<Bead>;
@group(0) @binding(43) var crown:texture_2d<f32>;
@group(0) @binding(45) var crest:texture_2d<f32>;
@group(0) @binding(44) var splash:texture_2d<f32>;

@compute @workgroup_size(32)
fn ballistic(@builtin(global_invocation_id) id:vec3u){
  let i=id.x;
  let slot=i%32u;
  let e=bursts[i/32u];
  let t=water.patchOrigin.z-e.origin.w;
  let kind=e.motion.w;
  beads[i].position=vec4f(0.);
  if(kind==0.||t>1.06||(kind==3.&&slot>1u)||(kind==2.&&slot>17u)){return;}
  let seed=vec2f(f32(i),floor(e.origin.w*60.));
  let a=noise21(seed+1.);
  let b=noise21(seed+2.);
  let c=noise21(seed+3.);
  let s=e.motion.z;
  let angle=(f32(slot)+.38*a)*.785398;
  let radial=vec2f(cos(angle),sin(angle));
  let flow=orientation(course(e.origin.xy).crossAxis)*vec2f(0.,water.basis.z);
  let center=e.origin.xy+t*(e.motion.xy+flow);
  if(kind!=3. && slot<11u){
    // 相邻冠瓣共用边顶点，细沫在冠缘播放 5×6 序列。
    let sheet=slot<8u;
    let age=t/(select(.56,.46,sheet)*sqrt(s));
    if(age>=1.){return;}
    let h=select(.77+.31*a,.065+.49*sin(age*3.14159),sheet)*s;
    let opacity=select(.86,1.,sheet)*smoothstep(0.,.13,age)*(1.-smoothstep(.45,1.,age));
    let radius=(.15+.47*age)*s;
    let p=select(center+radial*radius,center,sheet);
    beads[i]=Bead(vec4f(p,.5*h-.012,select(.48*s,radius,sheet)),vec4f(h,opacity,select(2.,1.,sheet),select(age*29.,floor(c*4.),sheet)));
    return;
  }
  let drip=kind==3.;
  let vz=select((1.15+2.95*a)*sqrt(s),-.15,drip);
  let height=e.origin.z+vz*t-4.905*t*t;
  let r=select(s*(.23+( .54+1.22*b)*t),.19+.11*b,drip);
  let p=center+radial*r;
  if(height<=0.){
    let last=t-water.patchOrigin.w;
    let at=course(p);
    if(e.origin.z+vz*last-4.905*last*last>0. && all(at.edge>vec2f(0.))){
      let dim=vec2u(water.atlas.xy);
      let cellIndex=vec2u(at.uv/water.channel.xy*water.atlas.xy);
      atomicAdd(&landings[cellIndex.y*dim.x+cellIndex.x],1u);
    }
    return;
  }
  let width=(.009+.017*c)*sqrt(s);
  beads[i]=Bead(vec4f(p,height,width),vec4f(width*(1.+.11*abs(vz-9.81*t)),.84,0.,0.));
}

struct SprayVertex {
  @builtin(position) clip:vec4f,
  @location(0) uv:vec2f,
  @location(1) tint:vec3f,
  @location(2) atlas:vec3f,
}

@vertex fn sprayVertex(@builtin(vertex_index) j:u32,@builtin(instance_index) i:u32)->SprayVertex{
  let bead=drops[i];
  var out:SprayVertex;
  if(bead.position.w==0.){out.clip=vec4f(-2.,-2.,0.,1.);return out;}
  let uv=array(vec2f(0.,0.),vec2f(1.,0.),vec2f(1.,1.),vec2f(0.,0.),vec2f(1.,1.),vec2f(0.,1.))[j];
  let center=water.frame.xyz+vec3f(axis()*bead.position.xy,bead.position.z);
  let up=vec3f(0.,0.,1.);
  let facing=normalize(scene.eye.xyz-center);
  let side=normalize(cross(up,facing));
  let lift=select(up,cross(facing,side),bead.sprite.z==0.);
  var p=center+(uv.x-.5)*bead.position.w*side+(.5-uv.y)*bead.sprite.x*lift;
  if(bead.sprite.z==1.){
    let rim=(i%32u+u32(uv.x))%8u;
    let angle=f32(rim)*.78539816;
    let d=vec3f(axis()*vec2f(cos(angle),sin(angle)),0.);
    let wave=noise21(vec2f(f32(rim),f32(i/32u)));
    let h=bead.sprite.x;
    let rise=h*(1.-uv.y)*(.62+.56*wave);
    p=center+d*(bead.position.w+.32*rise)+up*(rise-.5*h);
  }
  out.clip=scene.vp*vec4f(p,1.);
  out.uv=uv;
  out.tint=indirect(center,up,up,false);
  out.atlas=bead.sprite.yzw;
  return out;
}

fn film(uv:vec2f,f:f32)->f32{
  let tile=vec2f(f-5.*floor(f/5.),floor(f/5.));
  return textureSampleLevel(splash,linearClamp,(tile+uv)/vec2f(5.,6.),0.).a;
}

@fragment fn sprayColor(i:SprayVertex)->@location(0) vec4f{
  let p=2.*i.uv-1.;
  let r=dot(p,p);
  let edge=fwidth(r);
  let f=i.atlas.z;
  let uv=clamp(i.uv,vec2f(.016),vec2f(.984));
  var a=0.;
  var glint=0.;
  if(i.atlas.y<.5){
    a=1.-smoothstep(1.-edge,1.+edge,r);
    let d=p+vec2f(.28,.39);
    glint=exp(-dot(d,d)*9.)+.24*sat(r);
  }else if(i.atlas.y<1.5){
    let tile=vec2f(f-2.*floor(f*.5),floor(f*.5));
    let lobe=textureSampleLevel(crest,linearClamp,(uv+tile)*.5,0.).a;
    let spray=textureSampleLevel(crown,linearClamp,(uv+tile)*.5,0.).a;
    let web=smoothstep(.28,.74,uv.y+.28*lobe);
    a=(.75*lobe+spray+.51*web)*smoothstep(.02,.18,uv.y);
    glint=.23*spray+.12*lobe;
  }else{
    a=mix(film(uv,floor(f)),film(uv,ceil(f)),fract(f))*(1.-smoothstep(.82,1.,abs(p.y)));
  }
  if(a<.005){discard;}
  let coord=(i.clip.xy+p*select(2.,5.,i.atlas.y==1.))/vec2f(textureDimensions(background));
  let behind=textureSampleLevel(background,linearClamp,coord,0.).rgb;
  let lit=i.tint*vec3f(1.68,1.87,2.)*(.82+glint*1.76);
  let color=mix(behind,lit,select(select(.54,.24+glint,i.atlas.y==1.),.21+glint,i.atlas.y<.5));
  return vec4f(color,sat(a*i.atlas.x));
}
`;function ss({gpu:e,graphics:t},n){let r=t.quality===0?1:t.quality*256,i=new Uint32Array(r*r*6),a=0;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,o=n+r+1;i.set([n,n+1,o,o,n+1,o+1],a),a+=6}let o=L(e,i,GPUBufferUsage.INDEX);return{n:r,index:o,count:a,texture:()=>n(`池底聚光`,[2*r,2*r],`r16float`).createView(),destroy(){o.destroy()}}}function cs(e,t,n){let{gpu:r,pipes:i}=e,a=H(r,i.focus,n),o=t.texture(),s={label:`焦散投影`,colorAttachments:[{view:o,loadOp:`clear`,storeOp:`store`}]};return{view:o,draw(e){let n=e.beginRenderPass(s);n.setPipeline(i.focus),n.setBindGroup(0,a),n.setIndexBuffer(t.index,`uint32`),n.drawIndexed(t.count),n.end()}}}var ls=`// 两个复数并行逆变换。实部、虚部分别给出斜率的 x、y 分量，另一对是其时间导数。
@group(0) @binding(30) var<storage,read> seeds:array<vec4f>;
@group(0) @binding(31) var<storage,read_write> rows:array<vec4f>;
@group(0) @binding(32) var oceanOutput:texture_storage_2d_array<rgba16float,write>;
@group(0) @binding(33) var ocean:texture_2d_array<f32>;
@group(0) @binding(34) var wrap:sampler;
const HALF_WAVE_SIZE=WAVE_SIZE/2u;
const WAVE_AREA=WAVE_SIZE*WAVE_SIZE;
var<workgroup> butterfly:array<vec4f,WAVE_SIZE>;

fn evolve(x:u32,y:u32,base:u32)->vec4f {
  let a=seeds[base+WAVE_SIZE*y+x];
  let t=scene.sun.w*a.z;
  let v=a.xy*cos(t)+vec2f(-a.y,a.x)*sin(t);
  let k=vec2f((vec2i(i32(x),i32(y))+i32(HALF_WAVE_SIZE))%i32(WAVE_SIZE)-i32(HALF_WAVE_SIZE));
  let slope=k.x*v+k.y*vec2f(-v.y,v.x);
  return vec4f(slope,a.z*vec2f(-slope.y,slope.x));
}

// 基 2 Cooley–Tukey 逆变换，归一化已在导出时完成。
fn inverseFFT(i:u32,a:vec4f,b:vec4f) {
  let j=reverseBits(i)>>(32u-firstLeadingBit(WAVE_SIZE));
  butterfly[j]=a;
  butterfly[j+1u]=b;
  for(var h=1u;h<WAVE_SIZE;h*=2u){
    workgroupBarrier();
    let k=i&(h-1u);
    let at=2u*(i-k)+k;
    let phase=3.14159265*f32(k)/f32(h);
    let even=butterfly[at];
    let odd=butterfly[at+h];
    let v=cos(phase)*odd+sin(phase)*vec4f(-odd.y,odd.x,-odd.w,odd.z);
    butterfly[at]=even+v;
    butterfly[at+h]=even-v;
  }
  workgroupBarrier();
}

@compute @workgroup_size(HALF_WAVE_SIZE)
fn fftRows(@builtin(workgroup_id) group:vec3u,@builtin(local_invocation_index) i:u32) {
  let base=group.y*WAVE_AREA;
  inverseFFT(i,evolve(i,group.x,base),evolve(i+HALF_WAVE_SIZE,group.x,base));
  let j=base+group.x*WAVE_SIZE+i;
  rows[j]=butterfly[i];
  rows[j+HALF_WAVE_SIZE]=butterfly[i+HALF_WAVE_SIZE];
}

@compute @workgroup_size(HALF_WAVE_SIZE)
fn fftColumns(@builtin(workgroup_id) group:vec3u,@builtin(local_invocation_index) i:u32) {
  let j=group.y*WAVE_AREA+i*WAVE_SIZE+group.x;
  inverseFFT(i,rows[j],rows[j+WAVE_AREA/2u]);
  for(var y=i;y<WAVE_SIZE;y+=HALF_WAVE_SIZE){
    let a=butterfly[y];
    let p=vec2u(group.x,y);
    textureStore(oceanOutput,p,2u*group.y,a);
    textureStore(oceanOutput,p,2u*group.y+1u,vec4f(a.x*a.x,a.x*a.y,a.y*a.y,0.));
  }
}

@compute @workgroup_size(8,8)
fn fftAverage(@builtin(global_invocation_id) id:vec3u) {
  if(any(id.xy>=textureDimensions(oceanOutput))){return;}
  let p=vec2i(id.xy)*2;
  let z=i32(id.z);
  let v=textureLoad(ocean,p,z,0)+textureLoad(ocean,p+vec2i(1,0),z,0)+
    textureLoad(ocean,p+vec2i(0,1),z,0)+textureLoad(ocean,p+1,z,0);
  textureStore(oceanOutput,id.xy,z,.25*v);
}

struct Waves {
  slope:vec2f,
  velocity:vec2f,
  covariance:vec3f,
}

// Olano & Baker, LEAN Mapping。对每个尺度分别取一阶矩、二阶矩。
// 像素小于原图纹素时，像素内的方差按线性斜率场的覆盖宽度平方缩放。
fn bandSample(p:vec2f,span:f32,footprint:mat2x2f,layer:i32)->Waves {
  let period=vec3f(water.patchSize.zw,water.scatter.w)[layer];
  let pixel=span*f32(textureDimensions(ocean,0).x)/period;
  let dx=footprint[0]/period;
  let dy=footprint[1]/period;
  let wave=textureSampleGrad(ocean,wrap,p/period,2*layer,dx,dy);
  let second=textureSampleGrad(ocean,wrap,p/period,2*layer+1,dx,dy).xyz;
  return Waves(wave.xy,wave.zw,(second-wave.xxy*wave.xyy)*min(1.,pixel*pixel));
}

fn windSample(p:vec2f,span:f32,footprint:mat2x2f)->Waves {
  let a=bandSample(p,span,footprint,0);
  let b=bandSample(p,span,footprint,1);
  var waves=Waves(a.slope+b.slope,a.velocity+b.velocity,a.covariance+b.covariance);
  if(water.scatter.w>0.){
    let c=bandSample(p,span,footprint,2);
    waves.slope+=c.slope;
    waves.velocity+=c.velocity;
    waves.covariance+=c.covariance;
  }
  return waves;
}
`,us=`// Sigg & Hadwiger, GPU Gems 2 §20。四次双线性采样重建三次 B 样条。
// 折射投影看的是法线的变化率，直接插值会把原始纹素的边界投到池底。
fn smoothSlope(p:vec2f,span:f32,layer:i32)->vec2f {
  let period=water.patchSize[2+layer];
  let n=f32(textureDimensions(ocean,0).x);
  let level=ceil(log2(max(1.,span*n/period)));
  let size=n*exp2(-level);
  let t=p*(size/period)-.5;
  let f=fract(t);
  let g=1.-f;
  let a=g*g*g/6.;
  let b=(4.-6.*f*f+3.*f*f*f)/6.;
  let c=(4.-6.*g*g+3.*g*g*g)/6.;
  let d=f*f*f/6.;
  let lo=(floor(t)+.5-a/(a+b))/size;
  let hi=(floor(t)+1.5+d/(c+d))/size;
  let w=c+d;
  let ll=textureSampleLevel(ocean,wrap,lo,2*layer,level).xy;
  let hl=textureSampleLevel(ocean,wrap,vec2f(hi.x,lo.y),2*layer,level).xy;
  let lh=textureSampleLevel(ocean,wrap,vec2f(lo.x,hi.y),2*layer,level).xy;
  let hh=textureSampleLevel(ocean,wrap,hi,2*layer,level).xy;
  return mix(mix(ll,hl,w.x),mix(lh,hh,w.x),w.y);
}

// Evan Wallace 的投影网格。顶点从波面沿真实折射光线落到池底，交叠的三角形累加照度。
struct LightRay {
  @builtin(position) clip:vec4f,
  @location(0) source:vec2f,
  @location(1) landing:vec2f,
}
@vertex fn projectLight(@builtin(vertex_index) index:u32)->LightRay {
  let width=u32(water.patchSize.y)+1u;
  let xy=vec2f(vec2u(index%width,index/width));
  let span=water.patchSize.x/water.patchSize.y;
  let source=water.patchOrigin.xy+xy*span-water.shape.z*sunSlope();
  let at=course(source);
  let slope=smoothSlope(at.uv,span,0)+smoothSlope(at.uv,span,1);
  let impact=field(at.uv);
  let n=normalize(vec3f(-(axis()*orientation(at.crossAxis)*(slope+impact.yz)),1.));
  let beam=refract(-scene.sun.xyz,n,1./water.shape.w);
  let d=(water.shape.z+impact.x)/(-beam.z);
  let dest=source+d*(beam.xy*axis());
  let uv=(dest-water.patchOrigin.xy)/water.patchSize.x;
  return LightRay(vec4f(uv*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.),source,dest);
}
@fragment fn focusLight(i:LightRay)->@location(0) f32 {
  let before=abs(determinant(mat2x2f(dpdx(i.source),dpdy(i.source))));
  let after=abs(determinant(mat2x2f(dpdx(i.landing),dpdy(i.landing))));
  // 三角形投影不足一个纹素时，一个纹素至多接收整个源三角形的通量。
  let cell=water.patchSize.x/water.patchSize.y;
  return min(before,.5*cell*cell)/after;
}
`,ds=`// 两岸沿纵轴的索引和按里程的横断面表相邻存放。池水直接用平面坐标。
struct Course {
  uv: vec2f,
  edge: vec2f,
  crossAxis: vec2f,
  ambient: f32,
}
fn profile(t:f32, start:u32)->vec4f {
  let v=sat(t)*water.channel.z;
  let j=min(u32(v),u32(water.channel.z)-1u);
  return mix(banks[start+j],banks[start+j+1u],v-f32(j));
}

fn section(s:f32)->vec4f {
  return profile(s/water.channel.y,u32(water.channel.z)+1u);
}

// 任意轮廓的浅池按波场格点存岸距，水中为正。
fn outlined()->bool {
  return water.basis.w==0. && water.channel.w>0.;
}

fn shore(i:vec2i)->f32 {
  let dim=vec2i(water.atlas.xy);
  let at=clamp(i,vec2i(0),dim-1);
  let k=u32(at.y*dim.x+at.x);
  return banks[k/4u][k%4u];
}

fn course(p:vec2f)->Course {
  if(outlined()){
    let q=p*water.atlas.xy/water.shape.xy-.5;
    let i=vec2i(floor(q));
    let t=fract(q);
    let edge=mix(mix(shore(i),shore(i+vec2i(1,0)),t.x),mix(shore(i+vec2i(0,1)),shore(i+1),t.x),t.y);
    return Course(p,vec2f(edge),vec2f(1.,0.),0.);
  }
  let end=min(p.y,water.shape.y-p.y);
  if(water.basis.w==0.){
    return Course(p,vec2f(min(p.x,water.shape.x-p.x),end),vec2f(1.,0.),0.);
  }
  let sides=profile(p.y/water.shape.y,0u);
  let t=(p.x-sides.x)/(sides.y-sides.x);
  let s=mix(sides.z,sides.w,t);
  let row=section(s);
  let x=(2.*t-1.)*row.z;
  return Course(vec2f(.5*water.channel.x+x,s),vec2f(row.z-abs(x),end),row.xy,row.w);
}

fn orientation(a:vec2f)->mat2x2f {
  return mat2x2f(a,vec2f(-a.y,a.x));
}

// 无限长直边遮住的余弦加权天光份额。桥下只从两个开口收天光。
fn channelLight(p:vec2f,ambient:f32)->vec4f {
  var light=vec4f(ambient,0.,0.,0.);
  let start=2u*(u32(water.channel.z)+1u);
  for(var i=0u;i<u32(water.channel.w);i++){
    let a=banks[start+i*2u];
    let b=banks[start+i*2u+1u];
    let d=vec2f(dot(a.xyz,vec3f(p,1.)),dot(b.xyz,vec3f(p,1.)));
    let inv=inverseSqrt(d*d+a.w*a.w);
    let amount=d*inv;
    // a.w 是净高，b.w 是同一座桥下探针的漫射亮度。
    // 对开口方向积分 n·ω。水平分量为 cosθ，竖直分量为 sinθ，θ=atan(到边距离/净高)。
    let roof=.5*(amount.x+amount.y);
    let side=.5*a.w*(inv.x*a.xy+inv.y*b.xy);
    light+=vec4f(roof*(b.w-ambient),roof,side*(b.w-ambient));
  }
  return light;
}

// 逻辑波场连续。仅为满足纹理边长限制而折列，差分先找逻辑邻点再寻址。
// 平滑结果的每列上下各留一行相邻列数据，跨列的线性插值与列内完全相同。
fn atlasPixel(i:vec2i)->vec2i {
  let rows=i32(water.atlas.z);
  return vec2i(i.x+i.y/rows*i32(water.atlas.x),i.y%rows+1);
}

fn logicalCell(id:vec3u)->vec2i {
  let start=water.work[id.z/4u][id.z%4u];
  return vec2i(id.xy)+vec2i(0,i32(start));
}
`,ec=`// Mehrstellen 九点拉普拉斯的二维波动方程。每格存高度、每步高差和破水泡沫。
// 距离米，时间秒。d = c·dt/dx < 1/sqrt(2)，矩形池边的镜像虚点给出零法向导数。
struct Wave {
  frame: vec4f,     // 原点，水位，模拟格距
  shape: vec4f,     // 平面长宽，深度，折射率
  basis: vec4f,     // 局部横轴，沿里程流速，岸坡
  extinction: vec4f, // RGB 消光系数、焦散起始水深
  scatter: vec4f,   // 散射色、毛细波周期
  lanes: vec4f,
  step: vec4f,      // dt，d²，衰减，激励数
  tiles: vec4f,     // 底砖、线砖、池壁，浅池为池底色
  offset: vec4f,    // 砖缝使用模型坐标，浅池为池壁色
  patchSize: vec4f, // 焦散覆盖边长、网格数和两个频带的周期
  patchOrigin: vec4f, // 焦散贴图左下角、模拟时刻、帧间隔
  surface: vec4f,   // 粗糙度、太阳镜面强度、日光法线倍率、焦散权重
  channel: vec4f, // 波场宽度、中线长度、索引间隔数、桥数。浅池末项为 1
  atlas: vec4f,   // 波场横纵格数、每列格数、波场有效标记
  work: array<vec4f, 64>, // 活跃区域起始行
}
struct Source {
  position: vec2f,
  previous: vec2f,
  radius: f32,
  impulse: f32,
  motion: f32,
  foam: f32,
}
@group(0) @binding(21) var<uniform> water: Wave;
@group(0) @binding(22) var<storage,read> banks: array<vec4f>;
@group(0) @binding(23) var<storage,read> sources: array<Source>;
@group(0) @binding(24) var waves: texture_2d<f32>;
@group(0) @binding(25) var nextWaves: texture_storage_2d<rgba16float,write>;

@group(0) @binding(40) var<storage,read_write> landings:array<atomic<u32>>;

fn drop(d: vec2f) -> f32 {
  return max(0.,1.-dot(d,d));
}

fn cell(i:vec2i)->vec3f {
  return textureLoad(waves,atlasPixel(clamp(i,vec2i(0),vec2i(water.atlas.xy)-1)),0).xyz;
}

// 浅池边界取自轮廓。壁外的邻点取镜像，即本格的值，波碰到折边和弧岸都会弹回。
fn neighbor(i:vec2i,here:vec3f)->vec3f {
  if(outlined() && shore(i)<0.){return here;}
  return cell(i);
}

fn propagate(id:vec3u, excite:bool) {
  let i=logicalCell(id);
  if(any(i>=vec2i(water.atlas.xy))){return;}
  let pixel=atlasPixel(i);
  let p=(vec2f(i)+.5)/water.atlas.xy*water.channel.xy;
  var edge=0.;
  let hits=atomicExchange(&landings[u32(i.y)*u32(water.atlas.x)+u32(i.x)],0u);
  if(water.basis.w>0.){
    edge=section(p.y).z-abs(p.x-.5*water.channel.x);
    if(edge<0.){
      textureStore(nextWaves,pixel,vec4f(0.));
      return;
    }
  }else if(outlined() && shore(i)<0.){
    textureStore(nextWaves,pixel,vec4f(0.));
    return;
  }
  let a=textureLoad(waves,pixel,0).xyz;
  let l=neighbor(i-vec2i(1,0),a);
  let r=neighbor(i+vec2i(1,0),a);
  let b=neighbor(i-vec2i(0,1),a);
  let t=neighbor(i+vec2i(0,1),a);
  let diag=neighbor(i+1,a)+neighbor(i-1,a)+neighbor(i+vec2i(1,-1),a)+neighbor(i-vec2i(1,-1),a);
  let lap=((l+r+b+t)*4.+diag-20.*a)/6.;
  let dt=water.step.x;
  let advect=-water.basis.z*dt/water.frame.w;
  let prev=mix(a,t,advect);
  // 速度的拉普拉斯给短波更大的衰减，长波能保持到撞壁以后。
  var speed=(prev.y+water.step.y*lap.x+.045*lap.y)*water.step.z;
  speed-=.0028*f32(hits);
  // 以水流加波坡速度向上游回溯泡膜，近邻迎风差分的总权重小于 1。
  let drift=vec2f(0.,advect)+clamp(vec2f(r.x-l.x,t.x-b.x)*dt/(water.frame.w*water.frame.w),vec2f(-.35),vec2f(.35));
  let upstream=select(vec2f(l.z,b.z),vec2f(r.z,t.z),drift>vec2f(0.));
  var foam=(a.z+dot(upstream-a.z,abs(drift)))*exp(-dt*select(2.65,1.32,water.basis.w>0.));
  if(excite){
    for(var k=0u;k<u32(water.step.w);k++){
      let src=sources[k];
      let delta=(p-src.position)/src.radius;
      let old=(p-src.previous)/src.radius;
      let h=drop(delta);
      // 移动物排开前方的水，在原位置回填。落水产生等体积的凹坑和外圈。
      speed+=src.motion*(h*h-drop(old)*drop(old)) + src.impulse*(3.*dot(delta,delta)-1.)*h;
      let crown=smoothstep(.04,.38,dot(delta,delta));
      foam=max(foam,src.foam*sqrt(h)*select(1.,.23+.94*crown,src.motion==0.));
    }
  }
  var h=prev.x+speed;
  if(water.basis.w>0.){
    let sponge=smoothstep(0.,1.8,min(edge,min(p.y,water.channel.y-p.y)));
    speed*=sponge;
    h*=sponge;
  }
  textureStore(nextWaves,pixel,vec4f(h,speed,foam,0.));
}

@compute @workgroup_size(8,8)
fn advanceWave(@builtin(global_invocation_id) id:vec3u) {propagate(id,false);}
@compute @workgroup_size(8,8)
fn disturbWave(@builtin(global_invocation_id) id:vec3u) {propagate(id,true);}


// 在模拟格点预滤波高和导数，等效于三次 B 样条在结点的值与导数。
// 切向 [1 4 1]/6 平滑，沿求导方向 [-1 0 1]/2，显示时再做双线性插值。
@group(0) @binding(26) var smoothOutput:texture_storage_2d<rgba16float,write>;
@compute @workgroup_size(8,8)
fn smoothWave(@builtin(global_invocation_id) id:vec3u) {
  let i=logicalCell(id);
  if(any(i>=vec2i(water.atlas.xy))){return;}
  let c=cell(i);
  let l=neighbor(i-vec2i(1,0),c);
  let r=neighbor(i+vec2i(1,0),c);
  let b=neighbor(i-vec2i(0,1),c);
  let t=neighbor(i+vec2i(0,1),c);
  let lb=neighbor(i-1,c);
  let rt=neighbor(i+1,c);
  let lt=neighbor(i+vec2i(-1,1),c);
  let rb=neighbor(i+vec2i(1,-1),c);
  let center=(16.*c+4.*(l+r+b+t)+lb+rt+lt+rb)/36.;
  let slope=(vec2f(4.*(r.x-l.x)+rt.x+rb.x-lt.x-lb.x,4.*(t.x-b.x)+lt.x+rt.x-lb.x-rb.x))/(12.*water.frame.w);
  let result=vec4f(center.x,slope,center.z);
  let pixel=atlasPixel(i);
  textureStore(smoothOutput,pixel,result);
  if(pixel.y==1 && i.y>0){
    textureStore(smoothOutput,atlasPixel(i-vec2i(0,1))+vec2i(0,1),result);
  }
  if(pixel.y==i32(water.atlas.z) && i.y+1<i32(water.atlas.y)){
    textureStore(smoothOutput,atlasPixel(i+vec2i(0,1))-vec2i(0,1),result);
  }
}
`,tc=`// Epic Single Layer Water：从水后已照明的场景和深度取折射样本，写回最近透光层和镜面响应。
@group(0) @binding(1) var linearClamp: sampler;
@group(0) @binding(2) var background: texture_2d<f32>;
@group(0) @binding(3) var opaqueDepth: texture_depth_2d;
@group(0) @binding(16) var paneData: texture_2d<u32>;

@fragment fn behindWater(i:Quad)->@location(0) vec4f {
  let ip=vec2i(i.clip.xy);
  let raw=textureLoad(background,ip,0);
  var c=raw.rgb;
  if (raw.a>=paneLayer) {
    let light=textureLoad(paneData,ip,0);
    c+=vec3f(unpack2x16float(light.x),unpack2x16float(light.y).x);
  }
  let depth=viewDepth(textureLoad(opaqueDepth,ip,0));
  return vec4f(c,depth);
}

fn axis() -> mat2x2f {
  return orientation(water.basis.xy);
}

fn localXY(p:vec3f)->vec2f {
  return (p.xy-water.frame.xy)*axis();
}

fn rayAt(uv:vec2f)->vec3f {
  let q=scene.inv*vec4f(uv*vec2f(2.,-2.)+vec2f(-1.,1.),0.,1.);
  return q.xyz-scene.eye.xyz*q.w;
}

fn project(p:vec3f)->vec2f {
  let c=scene.vp*vec4f(p,1.);
  return c.xy/max(c.w,.001)*vec2f(.5,-.5)+.5;
}

fn inside(uv:vec2f)->f32 {
  let m=min(uv,1.-uv);
  return smoothstep(.002,.055,min(m.x,m.y));
}

@group(0) @binding(35) var slopes:texture_2d<f32>;
@group(0) @binding(36) var projectedLight:texture_2d<f32>;

fn field(q:vec2f)->vec4f {
  if(water.atlas.w==0.){return vec4f(0.);}
  let cell=clamp(q*water.atlas.xy/water.channel.xy,vec2f(.5),water.atlas.xy-.5);
  let column=floor(cell.y/water.atlas.z);
  let xy=cell+vec2f(column*water.atlas.x,1.-column*water.atlas.z);
  return textureSampleLevel(slopes,linearClamp,xy/vec2f(textureDimensions(slopes)),0.);
}

@group(0) @binding(41) var lace:texture_2d<f32>;
@group(0) @binding(42) var bubbles:texture_2d<f32>;

// 两层原始泡沫纹理被水流携带，水面切向梯度扭曲网眼。先消掉泡膜，孤立的气泡最后消失。
fn foamMap(uv:vec2f,span:f32)->vec3f{
  let a=textureSampleLevel(lace,wrap,uv/.56,log2(max(1.,span*128./.56))).r;
  let b=textureSampleLevel(lace,wrap,mat2x2f(.8,.6,-.6,.8)*uv/1.31,log2(max(1.,span*128./1.31))).r;
  let dots=textureSampleLevel(bubbles,wrap,uv/.59,log2(max(1.,span*512./.59))).r;
  return vec3f(a,b,dots);
}

// Vlachos, Water Flow in Portal 2。两相流动贴图错开半周期，按局部水深减慢岸边流速。
// https://catlikecoding.com/unity/tutorials/flow/texture-distortion/
fn froth(q:vec2f,slope:vec3f,bank:f32,span:f32)->f32{
  let uv=q+.23*slope.xy;
  var maps:vec3f;
  if(water.basis.w>0.){
    let speed=sat(bank/(water.basis.w*water.shape.z));
    let travel=water.basis.z*scene.sun.w/1.31;
    let phase=fract(travel+q.y/water.patchSize.z);
    let drift=vec2f(0.,1.31*speed);
    let a=foamMap(uv-(phase-.5)*drift,span);
    let b=foamMap(uv+.5-(fract(phase+.5)-.5)*drift,span);
    maps=mix(a,b,abs(2.*phase-1.));
  }else{
    maps=foamMap(uv,span);
  }
  let a=maps.x;
  let b=maps.y;
  let dots=maps.z;
  let shoreFoam=select(0.,.53*(1.-smoothstep(.02,.48,bank))*smoothstep(.16,.51,b),water.basis.w>0.);
  let density=sat(slope.z+shoreFoam);
  let net=smoothstep(.33,.67,max(a,b*.82)+a*b*.67);
  let sheet=smoothstep(.46,.95,density)*(.28+.72*net);
  let film=smoothstep(.07,.52,density)*net;
  let grains=smoothstep(0.,.18,density)*dots;
  return sat(.54*sheet+.48*film+.58*grains)*(1.-smoothstep(.043,.12,span));
}

fn gradient(p:vec2f,span:f32,waves:Waves,cosine:f32)->vec4f {
  let wake=field(p);
  let strength=min(1.,water.frame.w/span);
  let g=wake.yz;
  // 反射方向对坡度的雅可比在入射面内为 2，垂直方向为 2 cosθ。
  // 倒影接口只收一个粗糙度，取与投影椭圆等面积的圆。Beckmann 的 α² 为两轴方差之和。
  let v=waves.covariance;
  let area=sqrt(max(0.,v.x*v.z-v.y*v.y));
  let variance=2.*cosine*area+dot(g,g)*(1.-strength*strength);
  let rough=sqrt(sqrt(pow(water.surface.x,4.)+variance));
  return vec4f(waves.slope+strength*g,wake.w,rough);
}

// Walter 等的 Beckmann–Smith 遮蔽函数近似，见 PBRT v3 BeckmannDistribution::Lambda。
// 协方差在视线或入射光的水平投影上取值。
fn masking(w:vec3f,cov:vec3f,basis:mat2x2f)->f32 {
  let d=w.xy*basis;
  let variance=dot(cov,vec3f(d.x*d.x,2.*d.x*d.y,d.y*d.y));
  if(variance<=0.){return 0.;}
  let a=w.z*inverseSqrt(2.*variance);
  if(a>=1.6){return 0.;}
  return (1.-1.259*a+.396*a*a)/(3.535*a+2.181*a*a);
}

// Bruneton 等 Real-time Realistic Ocean Lighting §5.1。只把像素内未分辨的斜率
// 和曝光时间内的变化放进协方差，能分辨的波直接决定镜面反射方向。
fn sunGlitter(view:vec3f,slope:vec2f,waves:Waves,basis:mat2x2f)->f32 {
  let sun=scene.sun.xyz;
  if(sun.z<=0. || view.z>=0.){return 0.;}
  let h=normalize(sun-view);
  let c=dot(-view,h);
  let scale=water.surface.z;
  let delta=-(h.xy*basis)/h.z-slope*scale;
  let change=waves.velocity*scene.weather.y;
  // 均匀快门的时间方差 dt²/12。太阳视直径转成半程向量角半径，均匀圆盘每轴方差 r²/4。
  let motion=change.xxy*change.xyy/12.;
  let radius=.25*scene.daylight.w/c;
  let base=.5*pow(water.surface.x,4.)+.25*radius*radius;
  let v=(waves.covariance+motion)*(scale*scale);
  let cov=vec3f(max(v.x,0.)+base,v.y,max(v.z,0.)+base);
  let det=max(base*base,cov.x*cov.z-cov.y*cov.y);
  let e=dot(delta,delta*cov.zx-delta.yx*cov.y)/det;
  let density=exp(-.5*e)*inverseSqrt(det)/(2.*3.14159265);
  let visible=1./(1.+masking(-view,cov,basis)+masking(sun,cov,basis));
  let f=fresnel(c,1./water.shape.w);
  return water.surface.y*f*density*visible/(4.*(-view.z)*pow(h.z,4.));
}

fn sunSlope()->vec2f {
  let light=refract(-scene.sun.xyz,vec3f(0.,0.,1.),1./water.shape.w);
  return (light.xy*axis())/(-light.z);
}

fn floorLight(q:vec2f)->f32 {
  let uv=(q-water.patchOrigin.xy)/water.patchSize.x;
  let edge=min(uv,1.-uv);
  let margin=min(edge.x,edge.y)*water.patchSize.x;
  if(margin<=0.){return 1.;}
  // 对太阳圆盘作四点积分。折射后的光斑半径随池深和太阳视直径变化。
  let radius=.5*scene.daylight.w*water.shape.z/water.shape.w;
  let texel=vec2f(.5*radius/water.patchSize.x);
  let mirror=vec2f(texel.x,-texel.y);
  let energy=.25*(textureSampleLevel(projectedLight,linearClamp,uv+texel,0.).x+
                  textureSampleLevel(projectedLight,linearClamp,uv-texel,0.).x+
                  textureSampleLevel(projectedLight,linearClamp,uv+mirror,0.).x+
                  textureSampleLevel(projectedLight,linearClamp,uv-mirror,0.).x);
  // 贴图边沿缺少外侧投来的光，按斯涅尔定律给出的最大水平射程收束。
  let reach=water.shape.z*inverseSqrt(water.shape.w*water.shape.w-1.);
  return mix(1.,energy,water.surface.w*smoothstep(0.,reach,margin));
}

fn caustic(p:vec3f)->f32 {
  let d=water.frame.z-p.z;
  if(water.basis.w>0. || d<=water.extinction.w || scene.quality.x<1.){return 1.;}
  let q=localXY(p)+(water.shape.z-d)*sunSlope();
  return mix(1.,floorLight(q),smoothstep(water.extinction.w,water.shape.z,d));
}

// 均匀介质的一次散射解析积分。水下沿视线采几次入射光，焦散亮带随深度延伸。
fn medium(color:vec3f,dist:f32,ambient:vec3f,ray:vec3f,below:bool)->vec3f {
  let transmittance=exp(-dist*water.extinction.xyz);
  let sun=dot(scene.sun.xyz,ray);
  let g=.48;
  let phase=(1.-g*g)/pow(1.+g*g-2.*g*sun,1.5);
  var light=ambient*(.85+.15*phase);
  if(below && scene.quality.x>=2.){
    var shaft=0.;
    let distance=min(dist,6.);
    for(var j=0;j<4;j++){
      let p=scene.eye.xyz+ray*distance*(f32(j)+.5)/4.;
      let depth=max(0.,water.frame.z-p.z);
      let focus=floorLight(localXY(p)+(water.shape.z-depth)*sunSlope());
      shaft+=max(0.,focus-1.)*exp(-depth*.65);
    }
    light+=ambient*(select(.19,.076,water.basis.w>0.)*phase*shaft);
  }
  return mix(water.scatter.rgb*light,color,transmittance);
}

fn fresnel(c:f32,eta:f32)->f32 {
  let t=1.-eta*eta*(1.-c*c);
  if(t<=0.){return 1.;}
  let ct=sqrt(t);
  let s=(eta*c-ct)/(eta*c+ct);
  let p=(c-eta*ct)/(c+eta*ct);
  return .5*(s*s+p*p);
}

fn enclosure(at:Course,level:f32,d:vec3f)->f32 {
  let local=d.xy*axis();
  if(water.basis.w>0.){
    // 折射光线与两侧 1:m 坡面、平底取最近交点。不能把视线穿过岸坡的深度当作折射光程。
    let m=water.basis.w;
    let rise=level-water.frame.z;
    let lateral=dot(local,at.crossAxis);
    let offset=at.uv.x-.5*water.channel.x;
    let banksAtLevel=at.edge.x+max(vec2f(0.),2.*vec2f(offset,-offset))+m*rise;
    let shoreHit=banksAtLevel/max(vec2f(.0001),-m*d.z+vec2f(-lateral,lateral));
    return max(0.,min(min(shoreHit.x,shoreHit.y),(water.shape.z+rise)/max(.0001,-d.z)));
  }
  if(outlined()){
    // 沿水平投影按岸距步进到池壁，与池底取近者。
    let bed=(water.shape.z+level-water.frame.z)/max(.0001,-d.z);
    let run=max(length(local),.0001);
    var hit=0.;
    for(var k=0;k<8 && hit<bed;k++){
      let gap=course(at.uv+local*hit).edge.x;
      if(gap<.004){break;}
      hit+=gap/run;
    }
    return min(hit,bed);
  }
  let q=at.uv;
  let edge=select(q,water.shape.xy-q,local>vec2f(0.));
  let t=edge/max(abs(local),vec2f(.0001));
  return min(min(t.x,t.y),water.shape.z/max(.0001,-d.z));
}

fn waterTiles(slot: f32, position: vec2f, footprint: vec2f) -> vec3f {
  let mat = floors.materials[u32(slot)];
  let pitch = mat.tile.xy;
  let uv = position / pitch;
  let width = 2. * mat.tile.z / pitch;
  let span = max(footprint / pitch, vec2f(.001));
  let p = uv + .5 * width;
  let coverage = (lineIntegral(p + .5 * span, width) - lineIntegral(p - .5 * span, width)) / span;
  let grout = sat(1. - (1. - coverage.x) * (1. - coverage.y));
  let tint = mix(noise21(floor(uv)), .5, smoothstep(.2, 1., max(span.x, span.y)));
  return mix(mix(mat.first.rgb, mat.second.rgb, tint), mat.grout.rgb, grout);
}

@group(0) @binding(46) var mudMap:texture_2d_array<f32>;
@group(0) @binding(47) var lawnMap:texture_2d<f32>;

// 河床材质 #82745e。用相同米制 UV 将岸上 N036 湿土与 N001 草皮延伸到水下。
const sand=pow((vec3f(130.,116.,94.)/255.+.055)/1.055,vec3f(2.4));

fn sediment(hit:vec3f,span:f32)->vec3f {
  let h=hit.z-water.frame.z;
  let uv=hit.xy*axis();
  let wet=shoreCover(uv,h);
  let tile=uv*.5;
  let mud=textureSampleLevel(mudMap,wrap,tile,i32(water.tiles.x),log2(max(1.,span*.5*f32(textureDimensions(mudMap).x)))).rgb;
  let grass=textureSampleLevel(lawnMap,wrap,tile,log2(max(1.,span*.5*f32(textureDimensions(lawnMap).x)))).rgb;
  let c=mix(mud,grass,wet.x);
  let linear=c*(c*(c*.305306+.682171)+.012523);
  return mix(sand,linear*mix(.70,1.,wet.x),wet.y);
}

// 离开视锥或被前景挡住时仍在同一条折射光线上取原模型的砖，不切回错位的底图。
fn lining(hit:vec3f,footprint:f32,light:vec3f)->vec3f {
  if(water.basis.w>0.){return light*sand;}
  if(outlined()){
    return light*select(water.tiles.rgb,water.offset.rgb,hit.z>water.frame.z-water.shape.z+.015);
  }
  let q=localXY(hit);
  let point=q+water.offset.xy;
  let span=vec2f(max(.001,footprint));
  if(hit.z>water.frame.z-water.shape.z+.015) {
    return light*waterTiles(water.tiles.z,vec2f(point.x+point.y,hit.z),span);
  }
  var albedo=waterTiles(water.tiles.x,point,span);
  if (water.lanes.z>0.) {
    let lane=clamp(round((q.y-water.lanes.x)/water.lanes.y),0.,water.lanes.z-1.);
    let dy=abs(q.y-(water.lanes.x+lane*water.lanes.y));
    let end=min(q.x,water.shape.x-q.x);
    let width=mix(.45,water.lanes.w,smoothstep(2.1-span.x,2.1+span.x,end));
    let mark=(1.-smoothstep(width-span.y,width+span.y,dy))*smoothstep(1.8-span.x,1.8+span.x,end);
    albedo=mix(albedo,waterTiles(water.tiles.y,point,span),mark);
  }
  return light*albedo;
}

// 屏幕外全反射沿池体求交，取泳道和底砖。屏内优先用场景色。
fn submergedReflection(at:Course,p:vec3f,d:vec3f,light:vec3f)->vec3f {
  let path=enclosure(at,p.z,d);
  let hit=p+path*d;
  let base=lining(hit,path/scene.screen.w,light);
  let uv=project(hit);
  let sample=textureSampleLevel(background,linearClamp,uv,0.);
  let diff=abs(sample.w-(scene.vp*vec4f(hit,1.)).w);
  let c=mix(base,sample.rgb,inside(uv)*(1.-smoothstep(.01,.12,diff)));
  return medium(c*caustic(hit),path,light,d,false);
}

struct Output {
  @location(0) color: vec4f,
  @location(1) reflection: vec2u,
  @location(2) radiance: vec2u,
  @builtin(frag_depth) depth: f32,
}

@fragment fn liquid(i:Quad)->Output {
  let eye=scene.eye.xyz;
  let ray=rayAt(i.uv);
  let view=normalize(ray);
  // 镜头与折射交点共用真实近平面，水线只在波面切过镜头时出现。
  let near=eye+ray*CLIP_NEAR;
  let river=water.basis.w>0.;
  var under=false;
  if(near.z<water.frame.z+water.frame.w && max(near.z,eye.z)>water.frame.z-water.shape.z){
    let lens=course(localXY(near));
    under=all(lens.edge>=vec2f(0.)) && near.z<water.frame.z+field(lens.uv).x;
  }
  if(!under && ray.z>=0.){discard;}
  // 从平均水位求交点后，在该处读波高。镜头脚下的波动只影响近处。
  let plane=(water.frame.z-eye.z)/ray.z;
  var level=water.frame.z;
  if(water.atlas.w>0.) {
    level+=field(course(localXY(eye+ray*max(CLIP_NEAR,plane))).uv).x;
  }
  let t=(level-eye.z)/ray.z;
  let p=eye+t*ray;
  let q=localXY(p);
  if(!under && (t<CLIP_NEAR || any(q<vec2f(0.)) || any(q>water.shape.xy))){discard;}
  let sample=textureLoad(background,vec2i(i.clip.xy),0);
  if(!under && t>=sample.w){discard;}
  let solid=eye+ray*sample.w;
  let at=course(q);
  let edges=at.edge;
  // 岸距在尖角处略收，浅池水面多伸进池壁一点，由实体深度裁齐。
  let reach=select(0.,-.04,outlined());
  let surface=t>=CLIP_NEAR && t<sample.w && all(edges>=vec2f(reach)) && (under==(ray.z>0.));
  if (!surface && !under){discard;}
  let distance=min(sample.w,select(sample.w,t,surface));
  let depth=(CLIP_NEAR/distance - CLIP_NEAR/CLIP_FAR)/(1.-CLIP_NEAR/CLIP_FAR);
  let up=vec3f(0.,0.,1.);
  let center=select(vec3f(eye.xy,level),p,surface);
  var light:vec3f;
  var incident=vec4f(0.);
  if(river){
    var sky=at.ambient;
    if(!surface){sky=course(localXY(center)).ambient;}
    incident=channelLight(localXY(center),sky);
    light=skyDiffuse(up)*incident.x;
  }else{
    light=indirect(center+up*.1,up,up,false);
  }
  var response=vec2u(0u);
  var result=sample.rgb;
  if(surface) {
    let span=t/(scene.screen.w*abs(view.z));
    let basis=axis()*orientation(at.crossAxis);
    // 沿水平面求像素两条边的投影，再转进河道坐标。掠视时横向仍能分辨细波。
    var pixel=mat2x2f(span,0.,0.,span);
    if(river){
      let dx=scene.inv[0].xyz*(2.*t/scene.screen.x);
      let dy=scene.inv[1].xyz*(2.*t/scene.screen.y);
      pixel=mat2x2f((dx.xy-ray.xy*(dx.z/ray.z))*basis,(dy.xy-ray.xy*(dy.z/ray.z))*basis);
    }
    var waves=windSample(at.uv,span,pixel);
    if(incident.y>1./255. && span<water.scatter.w){
      // 直立桥台不透水。镜像法把同一组短波从两岸反射回来，横向斜率反号。
      let dx=at.uv.x-.5*water.channel.x;
      let width=2.*(edges.x+abs(dx));
      let gain=incident.y*(1.-smoothstep(0.,water.scatter.w,span));
      let flip=mat2x2f(-1.,0.,0.,1.);
      for(var side=-1;side<=1;side+=2){
        let mirror=vec2f(at.uv.x-2.*dx+f32(side)*width,at.uv.y);
        let wave=bandSample(mirror,span,flip*pixel,2);
        waves.slope+=gain*vec2f(-wave.slope.x,wave.slope.y);
        waves.velocity+=gain*vec2f(-wave.velocity.x,wave.velocity.y);
        waves.covariance+=gain*gain*wave.covariance*vec3f(1.,-1.,1.);
      }
    }
    let slope=gradient(at.uv,span,waves,abs(view.z));
    let normal=normalize(vec3f(-(basis*slope.xy),1.));
    if(river){
      let direction=vec3f(incident.zw,incident.x);
      light=skyDiffuse(up)*max(0.,dot(direction,vec3f(normal.xy*axis(),normal.z)));
    }
    let n=normal*select(1.,-1.,under);
    let eta=select(1./water.shape.w,water.shape.w,under);
    let cosI=sat(dot(n,-view));
    let f=fresnel(cosI,eta);
    let d=refract(view,n,eta);
    if(under){
      let bounce=submergedReflection(at,p,reflect(view,n),light);
      result=bounce;
      if(f<1.){
        let sky=localReflection(p,up,d,.06,brightness(light));
        let uv=project(p+d*6.);
        let transmitted=textureSampleLevel(background,linearClamp,uv,0.);
        let visible=(1.-smoothstep(.32,.55,length(uv-.5)))*inside(uv)*smoothstep(t,t+.1,transmitted.w);
        result=mix(mix(sky,transmitted.rgb,visible),bounce,f);
      }
    } else {
      // 水中人物和浮线按各自深度折射。与模型河床对照时计入背景半精度深度的量化间隔。
      var path=enclosure(at,level,d);
      let bottom=water.frame.z-water.shape.z;
      var nearBody=false;
      if(solid.z>bottom+.025){
        let edge=course(localXY(solid)).edge;
        if(river){
          let bed=max(bottom,water.frame.z-edge.x/water.basis.w);
          nearBody=solid.z>bed+max(.025,sample.w/1024.);
        }else{
          nearBody=all(edge>vec2f(.03));
        }
        if(nearBody){path=min(path,max(0.,level-solid.z)/max(.2,-d.z));}
      }
      let targetPoint=p+d*path;
      let uv=project(targetPoint);
      let b=textureSampleLevel(background,linearClamp,uv,0.);
      let hit=eye+rayAt(uv)*b.w;
      let expected=(scene.vp*vec4f(targetPoint,1.)).w;
      let depthMatch=1.-smoothstep(.06,.30,abs(expected-b.w));
      let visibility=inside(uv)*depthMatch*smoothstep(.002,.09,level-hit.z)*smoothstep(t-.005,t+.02,b.w);
      var c=sample.rgb;
      if(!nearBody && visibility<1.){
        var irradiance=light;
        if(river){
          let source=targetPoint.xy-(axis()*sunSlope())*(level-targetPoint.z);
          let sun=lighting(vec3f(source,level),up,t,false);
          irradiance+=scene.daylight.rgb*sat(scene.sun.z)*sun;
        }
        c=lining(targetPoint,span,irradiance);
      }
      c=mix(c,b.rgb,visibility);
      if(river){
        if(!nearBody && targetPoint.z>water.frame.z-.77){
          c*=sediment(targetPoint,span)/sand;
        }
        // 河床的场景色按空气中的光照计算。补上阳光从入水到落点的光程，回程由 medium 积分。
        let down=refract(-scene.sun.xyz,up,1./water.shape.w);
        let travel=max(0.,level-targetPoint.z)/(-down.z);
        c*=exp(-water.extinction.xyz*travel);
      }
      let through=medium(c*caustic(targetPoint),path,light,d,false);
      var foam=0.;
      if(span<.12 && (slope.z>.003 || (river && edges.x<.5))){
        foam=froth(at.uv,slope.xyz,edges.x,span);
      }
      var glitter=0.;
      var sunlight=1.;
      if(river){
        glitter=sunGlitter(view,slope.xy,waves,basis);
        if(glitter>0. || foam>0.){sunlight=lighting(p,up,t,false);}
      }
      let foamLight=light*vec3f(.836,1.,.916)*(.92+.32*sunlight*sat(dot(n,scene.sun.xyz))+.28*foam);
      result=mix(through*(1.-f),foamLight,foam);
      // 泳道浮标与皮肤在接触线上的反射光程趋零，先接回紧贴水面的实体色。
      let fade=select(1.,smoothstep(.002,.019,level-solid.z),!river || nearBody);
      result=mix(sample.rgb,result,fade);
      let weight=vec3f(f*(1.-foam)*fade);
      if(scene.effects.w>0.){response=reflectionData(n,slope.w,weight,light);}
      else {result+=weight*localReflection(p,n,reflect(view,n),slope.w,brightness(light));}
      result+=scene.daylight.rgb*(glitter*sunlight*fade*(1.-foam));
    }
  } else {
    result*=caustic(solid);
  }
  if(under){result=medium(result,distance*length(ray),light,view,true);}
  // 镜头停住时水面仍在动。用动态表面标记，让时域重建跟随这一帧的波峰，
  // 不能像静止玻璃一样累积数百帧，把波纹平均成一片死水。
  let tag=select(paneLayer+.65,0.,surface);
  return Output(vec4f(result,tag),response,vec2u(0u),depth);
}
`,X={source:`校园 · 校舍与室外环境 · 12-25 06:13:46`,sky:[-.152625,-.066374,.167243,.469574],probes:[{name:`第一餐厅`,eye:[-112.43,29.53,2.27],axis:[.4686158,.8834021],center:[-115.4484,27.0539,2.203],extent:[16.5855,9.6013,1.56],lighting:[-.021277,.03315,.066609,.27449]},{name:`第一餐厅二层`,eye:[-115.886,24.585,6.73],axis:[.4686158,.8834021],center:[-114.7804,25.3081,6.66],extent:[17.8147,10.5205,1.56],lighting:[.010582,-.019567,.102495,.345799]},{name:`第一餐厅三层`,eye:[-115.886,24.585,10.48],axis:[.4686158,.8834021],center:[-114.7804,25.3081,10.41],extent:[17.8147,10.5205,1.56],lighting:[.016125,-.020984,.105523,.347509]},{name:`科高门厅`,eye:[-114.104,-110.333,2.35],axis:[.4673127,.8840921],center:[-120.6864,-106.8984,2.4175],extent:[6.62,15.8045,1.7195],lighting:[-.031256,.016794,.087463,.209686]},{name:`科高前环廊`,eye:[-119.85,-107.295,2.35],axis:[.4673127,.8840921],center:[-121.05,-106.7062,7.0265],extent:[9.09,15.3932,6.8495],lighting:[-.069046,.045517,.013575,.136668]},{name:`科高中庭`,eye:[-126.33,-103.83,3.35],axis:[.4673127,.8840921],center:[-122.5923,-105.7739,7.241],extent:[7.3175,13.594,7.289],lighting:[-.156212,.106687,.096288,.216194]},{name:`新疆部圆厅`,eye:[135.54,8.19,2.53],axis:[.8819624,-.4713198],center:[135.4507,10.1426,9.6608],extent:[16.1901,13.0654,8.7688],lighting:[.009279,-.001404,.019456,.077455]},{name:`游泳馆门厅`,eye:[149.635,72.689,2.794],axis:[.8827017,-.4699338],center:[149.9328,68.1914,4.2615],extent:[11.1672,9.2382,2.9585],lighting:[-.056032,-.1038,.02817,.241144]},{name:`泳池`,eye:[184.45,94.937,4.595],axis:[.8827017,-.4699338],center:[193.1393,90.311,9.6987],extent:[38.872,14.762,6.4877],lighting:[.002438,.006376,.035531,.144456]},{name:`跳水区`,eye:[217.335,79.98,5.55],axis:[.8827017,-.4699338],center:[194.4768,92.8232,8.9327],extent:[38.872,11.905,5.8127],lighting:[-.016675,.044328,.005759,.06021]},{name:`体育馆训练区`,eye:[102.651,100.342,2.745],axis:[.8827017,-.4699338],center:[99.6745,104.8374,4.234],extent:[7.97,10.8391,2.926],lighting:[-.065293,.015056,.092526,.162333]},{name:`体育馆北乒乓与攀岩`,eye:[112.534,127.844,2.745],axis:[.8827017,-.4699338],center:[109.1919,125.1084,4.234],extent:[6.705,8.69,2.926],lighting:[-.041994,.002267,.106928,.180283]},{name:`体育馆主场`,eye:[139.061,93.296,3.433],axis:[.8827017,-.4699338],center:[128.4009,106.4789,13.678],extent:[22.6405,18.8524,12.375],lighting:[-.133952,.060645,-.197632,.248078]},{name:`高中部前厅`,eye:[-39.31376,-15.16853,2.85321],axis:[.9783985,.2067278],center:[-36.826,-12.7459,9.7268],extent:[9.8541,8.1825,8.4363],lighting:[.019571,-.044529,.003323,.164463]},{name:`高中部主梯`,eye:[-40.82473,-8.52693,2.88],axis:[.9783985,.2067278],center:[-39.8757,-13.0811,3.1312],extent:[7.155,8.48,1.8188],lighting:[.027294,.011792,.047103,.170156]},{name:`国际部圆厅`,eye:[36.66186,-98.42253,2.99],axis:[.88328087,-.46884423],center:[31.5899,-100.8664,3.1195],extent:[17.712,8.3265,1.8155],lighting:[-.102395,-.180762,.045774,.216516]},{name:`国际部二层连廊`,eye:[35.79241,-99.65529,7.159],axis:[.88328087,-.46884423],center:[37.2347,-104.4079,7.0035],extent:[15.1972,6.8261,1.8665],lighting:[-.180066,-.297334,.09767,.439584]},{name:`国际部图书馆`,eye:[43.8191,-87.23151,1.716],axis:[.88328087,-.46884423],center:[43.2182,-85.5377,2.5155],extent:[12.7668,10.6513,2.4195],lighting:[.017298,.012721,-.058924,.253047]},{name:`国际部小剧场`,eye:[44.15133,-83.77981,6.76],axis:[.88328087,-.46884423],center:[45.0392,-82.107,9.9675],extent:[12.5317,6.8881,4.8425],lighting:[.005069,.014218,-.015274,.124282]},{name:`行管茶艺`,eye:[59.44746,-197.16937,6.513],axis:[-.46695784,-.88427949],center:[59.1579,-197.0164,6.6945],extent:[7.995,3.9485,1.8015],lighting:[-.178489,.096954,.113082,.436686]},{name:`行管生命`,eye:[68.12625,-169.23436,2.438],axis:[.88427937,-.46695802],center:[67.6249,-169.1613,2.7685],extent:[6.0045,2.4205,1.9345],lighting:[.211102,.391959,-868e-6,.386317]},{name:`行管国画`,eye:[41.77792,-216.92451,6.513],axis:[-.46695784,-.88427949],center:[41.2285,-218.2487,6.723],extent:[3.8185,5.6175,1.83],lighting:[-.124984,-.239434,.056278,.473589]},{name:`行管创新`,eye:[61.72956,-211.84306,6.513],axis:[-.46695784,-.88427949],center:[65.299,-213.7138,6.73],extent:[3.7775,6.275,1.823],lighting:[.071695,-.038114,-.047229,.425256]},{name:`行管创新附室`,eye:[58.17332,-218.49185,6.513],axis:[-.46695784,-.88427949],center:[58.7506,-217.6709,6.73],extent:[5.1615,2.6672,1.823],lighting:[.032682,-.187618,-.02459,.684386]},{name:`高中部前楼1层南窗教室1`,eye:[-64.27154,-27.44979,2.86244],axis:[.9783985,.20672779],center:[-64.1718,-27.627,3.1312],extent:[4.2727,3.575,1.8188],lighting:[.022774,-.118166,.140131,.24776]},{name:`高中部前楼1层教学走廊`,eye:[-59.52331,-20.27828,2.86244],axis:[.9783985,.20672779],center:[-61.5991,-22.877,3.1312],extent:[16.1472,3.3235,1.8188],lighting:[-188e-6,-.005544,.020827,.067251]},{name:`科高南翼二层东廊`,eye:[-138.5728,-135.8676,6.98],axis:[.46731272,.88409209],center:[-139.7029,-128.9689,7.413],extent:[6.9909,20.0876,2.175],lighting:[-.043327,.022886,.025141,.138456]},{name:`科高二层挂画横廊`,eye:[-131.9046,-125.0499,6.9],axis:[.46731272,.88409209],center:[-131.9717,-125.0077,6.777],extent:[14.056,1.294,1.729],lighting:[.006808,.002052,.049549,.095984]},{name:`国际部首层陶艺教室`,eye:[36.05179,-129.14296,2.966],axis:[.88328086,-.46884424],center:[37.7254,-129.6924,2.9145],extent:[3.555,7.5185,1.5985],lighting:[-.014771,-.040164,.125997,.218419]},{name:`国际部二层教室一`,eye:[43.29188,-118.01074,6.787],axis:[.88328086,-.46884424],center:[44.8868,-116.0603,6.834],extent:[3.6209,3.7649,1.697],lighting:[-.154671,.137325,.169449,.377145]},{name:`体育馆西北塔顶室内检修平台`,eye:[122.11919,136.33536,24.93525],axis:[.88270166,-.46993381],center:[118.9567,136.5236,24.5453],extent:[3.31,5.58,2.8848],lighting:[.007272,.020704,.010016,.048]},{name:`体育馆西北塔梯间`,eye:[116.28704,132.89221,12.352],axis:[.88270166,-.46993381],center:[118.9902,136.5057,12.5917],extent:[3.348,5.58,1.6998],lighting:[.011063,.033995,-.004515,.048]},{name:`高中部前楼2层南窗教室1`,eye:[-64.27154,-27.44979,6.69],axis:[.978398499,.206727786],center:[-64.1718,-27.627,7.035],extent:[4.2727,3.575,1.895],lighting:[.022525,-.111823,.130032,.22619]},{name:`高中部前楼3层南窗教室1`,eye:[-64.27154,-27.44979,10.67],axis:[.978398499,.206727786],center:[-64.1718,-27.627,11.125],extent:[4.2727,3.575,2.005],lighting:[.021642,-.095112,.11952,.217977]},{name:`高中部前楼西南首层西室`,eye:[-83.38685,-24.68339,2.86244],axis:[.887770136,-.460287068],center:[-83.2259,-24.4903,3.1312],extent:[3.7545,3.937,1.8188],lighting:[-.064212,-.115281,.146036,.265004]},{name:`高中部后楼2层自习区`,eye:[4.5466,35.7572,6.59],axis:[.978398499,.206727786],center:[9.1236,38.2574,7.035],extent:[10.125,5.977,1.895],lighting:[-.006392,-.048987,.052359,.223511]},{name:`高中部后楼东梯1层上行段`,eye:[14.48328,37.48879,2.71],axis:[.978398499,.206727786],center:[2.0256,38.3966,3.6673],extent:[17.0409,4.3735,2.5073],lighting:[-.069073,.023816,.013909,.117586]},{name:`高中部东连廊1层主通道`,eye:[14.98868,22.51992,2.71],axis:[.978398499,.206727786],center:[17.9588,22.3461,3.055],extent:[4.967,23.1741,1.895],lighting:[-.064847,-.034876,.047041,.192793]},{name:`高中部西连廊2层斜桥`,eye:[-51.60258,-5.71629,6.69],axis:[-.746812459,.665034699],center:[-51.8978,-5.6746,7.035],extent:[5.041,1.1163,1.895],lighting:[.038888,.002168,.032358,.162617]},{name:`科高三层中庭桌廊`,eye:[-119.8415,-108.0915,11.43],axis:[.46731272,.88409209],center:[-125.371,-116.5243,12.154],extent:[28.1794,16.1397,2.376],lighting:[-.042282,.019906,.026481,.13256]},{name:`科高中庭南梯1层至2层`,eye:[-131.617,-110.9387,4.578],axis:[.46731272,.88409209],center:[-133.1015,-118.5299,5.143],extent:[8.885,2.965,4.445],lighting:[-.059242,.015311,.023864,.103952]},{name:`科高后楼首层院窗走廊`,eye:[-149.9953,-121.324,2.36],axis:[.46731272,.88409209],center:[-149.4553,-126.0886,2.663],extent:[5.37,13.252,1.965],lighting:[.224928,.177144,.159618,.745244]},{name:`科高四层科技创新教室黑格顶区`,eye:[-119.8716,-106.6504,16.39],axis:[.46731272,.88409209],center:[-116.5486,-105.6492,16.675],extent:[10.322,5.404,1.935],lighting:[-.096438,.145307,.05663,.494984]},{name:`小报告厅座席中段`,eye:[-101.0589,-71.2834,3.38],axis:[.99002438,.14089612],center:[-102.3936,-75.2197,4.905],extent:[10.606,9.4284,3.515],lighting:[663e-6,-.01387,.039406,.048]},{name:`国际部首层西廊延伸`,eye:[22.014758,-90.698896,2.968],axis:[.883280859,-.468844243],center:[28.601,-94.1666,2.9805],extent:[14.0569,2.8684,1.6625],lighting:[.005468,-.003106,.012472,.062205]},{name:`国际部首层东梯旁彩墙过道`,eye:[49.59497,-106.658475,2.968],axis:[.883280859,-.468844243],center:[46.2484,-103.8616,3.1195],extent:[12.138,2.086,1.8155],lighting:[-.012022,.006049,.015792,.048]},{name:`国际部信息艺术中心西塔一层门后转台`,eye:[3.680386,-117.883808,2.954],axis:[.883280859,-.468844243],center:[.3087,-116.8331,5.5195],extent:[3.7939,.7621,4.2155],lighting:[-.055835,-.020886,.033988,.102994]},{name:`行管中心首层正门通往中梯的走道`,eye:[60.99495,-197.98655,2.468],axis:[-.46695785,-.88427957],center:[65.3297,-200.0461,2.7605],extent:[24.7706,8.5648,1.9425],lighting:[-.01877,.015086,.027327,.096197]},{name:`行管中心二层茶室南门至创新室入口`,eye:[59.48194,-207.70462,6.513],axis:[-.46695785,-.88427957],center:[65.3185,-205.3785,6.723],extent:[18.9373,10.15,1.83],lighting:[.056086,-.032097,.017435,.163829]},{name:`体育馆西门厅`,eye:[98.97172,117.05113,2.86],axis:[.88270166,-.46993381],center:[97.8398,114.1644,3.2365],extent:[8.0224,6.25,1.9335],lighting:[-.029903,.014077,-.010626,.048539]},{name:`体育馆西看台下两训练厅联接过道`,eye:[109.40765,108.26651,2.74],axis:[.88270166,-.46993381],center:[108.2956,108.6833,2.661],extent:[2.1675,1.2037,1.353],lighting:[-.019506,.022301,.014853,.064157]},{name:`体育馆西看台后平台北段`,eye:[102.26261,125.38181,11.25],axis:[.88270166,-.46993381],center:[125.139,110.8692,16.491],extent:[27.583,6.6091,10.326],lighting:[-.081481,.006248,.007821,.176479]},{name:`体育馆西北塔一层接主馆过厅`,eye:[121.39223,130.65011,2.75],axis:[.88270166,-.46993381],center:[125.104,124.9412,2.413],extent:[10.2135,4.105,1.11],lighting:[.031592,-.041201,-.017905,.048]},{name:`体育馆西南塔一层接主馆过厅`,eye:[97.29403,85.38517,2.75],axis:[.88270166,-.46993381],center:[107.3137,83.7837,2.413],extent:[10.975,4.105,1.11],lighting:[.054186,-.003269,-.019642,.048]},{name:`体育馆东南塔一层接主馆过厅`,eye:[126.33288,69.49493,2.77],axis:[.88270166,-.46993381],center:[133.7468,67.6603,2.413],extent:[10.0935,10.4606,1.11],lighting:[-.047212,.016484,-.013026,.063434]},{name:`运动场东看台台下后段`,eye:[33.51221,188.11052,.512],axis:[.882534389,-.470247863],center:[47.8077,178.7042,1.5358],extent:[22.7816,7.691,2.5738],lighting:[-.034887,.023549,.006202,.048]},{name:`运动场西看台台下后段`,eye:[-2.49519,207.29664,.512],axis:[.882534389,-.470247863],center:[-18.3773,213.9701,1.5358],extent:[22.8967,7.691,2.5738],lighting:[.039429,-.017106,.006083,.048]},{name:`生态科普基地·北温室`,eye:[237.48613,190.18431,1.562],axis:[.88053526,-.47398065],center:[246.5755,198.6309,2.3921],extent:[24.4905,20.0458,2.3921],lighting:[-504e-6,.028903,.013116,.048]},{name:`生态科普基地·南温室`,eye:[228.5319,165.7202,1.6],axis:[.88053526,-.47398065],center:[226.5811,161.4864,2.3903],extent:[24.4905,18.1132,2.3903],lighting:[-.034956,-.034513,.027277,.058362]},{name:`生态科普基地·圆厅高空间`,eye:[271.10703,155.69339,2.086],axis:[.87672676,-.48098875],center:[271.4685,155.5093,4.7148],extent:[6.7374,9.1375,4.1788],lighting:[-.107118,-.113423,.071409,.518008]},{name:`小卖部与澡堂首层共壳`,eye:[-175.9415,30.06024,1.889],axis:[.47193259,.88163447],center:[-170.1146,36.2851,2.0665],extent:[12.4739,3.3385,1.6775],lighting:[-.067428,-.017483,.085602,.211585]},{name:`新疆部圆厅三层学生会展墙走廊`,eye:[121.66345,11.68904,9.87],axis:[.989272333,-.146083029],center:[132.906,15.693,10.4],extent:[14.1445,7.0334,2.08],lighting:[.017334,.015511,224e-6,.062949]},{name:`新疆部超常教育实验部二层直廊`,eye:[104.74079,12.66483,6.329],axis:[-.165724243,.986172133],center:[102.4275,12.2671,6.4295],extent:[1.2489,13.9472,1.6705],lighting:[-.032009,-.002276,.018289,.048]},{name:`新疆部后楼首层两餐厅共用门厅`,eye:[166.89252,-2.81331,2.442],axis:[.881972521,-.47130083],center:[169.5079,1.704,2.4027],extent:[3.9023,13.8041,1.5108],lighting:[.009112,-.027844,-.011193,.059963]},{name:`新疆部后楼首层第三餐厅北桌列及洗手区`,eye:[173.80781,7.36934,2.442],axis:[.881972521,-.47130083],center:[172.7357,5.7054,2.312],extent:[10.5896,8.7549,1.42],lighting:[-.004176,.006542,-.010658,.098567]},{name:`新疆部后楼首层第二餐厅南侧红绿椅区`,eye:[172.87129,-10.16932,2.442],axis:[.881972521,-.47130083],center:[174.751,-10.603,2.312],extent:[6.5222,4.7858,1.42],lighting:[.004811,-.108276,-.005577,.128131]},{name:`第一餐厅一层东门内厅`,eye:[-105.90751,29.14022,2.203],axis:[.468615791,.883402083],center:[-91.8667,26.0069,2.443],extent:[6.4597,31.1325,1.8],lighting:[.009706,.017149,.021219,.13962]},{name:`第一餐厅一层西南门内通廊`,eye:[-132.50347,20.72196,2.193],axis:[.468615791,.883402083],center:[-144.6627,34.6403,2.7765],extent:[9.805,19.5639,2.1335],lighting:[-.030255,.011243,.021292,.08809]},{name:`游泳馆男更衣间`,eye:[154.199872,85.450903,2.953],axis:[.882701576,-.469933808],center:[156.0906,84.8975,3.7335],extent:[9.223,3,2.4305],lighting:[-.006934,.013797,-.010851,.246121]},{name:`游泳馆女更衣间`,eye:[175.170574,74.195862,2.953],axis:[.882701576,-.469933808],center:[177.441,73.2704,3.7335],extent:[14.921,3.23,2.4305],lighting:[.007328,.01583,-.020559,.299679]},{name:`游泳馆男淋浴区`,eye:[162.821421,86.536708,4.77],axis:[.882701576,-.469933808],center:[158.4249,89.3418,4.642],extent:[9.251,1.88,1.522],lighting:[.00295,-.011277,-.024758,.190692]},{name:`游泳馆女淋浴区`,eye:[186.06651,74.127471,4.77],axis:[.882701576,-.469933808],center:[182.419,76.5678,4.642],extent:[12.0764,1.88,1.522],lighting:[284e-6,-.012276,-.042135,.254672]},{name:`游泳馆北联廊上段`,eye:[156.562621,89.676185,4.77],axis:[.882701576,-.469933808],center:[158.1876,88.896,4.642],extent:[9.251,1.375,1.522],lighting:[-.035815,.024137,-.021949,.280621]},{name:`dp04`,eye:[-83.224,-218.591,1.506],radius:89.456,lighting:[-.043586,-.015806,.062892,.190151]},{name:`dp24`,eye:[-52.732,-135.72,1.576],radius:26.475,lighting:[-.097246,-.057699,.019855,.336163]},{name:`dp27`,eye:[-40.867,-116.095,1.378],radius:32.75,lighting:[-.057477,-.05105,.09086,.141834]},{name:`dp34`,eye:[-158.564,-76.535,1.538],radius:66.096,lighting:[-.021615,.022027,.056122,.111877]},{name:`dp40`,eye:[-13.625,11.83,1.516],radius:70.809,lighting:[-.024456,-.049821,.043765,.145326]},{name:`dp42`,eye:[53.389,43.613,1.494],radius:77.433,lighting:[-.040816,-.012055,.117271,.12841]},{name:`dp43`,eye:[-38.084,97.136,1.508],radius:54.601,lighting:[-.148648,-.001622,.08414,.359908]},{name:`dp46`,eye:[13.951,194.67,4.59],radius:102.738,lighting:[-.132514,-.087151,.005677,.40831]},{name:`dp47`,eye:[83.227,118.591,1.504],radius:91.819,lighting:[-.133977,-.030978,.04683,.234176]},{name:`dp51`,eye:[123.636,-11.703,1.489],radius:49.878,lighting:[-.118546,-.061935,.084616,.367532]},{name:`dp52`,eye:[94.563,-59.725,1.522],radius:45.257,lighting:[-.004232,-.008675,.043212,.181695]},{name:`dp53`,eye:[7.357,-142.353,1.703],radius:55.258,lighting:[-.05611,-.035395,.158583,.253948]},{name:`dp88`,eye:[-81.736,-127.994,1.466],radius:36.291,lighting:[-.003966,.013932,.041874,.275317]},{name:`dp91`,eye:[39.846,-187.479,1.523],radius:66.937,lighting:[-.05583,-.053712,.132785,.198593]},{name:`dp92`,eye:[74.395,-117.248,1.522],radius:66.27,lighting:[.012231,-.015847,.058896,.071991]},{name:`hp010`,eye:[-133.384,-48.891,14.941],radius:67.575,lighting:[-.120675,-.029643,.170333,.359382]},{name:`hp011`,eye:[-35.018,-50.735,14.836],radius:67.218,lighting:[-.162242,.010956,.154671,.360465]},{name:`hp012`,eye:[86.723,-29.663,16.239],radius:38.998,lighting:[-.118222,-.007049,.133003,.401443]},{name:`hp1`,eye:[-21.339,98.779,13.147],radius:54.26,lighting:[-.179124,-.037228,.156711,.381542]},{name:`白塔堡河001`,eye:[-434.579,-371.34,-.6],radius:18,surface:-.95,lighting:[-.211281,-.178322,.167691,.399874]},{name:`白塔堡河002`,eye:[-433.844,-359.362,-.6],radius:18,surface:-.95,lighting:[-.215498,-.182609,.165024,.388646]},{name:`白塔堡河003`,eye:[-433.617,-347.366,-.6],radius:18,surface:-.95,lighting:[-.187617,-.171299,.162317,.365076]},{name:`白塔堡河004`,eye:[-434.22,-335.383,-.6],radius:18,surface:-.95,lighting:[-.175669,-.164426,.158839,.351637]},{name:`白塔堡河005`,eye:[-434.786,-323.397,-.6],radius:18,surface:-.95,lighting:[-.134452,-.146988,.149877,.319677]},{name:`白塔堡河006`,eye:[-434.878,-311.399,-.6],radius:18,surface:-.95,lighting:[-.129153,-.130422,.143862,.311785]},{name:`白塔堡河007`,eye:[-434.467,-299.407,-.6],radius:18,surface:-.95,lighting:[-.097062,-.107585,.15289,.279464]},{name:`白塔堡河008`,eye:[-433.481,-287.448,-.6],radius:18,surface:-.95,lighting:[-.085137,-.09456,.143632,.276028]},{name:`白塔堡河009`,eye:[-432.243,-275.513,-.6],radius:18,surface:-.95,lighting:[-.088129,-.086683,.136932,.280106]},{name:`白塔堡河010`,eye:[-430.841,-263.596,-.6],radius:18,surface:-.95,lighting:[-.08251,-.080468,.136922,.277202]},{name:`白塔堡河011`,eye:[-427.472,-252.093,-.6],radius:18,surface:-.95,lighting:[-.086115,-.077194,.137541,.278926]},{name:`白塔堡河012`,eye:[-422.269,-241.292,-.6],radius:18,surface:-.95,lighting:[-.095783,-.078659,.138984,.279893]},{name:`白塔堡河013`,eye:[-415.871,-231.148,-.6],radius:18,surface:-.95,lighting:[-.104529,-.078034,.137311,.280914]},{name:`白塔堡河014`,eye:[-408.518,-221.671,-.6],radius:18,surface:-.95,lighting:[-.114012,-.072521,.139653,.28298]},{name:`白塔堡河015`,eye:[-400.635,-212.624,-.6],radius:18,surface:-.95,lighting:[-.117513,-.067898,.142914,.282607]},{name:`白塔堡河016`,eye:[-392.63,-203.686,-.6],radius:18,surface:-.95,lighting:[-.12037,-.062078,.145208,.284599]},{name:`白塔堡河017`,eye:[-385.225,-194.249,-.6],radius:18,surface:-.95,lighting:[-.124434,-.060776,.14582,.289917]},{name:`白塔堡河018`,eye:[-378.663,-184.208,-.6],radius:18,surface:-.95,lighting:[-.13074,-.059568,.14781,.292203]},{name:`白塔堡河019`,eye:[-372.805,-173.739,-.6],radius:18,surface:-.95,lighting:[-.1256,-.058767,.148082,.293479]},{name:`白塔堡河020`,eye:[-367.381,-163.036,-.6],radius:18,surface:-.95,lighting:[-.1321,-.056824,.149117,.301615]},{name:`白塔堡河021`,eye:[-362.144,-152.239,-.6],radius:18,surface:-.95,lighting:[-.122966,-.054549,.149186,.302223]},{name:`白塔堡河022`,eye:[-357.172,-141.318,-.6],radius:18,surface:-.95,lighting:[-.125712,-.05973,.14979,.300359]},{name:`白塔堡河023`,eye:[-352.373,-130.319,-.6],radius:18,surface:-.95,lighting:[-.048715,-.062765,-.011417,.048]},{name:`白塔堡河024`,eye:[-347.45,-119.376,-.6],radius:18,surface:-.95,lighting:[-.017993,-.034772,-.001333,.028053]},{name:`白塔堡河025`,eye:[-342.253,-108.561,-.6],radius:18,surface:-.95,lighting:[.002527,.002116,-493e-6,.016553]},{name:`白塔堡河026`,eye:[-336.667,-97.941,-.6],radius:18,surface:-.95,lighting:[.043101,.067093,-.005834,.048]},{name:`白塔堡河027`,eye:[-330.834,-87.454,-.6],radius:18,surface:-.95,lighting:[-.143058,-.044529,.147929,.274943]},{name:`白塔堡河028`,eye:[-324.881,-77.035,-.6],radius:18,surface:-.95,lighting:[-.167166,-.073742,.146962,.29498]},{name:`白塔堡河029`,eye:[-318.338,-66.985,-.6],radius:18,surface:-.95,lighting:[-.162788,-.074132,.14395,.290962]},{name:`白塔堡河030`,eye:[-310.559,-57.861,-.6],radius:18,surface:-.95,lighting:[-.16158,-.067554,.145186,.288436]},{name:`白塔堡河031`,eye:[-302.376,-49.085,-.6],radius:18,surface:-.95,lighting:[-.169115,-.064757,.14677,.290328]},{name:`白塔堡河032`,eye:[-294.473,-40.058,-.6],radius:18,surface:-.95,lighting:[-.171616,-.061019,.14713,.289782]},{name:`白塔堡河033`,eye:[-287.004,-30.667,-.6],radius:18,surface:-.95,lighting:[-.173151,-.055388,.14834,.288441]},{name:`白塔堡河034`,eye:[-279.967,-20.95,-.6],radius:18,surface:-.95,lighting:[-.176813,-.052762,.148643,.2889]},{name:`白塔堡河035`,eye:[-273.34,-10.946,-.6],radius:18,surface:-.95,lighting:[-.182195,-.053328,.14974,.290707]},{name:`白塔堡河036`,eye:[-266.821,-.871,-.6],radius:18,surface:-.95,lighting:[-.185943,-.054462,.150965,.292378]},{name:`白塔堡河037`,eye:[-260.288,9.193,-.6],radius:18,surface:-.95,lighting:[-.190002,-.058567,.152047,.294378]},{name:`白塔堡河038`,eye:[-254.063,19.452,-.6],radius:18,surface:-.95,lighting:[-.194038,-.063131,.152917,.297719]},{name:`白塔堡河039`,eye:[-248.082,29.855,-.6],radius:18,surface:-.95,lighting:[-.198635,-.068378,.153032,.302344]},{name:`白塔堡河040`,eye:[-242.402,40.424,-.6],radius:18,surface:-.95,lighting:[-.197027,-.069399,.153255,.301615]},{name:`白塔堡河041`,eye:[-237.14,51.208,-.6],radius:18,surface:-.95,lighting:[-.187752,-.069973,.152132,.298471]},{name:`白塔堡河042`,eye:[-232.193,62.14,-.6],radius:18,surface:-.95,lighting:[-.173836,-.067981,.152022,.29686]},{name:`白塔堡河043`,eye:[-227.352,73.12,-.6],radius:18,surface:-.95,lighting:[-.166885,-.064493,.151498,.295464]},{name:`白塔堡河044`,eye:[-221.816,83.765,-.6],radius:18,surface:-.95,lighting:[-.169023,-.0654,.152507,.29888]},{name:`白塔堡河045`,eye:[-216.017,94.27,-.6],radius:18,surface:-.95,lighting:[-.169873,-.065313,.153561,.303173]},{name:`白塔堡河046`,eye:[-210.332,104.838,-.6],radius:18,surface:-.95,lighting:[-.171955,-.068047,.155268,.304272]},{name:`白塔堡河047`,eye:[-204.659,115.412,-.6],radius:18,surface:-.95,lighting:[-.176593,-.071999,.154856,.30463]},{name:`白塔堡河048`,eye:[-198.957,125.97,-.6],radius:18,surface:-.95,lighting:[-.1755,-.074192,.1559,.304804]},{name:`白塔堡河049`,eye:[-193.785,136.797,-.6],radius:18,surface:-.95,lighting:[-.176531,-.079608,.153719,.304615]},{name:`白塔堡河050`,eye:[-188.821,147.723,-.6],radius:18,surface:-.95,lighting:[-.176871,-.081954,.154594,.305886]},{name:`白塔堡河051`,eye:[-183.857,158.647,-.6],radius:18,surface:-.95,lighting:[-.181936,-.083256,.154877,.30536]},{name:`白塔堡河052`,eye:[-178.935,169.591,-.6],radius:18,surface:-.95,lighting:[-.182352,-.085206,.154395,.303102]},{name:`白塔堡河053`,eye:[-174.039,180.547,-.6],radius:18,surface:-.95,lighting:[-.175735,-.088214,.15263,.29705]},{name:`白塔堡河054`,eye:[-169.266,191.557,-.6],radius:18,surface:-.95,lighting:[-.163901,-.086529,.150123,.293258]},{name:`白塔堡河055`,eye:[-164.68,202.646,-.6],radius:18,surface:-.95,lighting:[-.160551,-.081084,.149239,.288962]},{name:`白塔堡河056`,eye:[-160.049,213.716,-.6],radius:18,surface:-.95,lighting:[-.160886,-.082946,.150703,.289154]},{name:`白塔堡河057`,eye:[-155.325,224.747,-.6],radius:18,surface:-.95,lighting:[-.16168,-.08419,.149567,.288825]},{name:`白塔堡河058`,eye:[-150.866,235.887,-.6],radius:18,surface:-.95,lighting:[-.150521,-.083524,.147876,.284681]},{name:`白塔堡河059`,eye:[-146.769,247.166,-.6],radius:18,surface:-.95,lighting:[-.144024,-.076886,.145845,.283213]},{name:`白塔堡河060`,eye:[-142.862,258.512,-.6],radius:18,surface:-.95,lighting:[-.114034,-.059514,.156554,.265608]},{name:`白塔堡河061`,eye:[-139.026,269.882,-.6],radius:18,surface:-.95,lighting:[-.132679,-.07699,.147093,.286076]},{name:`白塔堡河062`,eye:[-134.843,281.128,-.6],radius:18,surface:-.95,lighting:[-.110237,-.079534,.145546,.28404]},{name:`白塔堡河063`,eye:[-130.155,292.173,-.6],radius:18,surface:-.95,lighting:[-.093589,-.07014,.155862,.266727]},{name:`白塔堡河064`,eye:[-125.154,303.081,-.6],radius:18,surface:-.95,lighting:[-.119595,-.090549,.145239,.279827]},{name:`白塔堡河065`,eye:[-120.215,314.018,-.6],radius:18,surface:-.95,lighting:[-.057042,-.054154,-.01577,.048]},{name:`白塔堡河066`,eye:[-115.292,324.961,-.6],radius:18,surface:-.95,lighting:[.002028,-.002367,-.00166,.030053]},{name:`白塔堡河067`,eye:[-110.198,335.826,-.6],radius:18,surface:-.95,lighting:[.056899,.054323,-.013647,.048]},{name:`白塔堡河068`,eye:[-104.709,346.495,-.6],radius:18,surface:-.95,lighting:[.03536,.029253,.042487,.097917]},{name:`白塔堡河069`,eye:[-98.636,356.843,-.6],radius:18,surface:-.95,lighting:[.03541,.033259,.084931,.135506]},{name:`白塔堡河070`,eye:[-91.977,366.823,-.6],radius:18,surface:-.95,lighting:[-.009879,.014233,.139847,.187679]},{name:`白塔堡河071`,eye:[-84.819,376.452,-.6],radius:18,surface:-.95,lighting:[-.060008,-.014461,.139228,.243991]},{name:`白塔堡河072`,eye:[-77.195,385.716,-.6],radius:18,surface:-.95,lighting:[-.104356,-.03555,.14309,.275385]},{name:`白塔堡河073`,eye:[-68.715,394.193,-.6],radius:18,surface:-.95,lighting:[-.129655,-.050378,.148162,.290901]},{name:`白塔堡河074`,eye:[-59.155,401.421,-.6],radius:18,surface:-.95,lighting:[-.141453,-.065268,.148658,.29954]},{name:`白塔堡河075`,eye:[-48.565,407.043,-.6],radius:18,surface:-.95,lighting:[-.145247,-.060857,.149155,.304371]},{name:`白塔堡河076`,eye:[-37.379,411.371,-.6],radius:18,surface:-.95,lighting:[-.15019,-.049409,.150243,.312687]},{name:`白塔堡河077`,eye:[-25.884,414.806,-.6],radius:18,surface:-.95,lighting:[-.1544,-.041848,.150329,.31745]},{name:`白塔堡河078`,eye:[-14.182,417.45,-.6],radius:18,surface:-.95,lighting:[-.154104,-.02872,.149145,.320019]},{name:`白塔堡河079`,eye:[-2.35,419.442,-.6],radius:18,surface:-.95,lighting:[-.1518,-.024987,.146342,.319346]},{name:`白塔堡河080`,eye:[9.547,421.01,-.6],radius:18,surface:-.95,lighting:[-.140509,-.018095,.144319,.313465]},{name:`白塔堡河081`,eye:[21.488,422.18,-.6],radius:18,surface:-.95,lighting:[-.130142,-.009688,.142125,.318278]},{name:`白塔堡河082`,eye:[33.469,422.836,-.6],radius:18,surface:-.95,lighting:[-.119502,.011222,.141118,.319697]},{name:`白塔堡河083`,eye:[45.466,423.059,-.6],radius:18,surface:-.95,lighting:[-.113621,.029556,.141025,.318343]},{name:`白塔堡河084`,eye:[57.465,422.915,-.6],radius:18,surface:-.95,lighting:[-.108095,.037776,.141511,.318474]},{name:`白塔堡河085`,eye:[69.461,422.603,-.6],radius:18,surface:-.95,lighting:[-.110212,.0357,.142676,.319574]},{name:`白塔堡河086`,eye:[81.452,422.153,-.6],radius:18,surface:-.95,lighting:[-.102667,.039483,.141854,.316582]},{name:`白塔堡河087`,eye:[93.439,421.586,-.6],radius:18,surface:-.95,lighting:[-.099909,.047203,.139267,.3112]},{name:`白塔堡河088`,eye:[105.42,420.917,-.6],radius:18,surface:-.95,lighting:[-.06855,.060384,.167589,.279639]},{name:`白塔堡河089`,eye:[117.413,420.535,-.6],radius:18,surface:-.95,lighting:[-.060672,.068779,.166558,.282584]},{name:`白塔堡河090`,eye:[129.41,420.677,-.6],radius:18,surface:-.95,lighting:[-.056186,.08629,.166421,.286788]},{name:`白塔堡河091`,eye:[141.359,421.734,-.6],radius:18,surface:-.95,lighting:[-.066192,.080923,.166985,.286046]}],windows:JSON.parse(`{"color":[0.84,0.93,1.0],"panes":[[-32.214672,-5.785771,4.005294,5.2,0.206728,-0.978399,0.824948,0.248654],[-32.507187,-5.847577,3.003282,5.2,0.206728,-0.978399,0.525973,0.66136],[-31.656031,-5.667735,3.003282,5.2,0.206728,-0.978399,0.253975,0.661357],[-35.01038,-6.376482,4.005294,5.2,0.206728,-0.978399,0.824949,0.248654],[-35.302898,-6.438288,3.003282,5.2,0.206728,-0.978399,0.525972,0.661361],[-34.45174,-6.258446,3.003282,5.2,0.206728,-0.978399,0.253976,0.661355],[-64.359688,-12.577758,4.005294,3.0,0.206728,-0.978399,0.824947,0.248654],[-64.785271,-12.667679,3.003282,3.0,0.206728,-0.978399,0.389974,0.661359],[-63.934113,-12.487837,3.003282,3.0,0.206728,-0.978399,0.389972,0.661362],[-67.069855,-13.150393,4.005294,3.0,0.206728,-0.978399,0.824947,0.248654],[-67.49543,-13.240314,3.003282,3.0,0.206728,-0.978399,0.389972,0.661362],[-66.644272,-13.060472,3.003282,3.0,0.206728,-0.978399,0.389972,0.661362],[-69.780014,-13.723029,4.005294,3.0,0.206728,-0.978399,0.824951,0.248653],[-70.205597,-13.812951,3.003282,3.0,0.206728,-0.978399,0.389976,0.661356],[-69.354439,-13.633108,3.003282,3.0,0.206728,-0.978399,0.38998,0.661349],[-64.359688,-12.577758,7.985294,3.0,0.206728,-0.978399,0.824947,0.248654],[-64.785271,-12.667679,6.983282,3.0,0.206728,-0.978399,0.389974,0.661359],[-63.934113,-12.487837,6.983282,3.0,0.206728,-0.978399,0.389972,0.661362],[-67.069855,-13.150393,7.985294,3.0,0.206728,-0.978399,0.824947,0.248654],[-67.49543,-13.240314,6.983282,3.0,0.206728,-0.978399,0.389972,0.661363],[-66.644272,-13.060472,6.983282,3.0,0.206728,-0.978399,0.389972,0.661362],[-69.780014,-13.723029,7.985294,3.0,0.206728,-0.978399,0.824951,0.248653],[-70.205597,-13.812951,6.983282,3.0,0.206728,-0.978399,0.389976,0.661356],[-69.354439,-13.633108,6.983282,3.0,0.206728,-0.978399,0.38998,0.661349],[-64.359688,-12.577758,11.965295,3.0,0.206728,-0.978399,0.824947,0.248654],[-64.785271,-12.667679,10.963282,3.0,0.206728,-0.978399,0.389974,0.661359],[-63.934113,-12.487837,10.963282,3.0,0.206728,-0.978399,0.389972,0.661362],[-67.069855,-13.150393,11.965295,3.0,0.206728,-0.978399,0.824947,0.248654],[-67.49543,-13.240314,10.963282,3.0,0.206728,-0.978399,0.389972,0.661363],[-66.644272,-13.060472,10.963282,3.0,0.206728,-0.978399,0.389972,0.661362],[-69.780014,-13.723029,11.965295,3.0,0.206728,-0.978399,0.824951,0.248653],[-70.205597,-13.812951,10.963282,3.0,0.206728,-0.978399,0.389976,0.661356],[-69.354439,-13.633108,10.963282,3.0,0.206728,-0.978399,0.38998,0.661349],[-80.215683,-30.474476,4.005294,3.0,0.460287,0.88777,0.671867,0.248655],[-79.897476,-30.63946,3.003282,3.0,0.460287,0.88777,0.313434,0.661363],[-80.533897,-30.309492,3.003282,3.0,0.460287,0.88777,0.31343,0.661371],[-78.041328,-31.601824,4.005294,3.0,0.460287,0.88777,0.671875,0.248652],[-77.723122,-31.766808,3.003282,3.0,0.460287,0.88777,0.313434,0.661363],[-78.359543,-31.436842,3.003282,3.0,0.460287,0.88777,0.313435,0.661362],[-75.866974,-32.729176,4.005294,3.0,0.460287,0.88777,0.671875,0.248653],[-75.548767,-32.894157,3.003282,3.0,0.460287,0.88777,0.313439,0.661353],[-76.185188,-32.56419,3.003282,3.0,0.460287,0.88777,0.313437,0.661356],[-80.215683,-30.474476,11.965294,3.0,0.460287,0.88777,0.671867,0.248655],[-79.897476,-30.63946,10.963282,3.0,0.460287,0.88777,0.313434,0.661363],[-80.533897,-30.309492,10.963282,3.0,0.460287,0.88777,0.31343,0.661371],[-78.041328,-31.601824,11.965294,3.0,0.460287,0.88777,0.671875,0.248652],[-77.723122,-31.766808,10.963282,3.0,0.460287,0.88777,0.313434,0.661363],[-78.359543,-31.436842,10.963282,3.0,0.460287,0.88777,0.313435,0.661362],[-75.866974,-32.729176,11.965294,3.0,0.460287,0.88777,0.671875,0.248653],[-75.548767,-32.894157,10.963282,3.0,0.460287,0.88777,0.313439,0.661353],[-76.185188,-32.56419,10.963282,3.0,0.460287,0.88777,0.313437,0.661356],[-80.215683,-30.474476,7.985294,3.0,0.460287,0.88777,0.671867,0.248655],[-79.897476,-30.63946,6.983282,3.0,0.460287,0.88777,0.313434,0.661363],[-80.533897,-30.309492,6.983282,3.0,0.460287,0.88777,0.31343,0.661371],[-78.041328,-31.601824,7.985294,3.0,0.460287,0.88777,0.671875,0.248652],[-77.723122,-31.766808,6.983282,3.0,0.460287,0.88777,0.313434,0.661363],[-78.359543,-31.436842,6.983282,3.0,0.460287,0.88777,0.313435,0.661362],[-75.866974,-32.729176,7.985294,3.0,0.460287,0.88777,0.671875,0.248653],[-75.548767,-32.894157,6.983282,3.0,0.460287,0.88777,0.313439,0.661353],[-76.185188,-32.56419,6.983282,3.0,0.460287,0.88777,0.313437,0.661356],[-87.282326,-26.810591,4.005294,3.0,0.460287,0.88777,0.671871,0.248654],[-86.964119,-26.975574,3.003282,3.0,0.460287,0.88777,0.313438,0.661354],[-87.60054,-26.645607,3.003282,3.0,0.460287,0.88777,0.313434,0.661364],[-85.107971,-27.937939,4.005294,3.0,0.460287,0.88777,0.671875,0.248652],[-84.789764,-28.102922,3.003282,3.0,0.460287,0.88777,0.313438,0.661354],[-85.426186,-27.772957,3.003282,3.0,0.460287,0.88777,0.313438,0.661353],[-82.933617,-29.065289,4.005294,3.0,0.460287,0.88777,0.671875,0.248653],[-82.61541,-29.230272,3.003282,3.0,0.460287,0.88777,0.313438,0.661355],[-83.251831,-28.900305,3.003282,3.0,0.460287,0.88777,0.313435,0.661362],[-87.282326,-26.810591,11.965294,3.0,0.460287,0.88777,0.671871,0.248654],[-86.964119,-26.975574,10.963282,3.0,0.460287,0.88777,0.313438,0.661354],[-87.60054,-26.645607,10.963282,3.0,0.460287,0.88777,0.313434,0.661364],[-85.107971,-27.937939,11.965294,3.0,0.460287,0.88777,0.671875,0.248652],[-84.789764,-28.102922,10.963282,3.0,0.460287,0.88777,0.313438,0.661354],[-85.426186,-27.772957,10.963282,3.0,0.460287,0.88777,0.313438,0.661353],[-82.933617,-29.065289,11.965294,3.0,0.460287,0.88777,0.671875,0.248653],[-82.61541,-29.230272,10.963282,3.0,0.460287,0.88777,0.313438,0.661355],[-83.251831,-28.900305,10.963282,3.0,0.460287,0.88777,0.313435,0.661362],[-87.282326,-26.810591,7.985294,3.0,0.460287,0.88777,0.671871,0.248654],[-86.964119,-26.975574,6.983282,3.0,0.460287,0.88777,0.313438,0.661354],[-87.60054,-26.645607,6.983282,3.0,0.460287,0.88777,0.313434,0.661364],[-85.107971,-27.937939,7.985294,3.0,0.460287,0.88777,0.671875,0.248652],[-84.789764,-28.102922,6.983282,3.0,0.460287,0.88777,0.313438,0.661354],[-85.426186,-27.772957,6.983282,3.0,0.460287,0.88777,0.313438,0.661353],[-82.933617,-29.065289,7.985294,3.0,0.460287,0.88777,0.671875,0.248653],[-82.61541,-29.230272,6.983282,3.0,0.460287,0.88777,0.313438,0.661355],[-83.251831,-28.900305,6.983282,3.0,0.460287,0.88777,0.313435,0.661362],[-69.410378,-32.377579,4.005294,3.0,-0.206728,0.978399,0.824951,0.248653],[-69.117859,-32.315773,3.003282,3.0,-0.206728,0.978399,0.525973,0.661361],[-70.304222,-32.273132,3.003282,3.0,-0.978398,-0.206728,0.216975,0.626356],[-69.410378,-32.377579,7.985294,3.0,-0.206728,0.978399,0.824951,0.248653],[-69.117859,-32.315773,6.983282,3.0,-0.206728,0.978399,0.525973,0.661361],[-70.304222,-32.273132,6.983282,3.0,-0.978398,-0.206728,0.216975,0.626357],[-69.410378,-32.377579,11.965295,3.0,-0.206728,0.978399,0.824951,0.248653],[-69.117859,-32.315773,10.963282,3.0,-0.206728,0.978399,0.525973,0.661361],[-70.304222,-32.273132,10.963282,3.0,-0.978398,-0.206728,0.216975,0.626356],[-66.215279,-31.702477,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-65.92276,-31.640671,3.003282,3.0,-0.206728,0.978399,0.525971,0.661364],[-67.109123,-31.598032,3.003282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-66.215279,-31.702477,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-65.92276,-31.640671,6.983282,3.0,-0.206728,0.978399,0.525971,0.661364],[-67.109123,-31.598032,6.983282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-66.215279,-31.702477,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-65.92276,-31.640671,10.963282,3.0,-0.206728,0.978399,0.525971,0.661364],[-67.109123,-31.598032,10.963282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-63.519409,-31.132862,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-63.226894,-31.071056,3.003282,3.0,-0.206728,0.978399,0.525973,0.661361],[-64.413254,-31.028418,3.003282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-63.519409,-31.132862,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-63.226894,-31.071056,6.983282,3.0,-0.206728,0.978399,0.525973,0.661361],[-64.413254,-31.028418,6.983282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-63.519409,-31.132862,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-63.226894,-31.071056,10.963282,3.0,-0.206728,0.978399,0.525973,0.661361],[-64.413254,-31.028418,10.963282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-60.823544,-30.563248,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-60.531029,-30.501442,3.003282,3.0,-0.206728,0.978399,0.525973,0.661361],[-61.717396,-30.458803,3.003282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-60.823544,-30.563248,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-60.531029,-30.501442,6.983282,3.0,-0.206728,0.978399,0.525973,0.661361],[-61.717396,-30.458803,6.983282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-60.823544,-30.563248,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-60.531029,-30.501442,10.963282,3.0,-0.206728,0.978399,0.525973,0.661361],[-61.717396,-30.458803,10.963282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-57.528599,-29.867054,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-57.236084,-29.805248,3.003282,3.0,-0.206728,0.978399,0.525975,0.661359],[-58.422451,-29.762609,3.003282,3.0,-0.978398,-0.206728,0.216973,0.626362],[-57.528599,-29.867054,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-57.236084,-29.805248,6.983282,3.0,-0.206728,0.978399,0.525975,0.661359],[-58.422451,-29.762609,6.983282,3.0,-0.978398,-0.206728,0.216973,0.626362],[-57.528599,-29.867054,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-57.236084,-29.805248,10.963282,3.0,-0.206728,0.978399,0.525975,0.661359],[-58.422451,-29.762609,10.963282,3.0,-0.978398,-0.206728,0.216973,0.626362],[-54.832737,-29.297438,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-54.540222,-29.235632,3.003282,3.0,-0.206728,0.978399,0.525975,0.661358],[-55.726589,-29.192993,3.003282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-54.832737,-29.297438,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-54.540222,-29.235632,6.983282,3.0,-0.206728,0.978399,0.525975,0.661358],[-55.726589,-29.192993,6.983282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-54.832737,-29.297438,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-54.540222,-29.235632,10.963282,3.0,-0.206728,0.978399,0.525975,0.661358],[-55.726589,-29.192993,10.963282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-52.136871,-28.727823,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-51.844357,-28.666018,3.003282,3.0,-0.206728,0.978399,0.525973,0.661361],[-53.030724,-28.623379,3.003282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-52.136871,-28.727823,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-51.844357,-28.666018,6.983282,3.0,-0.206728,0.978399,0.525973,0.661361],[-53.030724,-28.623379,6.983282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-52.136871,-28.727823,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-51.844357,-28.666018,10.963282,3.0,-0.206728,0.978399,0.525973,0.661361],[-53.030724,-28.623379,10.963282,3.0,-0.978398,-0.206728,0.216975,0.626358],[-48.841927,-28.031628,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-48.549412,-27.969822,3.003282,3.0,-0.206728,0.978399,0.525975,0.661359],[-49.735779,-27.927183,3.003282,3.0,-0.978398,-0.206728,0.216973,0.626362],[-48.841927,-28.031628,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-48.549412,-27.969822,6.983282,3.0,-0.206728,0.978399,0.525975,0.661359],[-49.735779,-27.927183,6.983282,3.0,-0.978398,-0.206728,0.216973,0.626362],[-48.841927,-28.031628,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-48.549412,-27.969822,10.963282,3.0,-0.206728,0.978399,0.525975,0.661359],[-49.735779,-27.927183,10.963282,3.0,-0.978398,-0.206728,0.216973,0.626362],[-45.946369,-27.419819,4.005294,3.0,-0.206728,0.978399,0.824947,0.248654],[-45.653854,-27.358013,3.003282,3.0,-0.206728,0.978399,0.525973,0.661361],[-46.840221,-27.315374,3.003282,3.0,-0.978398,-0.206728,0.216974,0.626361],[-45.946369,-27.419819,7.985294,3.0,-0.206728,0.978399,0.824947,0.248654],[-45.653854,-27.358013,6.983282,3.0,-0.206728,0.978399,0.525973,0.661361],[-46.840221,-27.315374,6.983282,3.0,-0.978398,-0.206728,0.216974,0.626361],[-45.946369,-27.419819,11.965295,3.0,-0.206728,0.978399,0.824947,0.248654],[-45.653854,-27.358013,10.963282,3.0,-0.206728,0.978399,0.525973,0.661361],[-46.840221,-27.315374,10.963282,3.0,-0.978398,-0.206728,0.216974,0.626361],[-28.194962,-23.669088,4.005294,3.0,-0.206728,0.978399,0.824949,0.248654],[-27.902445,-23.607283,3.003282,3.0,-0.206728,0.978399,0.525975,0.661359],[-29.088812,-23.564644,3.003282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-28.194962,-23.669088,7.985294,3.0,-0.206728,0.978399,0.824949,0.248654],[-27.902445,-23.607283,6.983282,3.0,-0.206728,0.978399,0.525975,0.661359],[-29.088812,-23.564644,6.983282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-28.194962,-23.669088,11.965295,3.0,-0.206728,0.978399,0.824949,0.248654],[-27.902445,-23.607283,10.963282,3.0,-0.206728,0.978399,0.525975,0.661359],[-29.088812,-23.564644,10.963282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-25.499096,-23.099476,4.005294,3.0,-0.206728,0.978399,0.824949,0.248654],[-25.206579,-23.03767,3.003282,3.0,-0.206728,0.978399,0.525974,0.66136],[-26.392946,-22.995031,3.003282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-25.499096,-23.099476,7.985294,3.0,-0.206728,0.978399,0.824949,0.248654],[-25.206579,-23.03767,6.983282,3.0,-0.206728,0.978399,0.525974,0.66136],[-26.392946,-22.995031,6.983282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-25.499096,-23.099476,11.965295,3.0,-0.206728,0.978399,0.824949,0.248654],[-25.206579,-23.03767,10.963282,3.0,-0.206728,0.978399,0.525974,0.66136],[-26.392946,-22.995031,10.963282,3.0,-0.978398,-0.206728,0.216974,0.626359],[-39.13839,-21.582323,3.957936,3.8,-0.206728,0.978399,1.003001,0.3815],[-37.085709,-21.148607,3.957936,3.8,-0.206728,0.978399,1.002999,0.3815],[-39.627533,-21.690786,1.877436,3.8,-0.206728,0.978399,0.427001,0.424999],[-39.627533,-21.690786,2.954436,3.8,-0.206728,0.978399,0.427001,0.421999],[-38.647179,-21.483644,1.877436,3.8,-0.206728,0.978399,0.426999,0.425001],[-38.647179,-21.483644,2.954436,3.8,-0.206728,0.978399,0.426999,0.422001],[-39.461143,-23.551586,10.988794,4.0,-0.206728,0.978399,0.224142,0.686868],[-39.987797,-23.662863,10.988794,4.0,-0.206728,0.978399,0.22414,0.686874],[-39.724468,-23.607224,7.832217,4.0,-0.206728,0.978399,0.493282,0.248654],[-39.461143,-23.551586,6.855718,4.0,-0.206728,0.978399,0.224142,0.635842],[-39.987797,-23.662863,6.855718,4.0,-0.206728,0.978399,0.22414,0.635848],[-42.074051,-0.203304,5.471025,3.8,0.076513,-0.997069,0.022087,1.046076],[-39.97023,-0.653148,5.471025,3.8,-0.477571,-0.878593,0.022089,1.045952],[-40.048992,-0.612115,5.471025,3.8,-0.45689,-0.889523,0.06696,1.046034],[-40.168842,-0.553196,5.471025,3.8,-0.425321,-0.905043,0.066961,1.046026],[-40.290688,-0.49853,5.471025,3.8,-0.393226,-0.919442,0.066962,1.046006],[-40.414383,-0.448183,5.471025,3.8,-0.360643,-0.932704,0.06696,1.046045],[-40.539776,-0.402218,5.471025,3.8,-0.327615,-0.944811,0.06696,1.046046],[-40.666702,-0.360691,5.471025,3.8,-0.294181,-0.95575,0.066964,1.045982],[-40.795013,-0.323654,5.471025,3.8,-0.260383,-0.965505,0.066958,1.046072],[-40.924545,-0.291154,5.471025,3.8,-0.226263,-0.974066,0.066964,1.04598],[-41.055145,-0.263229,5.471025,3.8,-0.191863,-0.981422,0.06696,1.046039],[-41.186642,-0.239915,5.471025,3.8,-0.157225,-0.987563,0.066961,1.046024],[-41.318882,-0.221241,5.471025,3.8,-0.122393,-0.992482,0.066961,1.046021],[-41.451691,-0.20723,5.471025,3.8,-0.087409,-0.996172,0.066962,1.046012],[-41.584915,-0.197898,5.471025,3.8,-0.052318,-0.99863,0.06696,1.046045],[-41.718384,-0.193258,5.471025,3.8,-0.017161,-0.999853,0.06696,1.046038],[-41.851933,-0.193315,5.471025,3.8,0.018016,-0.999838,0.06696,1.046036],[-41.985397,-0.198069,5.471025,3.8,0.053172,-0.998585,0.066962,1.046012],[-42.074051,-0.203304,9.451025,3.8,0.076513,-0.997069,0.022087,1.046076],[-39.97023,-0.653148,9.451025,3.8,-0.477571,-0.878593,0.022089,1.045952],[-40.048992,-0.612115,9.451025,3.8,-0.45689,-0.889523,0.06696,1.046034],[-40.168842,-0.553196,9.451025,3.8,-0.425321,-0.905043,0.066961,1.046026],[-40.290688,-0.49853,9.451025,3.8,-0.393225,-0.919442,0.06696,1.046036],[-40.414383,-0.448183,9.451025,3.8,-0.360643,-0.932704,0.06696,1.046045],[-40.539776,-0.402218,9.451025,3.8,-0.327615,-0.944811,0.06696,1.046046],[-40.666702,-0.360691,9.451025,3.8,-0.294181,-0.95575,0.066962,1.046012],[-40.795013,-0.323654,9.451025,3.8,-0.260383,-0.965505,0.066958,1.046072],[-40.924545,-0.291154,9.451025,3.8,-0.226263,-0.974066,0.066964,1.045981],[-41.055145,-0.263229,9.451025,3.8,-0.191863,-0.981422,0.06696,1.046039],[-41.186642,-0.239915,9.451025,3.8,-0.157225,-0.987563,0.066961,1.046024],[-41.318882,-0.221241,9.451025,3.8,-0.122393,-0.992482,0.066961,1.046022],[-41.451691,-0.20723,9.451025,3.8,-0.087409,-0.996172,0.066962,1.046012],[-41.584915,-0.197898,9.451025,3.8,-0.052318,-0.99863,0.06696,1.046045],[-41.718384,-0.193258,9.451025,3.8,-0.017161,-0.999853,0.06696,1.046039],[-41.851933,-0.193315,9.451025,3.8,0.018016,-0.999838,0.06696,1.046036],[-41.985397,-0.198069,9.451025,3.8,0.053172,-0.998585,0.066962,1.046012],[-44.791332,-1.671808,5.471025,3.8,0.792164,-0.610309,0.022088,1.046015],[-43.049301,-0.409366,5.471025,3.8,0.333365,-0.942798,0.022087,1.046062],[-43.1325,-0.440442,5.471025,3.8,0.355325,-0.934743,0.066962,1.046006],[-43.256477,-0.490083,5.471025,3.8,0.387982,-0.921667,0.066961,1.04603],[-43.378635,-0.544055,5.471025,3.8,0.420159,-0.90745,0.066962,1.046003],[-43.498821,-0.60229,5.471025,3.8,0.451816,-0.892111,0.066961,1.046029],[-43.616879,-0.664716,5.471025,3.8,0.482914,-0.875668,0.066962,1.046015],[-43.73267,-0.731255,5.471025,3.8,0.513415,-0.858141,0.066961,1.04602],[-43.84605,-0.801827,5.471025,3.8,0.54328,-0.839552,0.066961,1.046023],[-43.956879,-0.876342,5.471025,3.8,0.572473,-0.819924,0.06696,1.046038],[-44.065018,-0.95471,5.471025,3.8,0.600957,-0.799281,0.066961,1.046025],[-44.170334,-1.036832,5.471025,3.8,0.628698,-0.77765,0.066962,1.046009],[-44.272694,-1.122608,5.471025,3.8,0.655661,-0.755056,0.066961,1.046016],[-44.371979,-1.211931,5.471025,3.8,0.681812,-0.731528,0.066961,1.046019],[-44.468052,-1.30469,5.471025,3.8,0.707119,-0.707094,0.066961,1.046018],[-44.56081,-1.400772,5.471025,3.8,0.731552,-0.681786,0.06696,1.046033],[-44.650131,-1.500057,5.471025,3.8,0.755079,-0.655633,0.066962,1.046005],[-44.735901,-1.602421,5.471025,3.8,0.777672,-0.62867,0.066961,1.046029],[-44.791332,-1.671808,9.451025,3.8,0.792164,-0.610309,0.022088,1.046015],[-43.049301,-0.409366,9.451025,3.8,0.333365,-0.942798,0.022087,1.046062],[-43.1325,-0.440442,9.451025,3.8,0.355325,-0.934743,0.066962,1.046006],[-43.256477,-0.490083,9.451025,3.8,0.387982,-0.921667,0.066961,1.04603],[-43.378635,-0.544055,9.451025,3.8,0.420159,-0.90745,0.06696,1.046033],[-43.498821,-0.60229,9.451025,3.8,0.451816,-0.892111,0.066961,1.046029],[-43.616879,-0.664716,9.451025,3.8,0.482914,-0.875668,0.066962,1.046015],[-43.73267,-0.731255,9.451025,3.8,0.513415,-0.858141,0.066959,1.04605],[-43.84605,-0.801827,9.451025,3.8,0.54328,-0.839552,0.066961,1.046023],[-43.956879,-0.876342,9.451025,3.8,0.572473,-0.819924,0.06696,1.046038],[-44.065018,-0.95471,9.451025,3.8,0.600957,-0.799281,0.066961,1.046025],[-44.170334,-1.036832,9.451025,3.8,0.628698,-0.77765,0.066962,1.046009],[-44.272694,-1.122608,9.451025,3.8,0.655661,-0.755056,0.066961,1.046016],[-44.371979,-1.211931,9.451025,3.8,0.681812,-0.731528,0.066961,1.046019],[-44.468052,-1.30469,9.451025,3.8,0.707119,-0.707094,0.066961,1.046018],[-44.56081,-1.400772,9.451025,3.8,0.731552,-0.681786,0.06696,1.046033],[-44.650131,-1.500057,9.451025,3.8,0.755079,-0.655633,0.066962,1.046005],[-44.735901,-1.602421,9.451025,3.8,0.777672,-0.62867,0.06696,1.046045],[-32.605339,-12.686225,14.24859,6.5,-0.953424,-0.301632,0.527785,0.332821],[-32.605339,-12.686225,14.784359,6.5,-0.953424,-0.301632,0.527785,0.202949],[-33.962116,-10.218822,14.24859,6.5,-0.76542,-0.643531,0.527786,0.33282],[-33.962116,-10.218822,14.784359,6.5,-0.76542,-0.643531,0.527786,0.202948],[-36.159859,-8.458459,14.24859,6.5,-0.460887,-0.887459,0.527784,0.332821],[-36.159859,-8.458459,14.784359,6.5,-0.460887,-0.887459,0.527784,0.202949],[-45.890541,-11.536924,14.24859,6.5,0.887459,-0.460887,0.527785,0.332821],[-45.890541,-11.536924,14.784359,6.5,0.887459,-0.460887,0.527785,0.202949],[-46.675858,-14.241033,14.24859,6.5,0.996279,-0.086188,0.527785,0.332821],[-46.675858,-14.241033,14.784359,6.5,0.996279,-0.086188,0.527785,0.202949],[-46.366592,-17.039833,14.24859,6.5,0.953425,0.301631,0.527786,0.33282],[-46.366592,-17.039833,14.784359,6.5,0.953425,0.301631,0.527786,0.202948],[-45.009808,-19.507238,14.24859,6.5,0.76542,0.643531,0.527786,0.33282],[-45.009808,-19.507238,14.784359,6.5,0.76542,0.643531,0.527786,0.202948],[-42.812069,-21.267603,14.24859,6.5,0.460887,0.887459,0.527787,0.332819],[-42.812069,-21.267603,14.784359,6.5,0.460887,0.887459,0.527787,0.202948],[-40.107964,-22.052931,14.24859,6.5,0.086188,0.996279,0.527785,0.33282],[-40.107964,-22.052931,14.784359,6.5,0.086188,0.996279,0.527785,0.202949],[-37.309158,-21.743656,14.24859,6.5,-0.301632,0.953424,0.527786,0.33282],[-37.309158,-21.743656,14.784359,6.5,-0.301632,0.953424,0.527786,0.202948],[-34.841759,-20.386875,14.24859,6.5,-0.643532,0.765419,0.527785,0.332821],[-34.841759,-20.386875,14.784359,6.5,-0.643532,0.765419,0.527785,0.202949],[-33.08139,-18.189135,14.24859,6.5,-0.887459,0.460887,0.527784,0.332821],[-33.08139,-18.189135,14.784359,6.5,-0.887459,0.460887,0.527784,0.202949],[-32.296066,-15.485028,14.24859,6.5,-0.996279,0.086188,0.527785,0.33282],[-32.296066,-15.485028,14.784359,6.5,-0.996279,0.086188,0.527785,0.202949],[18.265524,44.872688,2.729871,3.4,-0.978398,-0.206728,0.761922,0.652052],[18.265524,44.872688,3.648333,3.4,-0.978398,-0.206728,0.761922,0.26641],[18.265524,44.872688,6.709871,3.4,-0.978398,-0.206728,0.761922,0.652052],[18.265524,44.872688,7.628333,3.4,-0.978398,-0.206728,0.761922,0.26641],[18.265524,44.872688,10.689871,3.4,-0.978398,-0.206728,0.761922,0.652052],[18.265524,44.872688,11.608332,3.4,-0.978398,-0.206728,0.761922,0.266411],[19.944353,36.249931,2.813692,3.4,-0.978398,-0.206728,0.29818,0.593846],[19.844494,36.916035,2.813692,3.4,-0.978398,-0.206728,0.29818,0.593846],[19.894423,36.582981,3.828205,3.4,-0.978398,-0.206728,0.68236,0.281666],[19.944353,36.249931,6.793692,3.4,-0.978398,-0.206728,0.29818,0.593846],[19.844494,36.916035,6.793692,3.4,-0.978398,-0.206728,0.29818,0.593846],[19.894423,36.582981,7.808205,3.4,-0.978398,-0.206728,0.68236,0.281666],[19.944353,36.249931,10.773691,3.4,-0.978398,-0.206728,0.29818,0.593846],[19.844494,36.916035,10.773691,3.4,-0.978398,-0.206728,0.29818,0.593846],[19.894423,36.582981,11.788204,3.4,-0.978398,-0.206728,0.68236,0.281666],[16.452276,45.904636,2.729871,3.4,0.206728,-0.978399,0.761923,0.652051],[16.452276,45.904636,3.648333,3.4,0.206728,-0.978399,0.761923,0.26641],[13.118384,45.200211,2.729871,3.4,0.206728,-0.978399,0.761923,0.652051],[13.118384,45.200211,3.648333,3.4,0.206728,-0.978399,0.761923,0.26641],[9.784491,44.495789,2.729871,3.4,0.206728,-0.978399,0.761923,0.652051],[9.784491,44.495789,3.648333,3.4,0.206728,-0.978399,0.761923,0.26641],[6.450599,43.791363,2.729871,3.4,0.206728,-0.978399,0.761923,0.652052],[6.450599,43.791363,3.648333,3.4,0.206728,-0.978399,0.761923,0.26641],[3.116705,43.086937,2.729871,3.4,0.206728,-0.978399,0.761922,0.652052],[3.116705,43.086937,3.648333,3.4,0.206728,-0.978399,0.761922,0.26641],[-0.217188,42.382511,2.729871,3.4,0.206728,-0.978399,0.761923,0.652051],[-0.217188,42.382511,3.648333,3.4,0.206728,-0.978399,0.761923,0.26641],[-3.551079,41.678089,2.729871,3.4,0.206728,-0.978399,0.761922,0.652052],[-3.551079,41.678089,3.648333,3.4,0.206728,-0.978399,0.761922,0.26641],[-6.884972,40.973663,2.729871,3.4,0.206728,-0.978399,0.761923,0.652052],[-6.884972,40.973663,3.648333,3.4,0.206728,-0.978399,0.761923,0.26641],[16.452276,45.904636,6.709871,3.4,0.206728,-0.978399,0.761923,0.652051],[16.452276,45.904636,7.628333,3.4,0.206728,-0.978399,0.761923,0.26641],[13.118384,45.200211,6.709871,3.4,0.206728,-0.978399,0.761923,0.652051],[13.118384,45.200211,7.628333,3.4,0.206728,-0.978399,0.761923,0.26641],[9.784491,44.495789,6.709871,3.4,0.206728,-0.978399,0.761923,0.652051],[9.784491,44.495789,7.628333,3.4,0.206728,-0.978399,0.761923,0.26641],[6.450599,43.791363,6.709871,3.4,0.206728,-0.978399,0.761923,0.652052],[6.450599,43.791363,7.628333,3.4,0.206728,-0.978399,0.761923,0.26641],[3.116705,43.086937,6.709871,3.4,0.206728,-0.978399,0.761922,0.652052],[3.116705,43.086937,7.628333,3.4,0.206728,-0.978399,0.761922,0.26641],[-0.217188,42.382511,6.709871,3.4,0.206728,-0.978399,0.761923,0.652051],[-0.217188,42.382511,7.628333,3.4,0.206728,-0.978399,0.761923,0.26641],[-3.551079,41.678089,6.709871,3.4,0.206728,-0.978399,0.761922,0.652052],[-3.551079,41.678089,7.628333,3.4,0.206728,-0.978399,0.761922,0.26641],[-6.884972,40.973663,6.709871,3.4,0.206728,-0.978399,0.761923,0.65205],[-6.884972,40.973663,7.628333,3.4,0.206728,-0.978399,0.761923,0.26641],[16.452276,45.904636,10.689871,3.4,0.206728,-0.978399,0.761923,0.652051],[16.452276,45.904636,11.608332,3.4,0.206728,-0.978399,0.761923,0.26641],[13.118384,45.200211,10.689871,3.4,0.206728,-0.978399,0.761923,0.652051],[13.118384,45.200211,11.608332,3.4,0.206728,-0.978399,0.761923,0.26641],[9.784491,44.495789,10.689871,3.4,0.206728,-0.978399,0.761923,0.652051],[9.784491,44.495789,11.608332,3.4,0.206728,-0.978399,0.761923,0.26641],[6.450599,43.791363,10.689871,3.4,0.206728,-0.978399,0.761923,0.652051],[6.450599,43.791363,11.608332,3.4,0.206728,-0.978399,0.761923,0.26641],[3.116705,43.086937,10.689871,3.4,0.206728,-0.978399,0.761922,0.652052],[3.116705,43.086937,11.608332,3.4,0.206728,-0.978399,0.761922,0.26641],[-0.217188,42.382511,10.689871,3.4,0.206728,-0.978399,0.761923,0.652051],[-0.217188,42.382511,11.608332,3.4,0.206728,-0.978399,0.761923,0.26641],[-3.551079,41.678089,10.689871,3.4,0.206728,-0.978399,0.761922,0.652051],[-3.551079,41.678089,11.608332,3.4,0.206728,-0.978399,0.761922,0.26641],[-6.884972,40.973663,10.689871,3.4,0.206728,-0.978399,0.761923,0.652051],[-6.884972,40.973663,11.608332,3.4,0.206728,-0.978399,0.761923,0.26641],[-14.440557,29.244337,2.813692,3.4,-0.206728,0.978399,0.387475,0.593845],[-13.599722,29.381115,2.813692,3.4,-0.206728,0.978399,0.387474,0.593847],[-14.02014,29.312727,3.828205,3.4,-0.206728,0.978399,0.860949,0.281667],[-11.24546,29.919436,2.813692,3.4,-0.206728,0.978399,0.387475,0.593846],[-10.404623,30.056213,2.813692,3.4,-0.206728,0.978399,0.387474,0.593846],[-10.825042,29.987825,3.828205,3.4,-0.206728,0.978399,0.860949,0.281667],[-14.440557,29.244337,6.793692,3.4,-0.206728,0.978399,0.387475,0.593845],[-13.599722,29.381115,6.793692,3.4,-0.206728,0.978399,0.387474,0.593846],[-14.02014,29.312727,7.808205,3.4,-0.206728,0.978399,0.860949,0.281667],[-11.24546,29.919436,6.793692,3.4,-0.206728,0.978399,0.387475,0.593846],[-10.404623,30.056213,6.793692,3.4,-0.206728,0.978399,0.387474,0.593846],[-10.825042,29.987825,7.808205,3.4,-0.206728,0.978399,0.860949,0.281667],[-14.440557,29.244337,10.773691,3.4,-0.206728,0.978399,0.387475,0.593845],[-13.599722,29.381115,10.773691,3.4,-0.206728,0.978399,0.387474,0.593846],[-14.02014,29.312727,11.788204,3.4,-0.206728,0.978399,0.860949,0.281667],[-11.24546,29.919436,10.773691,3.4,-0.206728,0.978399,0.387475,0.593846],[-10.404623,30.056213,10.773691,3.4,-0.206728,0.978399,0.387474,0.593846],[-10.825042,29.987825,11.788204,3.4,-0.206728,0.978399,0.860949,0.281667],[5.000423,31.287464,6.709871,3.4,-0.206728,0.978399,1.071923,0.652051],[5.000423,31.287464,7.628333,3.4,-0.206728,0.978399,1.071923,0.26641],[8.444386,32.015144,6.709871,3.4,-0.206728,0.978399,1.071923,0.652051],[8.444386,32.015144,7.628333,3.4,-0.206728,0.978399,1.071923,0.26641],[5.000423,31.287464,10.689871,3.4,-0.206728,0.978399,1.071923,0.652051],[5.000423,31.287464,11.608333,3.4,-0.206728,0.978399,1.071923,0.26641],[8.444386,32.015144,10.689871,3.4,-0.206728,0.978399,1.071923,0.652051],[8.444386,32.015144,11.608333,3.4,-0.206728,0.978399,1.071923,0.26641],[-7.4387,28.802269,2.788179,3.4,-0.206728,0.978399,0.349205,0.619359],[-6.672749,28.923223,2.788179,3.4,-0.206728,0.978399,0.349205,0.619359],[-7.055725,28.862747,3.828205,3.4,-0.206728,0.978399,0.78441,0.281667],[-4.742836,29.371883,2.788179,3.4,-0.206728,0.978399,0.349205,0.619359],[-3.976885,29.49284,2.788179,3.4,-0.206728,0.978399,0.349205,0.619359],[-4.35986,29.432362,3.828205,3.4,-0.206728,0.978399,0.78441,0.281667],[-2.046972,29.941498,2.788179,3.4,-0.206728,0.978399,0.349205,0.619359],[-1.281021,30.062454,2.788179,3.4,-0.206728,0.978399,0.349205,0.619359],[-1.663996,30.001976,3.828205,3.4,-0.206728,0.978399,0.78441,0.281667],[-7.4387,28.802269,6.768179,3.4,-0.206728,0.978399,0.349205,0.619359],[-6.672749,28.923223,6.768179,3.4,-0.206728,0.978399,0.349205,0.619359],[-7.055725,28.862747,7.808205,3.4,-0.206728,0.978399,0.78441,0.281666],[-4.742836,29.371883,6.768179,3.4,-0.206728,0.978399,0.349205,0.619359],[-3.976885,29.49284,6.768179,3.4,-0.206728,0.978399,0.349205,0.619359],[-4.35986,29.432362,7.808205,3.4,-0.206728,0.978399,0.78441,0.281667],[-2.046972,29.941498,6.768179,3.4,-0.206728,0.978399,0.349205,0.619359],[-1.281021,30.062454,6.768179,3.4,-0.206728,0.978399,0.349205,0.619359],[-1.663996,30.001976,7.808205,3.4,-0.206728,0.978399,0.78441,0.281667],[-7.4387,28.802269,10.748178,3.4,-0.206728,0.978399,0.349205,0.619358],[-6.672749,28.923223,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-7.055725,28.862747,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-4.742836,29.371883,10.748178,3.4,-0.206728,0.978399,0.349205,0.619358],[-3.976885,29.49284,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-4.35986,29.432362,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-2.046972,29.941498,10.748178,3.4,-0.206728,0.978399,0.349205,0.619358],[-1.281021,30.062454,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-1.663996,30.001976,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-30.599249,23.90863,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-29.833298,24.029585,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-30.216272,23.969109,3.828205,3.4,-0.206728,0.978399,0.78441,0.281667],[-27.903385,24.478245,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-27.137434,24.599201,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-27.520409,24.538723,3.828205,3.4,-0.206728,0.978399,0.784411,0.281666],[-25.20752,25.047859,2.788179,3.4,-0.206728,0.978399,0.349206,0.619356],[-24.44157,25.168816,2.788179,3.4,-0.206728,0.978399,0.349206,0.619357],[-24.824545,25.108337,3.828205,3.4,-0.206728,0.978399,0.78441,0.281666],[-30.599249,23.90863,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-29.833298,24.029585,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-30.216272,23.969109,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-27.903385,24.478245,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-27.137434,24.599201,10.748178,3.4,-0.206728,0.978399,0.349205,0.61936],[-27.520409,24.538723,11.788204,3.4,-0.206728,0.978399,0.784411,0.281666],[-25.20752,25.047859,10.748178,3.4,-0.206728,0.978399,0.349206,0.619358],[-24.44157,25.168816,10.748178,3.4,-0.206728,0.978399,0.349206,0.619358],[-24.824545,25.108337,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-22.41181,25.638569,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-21.645859,25.759523,2.788179,3.4,-0.206728,0.978399,0.349206,0.619358],[-22.028833,25.699047,3.828205,3.4,-0.206728,0.978399,0.784411,0.281667],[-19.715946,26.208183,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-18.949995,26.32914,2.788179,3.4,-0.206728,0.978399,0.349205,0.61936],[-19.33297,26.268661,3.828205,3.4,-0.206728,0.978399,0.78441,0.281667],[-17.020081,26.777798,2.788179,3.4,-0.206728,0.978399,0.349205,0.619358],[-16.254131,26.898754,2.788179,3.4,-0.206728,0.978399,0.349205,0.619358],[-16.637106,26.838276,3.828205,3.4,-0.206728,0.978399,0.78441,0.281667],[-22.41181,25.638569,10.748178,3.4,-0.206728,0.978399,0.349205,0.61936],[-21.645859,25.759523,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-22.028833,25.699047,11.788204,3.4,-0.206728,0.978399,0.784411,0.281667],[-19.715946,26.208183,10.748178,3.4,-0.206728,0.978399,0.349205,0.619359],[-18.949995,26.32914,10.748178,3.4,-0.206728,0.978399,0.349205,0.619358],[-19.33297,26.268661,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-17.020081,26.777798,10.748178,3.4,-0.206728,0.978399,0.349206,0.619358],[-16.254131,26.898754,10.748178,3.4,-0.206728,0.978399,0.349205,0.619358],[-16.637106,26.838276,11.788204,3.4,-0.206728,0.978399,0.78441,0.281667],[-22.41181,25.638569,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-21.645859,25.759523,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-22.028833,25.699047,7.808205,3.4,-0.206728,0.978399,0.784411,0.281667],[-19.715946,26.208183,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-18.949995,26.32914,6.793692,3.4,-0.206728,0.978399,0.349205,0.593846],[-19.33297,26.268661,7.808205,3.4,-0.206728,0.978399,0.78441,0.281667],[-17.020081,26.777798,6.793692,3.4,-0.206728,0.978399,0.349206,0.593845],[-16.254131,26.898754,6.793692,3.4,-0.206728,0.978399,0.349205,0.593845],[-16.637106,26.838276,7.808205,3.4,-0.206728,0.978399,0.78441,0.281667],[-30.599249,23.90863,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-29.833298,24.029585,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-30.216272,23.969109,7.808205,3.4,-0.206728,0.978399,0.78441,0.281667],[-27.903385,24.478245,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-27.137434,24.599201,6.793692,3.4,-0.206728,0.978399,0.349205,0.593847],[-27.520409,24.538723,7.808205,3.4,-0.206728,0.978399,0.784411,0.281666],[-25.20752,25.047859,6.793692,3.4,-0.206728,0.978399,0.349206,0.593845],[-24.44157,25.168816,6.793692,3.4,-0.206728,0.978399,0.349206,0.593845],[-24.824545,25.108337,7.808205,3.4,-0.206728,0.978399,0.78441,0.281666],[1.634735,30.576321,2.729871,3.4,-0.206728,0.978399,0.876923,0.652051],[1.634735,30.576321,3.648333,3.4,-0.206728,0.978399,0.876923,0.26641],[1.634735,30.576321,6.709871,3.4,-0.206728,0.978399,0.876923,0.652051],[1.634735,30.576321,7.628333,3.4,-0.206728,0.978399,0.876923,0.26641],[1.634735,30.576321,10.689871,3.4,-0.206728,0.978399,0.876923,0.652051],[1.634735,30.576321,11.608332,3.4,-0.206728,0.978399,0.876923,0.26641],[-37.421768,24.388592,2.788179,3.4,-0.206728,0.978399,0.374718,0.619359],[-36.605892,24.520098,2.788179,3.4,-0.206728,0.978399,0.374719,0.619357],[-37.013832,24.454346,3.828205,3.4,-0.206728,0.978399,0.835434,0.281667],[-34.276592,25.053143,2.788179,3.4,-0.206728,0.978399,0.374718,0.619359],[-33.46072,25.184647,2.788179,3.4,-0.206728,0.978399,0.374717,0.61936],[-33.868656,25.118895,3.828205,3.4,-0.206728,0.978399,0.835436,0.281667],[-37.421768,24.388592,6.793692,3.4,-0.206728,0.978399,0.374718,0.593846],[-36.605892,24.520098,6.793692,3.4,-0.206728,0.978399,0.374719,0.593844],[-37.013832,24.454346,7.808205,3.4,-0.206728,0.978399,0.835434,0.281667],[-34.276592,25.053143,6.793692,3.4,-0.206728,0.978399,0.374718,0.593846],[-33.46072,25.184647,6.793692,3.4,-0.206728,0.978399,0.374717,0.593847],[-33.868656,25.118895,7.808205,3.4,-0.206728,0.978399,0.835436,0.281667],[-37.421768,24.388592,10.773691,3.4,-0.206728,0.978399,0.374718,0.593846],[-36.605892,24.520098,10.773691,3.4,-0.206728,0.978399,0.374719,0.593844],[-37.013832,24.454346,11.788204,3.4,-0.206728,0.978399,0.835434,0.281668],[-34.276592,25.053143,10.773691,3.4,-0.206728,0.978399,0.374718,0.593846],[-33.46072,25.184647,10.773691,3.4,-0.206728,0.978399,0.374717,0.593847],[-33.868656,25.118895,11.788204,3.4,-0.206728,0.978399,0.835436,0.281667],[-45.272316,20.808327,2.788179,3.4,-0.206728,0.978399,0.29818,0.619359],[-44.606213,20.908186,2.788179,3.4,-0.206728,0.978399,0.29818,0.619359],[-44.939266,20.858257,3.828205,3.4,-0.206728,0.978399,0.68236,0.281666],[-42.726223,21.346296,2.788179,3.4,-0.206728,0.978399,0.29818,0.619358],[-42.06012,21.446156,2.788179,3.4,-0.206728,0.978399,0.29818,0.619358],[-42.393169,21.396225,3.828205,3.4,-0.206728,0.978399,0.68236,0.281666],[-40.18013,21.884266,2.788179,3.4,-0.206728,0.978399,0.29818,0.619359],[-39.514027,21.984125,2.788179,3.4,-0.206728,0.978399,0.29818,0.619359],[-39.847076,21.934195,3.828205,3.4,-0.206728,0.978399,0.682358,0.281667],[-45.272316,20.808327,6.793692,3.4,-0.206728,0.978399,0.29818,0.593846],[-44.606213,20.908186,6.793692,3.4,-0.206728,0.978399,0.29818,0.593846],[-44.939266,20.858257,7.808205,3.4,-0.206728,0.978399,0.68236,0.281666],[-42.726223,21.346296,6.793692,3.4,-0.206728,0.978399,0.29818,0.593846],[-42.06012,21.446156,6.793692,3.4,-0.206728,0.978399,0.29818,0.593846],[-42.393169,21.396225,7.808205,3.4,-0.206728,0.978399,0.68236,0.281666],[-40.18013,21.884266,6.793692,3.4,-0.206728,0.978399,0.29818,0.593846],[-39.514027,21.984125,6.793692,3.4,-0.206728,0.978399,0.29818,0.593846],[-39.847076,21.934195,7.808205,3.4,-0.206728,0.978399,0.682358,0.281667],[-45.272316,20.808327,10.773691,3.4,-0.206728,0.978399,0.29818,0.593846],[-44.606213,20.908186,10.773691,3.4,-0.206728,0.978399,0.29818,0.593846],[-44.939266,20.858257,11.788204,3.4,-0.206728,0.978399,0.68236,0.281666],[-42.726223,21.346296,10.773691,3.4,-0.206728,0.978399,0.29818,0.593846],[-42.06012,21.446156,10.773691,3.4,-0.206728,0.978399,0.29818,0.593846],[-42.393169,21.396225,11.788204,3.4,-0.206728,0.978399,0.68236,0.281666],[-40.18013,21.884266,10.773691,3.4,-0.206728,0.978399,0.29818,0.593846],[-39.514027,21.984125,10.773691,3.4,-0.206728,0.978399,0.29818,0.593846],[-39.847076,21.934195,11.788204,3.4,-0.206728,0.978399,0.682358,0.281667],[12.221004,32.813118,10.689871,3.4,-0.206728,0.978399,0.761922,0.652052],[12.221004,32.813118,11.608333,3.4,-0.206728,0.978399,0.761922,0.26641],[-55.259312,21.292189,6.768179,3.4,-0.206728,0.978399,0.298178,0.619363],[-54.593208,21.392048,6.768179,3.4,-0.206728,0.978399,0.29818,0.619359],[-54.926262,21.342119,7.808205,3.4,-0.206728,0.978399,0.68236,0.281666],[-52.56345,21.861803,6.768179,3.4,-0.206728,0.978399,0.29818,0.619358],[-51.897346,21.961662,6.768179,3.4,-0.206728,0.978399,0.29818,0.619358],[-52.230396,21.911734,7.808205,3.4,-0.206728,0.978399,0.682358,0.281667],[-49.867584,22.431417,6.768179,3.4,-0.206728,0.978399,0.29818,0.619359],[-49.201481,22.531277,6.768179,3.4,-0.206728,0.978399,0.29818,0.619359],[-49.534531,22.481348,7.808205,3.4,-0.206728,0.978399,0.68236,0.281666],[-55.259312,21.292189,10.748179,3.4,-0.206728,0.978399,0.298178,0.619363],[-54.593208,21.392048,10.748179,3.4,-0.206728,0.978399,0.29818,0.619359],[-54.926262,21.342119,11.788204,3.4,-0.206728,0.978399,0.68236,0.281666],[-52.56345,21.861803,10.748179,3.4,-0.206728,0.978399,0.29818,0.619358],[-51.897346,21.961662,10.748179,3.4,-0.206728,0.978399,0.29818,0.619358],[-52.230396,21.911734,11.788204,3.4,-0.206728,0.978399,0.682358,0.281667],[-49.867584,22.431417,10.748179,3.4,-0.206728,0.978399,0.29818,0.619358],[-49.201481,22.531277,10.748179,3.4,-0.206728,0.978399,0.29818,0.619358],[-49.534531,22.481348,11.788204,3.4,-0.206728,0.978399,0.68236,0.281666],[-53.007568,2.940675,2.78818,3.4,-0.978398,-0.206728,0.374718,0.619359],[-52.941818,2.532738,3.828205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-53.703766,6.23562,2.78818,3.4,-0.978398,-0.206728,0.374717,0.619359],[-53.638012,5.827683,3.828205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-54.399963,9.530565,2.78818,3.4,-0.978398,-0.206728,0.374718,0.619358],[-54.334209,9.122627,3.828205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.096157,12.82551,2.78818,3.4,-0.978398,-0.206728,0.374718,0.619359],[-55.030407,12.417572,3.828205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.792355,16.120455,2.78818,3.4,-0.978398,-0.206728,0.374717,0.61936],[-55.726601,15.712517,3.828205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-53.007568,2.940675,6.76818,3.4,-0.978398,-0.206728,0.374718,0.619359],[-52.941818,2.532738,7.808205,3.4,-0.978398,-0.206728,0.835436,0.281666],[-53.703766,6.23562,6.76818,3.4,-0.978398,-0.206728,0.374717,0.61936],[-53.638012,5.827683,7.808205,3.4,-0.978398,-0.206728,0.835436,0.281666],[-54.399963,9.530565,6.76818,3.4,-0.978398,-0.206728,0.374718,0.619359],[-54.334209,9.122627,7.808205,3.4,-0.978398,-0.206728,0.835436,0.281666],[-55.096157,12.82551,6.76818,3.4,-0.978398,-0.206728,0.374718,0.619359],[-55.030407,12.417572,7.808205,3.4,-0.978398,-0.206728,0.835436,0.281666],[-55.792355,16.120455,6.76818,3.4,-0.978398,-0.206728,0.374717,0.61936],[-55.726601,15.712517,7.808205,3.4,-0.978398,-0.206728,0.835436,0.281666],[-53.007568,2.940675,10.748179,3.4,-0.978398,-0.206728,0.374718,0.619359],[-52.941818,2.532738,11.788205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-53.703766,6.23562,10.748179,3.4,-0.978398,-0.206728,0.374717,0.619359],[-53.638012,5.827683,11.788205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-54.399963,9.530565,10.748179,3.4,-0.978398,-0.206728,0.374718,0.619359],[-54.334209,9.122627,11.788205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.096157,12.82551,10.748179,3.4,-0.978398,-0.206728,0.374718,0.619359],[-55.030407,12.417572,11.788205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.792355,16.120455,10.748179,3.4,-0.978398,-0.206728,0.374717,0.61936],[-55.726601,15.712517,11.788205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-53.007568,2.940675,14.753692,3.4,-0.978398,-0.206728,0.374718,0.593846],[-52.941818,2.532738,15.768205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-53.703766,6.23562,14.753692,3.4,-0.978398,-0.206728,0.374717,0.593846],[-53.638012,5.827683,15.768205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-54.399963,9.530565,14.753692,3.4,-0.978398,-0.206728,0.374718,0.593845],[-54.334209,9.122627,15.768205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.096157,12.82551,14.753692,3.4,-0.978398,-0.206728,0.374718,0.593846],[-55.030407,12.417572,15.768205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.792355,16.120455,14.753692,3.4,-0.978398,-0.206728,0.374717,0.593847],[-55.726601,15.712517,15.768205,3.4,-0.978398,-0.206728,0.835436,0.281667],[-55.259312,21.292189,14.753692,3.4,-0.206728,0.978399,0.298178,0.59385],[-54.593208,21.392048,14.753692,3.4,-0.206728,0.978399,0.29818,0.593846],[-54.926262,21.342119,15.768205,3.4,-0.206728,0.978399,0.68236,0.281666],[-52.56345,21.861803,14.753692,3.4,-0.206728,0.978399,0.29818,0.593845],[-51.897346,21.961662,14.753692,3.4,-0.206728,0.978399,0.29818,0.593845],[-52.230396,21.911734,15.768205,3.4,-0.206728,0.978399,0.682358,0.281667],[-49.867584,22.431417,14.753692,3.4,-0.206728,0.978399,0.29818,0.593846],[-49.201481,22.531277,14.753692,3.4,-0.206728,0.978399,0.29818,0.593846],[-49.534531,22.481348,15.768205,3.4,-0.206728,0.978399,0.68236,0.281666],[-49.188869,29.912325,14.542308,3.4,-0.978398,-0.206728,0.597949,0.677564],[-49.188869,29.912325,15.486282,3.4,-0.978398,-0.206728,0.597949,0.26641],[-160.684738,46.450062,3.315005,3.8,-0.881635,0.471933,0.655359,0.234585],[-160.816086,46.162308,2.344005,3.8,-0.881635,0.471933,0.291677,0.60742],[-160.553391,46.737816,2.344005,3.8,-0.881635,0.471933,0.291681,0.607412],[-159.245346,49.13905,3.315005,3.8,-0.881635,0.471933,0.553308,0.234585],[-159.352615,48.896282,2.344005,3.8,-0.881635,0.471933,0.240654,0.607417],[-159.138077,49.381817,2.344005,3.8,-0.881635,0.471933,0.24065,0.607423],[-156.522293,54.226082,3.315005,3.8,-0.881635,0.471933,0.553305,0.234585],[-156.629562,53.983315,2.344005,3.8,-0.881635,0.471933,0.240656,0.607412],[-156.415024,54.468845,2.344005,3.8,-0.881635,0.471933,0.24066,0.607398],[-168.587036,31.687511,3.316449,3.8,-0.881635,0.471933,0.503528,0.23314],[-168.082504,32.630024,3.316449,3.8,-0.881635,0.471933,0.503529,0.23314],[-168.709259,31.459167,2.344449,3.8,-0.881635,0.471933,0.244527,0.666855],[-168.334763,32.158768,2.344449,3.8,-0.881635,0.471933,0.487001,0.666857],[-167.960281,32.858368,2.344449,3.8,-0.881635,0.471933,0.244527,0.666855],[-165.427658,37.589638,3.315005,3.8,-0.881635,0.471933,0.655363,0.234584],[-165.559006,37.301884,2.344005,3.8,-0.881635,0.471933,0.291681,0.60741],[-165.29631,37.877388,2.344005,3.8,-0.881635,0.471933,0.291681,0.60741],[-164.181763,39.917152,3.315005,3.8,-0.881635,0.471933,0.655354,0.234587],[-164.31311,39.629398,2.344005,3.8,-0.881635,0.471933,0.291677,0.60742],[-164.050415,40.204903,2.344005,3.8,-0.881635,0.471933,0.291677,0.607418],[-162.931137,42.253483,3.315005,3.8,-0.881635,0.471933,0.655359,0.234585],[-163.062485,41.965729,2.344005,3.8,-0.881635,0.471933,0.291676,0.607424],[-162.799789,42.541233,2.344005,3.8,-0.881635,0.471933,0.291683,0.607406],[-163.736984,57.140194,2.460513,3.8,0.881634,-0.471933,0.240658,0.213663],[-163.951523,56.654659,2.460513,3.8,0.881634,-0.471933,0.24065,0.21367],[-165.384033,54.06329,2.460513,3.8,0.881635,-0.471933,0.240652,0.213668],[-165.598572,53.577755,2.460513,3.8,0.881635,-0.471933,0.24066,0.213662],[-167.031082,50.986385,2.460513,3.8,0.881634,-0.471933,0.240652,0.213669],[-167.245605,50.500851,2.460513,3.8,0.881634,-0.471933,0.240652,0.213668],[-168.678116,47.909481,2.460513,3.8,0.881634,-0.471933,0.240656,0.213665],[-168.892654,47.423946,2.460513,3.8,0.881634,-0.471933,0.240656,0.213665],[-170.325165,44.832577,2.460513,3.8,0.881634,-0.471933,0.240656,0.213665],[-170.539703,44.347042,2.460513,3.8,0.881634,-0.471933,0.240654,0.213667],[-171.972214,41.755672,2.460513,3.8,0.881634,-0.471933,0.240658,0.213663],[-172.186752,41.270138,2.460513,3.8,0.881634,-0.471933,0.240656,0.213665],[-173.619263,38.678768,2.460513,3.8,0.881634,-0.471933,0.240652,0.213668],[-173.833786,38.193233,2.460513,3.8,0.881634,-0.471933,0.240654,0.213667],[-178.134888,26.418297,2.891875,3.8,0.471932,0.881635,0.655354,0.198486],[-178.422653,26.549643,2.048439,3.8,0.471932,0.881635,0.29167,0.515969],[-177.847137,26.286949,2.048439,3.8,0.471932,0.881635,0.291678,0.515954],[-177.63681,31.131063,2.891875,3.8,0.881634,-0.471933,0.527795,0.198485],[-177.535553,31.362585,2.048439,3.8,0.881634,-0.471933,0.2279,0.515948],[-177.738052,30.899544,2.048439,3.8,0.881634,-0.471933,0.227899,0.51595],[-176.062439,34.072197,2.891875,3.8,0.881635,-0.471933,0.553309,0.198484],[-175.95517,34.314964,2.048439,3.8,0.881634,-0.471933,0.240652,0.515956],[-176.169708,33.82943,2.048439,3.8,0.881634,-0.471933,0.240656,0.515946],[66.134964,-165.659866,3.514,4.5,-0.466958,-0.88428,0.646,0.25],[66.414642,-165.796249,2.5095,4.5,-0.466958,-0.88428,0.287001,0.628498],[65.84594,-165.541183,2.5095,4.5,-0.466958,-0.88428,0.286999,0.628503],[69.559776,-167.468399,3.514,4.5,-0.466958,-0.88428,0.698002,0.249999],[68.281105,-166.793182,3.514,4.5,-0.466958,-0.88428,0.698,0.25],[69.86245,-167.616928,2.5095,4.5,-0.466958,-0.88428,0.312998,0.628504],[69.247765,-167.33757,2.5095,4.5,-0.466958,-0.88428,0.313,0.628501],[68.583778,-166.941696,2.5095,4.5,-0.466958,-0.88428,0.312998,0.628504],[67.969093,-166.662338,2.5095,4.5,-0.466958,-0.88428,0.313,0.6285],[73.008469,-169.289536,3.514,4.5,-0.466958,-0.88428,0.698006,0.249998],[71.729797,-168.614319,3.514,4.5,-0.466958,-0.88428,0.697998,0.250001],[73.311134,-169.438049,2.5095,4.5,-0.466958,-0.88428,0.313,0.6285],[72.696457,-169.158691,2.5095,4.5,-0.466958,-0.88428,0.313,0.6285],[72.032471,-168.762833,2.5095,4.5,-0.466958,-0.88428,0.313,0.6285],[71.417786,-168.483475,2.5095,4.5,-0.466958,-0.88428,0.313,0.628501],[58.575169,-189.685516,7.614,5.0,0.884279,-0.466958,0.535497,0.250002],[58.051708,-190.676788,7.614,5.0,0.884279,-0.466958,0.535504,0.249998],[58.554886,-189.702515,6.6345,5.0,0.88428,-0.466958,0.512001,0.603498],[58.08968,-190.669144,6.6345,5.0,0.88428,-0.466958,0.511993,0.603508],[56.819176,-193.010849,7.614,5.0,0.88428,-0.466958,0.646003,0.249999],[56.955555,-192.731171,6.6345,5.0,0.88428,-0.466958,0.287,0.603501],[56.700478,-193.299866,6.6345,5.0,0.88428,-0.466958,0.286998,0.603505],[53.298546,-199.677872,7.614,5.0,0.884279,-0.466958,0.535505,0.249998],[52.775085,-200.669159,7.614,5.0,0.884279,-0.466958,0.535497,0.250002],[52.665775,-200.908279,6.6345,5.0,0.88428,-0.466958,0.219999,0.609502],[53.299713,-199.675659,6.634501,5.0,0.88428,-0.466958,0.533,0.6625],[52.915405,-200.403427,6.634501,5.0,0.88428,-0.466958,0.229999,0.662503],[54.531082,-197.343826,7.614,5.0,0.88428,-0.466958,0.646003,0.249999],[54.386513,-197.649704,6.6345,5.0,0.88428,-0.466958,0.254996,0.609509],[54.688911,-197.044937,6.634501,5.0,0.884279,-0.466958,0.307997,0.662507],[55.936859,-194.681702,7.614,5.0,0.88428,-0.466958,0.535497,0.250002],[55.413399,-195.672974,7.614,5.0,0.88428,-0.466958,0.535489,0.250005],[55.313423,-195.894409,6.6345,5.0,0.88428,-0.466958,0.24,0.6095],[56.063358,-194.474258,6.6345,5.0,0.88428,-0.466958,0.24,0.6095],[55.675129,-195.177338,6.634501,5.0,0.88428,-0.466958,0.450006,0.662492],[37.411995,-213.058426,7.614,3.8,0.88428,-0.466958,0.646003,0.249999],[37.548374,-212.778748,6.6345,3.8,0.88428,-0.466958,0.28699,0.60352],[37.293297,-213.347443,6.6345,3.8,0.88428,-0.466958,0.286999,0.603502],[36.291294,-215.180695,7.614,3.8,0.88428,-0.466958,0.646002,0.249999],[36.427673,-214.901016,6.6345,3.8,0.88428,-0.466958,0.286991,0.603517],[36.1726,-215.469711,6.6345,3.8,0.88428,-0.466958,0.287,0.6035],[36.56881,-220.128891,7.614,3.8,0.466958,0.88428,0.646,0.25],[36.289131,-219.992508,6.6345,3.8,0.466958,0.88428,0.286999,0.603502],[36.85783,-220.247589,6.6345,3.8,0.466958,0.88428,0.286997,0.603506],[38.681797,-221.24469,7.614,3.8,0.466958,0.88428,0.675499,0.25],[39.920673,-221.898895,7.614,3.8,0.466958,0.88428,0.675501,0.25],[38.389072,-221.10141,6.6345,3.8,0.466958,0.88428,0.301748,0.603503],[38.98386,-221.37027,6.6345,3.8,0.466958,0.88428,0.301748,0.603503],[39.627949,-221.755615,6.6345,3.8,0.466958,0.88428,0.301748,0.603503],[40.222736,-222.024475,6.6345,3.8,0.466958,0.88428,0.30175,0.603499],[42.033215,-223.01445,7.614,3.8,0.466958,0.88428,0.675501,0.25],[43.272091,-223.668655,7.614,3.8,0.466958,0.88428,0.675503,0.249999],[41.740494,-222.871185,6.6345,3.8,0.466958,0.88428,0.30175,0.603499],[42.335278,-223.14003,6.6345,3.8,0.466958,0.88428,0.30175,0.6035],[42.979366,-223.525391,6.6345,3.8,0.466958,0.88428,0.30175,0.6035],[43.574154,-223.79425,6.6345,3.8,0.466958,0.88428,0.30175,0.603499],[71.763016,-215.298645,7.614,4.5,-0.88428,0.466958,0.535505,0.249998],[72.286476,-214.307373,7.614,4.5,-0.88428,0.466958,0.535488,0.250006],[71.783302,-215.281647,6.6345,4.5,-0.88428,0.466958,0.512003,0.603496],[72.248512,-214.315033,6.6345,4.5,-0.88428,0.466958,0.512001,0.603499],[70.007492,-218.623093,7.614,4.5,-0.88428,0.466958,0.645994,0.250002],[69.871109,-218.902771,6.6345,4.5,-0.88428,0.466958,0.287008,0.603482],[70.126183,-218.334076,6.6345,4.5,-0.88428,0.466958,0.286997,0.603506],[63.432457,-217.204697,7.614,4.5,0.466958,0.88428,0.5355,0.25],[64.423737,-217.728149,7.614,4.5,0.466958,0.88428,0.535505,0.249998],[63.449451,-217.224976,6.6345,4.5,0.466958,0.88428,0.511999,0.603501],[64.416077,-217.690186,6.6345,4.5,0.466958,0.88428,0.511997,0.603503],[61.202438,-218.70047,7.614,4.5,-0.88428,0.466958,0.646003,0.249999],[61.066063,-218.980148,6.6345,4.5,-0.88428,0.466958,0.287006,0.603485],[61.321136,-218.411438,6.6345,4.5,-0.88428,0.466958,0.287007,0.603483],[59.66148,-221.618591,7.614,4.5,-0.88428,0.466958,0.646003,0.249999],[59.525097,-221.89827,6.6345,4.5,-0.88428,0.466958,0.28699,0.603519],[59.780174,-221.329559,6.6345,4.5,-0.88428,0.466958,0.287,0.6035],[55.997124,-222.076462,7.614,4.5,0.466958,0.884279,0.675501,0.25],[57.236,-222.730667,7.614,4.5,0.466958,0.884279,0.675501,0.25],[55.704399,-221.933197,6.6345,4.5,0.466958,0.88428,0.301748,0.603503],[56.299187,-222.202042,6.6345,4.5,0.466958,0.88428,0.301754,0.603492],[56.943275,-222.587402,6.6345,4.5,0.466958,0.88428,0.301748,0.603503],[57.538063,-222.856262,6.6345,4.5,0.466958,0.88428,0.301748,0.603503],[119.716301,142.610641,2.806397,3.5,-0.469934,-0.882702,0.348,0.700603],[119.716301,142.610641,4.127,3.5,-0.469934,-0.882702,0.348,0.534001],[119.716301,142.610641,5.538,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,7.062,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,8.658,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,10.182,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,11.778,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,13.302,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,14.898,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,16.422001,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,18.018,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,19.542,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,21.138,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,22.662001,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,24.257999,3.5,-0.469934,-0.882702,0.348,0.719001],[119.716301,142.610641,25.649502,3.5,-0.469934,-0.882702,0.348,0.586501],[118.066086,142.107056,2.806397,3.5,0.882701,-0.469934,0.347996,0.700611],[118.066086,142.107056,4.127,3.5,0.882701,-0.469934,0.347996,0.534006],[118.066086,142.107056,5.538,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,7.062,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,8.658,3.5,0.882701,-0.469934,0.347996,0.719008],[118.066086,142.107056,10.182,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,11.778,3.5,0.882701,-0.469934,0.347996,0.719008],[118.066086,142.107056,13.302,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,14.898,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,16.422001,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,18.018,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,19.542,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,21.138,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,22.661999,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,24.257999,3.5,0.882701,-0.469934,0.347996,0.719009],[118.066086,142.107056,25.6495,3.5,0.882701,-0.469934,0.347996,0.586507],[160.575409,120.812683,8.98,3.5,-0.469934,-0.882702,0.509998,8.560029],[86.435593,80.097702,2.806397,3.5,0.469934,0.882702,0.348003,0.700596],[86.435593,80.097702,4.127,3.5,0.469934,0.882702,0.348001,0.533998],[86.435593,80.097702,5.538,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,7.062,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,8.658,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,10.182,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,11.778,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,13.302,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,14.898,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,16.422001,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,18.018,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,19.542,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,21.138,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,22.661999,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,24.257999,3.5,0.469934,0.882702,0.348001,0.718997],[86.435593,80.097702,25.6495,3.5,0.469934,0.882702,0.348001,0.586498],[85.932014,81.747917,2.806397,3.5,0.882702,-0.469934,0.348,0.700603],[85.932014,81.747917,4.127,3.5,0.882702,-0.469934,0.348,0.534001],[85.932014,81.747917,5.538,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,7.062,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,8.658,3.5,0.882702,-0.469934,0.348,0.719],[85.932014,81.747917,10.182,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,11.778,3.5,0.882702,-0.469934,0.348,0.719],[85.932014,81.747917,13.302,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,14.898,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,16.422001,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,18.018,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,19.542,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,21.138,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,22.662001,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,24.257999,3.5,0.882702,-0.469934,0.348,0.719001],[85.932014,81.747917,25.649502,3.5,0.882702,-0.469934,0.348,0.586501],[127.313492,58.335064,2.095859,3.5,0.469934,0.882702,0.510001,0.222141],[127.313492,58.335064,4.02025,3.5,0.469934,0.882702,0.510001,1.512247],[127.313492,58.335064,7.637,3.5,0.469934,0.882702,0.510001,1.914495],[127.313492,58.335064,11.656,3.5,0.469934,0.882702,0.510001,1.914495],[127.313492,58.335064,15.65025,3.5,0.469934,0.882702,0.510001,1.889744],[128.772446,58.968792,2.095859,3.5,-0.882702,0.469934,0.435001,0.22214],[128.772446,58.968792,4.02025,3.5,-0.882702,0.469934,0.435001,1.512245],[128.772446,58.968792,7.637,3.5,-0.882702,0.469934,0.435001,1.914494],[128.772446,58.968792,11.656,3.5,-0.882702,0.469934,0.435001,1.914494],[128.772446,58.968792,15.65025,3.5,-0.882702,0.469934,0.435001,1.889745],[166.132492,120.911865,7.78,5.0,-0.469934,-0.882702,0.554625,0.471001],[167.150467,120.369911,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[168.181671,119.820915,7.78,5.0,-0.469934,-0.882702,0.539616,0.471007],[169.186417,119.286011,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[171.337769,118.140663,7.78,5.0,-0.469934,-0.882702,0.554625,0.470999],[172.355743,117.598717,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[173.386963,117.049713,7.78,5.0,-0.469934,-0.882702,0.539625,0.471001],[174.391708,116.514809,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[176.54306,115.369469,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[177.56105,114.827507,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[178.592255,114.278511,7.78,5.0,-0.469934,-0.882702,0.539618,0.471007],[179.597,113.743614,7.78,5.0,-0.469934,-0.882702,0.554617,0.471007],[181.748367,112.598259,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[182.766327,112.056313,7.78,5.0,-0.469934,-0.882702,0.554626,0.470996],[183.797546,111.507317,7.78,5.0,-0.469934,-0.882702,0.539633,0.470994],[184.802292,110.972404,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[186.953644,109.827065,7.78,5.0,-0.469934,-0.882702,0.554626,0.471003],[187.971634,109.28511,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[189.002838,108.736107,7.78,5.0,-0.469934,-0.882702,0.539619,0.471005],[190.007584,108.20121,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[192.158951,107.055862,7.78,5.0,-0.469934,-0.882702,0.55463,0.470996],[193.176926,106.513908,7.78,5.0,-0.469934,-0.882702,0.554625,0.471001],[194.20813,105.964912,7.78,5.0,-0.469934,-0.882702,0.539625,0.471001],[195.212875,105.430016,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[197.364227,104.28466,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[198.382202,103.742714,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[199.413422,103.19371,7.78,5.0,-0.469934,-0.882702,0.539625,0.471004],[200.418152,102.658813,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[202.569519,101.513466,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[203.587509,100.971512,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[204.618713,100.422508,7.78,5.0,-0.469934,-0.882702,0.539625,0.470997],[205.623444,99.887611,7.78,5.0,-0.469934,-0.882702,0.554632,0.470994],[207.774826,98.742256,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[208.792786,98.20031,7.78,5.0,-0.469934,-0.882702,0.554626,0.471003],[209.824005,97.651314,7.78,5.0,-0.469934,-0.882702,0.539625,0.471001],[210.828751,97.116409,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[212.980103,95.971062,7.78,5.0,-0.469934,-0.882702,0.554625,0.471001],[213.998077,95.429115,7.78,5.0,-0.469934,-0.882702,0.554628,0.471001],[215.029297,94.880119,7.78,5.0,-0.469934,-0.882702,0.539633,0.470994],[216.034042,94.345207,7.78,5.0,-0.469934,-0.882702,0.554634,0.470993],[157.87886,92.860092,7.795644,4.0,0.469934,0.882702,0.554626,0.455353],[158.896851,92.318138,7.795644,4.0,0.469934,0.882702,0.554626,0.455355],[159.928055,91.769142,7.795644,4.0,0.469934,0.882702,0.539619,0.455363],[160.9328,91.234238,7.795644,4.0,0.469934,0.882702,0.554625,0.455358],[163.084167,90.08889,7.795644,4.0,0.469934,0.882702,0.554626,0.455355],[164.102142,89.546936,7.795644,4.0,0.469934,0.882702,0.554626,0.455359],[165.133347,88.99794,7.795644,4.0,0.469934,0.882702,0.539625,0.455353],[166.138092,88.463036,7.795644,4.0,0.469934,0.882702,0.554617,0.455363],[168.289459,87.317688,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[169.307419,86.775742,7.795644,4.0,0.469934,0.882702,0.554626,0.455352],[170.338638,86.226738,7.795644,4.0,0.469934,0.882702,0.539625,0.45536],[171.343384,85.691833,7.795644,4.0,0.469934,0.882702,0.554628,0.455354],[173.494736,84.546494,7.795644,4.0,0.469934,0.882702,0.554628,0.455357],[174.512726,84.004539,7.795644,4.0,0.469934,0.882702,0.554625,0.455357],[175.54393,83.455536,7.795644,4.0,0.469934,0.882702,0.539627,0.455355],[176.548676,82.920639,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[178.700043,81.775291,7.795644,4.0,0.469934,0.882702,0.554628,0.455354],[179.718018,81.233337,7.795644,4.0,0.469934,0.882702,0.554625,0.455357],[180.749222,80.684341,7.795644,4.0,0.469934,0.882702,0.539619,0.455358],[181.753967,80.149437,7.795644,4.0,0.469934,0.882702,0.554625,0.45536],[183.905319,79.004089,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[184.923294,78.462143,7.795644,4.0,0.469934,0.882702,0.554628,0.455354],[185.954514,77.913139,7.795644,4.0,0.469934,0.882702,0.539631,0.455355],[186.959244,77.378242,7.795644,4.0,0.469934,0.882702,0.554634,0.455345],[189.110611,76.232887,7.795644,4.0,0.469934,0.882702,0.554628,0.455357],[190.128601,75.690941,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[191.159805,75.141937,7.795644,4.0,0.469934,0.882702,0.539618,0.455363],[192.164536,74.60704,7.795644,4.0,0.469934,0.882702,0.554626,0.455355],[143.871857,65.323471,3.872,5.5,0.469934,0.882702,0.711998,0.339001],[145.27359,64.577217,3.872,5.5,0.469934,0.882702,0.815999,0.339],[146.675323,63.830959,3.872,5.5,0.469934,0.882702,0.712,0.339],[138.107422,68.376488,2.004,5.5,0.469934,0.882702,0.605,0.37],[139.136642,67.828545,2.004,5.5,0.469934,0.882702,0.488997,0.370002],[140.054657,67.339813,2.004,5.5,0.469934,0.882702,0.479001,0.369999],[140.932938,66.872231,2.004,5.5,0.469934,0.882702,0.444004,0.369997],[141.77681,66.422974,2.004,5.5,0.469934,0.882702,0.440001,0.37],[138.107422,68.376488,3.331,5.5,0.469934,0.882702,0.605,0.884999],[139.136642,67.828545,3.331,5.5,0.469934,0.882702,0.488997,0.885005],[140.054657,67.339813,3.331,5.5,0.469934,0.882702,0.479001,0.884998],[140.932938,66.872231,3.331,5.5,0.469934,0.882702,0.444004,0.884992],[141.77681,66.422974,3.331,5.5,0.469934,0.882702,0.440001,0.884999],[148.708664,62.732586,3.331,5.5,0.469934,0.882702,0.394993,0.885016],[149.521622,62.299774,3.331,5.5,0.469934,0.882702,0.453998,0.885004],[150.408737,61.827492,3.331,5.5,0.469934,0.882702,0.478996,0.885007],[151.326752,61.33876,3.331,5.5,0.469934,0.882702,0.488995,0.88501],[152.28096,60.830761,3.331,5.5,0.469934,0.882702,0.520001,0.884997],[154.163757,59.828392,2.974,5.5,0.469934,0.882702,0.254999,0.660002],[154.880508,59.446808,2.974,5.5,0.469934,0.882702,0.485005,0.659993],[154.623642,59.583557,3.971,5.5,0.469934,0.882702,0.776,0.265],[156.838348,58.404495,2.974,5.5,0.469934,0.882702,0.254998,0.660003],[157.555099,58.022907,2.974,5.5,0.469934,0.882702,0.484997,0.660005],[157.298233,58.15966,3.971,5.5,0.469934,0.882702,0.775999,0.265],[144.141968,65.179672,2.427,5.5,0.469934,0.882702,0.369002,0.997994],[147.068115,63.621838,2.425,5.5,0.469934,0.882702,0.266994,1.055026],[32.217899,-132.226273,2.888999,3.6,0.883281,-0.468844,0.231366,0.690008],[32.217899,-132.226273,3.934,3.6,0.883281,-0.468844,0.231366,0.295004],[31.84771,-132.923706,2.888999,3.6,0.883281,-0.468844,0.499423,0.690009],[31.84771,-132.923706,3.934,3.6,0.883281,-0.468844,0.499423,0.295004],[31.477516,-133.621124,2.888999,3.6,0.883281,-0.468844,0.231374,0.689986],[31.477516,-133.621124,3.934,3.6,0.883281,-0.468844,0.231374,0.294994],[33.992928,-128.882202,2.888999,3.6,0.883281,-0.468844,0.231365,0.690011],[33.992928,-128.882202,3.934,3.6,0.883281,-0.468844,0.231365,0.295005],[33.622734,-129.579636,2.888999,3.6,0.883281,-0.468844,0.499426,0.690005],[33.622734,-129.579636,3.934,3.6,0.883281,-0.468844,0.499426,0.295002],[33.252541,-130.277054,2.888999,3.6,0.883281,-0.468844,0.231373,0.689988],[33.252541,-130.277054,3.934,3.6,0.883281,-0.468844,0.231373,0.294995],[35.778522,-125.518257,2.888999,3.6,0.883281,-0.468844,0.231369,0.69],[35.778522,-125.518257,3.934,3.6,0.883281,-0.468844,0.231369,0.295],[35.408329,-126.215683,2.888999,3.6,0.883281,-0.468844,0.499431,0.689999],[35.408329,-126.215683,3.934,3.6,0.883281,-0.468844,0.499431,0.294999],[35.038136,-126.913109,2.888999,3.6,0.883281,-0.468844,0.23137,0.689997],[35.038136,-126.913109,3.934,3.6,0.883281,-0.468844,0.23137,0.294999],[37.564571,-122.153412,2.888999,3.6,0.883281,-0.468844,0.231369,0.69],[37.564571,-122.153412,3.934,3.6,0.883281,-0.468844,0.231369,0.295],[37.194378,-122.850838,2.888999,3.6,0.883281,-0.468844,0.499426,0.690005],[37.194378,-122.850838,3.934,3.6,0.883281,-0.468844,0.499426,0.295002],[36.824184,-123.548264,2.888999,3.6,0.883281,-0.468844,0.231369,0.69],[36.824184,-123.548264,3.934,3.6,0.883281,-0.468844,0.231369,0.295],[41.032948,-115.640045,6.879999,3.6,0.883281,-0.468844,0.224159,0.753001],[41.024292,-115.635452,8.014999,3.6,0.883281,-0.468844,0.275106,0.270003],[40.623257,-116.390984,6.879999,3.6,0.883281,-0.468844,0.521472,0.804999],[40.623257,-116.390984,8.014999,3.6,0.883281,-0.468844,0.521472,0.27],[42.818542,-112.27607,6.879999,3.6,0.883281,-0.468844,0.224159,0.753001],[42.809887,-112.271477,8.014999,3.6,0.883281,-0.468844,0.275106,0.270003],[42.408852,-113.027008,6.879999,3.6,0.883281,-0.468844,0.521472,0.804999],[42.408852,-113.027008,8.014999,3.6,0.883281,-0.468844,0.521472,0.27],[33.786018,-102.751686,4.293,4.2,0.468844,0.883281,0.469327,0.303],[32.926029,-102.214973,4.293,4.2,0.587724,0.809062,0.466967,0.303001],[32.925453,-102.215767,1.914499,4.2,0.587724,0.809062,0.366048,0.4285],[32.925453,-102.215767,3.217999,4.2,0.587724,0.809062,0.366046,0.599003],[32.235481,-101.598,2.6455,4.2,0.750882,0.660436,0.386131,1.280507],[32.231274,-101.593216,4.293,4.2,0.750882,0.660436,0.392506,0.302998],[34.687809,-103.230354,4.293,4.2,0.468844,0.883281,0.469326,0.303],[35.614254,-103.641876,4.293,4.2,0.340756,0.940152,0.466969,0.302999],[35.613918,-103.642799,1.914499,4.2,0.340756,0.940152,0.366047,0.428501],[35.613918,-103.642799,3.217999,4.2,0.340756,0.940152,0.366047,0.599001],[36.512215,-103.868088,2.6455,4.2,0.126229,0.992001,0.386132,1.280504],[36.518532,-103.868889,4.293,4.2,0.126229,0.992001,0.392504,0.302999],[34.459003,-101.48381,8.1185,4.2,0.468844,0.883281,0.469324,0.204501],[33.563702,-101.008591,8.1185,4.2,0.468844,0.883281,0.461977,0.2045],[33.563244,-101.009453,6.0335,4.2,0.468844,0.883281,0.361059,0.428498],[33.563244,-101.009453,7.2395,4.2,0.468844,0.883281,0.361059,0.501498],[32.690472,-100.545074,6.667,4.2,0.468844,0.883281,0.444341,1.183001],[32.684845,-100.542091,8.1185,4.2,0.468844,0.883281,0.450708,0.204501],[35.360794,-101.962479,8.1185,4.2,0.468844,0.883281,0.469328,0.204499],[36.256092,-102.437706,8.1185,4.2,0.468844,0.883281,0.461977,0.2045],[36.255634,-102.438568,6.0335,4.2,0.468844,0.883281,0.361059,0.428498],[36.255634,-102.438568,7.2395,4.2,0.468844,0.883281,0.361059,0.501498],[37.129326,-102.901215,6.667,4.2,0.468844,0.883281,0.444342,1.182998],[37.134949,-102.904198,8.1185,4.2,0.468844,0.883281,0.45071,0.2045],[28.944815,-98.72113,7.289001,3.6,0.468845,0.88328,1.065616,1.100997],[26.060175,-97.189972,7.289001,3.6,0.468845,0.88328,1.065614,1.100999],[40.745865,-104.985115,7.289001,3.6,0.468845,0.88328,1.065611,1.101002],[43.630505,-106.516273,7.289001,3.6,0.468845,0.88328,1.065613,1.101],[-143.799164,-122.957939,2.664615,3.6,-0.467312,-0.884092,1.152132,1.101099],[-147.904297,-120.78804,2.664615,3.6,-0.467312,-0.884092,1.152124,1.101106],[-151.96431,-118.642006,2.664615,3.6,-0.467312,-0.884092,1.152124,1.101106],[-156.069458,-116.472122,2.664615,3.6,-0.467312,-0.884092,1.152132,1.101099],[-163.963943,-112.299255,2.664615,3.6,-0.467312,-0.884092,1.152124,1.101106],[-165.589111,-123.68103,2.664615,3.6,0.467313,0.884092,1.152132,1.101099],[-161.438858,-125.874756,2.664615,3.6,0.467313,0.884092,1.152132,1.101099],[-157.28862,-128.068512,2.664615,3.6,0.467313,0.884092,1.152122,1.101108],[-153.093262,-130.286087,2.664615,3.6,0.467313,0.884092,1.152128,1.101103],[-148.943008,-132.479813,2.664615,3.6,0.467313,0.884092,1.152128,1.101103],[-144.792755,-134.673553,2.664615,3.6,0.467313,0.884092,1.152124,1.101106],[-103.858574,-152.50206,8.203838,1.65,-0.467312,-0.884092,0.296925,0.511373],[-104.849052,-151.978516,6.900659,1.65,-0.467312,-0.884092,0.725403,0.693816],[-104.849052,-151.978516,8.203838,1.65,-0.467312,-0.884092,0.725403,0.51137],[-105.838844,-151.455338,8.203838,1.65,-0.467312,-0.884092,0.29615,0.511371],[-107.024628,-150.828552,6.900659,1.65,-0.467312,-0.884092,0.881092,0.693815],[-107.024628,-150.828552,8.203838,1.65,-0.467312,-0.884092,0.881092,0.511369],[-108.210419,-150.201767,8.203838,1.65,-0.467312,-0.884092,0.296154,0.511364],[-109.203682,-149.676743,6.900659,1.65,-0.467312,-0.884092,0.72934,0.693811],[-109.203682,-149.676743,8.203838,1.65,-0.467312,-0.884092,0.72934,0.511366],[-110.197639,-149.151367,8.203838,1.65,-0.467312,-0.884092,0.296932,0.51136],[-103.858574,-152.50206,12.745119,1.65,-0.467312,-0.884092,0.296925,0.511371],[-104.849052,-151.978516,11.44194,1.65,-0.467312,-0.884092,0.725403,0.693816],[-104.849052,-151.978516,12.745119,1.65,-0.467312,-0.884092,0.725403,0.511369],[-105.838844,-151.455338,12.745119,1.65,-0.467312,-0.884092,0.29615,0.511371],[-107.024628,-150.828552,11.44194,1.65,-0.467312,-0.884092,0.881092,0.693815],[-107.024628,-150.828552,12.745119,1.65,-0.467312,-0.884092,0.881092,0.511368],[-108.210419,-150.201767,12.745119,1.65,-0.467312,-0.884092,0.296154,0.511363],[-109.203682,-149.676743,11.44194,1.65,-0.467312,-0.884092,0.72934,0.693811],[-109.203682,-149.676743,12.745119,1.65,-0.467312,-0.884092,0.72934,0.511366],[-110.197639,-149.151367,12.745119,1.65,-0.467312,-0.884092,0.296932,0.51136],[-103.858574,-152.50206,17.286402,1.65,-0.467312,-0.884092,0.296925,0.511373],[-104.849052,-151.978516,15.983223,1.65,-0.467312,-0.884092,0.725403,0.693815],[-104.849052,-151.978516,17.286402,1.65,-0.467312,-0.884092,0.725403,0.511371],[-105.838844,-151.455338,17.286402,1.65,-0.467313,-0.884092,0.296154,0.511364],[-107.024628,-150.828552,15.983223,1.65,-0.467312,-0.884092,0.881092,0.693814],[-107.024628,-150.828552,17.286402,1.65,-0.467312,-0.884092,0.881092,0.51137],[-108.210419,-150.201767,17.286402,1.65,-0.467313,-0.884092,0.29615,0.511371],[-109.203682,-149.676743,15.983223,1.65,-0.467312,-0.884092,0.72934,0.69381],[-109.203682,-149.676743,17.286402,1.65,-0.467312,-0.884092,0.72934,0.511366],[-110.197639,-149.151367,17.286402,1.65,-0.467312,-0.884092,0.296932,0.51136],[-111.757027,-148.327103,8.203838,1.65,-0.467312,-0.884092,0.301418,0.511367],[-112.760368,-147.796768,6.900659,1.65,-0.467312,-0.884092,0.735458,0.693813],[-112.760368,-147.796768,8.203838,1.65,-0.467312,-0.884092,0.735458,0.511368],[-113.763199,-147.266693,8.203838,1.65,-0.467312,-0.884092,0.300846,0.511368],[-114.964188,-146.631866,6.900659,1.65,-0.467312,-0.884092,0.893589,0.693818],[-114.964188,-146.631866,8.203838,1.65,-0.467312,-0.884092,0.893589,0.511371],[-116.165176,-145.997055,8.203838,1.65,-0.467312,-0.884092,0.300842,0.511374],[-117.171524,-145.465118,6.900659,1.65,-0.467312,-0.884092,0.739437,0.693816],[-117.171524,-145.465118,8.203838,1.65,-0.467312,-0.884092,0.739437,0.51137],[-118.178383,-144.932907,8.203838,1.65,-0.467312,-0.884092,0.301418,0.511367],[-111.757027,-148.327103,12.745119,1.65,-0.467312,-0.884092,0.301418,0.511366],[-112.760368,-147.796768,11.44194,1.65,-0.467312,-0.884092,0.735458,0.693813],[-112.760368,-147.796768,12.745119,1.65,-0.467313,-0.884092,0.735458,0.511367],[-113.763199,-147.266693,12.745119,1.65,-0.467312,-0.884092,0.300846,0.511367],[-114.964188,-146.631866,11.44194,1.65,-0.467312,-0.884092,0.893589,0.693818],[-114.964188,-146.631866,12.745119,1.65,-0.467312,-0.884092,0.893589,0.511371],[-116.165176,-145.997055,12.745119,1.65,-0.467312,-0.884092,0.300842,0.511374],[-117.171524,-145.465118,11.44194,1.65,-0.467312,-0.884092,0.739437,0.693816],[-117.171524,-145.465118,12.745119,1.65,-0.467312,-0.884092,0.739437,0.51137],[-118.178383,-144.932907,12.745119,1.65,-0.467312,-0.884092,0.301418,0.511367],[-111.757027,-148.327103,17.286402,1.65,-0.467312,-0.884092,0.301418,0.511368],[-112.760368,-147.796768,15.983223,1.65,-0.467312,-0.884092,0.735458,0.693813],[-112.760368,-147.796768,17.286402,1.65,-0.467312,-0.884092,0.735458,0.511368],[-113.763199,-147.266693,17.286402,1.65,-0.467312,-0.884092,0.300846,0.511368],[-114.964188,-146.631866,15.983223,1.65,-0.467312,-0.884092,0.893589,0.693817],[-114.964188,-146.631866,17.286402,1.65,-0.467312,-0.884092,0.893589,0.511372],[-116.165176,-145.997055,17.286402,1.65,-0.467312,-0.884092,0.300842,0.511374],[-117.171524,-145.465118,15.983223,1.65,-0.467312,-0.884092,0.739437,0.693816],[-117.171524,-145.465118,17.286402,1.65,-0.467312,-0.884092,0.739437,0.511371],[-118.178383,-144.932907,17.286402,1.65,-0.467312,-0.884092,0.301418,0.511367],[-119.743729,-144.105499,8.203838,1.65,-0.467312,-0.884092,0.303665,0.511364],[-120.753494,-143.571762,6.900659,1.65,-0.467312,-0.884092,0.740486,0.693811],[-120.753494,-143.571762,8.203838,1.65,-0.467312,-0.884092,0.740486,0.511367],[-121.76284,-143.038239,8.203838,1.65,-0.467312,-0.884092,0.303192,0.51137],[-122.971428,-142.399414,6.900659,1.65,-0.467313,-0.884092,0.899845,0.693814],[-122.971428,-142.399414,8.203838,1.65,-0.467312,-0.884092,0.899841,0.511371],[-124.180023,-141.760574,8.203838,1.65,-0.467312,-0.884092,0.303192,0.51137],[-125.192909,-141.225174,6.900659,1.65,-0.467312,-0.884092,0.744492,0.693814],[-125.192909,-141.225174,8.203838,1.65,-0.467312,-0.884092,0.744492,0.511368],[-126.206223,-140.68956,8.203838,1.65,-0.467312,-0.884092,0.303665,0.511364],[-119.743729,-144.105499,12.745119,1.65,-0.467312,-0.884092,0.303665,0.511364],[-120.753494,-143.571762,11.44194,1.65,-0.467312,-0.884092,0.740486,0.693811],[-120.753494,-143.571762,12.745119,1.65,-0.467312,-0.884092,0.740486,0.511366],[-121.76284,-143.038239,12.745119,1.65,-0.467312,-0.884092,0.303192,0.511369],[-122.971428,-142.399414,11.44194,1.65,-0.467313,-0.884092,0.899845,0.693814],[-122.971428,-142.399414,12.745119,1.65,-0.467313,-0.884092,0.899845,0.511368],[-124.180023,-141.760574,12.745119,1.65,-0.467312,-0.884092,0.303192,0.511369],[-125.192909,-141.225174,11.44194,1.65,-0.467312,-0.884092,0.744492,0.693814],[-125.192909,-141.225174,12.745119,1.65,-0.467313,-0.884092,0.744492,0.511368],[-126.206223,-140.68956,12.745119,1.65,-0.467312,-0.884092,0.303665,0.511363],[-119.743729,-144.105499,17.286402,1.65,-0.467312,-0.884092,0.303665,0.511365],[-120.753494,-143.571762,15.983223,1.65,-0.467312,-0.884092,0.740486,0.693811],[-120.753494,-143.571762,17.286402,1.65,-0.467312,-0.884092,0.740486,0.511367],[-121.76284,-143.038239,17.286402,1.65,-0.467312,-0.884092,0.303192,0.51137],[-122.971428,-142.399414,15.983223,1.65,-0.467313,-0.884092,0.899845,0.693813],[-122.971428,-142.399414,17.286402,1.65,-0.467313,-0.884092,0.899845,0.511369],[-124.180023,-141.760574,17.286402,1.65,-0.467312,-0.884092,0.303192,0.51137],[-125.192909,-141.225174,15.983223,1.65,-0.467312,-0.884092,0.744492,0.693813],[-125.192909,-141.225174,17.286402,1.65,-0.467312,-0.884092,0.744492,0.511369],[-126.206223,-140.68956,17.286402,1.65,-0.467312,-0.884092,0.303665,0.511365],[-103.858574,-152.50206,6.900659,1.65,-0.467312,-0.884092,0.296925,0.693818],[-105.838844,-151.455338,6.900659,1.65,-0.467313,-0.884092,0.296154,0.693809],[-108.210419,-150.201767,6.900659,1.65,-0.467313,-0.884092,0.29615,0.693816],[-110.197639,-149.151367,6.900659,1.65,-0.467313,-0.884092,0.296928,0.693811],[-103.858574,-152.50206,11.44194,1.65,-0.467312,-0.884092,0.296925,0.693818],[-105.838844,-151.455338,11.44194,1.65,-0.467313,-0.884092,0.296154,0.693809],[-108.210419,-150.201767,11.44194,1.65,-0.467313,-0.884092,0.29615,0.693816],[-110.197639,-149.151367,11.44194,1.65,-0.467313,-0.884092,0.296928,0.693811],[-103.858574,-152.50206,15.983223,1.65,-0.467313,-0.884092,0.296925,0.693818],[-105.838844,-151.455338,15.983223,1.65,-0.467312,-0.884092,0.29615,0.693815],[-108.210419,-150.201767,15.983223,1.65,-0.467312,-0.884092,0.296154,0.693808],[-110.197639,-149.151367,15.983223,1.65,-0.467312,-0.884092,0.296932,0.693801],[-111.757027,-148.327103,6.900659,1.65,-0.467312,-0.884092,0.301418,0.693812],[-113.763199,-147.266693,6.900659,1.65,-0.467312,-0.884092,0.300846,0.693813],[-116.165176,-145.997055,6.900659,1.65,-0.467312,-0.884092,0.300842,0.693822],[-118.178383,-144.932907,6.900659,1.65,-0.467312,-0.884092,0.301418,0.693812],[-111.757027,-148.327103,11.44194,1.65,-0.467312,-0.884092,0.301418,0.693812],[-113.763199,-147.266693,11.44194,1.65,-0.467312,-0.884092,0.300846,0.693813],[-116.165176,-145.997055,11.44194,1.65,-0.467312,-0.884092,0.300842,0.693822],[-118.178383,-144.932907,11.44194,1.65,-0.467312,-0.884092,0.301418,0.693812],[-111.757027,-148.327103,15.983223,1.65,-0.467313,-0.884092,0.301418,0.693812],[-113.763199,-147.266693,15.983223,1.65,-0.467312,-0.884092,0.300846,0.693812],[-116.165176,-145.997055,15.983223,1.65,-0.467312,-0.884092,0.300842,0.693821],[-118.178383,-144.932907,15.983223,1.65,-0.467312,-0.884092,0.301418,0.693812],[-119.743729,-144.105499,6.900659,1.65,-0.467312,-0.884092,0.303665,0.693808],[-121.76284,-143.038239,6.900659,1.65,-0.467312,-0.884092,0.303192,0.693815],[-124.180023,-141.760574,6.900659,1.65,-0.467312,-0.884092,0.303192,0.693816],[-126.206223,-140.68956,6.900659,1.65,-0.467312,-0.884092,0.303665,0.693808],[-119.743729,-144.105499,11.44194,1.65,-0.467312,-0.884092,0.303665,0.693808],[-121.76284,-143.038239,11.44194,1.65,-0.467312,-0.884092,0.303192,0.693815],[-124.180023,-141.760574,11.44194,1.65,-0.467312,-0.884092,0.303192,0.693816],[-126.206223,-140.68956,11.44194,1.65,-0.467312,-0.884092,0.303665,0.693808],[-119.743729,-144.105499,15.983223,1.65,-0.467312,-0.884092,0.303665,0.693808],[-121.76284,-143.038239,15.983223,1.65,-0.467312,-0.884092,0.303192,0.693815],[-124.180023,-141.760574,15.983223,1.65,-0.467312,-0.884092,0.303192,0.693815],[-126.206223,-140.68956,15.983223,1.65,-0.467312,-0.884092,0.303665,0.693808],[-138.409897,-146.553314,2.562564,3.6,0.467313,0.884092,1.152122,1.101108],[-134.394974,-148.675507,2.562564,3.6,0.467313,0.884092,1.152122,1.101108],[-130.380066,-150.797699,2.562564,3.6,0.467313,0.884092,1.152126,1.101104],[-126.365135,-152.919907,2.562564,3.6,0.467313,0.884092,1.152126,1.101104],[-122.350235,-155.042099,2.562564,3.6,0.467313,0.884092,1.152126,1.101104],[-118.335312,-157.164307,2.562564,3.6,0.467313,0.884092,1.15213,1.101101],[-114.320412,-159.286499,2.562564,3.6,0.467313,0.884092,1.152122,1.101108],[-110.305504,-161.408691,2.562564,3.6,0.467313,0.884092,1.15213,1.101101],[-106.290581,-163.530899,2.562564,3.6,0.467313,0.884092,1.15213,1.101101],[-102.275665,-165.653091,2.562564,3.6,0.467313,0.884092,1.152122,1.101108],[-136.905533,-147.419724,7.461026,1.65,0.467313,0.884092,3.397255,1.25418],[-136.905533,-147.419724,12.002308,1.65,0.467313,0.884092,3.397255,1.25418],[-136.905533,-147.419724,16.543591,1.65,0.467313,0.884092,3.397255,1.25418],[-128.379486,-151.926422,7.461026,1.65,0.467313,0.884092,3.907516,1.254178],[-128.379486,-151.926422,12.002308,1.65,0.467313,0.884092,3.907516,1.254178],[-128.379486,-151.926422,16.543591,1.65,0.467313,0.884092,3.907516,1.254178],[-120.530106,-156.075439,7.461026,1.65,0.467313,0.884092,3.958538,1.25418],[-120.530106,-156.075439,12.002308,1.65,0.467313,0.884092,3.958538,1.25418],[-120.530106,-156.075439,16.543591,1.65,0.467313,0.884092,3.958538,1.25418],[-112.500282,-160.319839,7.461026,1.65,0.467313,0.884092,3.958538,1.254179],[-112.500282,-160.319839,12.002308,1.65,0.467313,0.884092,3.958538,1.254179],[-112.500282,-160.319839,16.543591,1.65,0.467313,0.884092,3.958538,1.254179],[-106.564957,-163.459381,6.587895,1.65,0.467313,0.884092,0.467941,0.381047],[-106.564957,-163.459381,7.461026,1.65,0.467313,0.884092,0.467937,0.394082],[-106.564957,-163.459381,8.334156,1.65,0.467313,0.884092,0.467941,0.381047],[-105.285294,-164.135788,6.587895,1.65,0.467313,0.884092,0.881485,0.381052],[-105.285294,-164.135788,7.461026,1.65,0.467313,0.884092,0.881493,0.39408],[-105.285294,-164.135788,8.334156,1.65,0.467313,0.884092,0.881485,0.381052],[-103.975166,-164.828293,6.587895,1.65,0.467313,0.884092,0.502399,0.381051],[-103.975166,-164.828293,7.461026,1.65,0.467313,0.884092,0.502403,0.394079],[-103.975166,-164.828293,8.334156,1.65,0.467313,0.884092,0.502399,0.381051],[-102.665039,-165.520798,6.587895,1.65,0.467313,0.884092,0.881489,0.381049],[-102.665039,-165.520798,7.461026,1.65,0.467313,0.884092,0.881489,0.394081],[-102.665039,-165.520798,8.334156,1.65,0.467313,0.884092,0.881489,0.381049],[-101.385384,-166.197205,6.587895,1.65,0.467313,0.884092,0.467941,0.381047],[-101.396599,-166.218414,7.461025,1.65,0.467313,0.884092,0.418938,0.345082],[-101.396599,-166.218414,8.334156,1.65,0.467313,0.884092,0.418938,0.33205],[-103.974236,-164.826523,12.002308,1.65,0.467313,0.884092,3.397263,1.254178],[-103.974236,-164.826523,16.543591,1.65,0.467313,0.884092,3.397263,1.254178],[-98.997787,-164.897568,1.280719,2.6,-0.884092,0.467313,1.190746,0.484719],[-98.997787,-164.897568,2.348156,2.6,-0.884092,0.467313,1.190746,0.484719],[-98.997787,-164.897568,3.415594,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,4.483031,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,5.550468,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,6.617906,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,7.685344,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,8.752781,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,9.820219,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,10.887656,2.6,-0.884092,0.467313,1.190746,0.484719],[-98.997787,-164.897568,11.955093,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,13.022532,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,14.089969,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,15.157406,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,16.224844,2.6,-0.884092,0.467313,1.190746,0.48472],[-98.997787,-164.897568,17.292282,2.6,-0.884092,0.467313,1.190746,0.48472],[-97.839088,-162.70546,1.280719,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,2.348156,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,3.415594,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,4.483031,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,5.550468,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,6.617906,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,7.685344,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,8.752781,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,9.820219,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,10.887656,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,11.955093,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,13.022532,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,15.157406,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,16.224844,2.6,-0.884092,0.467313,1.190754,0.484716],[-97.839088,-162.70546,17.292282,2.6,-0.884092,0.467313,1.190754,0.484717],[-96.680389,-160.513351,1.280719,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,3.415594,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,4.483031,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,5.550468,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,6.617906,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,7.685344,2.6,-0.884092,0.467313,1.190748,0.484719],[-96.680389,-160.513351,8.752781,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,9.820219,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,10.887656,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,11.955093,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,13.022532,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,14.089969,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,15.157406,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,16.224844,2.6,-0.884092,0.467313,1.190748,0.48472],[-96.680389,-160.513351,17.292282,2.6,-0.884092,0.467313,1.190748,0.48472],[-95.521683,-158.321243,1.280719,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,2.348156,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,3.415594,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,4.483031,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,5.550468,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,6.617906,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,7.685344,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,8.752781,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,9.820219,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,10.887656,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,11.955093,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,13.022532,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,14.089969,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,15.157406,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,16.224844,2.6,-0.884092,0.467313,1.190754,0.484717],[-95.521683,-158.321243,17.292282,2.6,-0.884092,0.467313,1.190754,0.484718],[-0.056029,199.572281,1.368667,4.0,-0.882536,0.470245,0.372208,0.291493],[1.669781,202.811188,1.368667,4.0,-0.882536,0.470245,0.372201,0.291499],[25.740442,185.82695,1.368667,4.0,0.882532,-0.470252,0.372209,0.291492],[27.466251,189.065842,1.368667,4.0,0.882532,-0.470252,0.372209,0.291492],[85.395172,158.346405,1.368667,4.0,-0.882536,0.470245,0.37221,0.291492],[74.806534,173.081573,1.368667,4.0,-0.470248,-0.882534,0.372208,0.291493],[3.142653,204.111282,2.951,4.0,0.470248,0.882534,0.458505,0.333996],[3.142653,204.111282,1.50809,4.0,0.470248,0.882534,0.458505,1.043898],[4.511906,203.381699,2.951,4.0,0.470248,0.882534,1.027997,0.334001],[5.881158,202.652115,2.951,4.0,0.470248,0.882534,0.458502,0.333999],[5.881158,202.652115,1.50809,4.0,0.470248,0.882534,0.458502,1.043907],[3.433716,203.414581,1.48509,4.0,0.882534,-0.470248,0.444001,0.982909],[4.965528,203.139984,1.48509,4.0,0.470248,0.882534,0.444,0.982911],[24.985373,192.472641,2.951,4.0,0.470248,0.882534,0.458505,0.333997],[24.985373,192.472641,1.50809,4.0,0.470248,0.882534,0.458505,1.0439],[26.354626,191.743057,2.951,4.0,0.470248,0.882534,1.027997,0.334001],[27.723879,191.013474,2.951,4.0,0.470248,0.882534,0.458501,0.333999],[27.723879,191.013474,1.50809,4.0,0.470248,0.882534,0.458501,1.043908],[25.901003,191.984772,1.48509,4.0,0.470248,0.882534,0.444004,0.982901],[26.983259,190.866486,1.48509,4.0,-0.882534,0.470248,0.444,0.98291],[-25.456278,-12.379676,4.005294,0.907297,-0.978398,-0.206728,0.978026,0.248654],[-25.562021,-11.879212,3.003282,0.756081,-0.978398,-0.206728,0.466513,0.661359],[-25.350533,-12.880139,3.003282,0.756081,-0.978398,-0.206728,0.466512,0.66136],[-25.456278,-12.379676,7.985294,1.058513,-0.978398,-0.206728,0.978026,0.248654],[-25.562021,-11.879212,6.983282,0.907297,-0.978398,-0.206728,0.466513,0.661359],[-25.350533,-12.880139,6.983282,1.058513,-0.978398,-0.206728,0.466512,0.66136],[-25.456278,-12.379676,11.965295,1.360946,-0.978398,-0.206728,0.978026,0.248654],[-25.562021,-11.879212,10.963282,1.360946,-0.978398,-0.206728,0.466513,0.661359],[-25.350533,-12.880139,10.963282,1.360946,-0.978398,-0.206728,0.466512,0.66136],[-32.214672,-5.785771,7.985294,1.209729,0.206728,-0.978399,0.824948,0.248654],[-32.507187,-5.847577,6.983282,0.907297,0.206728,-0.978399,0.525973,0.66136],[-31.656031,-5.667735,6.983282,0.907297,0.206728,-0.978399,0.253975,0.661357],[-35.01038,-6.376482,7.985294,0.907297,0.206728,-0.978399,0.824949,0.248654],[-35.302898,-6.438288,6.983282,0.604865,0.206728,-0.978399,0.525972,0.661362],[-34.45174,-6.258446,6.983282,0.604865,0.206728,-0.978399,0.253976,0.661355],[-32.214672,-5.785771,11.965295,1.209729,0.206728,-0.978399,0.824948,0.248654],[-32.507187,-5.847577,10.963282,1.209729,0.206728,-0.978399,0.525973,0.66136],[-31.656031,-5.667735,10.963282,1.209729,0.206728,-0.978399,0.253975,0.661357],[-35.01038,-6.376482,11.965295,0.907297,0.206728,-0.978399,0.824949,0.248654],[-35.302898,-6.438288,10.963282,0.907297,0.206728,-0.978399,0.525972,0.661362],[-34.45174,-6.258446,10.963282,0.907297,0.206728,-0.978399,0.253976,0.661355],[-29.119415,-5.131768,4.005294,0.907297,0.206728,-0.978399,0.824949,0.248654],[-29.411932,-5.193574,3.003282,0.756081,0.206728,-0.978399,0.525973,0.66136],[-28.560776,-5.013731,3.003282,0.907297,0.206728,-0.978399,0.253975,0.661357],[-29.119415,-5.131768,7.985294,1.209729,0.206728,-0.978399,0.824949,0.248654],[-29.411932,-5.193574,6.983282,0.907297,0.206728,-0.978399,0.525973,0.66136],[-28.560776,-5.013731,6.983282,0.907297,0.206728,-0.978399,0.253975,0.661357],[-29.119415,-5.131768,11.965295,1.209729,0.206728,-0.978399,0.824949,0.248654],[-29.411932,-5.193574,10.963282,1.209729,0.206728,-0.978399,0.525973,0.66136],[-28.560776,-5.013731,10.963282,1.209729,0.206728,-0.978399,0.253975,0.661357],[-57.133884,-10.955947,2.882948,0.447484,0.206728,-0.978399,0.836922,0.652052],[-57.133884,-10.955947,3.80141,0.671225,0.206728,-0.978399,0.836922,0.266411],[-60.318573,-11.628846,2.882948,0.447484,0.206728,-0.978399,0.836922,0.652052],[-60.318573,-11.628846,3.80141,0.671225,0.206728,-0.978399,0.836922,0.266411],[-57.133884,-10.955947,6.862948,0.671225,0.206728,-0.978399,0.836922,0.652052],[-57.133884,-10.955947,7.781409,0.671225,0.206728,-0.978399,0.836922,0.26641],[-60.318573,-11.628846,6.862948,0.671225,0.206728,-0.978399,0.836922,0.652052],[-60.318573,-11.628846,7.781409,0.671225,0.206728,-0.978399,0.836922,0.26641],[-53.949196,-10.283049,10.842948,0.671225,0.206728,-0.978399,0.836924,0.65205],[-53.949196,-10.283049,11.761409,0.671225,0.206728,-0.978399,0.836924,0.26641],[-57.133884,-10.955947,10.842948,1.118709,0.206728,-0.978399,0.836922,0.652052],[-57.133884,-10.955947,11.761409,1.342451,0.206728,-0.978399,0.836922,0.266411],[-60.318573,-11.628846,10.842948,1.118709,0.206728,-0.978399,0.836922,0.652052],[-60.318573,-11.628846,11.761409,1.118709,0.206728,-0.978399,0.836922,0.266411],[-73.310944,-13.193172,2.882948,1.118709,-0.408278,-0.912858,0.761924,0.65205],[-73.310944,-13.193172,3.80141,1.118709,-0.408278,-0.912858,0.761924,0.26641],[-76.812317,-11.627173,2.882948,1.118709,-0.408278,-0.912858,0.76192,0.652054],[-76.812317,-11.627173,3.80141,1.118709,-0.408278,-0.912858,0.76192,0.266411],[-80.313683,-10.061175,2.882948,1.342451,-0.408278,-0.912858,0.761924,0.652051],[-80.313683,-10.061175,3.80141,1.342451,-0.408278,-0.912858,0.761924,0.26641],[-73.310944,-13.193172,6.862948,1.342451,-0.408278,-0.912858,0.761924,0.652051],[-73.310944,-13.193172,7.781409,1.566193,-0.408278,-0.912858,0.761924,0.26641],[-76.812317,-11.627173,6.862948,1.342451,-0.408278,-0.912858,0.76192,0.652054],[-76.812317,-11.627173,7.781409,1.342451,-0.408278,-0.912858,0.76192,0.266411],[-80.313683,-10.061175,6.862948,1.342451,-0.408278,-0.912858,0.761924,0.652051],[-80.313683,-10.061175,7.781409,1.342451,-0.408278,-0.912858,0.761924,0.26641],[-73.310944,-13.193172,10.842948,1.789935,-0.408278,-0.912858,0.761924,0.65205],[-73.310944,-13.193172,11.761409,1.789935,-0.408278,-0.912858,0.761924,0.26641],[-76.812317,-11.627173,10.842948,1.566193,-0.408278,-0.912858,0.76192,0.652053],[-76.812317,-11.627173,11.761409,1.566193,-0.408278,-0.912858,0.76192,0.266411],[-80.313683,-10.061175,10.842948,1.566193,-0.408278,-0.912858,0.761924,0.65205],[-80.313683,-10.061175,11.761409,1.789935,-0.408278,-0.912858,0.761924,0.26641],[-71.872063,-32.038754,4.005294,0.756081,0.505176,0.863016,0.722899,0.248653],[-71.540703,-32.232716,3.003282,0.907297,0.505176,0.863016,0.33895,0.661356],[-72.203415,-31.84479,3.003282,0.907297,0.505176,0.863016,0.338948,0.66136],[-71.872063,-32.038754,7.985294,0.907297,0.505176,0.863016,0.722899,0.248653],[-71.540703,-32.232716,6.983282,0.907297,0.505176,0.863016,0.33895,0.661356],[-72.203415,-31.84479,6.983282,0.907297,0.505176,0.863016,0.338948,0.66136],[-71.872063,-32.038754,11.965295,0.907297,0.505176,0.863016,0.722899,0.248653],[-71.540703,-32.232716,10.963282,0.907297,0.505176,0.863016,0.33895,0.661356],[-72.203415,-31.84479,10.963282,0.907297,0.505176,0.863016,0.338948,0.66136],[-38.700508,-23.509428,3.933705,0.151216,-0.206728,0.978399,0.972962,0.357269],[-36.706608,-23.088133,3.933705,0.151216,-0.206728,0.978399,0.972962,0.357269],[-39.174957,-23.614786,1.877436,0.302432,-0.206728,0.978399,0.411981,0.424999],[-39.174957,-23.614786,2.954436,0.302432,-0.206728,0.978399,0.411981,0.421999],[-38.223991,-23.413855,1.877436,0.604865,-0.206728,0.978399,0.411981,0.425],[-38.223991,-23.413855,2.954436,0.604865,-0.206728,0.978399,0.411979,0.422002],[-37.470482,-23.739214,1.877436,0.302432,0.95263,0.304131,0.39748,0.425001],[-37.470482,-23.739214,2.954436,0.302432,0.95263,0.30413,0.39748,0.422001],[-35.724758,-23.372414,2.954436,0.151216,0.994235,0.107226,0.397481,0.422],[-37.464207,-23.129648,10.988794,1.360946,-0.206728,0.978399,0.224142,0.686868],[-37.99086,-23.240927,10.988794,1.360946,-0.206728,0.978399,0.22414,0.686874],[-35.46727,-22.707712,10.988794,0.907297,-0.206728,0.978399,0.224143,0.686867],[-35.993923,-22.818991,10.988794,1.360946,-0.206728,0.978399,0.22414,0.686874],[-32.375977,-23.303524,4.005294,0.604865,-0.206728,0.978399,0.824948,0.248654],[-31.950399,-23.213604,3.003282,0.604865,-0.206728,0.978399,0.389975,0.661357],[-32.801556,-23.393446,3.003282,1.058513,-0.206728,0.978399,0.389973,0.661361],[-32.375977,-23.303524,7.985294,0.151216,-0.206728,0.978399,0.824948,0.248654],[-31.950399,-23.213604,6.983282,0.453649,-0.206728,0.978399,0.389975,0.661357],[-32.801556,-23.393446,6.983282,0.756081,-0.206728,0.978399,0.389973,0.661361],[-32.375977,-23.303524,11.965295,1.360946,-0.206728,0.978399,0.824948,0.248654],[-31.950399,-23.213604,10.963282,1.360946,-0.206728,0.978399,0.389975,0.661357],[-32.801556,-23.393446,10.963282,1.360946,-0.206728,0.978399,0.389973,0.661361],[-37.727535,-23.185287,7.832217,0.604865,-0.206728,0.978399,0.493281,0.248654],[-37.464207,-23.129648,6.855718,0.453649,-0.206728,0.978399,0.22414,0.635848],[-37.99086,-23.240927,6.855718,0.453649,-0.206728,0.978399,0.22414,0.635848],[-35.730598,-22.763351,7.832217,0.756081,-0.206728,0.978399,0.493282,0.248654],[-35.46727,-22.707712,6.855718,0.302432,-0.206728,0.978399,0.224143,0.635841],[-35.993923,-22.818991,6.855718,0.453649,-0.206728,0.978399,0.22414,0.635848],[-42.581921,-25.459961,4.005294,0.604865,-0.206728,0.978399,0.824947,0.248654],[-42.156345,-25.370041,3.003282,1.058513,-0.206728,0.978399,0.389974,0.661359],[-43.0075,-25.549883,3.003282,0.604865,-0.206728,0.978399,0.389974,0.661359],[-42.581921,-25.459961,7.985294,0.151216,-0.206728,0.978399,0.824947,0.248654],[-42.156345,-25.370041,6.983282,0.756081,-0.206728,0.978399,0.389974,0.661359],[-43.0075,-25.549883,6.983282,0.453649,-0.206728,0.978399,0.389974,0.661359],[-42.581921,-25.459961,11.965295,1.360946,-0.206728,0.978399,0.824947,0.248654],[-42.156345,-25.370041,10.963282,1.360946,-0.206728,0.978399,0.389974,0.661359],[-43.0075,-25.549883,10.963282,0.907297,-0.206728,0.978399,0.389974,0.661359],[-46.59164,-8.728456,2.882948,0.447484,0.206728,-0.978399,0.731921,0.652053],[-46.59164,-8.728456,3.80141,0.447484,0.206728,-0.978399,0.731921,0.266411],[-81.562531,-6.854918,5.471025,0.671225,-0.982731,-0.185039,0.054833,1.046019],[-81.585861,-6.748415,5.471025,0.671225,-0.97011,-0.242664,0.054832,1.046034],[-81.615425,-6.643473,5.471025,0.671225,-0.954114,-0.299445,0.054832,1.046034],[-81.651123,-6.540457,5.471025,0.671225,-0.934797,-0.355184,0.054833,1.046016],[-81.692841,-6.439725,5.471025,0.894967,-0.912226,-0.409687,0.05483,1.046066],[-81.740417,-6.341629,5.471025,1.118709,-0.886482,-0.462764,0.054834,1.046002],[-81.793701,-6.246508,5.471025,1.118709,-0.857652,-0.51423,0.054833,1.046021],[-81.852501,-6.154696,5.471025,1.118709,-0.825838,-0.563908,0.054831,1.046047],[-81.916611,-6.066509,5.471025,1.342451,-0.79115,-0.611623,0.054834,1.045993],[-81.985809,-5.982257,5.471025,1.342451,-0.753708,-0.657209,0.054834,1.045988],[-82.059853,-5.902231,5.471025,1.566193,-0.713644,-0.700508,0.054832,1.046025],[-82.138496,-5.826711,5.471025,1.342451,-0.671096,-0.74137,0.054831,1.046052],[-82.221443,-5.755959,5.471025,1.342451,-0.626213,-0.779652,0.054831,1.046047],[-82.308426,-5.690222,5.471025,1.342451,-0.579151,-0.81522,0.054834,1.046002],[-82.399132,-5.629728,5.471025,1.342451,-0.530073,-0.847952,0.054832,1.046043],[-82.49324,-5.574687,5.471025,1.342451,-0.479151,-0.877732,0.054833,1.04602],[-86.627823,-10.311775,12.156539,2.013676,0.928223,-0.372024,0.617949,0.587948],[-86.627823,-10.311775,12.947436,2.013676,0.928223,-0.372024,0.617949,0.202948],[-11.910303,48.558632,2.729871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-11.910303,48.558632,3.648333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-15.129233,47.878498,2.729871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-15.129233,47.878498,3.648333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-11.910303,48.558632,6.709871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-11.910303,48.558632,7.628333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-15.129233,47.878498,6.709871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-15.129233,47.878498,7.628333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-11.910303,48.558632,10.689871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-11.910303,48.558632,11.608332,2.013676,0.206728,-0.978399,0.761923,0.26641],[-15.129233,47.878498,10.689871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-15.129233,47.878498,11.608332,2.013676,0.206728,-0.978399,0.761923,0.26641],[-17.917713,45.367809,2.729871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-17.917713,45.367809,3.648333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-21.053036,44.705341,2.729871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-21.053036,44.705341,3.648333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-24.188358,44.042873,2.729871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-24.188358,44.042873,3.648333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-27.323679,43.380405,2.729871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-27.323679,43.380405,3.648333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-30.459002,42.717937,2.729871,2.013676,0.206728,-0.978399,0.761922,0.652051],[-30.459002,42.717937,3.648333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-33.594326,42.055466,2.729871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-33.594326,42.055466,3.648333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-36.729649,41.392998,2.729871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-36.729649,41.392998,3.648333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-39.864971,40.73053,2.729871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-39.864971,40.73053,3.648333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-43.000294,40.068062,2.729871,2.013676,0.206728,-0.978399,0.761924,0.65205],[-43.000294,40.068062,3.648333,2.013676,0.206728,-0.978399,0.761924,0.26641],[-46.135616,39.405594,2.729871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-46.135616,39.405594,3.648333,2.013676,0.206728,-0.978399,0.761922,0.266411],[-49.270935,38.743126,2.729871,2.013676,0.206728,-0.978399,0.761925,0.65205],[-49.270935,38.743126,3.648333,2.013676,0.206728,-0.978399,0.761924,0.26641],[-17.917713,45.367809,6.709871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-17.917713,45.367809,7.628333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-21.053036,44.705341,6.709871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-21.053036,44.705341,7.628333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-24.188358,44.042873,6.709871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-24.188358,44.042873,7.628333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-27.323679,43.380405,6.709871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-27.323679,43.380405,7.628333,2.013676,0.206728,-0.978399,0.761923,0.26641],[-30.459002,42.717937,6.709871,2.013676,0.206728,-0.978399,0.761922,0.652051],[-30.459002,42.717937,7.628333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-33.594326,42.055466,6.709871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-33.594326,42.055466,7.628333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-36.729649,41.392998,6.709871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-36.729649,41.392998,7.628333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-39.864971,40.73053,6.709871,2.013676,0.206728,-0.978399,0.761922,0.652051],[-39.864971,40.73053,7.628333,2.013676,0.206728,-0.978399,0.761922,0.26641],[-43.000294,40.068062,6.709871,2.013676,0.206728,-0.978399,0.761924,0.65205],[-43.000294,40.068062,7.628333,2.013676,0.206728,-0.978399,0.761924,0.266409],[-46.135616,39.405594,6.709871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-46.135616,39.405594,7.628333,2.013676,0.206728,-0.978399,0.761922,0.266411],[-49.270935,38.743126,6.709871,2.013676,0.206728,-0.978399,0.761924,0.65205],[-49.270935,38.743126,7.628333,2.013676,0.206728,-0.978399,0.761924,0.26641],[-17.917713,45.367809,10.689871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-17.917713,45.367809,11.608332,2.013676,0.206728,-0.978399,0.761923,0.26641],[-21.053036,44.705341,10.689871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-21.053036,44.705341,11.608332,2.013676,0.206728,-0.978399,0.761922,0.266411],[-24.188358,44.042873,10.689871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-24.188358,44.042873,11.608332,2.013676,0.206728,-0.978399,0.761923,0.26641],[-27.323679,43.380405,10.689871,2.013676,0.206728,-0.978399,0.761923,0.652051],[-27.323679,43.380405,11.608332,2.013676,0.206728,-0.978399,0.761923,0.26641],[-30.459002,42.717937,10.689871,2.013676,0.206728,-0.978399,0.761922,0.652051],[-30.459002,42.717937,11.608332,2.013676,0.206728,-0.978399,0.761922,0.266411],[-33.594326,42.055466,10.689871,2.013676,0.206728,-0.978399,0.761922,0.652051],[-33.594326,42.055466,11.608332,2.013676,0.206728,-0.978399,0.761922,0.26641],[-36.729649,41.392998,10.689871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-36.729649,41.392998,11.608332,2.013676,0.206728,-0.978399,0.761922,0.26641],[-39.864971,40.73053,10.689871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-39.864971,40.73053,11.608332,2.013676,0.206728,-0.978399,0.761922,0.26641],[-43.000294,40.068062,10.689871,2.013676,0.206728,-0.978399,0.761924,0.65205],[-43.000294,40.068062,11.608332,2.013676,0.206728,-0.978399,0.761924,0.26641],[-46.135616,39.405594,10.689871,2.013676,0.206728,-0.978399,0.761922,0.652052],[-46.135616,39.405594,11.608332,2.013676,0.206728,-0.978399,0.761922,0.266411],[-49.270935,38.743126,10.689871,2.013676,0.206728,-0.978399,0.761925,0.65205],[-49.270935,38.743126,11.608332,2.013676,0.206728,-0.978399,0.761924,0.26641],[-52.515121,37.914558,2.813692,2.013676,0.206728,-0.978399,0.361962,0.593846],[-53.306034,37.78833,2.813692,2.013676,0.206728,-0.978399,0.361962,0.593845],[-52.910576,37.851444,3.828205,2.013676,0.206728,-0.978399,0.809922,0.281667],[-55.810066,37.218365,2.813692,2.013676,0.206728,-0.978399,0.361962,0.593846],[-56.600979,37.092136,2.813692,1.342451,0.206728,-0.978399,0.361962,0.593846],[-56.205521,37.155251,3.828205,1.342451,0.206728,-0.978399,0.809924,0.281666],[-52.515121,37.914558,6.793692,2.013676,0.206728,-0.978399,0.361962,0.593846],[-53.306034,37.78833,6.793692,2.013676,0.206728,-0.978399,0.361962,0.593845],[-52.910576,37.851444,7.808205,2.013676,0.206728,-0.978399,0.809922,0.281667],[-55.810066,37.218365,6.793692,2.013676,0.206728,-0.978399,0.361962,0.593846],[-56.600979,37.092136,6.793692,1.342451,0.206728,-0.978399,0.361962,0.593846],[-56.205521,37.155251,7.808205,1.342451,0.206728,-0.978399,0.809924,0.281666],[-52.515121,37.914558,10.773692,2.013676,0.206728,-0.978399,0.361962,0.593846],[-53.306034,37.78833,10.773692,2.013676,0.206728,-0.978399,0.361962,0.593845],[-52.910576,37.851444,11.788205,2.013676,0.206728,-0.978399,0.809922,0.281667],[-55.810066,37.218365,10.773692,2.013676,0.206728,-0.978399,0.361962,0.593846],[-56.600979,37.092136,10.773692,1.342451,0.206728,-0.978399,0.361962,0.593846],[-56.205521,37.155251,11.788205,1.342451,0.206728,-0.978399,0.809924,0.281666],[-52.515121,37.914558,14.753694,2.013676,0.206728,-0.978399,0.361962,0.593846],[-53.306034,37.78833,14.753694,2.013676,0.206728,-0.978399,0.361964,0.593842],[-52.910576,37.851444,15.768206,2.013676,0.206728,-0.978399,0.809922,0.281667],[-55.810066,37.218365,14.753694,2.013676,0.206728,-0.978399,0.361962,0.593846],[-56.600979,37.092136,14.753694,1.342451,0.206728,-0.978399,0.361962,0.593846],[-56.205521,37.155251,15.768206,1.566193,0.206728,-0.978399,0.809924,0.281666],[-64.029556,-2.371121,6.210897,1.118709,0.978399,0.206728,0.714359,0.867436],[-64.029556,-2.371121,10.190897,1.566193,0.978399,0.206728,0.714359,0.867436],[-64.029556,-2.371121,14.170897,2.013676,0.978399,0.206728,0.714359,0.867436],[-71.661385,33.748634,2.813692,1.789935,0.978399,0.206728,0.425742,0.593849],[-71.508781,32.832912,2.813692,1.789935,0.978399,0.206728,0.425744,0.593846],[-71.585083,33.290775,3.828205,1.789935,0.978399,0.206728,0.937486,0.281667],[-71.661385,33.748634,6.793692,2.013676,0.978399,0.206728,0.425742,0.593849],[-71.508781,32.832912,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-71.585083,33.290775,7.808205,2.013676,0.978399,0.206728,0.937486,0.281667],[-71.661385,33.748634,10.773692,2.013676,0.978399,0.206728,0.425742,0.593849],[-71.508781,32.832912,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-71.585083,33.290775,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-71.661385,33.748634,14.753694,2.013676,0.978399,0.206728,0.425742,0.593849],[-71.508781,32.832912,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-71.585083,33.290775,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-70.880798,30.0543,2.813692,1.789935,0.978399,0.206728,0.425744,0.593846],[-70.728195,29.13858,2.813692,1.789935,0.978399,0.206728,0.425744,0.593846],[-70.804497,29.596439,3.828205,1.789935,0.978399,0.206728,0.937486,0.281667],[-70.880798,30.0543,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.728195,29.13858,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.804497,29.596439,7.808205,2.013676,0.978399,0.206728,0.937486,0.281667],[-70.880798,30.0543,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.728195,29.13858,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.804497,29.596439,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-70.880798,30.0543,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.728195,29.13858,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.804497,29.596439,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-70.152954,26.609585,2.813692,1.789935,0.978399,0.206728,0.425744,0.593846],[-70.000351,25.693865,2.813692,1.566193,0.978399,0.206728,0.425744,0.593846],[-70.076653,26.151724,3.828205,1.789935,0.978399,0.206728,0.937486,0.281667],[-70.152954,26.609585,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.000351,25.693865,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.076653,26.151724,7.808205,2.013676,0.978399,0.206728,0.937486,0.281667],[-70.152954,26.609585,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.000351,25.693865,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.076653,26.151724,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-70.152954,26.609585,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.000351,25.693865,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-70.076653,26.151724,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-69.404022,23.06502,2.813692,1.566193,0.978399,0.206728,0.425744,0.593846],[-69.251419,22.1493,2.813692,1.566193,0.978399,0.206728,0.425744,0.593846],[-69.327721,22.607159,3.828205,1.789935,0.978399,0.206728,0.937486,0.281667],[-69.404022,23.06502,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-69.251419,22.1493,6.793692,2.013676,0.978399,0.206728,0.425744,0.593846],[-69.327721,22.607159,7.808205,2.013676,0.978399,0.206728,0.937486,0.281667],[-69.404022,23.06502,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-69.251419,22.1493,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-69.327721,22.607159,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-69.404022,23.06502,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-69.251419,22.1493,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-69.327721,22.607159,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-68.65509,19.52046,2.813692,1.342451,0.978399,0.206728,0.425744,0.593846],[-68.502487,18.60474,2.813692,1.342451,0.978399,0.206728,0.425744,0.593846],[-68.578789,19.062599,3.828205,1.566193,0.978399,0.206728,0.937486,0.281667],[-68.65509,19.52046,6.793692,1.789935,0.978399,0.206728,0.425744,0.593846],[-68.502487,18.60474,6.793692,1.789935,0.978399,0.206728,0.425744,0.593846],[-68.578789,19.062599,7.808205,2.013676,0.978399,0.206728,0.937486,0.281667],[-68.65509,19.52046,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-68.502487,18.60474,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-68.578789,19.062599,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-68.65509,19.52046,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-68.502487,18.60474,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-68.578789,19.062599,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-67.948349,16.175589,2.813692,1.342451,0.978399,0.206728,0.425744,0.593846],[-67.795746,15.259868,2.813692,1.118709,0.978399,0.206728,0.425744,0.593846],[-67.872047,15.717729,3.828205,1.118709,0.978399,0.206728,0.937486,0.281667],[-67.948349,16.175589,6.793692,1.789935,0.978399,0.206728,0.425744,0.593846],[-67.795746,15.259868,6.793692,1.566193,0.978399,0.206728,0.425744,0.593846],[-67.872047,15.717729,7.808205,1.789935,0.978399,0.206728,0.937486,0.281667],[-67.948349,16.175589,10.773692,2.013676,0.978399,0.206728,0.425744,0.593846],[-67.795746,15.259868,10.773692,1.789935,0.978399,0.206728,0.425744,0.593846],[-67.872047,15.717729,11.788205,1.789935,0.978399,0.206728,0.937486,0.281667],[-67.948349,16.175589,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-67.795746,15.259868,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-67.872047,15.717729,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-67.220505,12.730874,2.813692,1.118709,0.978399,0.206728,0.425744,0.593846],[-67.067902,11.815153,2.813692,1.118709,0.978399,0.206728,0.425744,0.593846],[-67.144203,12.273014,3.828205,1.118709,0.978399,0.206728,0.937486,0.281667],[-67.220505,12.730874,6.793692,1.342451,0.978399,0.206728,0.425744,0.593846],[-67.067902,11.815153,6.793692,1.342451,0.978399,0.206728,0.425744,0.593846],[-67.144203,12.273014,7.808205,1.566193,0.978399,0.206728,0.937486,0.281667],[-67.220505,12.730874,10.773692,1.789935,0.978399,0.206728,0.425744,0.593846],[-67.067902,11.815153,10.773692,1.789935,0.978399,0.206728,0.425744,0.593846],[-67.144203,12.273014,11.788205,1.789935,0.978399,0.206728,0.937486,0.281667],[-67.220505,12.730874,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-67.067902,11.815153,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-67.144203,12.273014,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-66.450462,9.086465,2.813692,1.118709,0.978399,0.206728,0.425743,0.593847],[-66.297859,8.170744,2.813692,1.118709,0.978399,0.206728,0.425743,0.593847],[-66.374161,8.628605,3.828205,1.118709,0.978399,0.206728,0.937486,0.281667],[-66.450462,9.086465,6.793692,1.566193,0.978399,0.206728,0.425743,0.593847],[-66.297859,8.170744,6.793692,1.566193,0.978399,0.206728,0.425743,0.593846],[-66.374161,8.628605,7.808205,1.566193,0.978399,0.206728,0.937486,0.281667],[-66.450462,9.086465,10.773692,1.789935,0.978399,0.206728,0.425743,0.593847],[-66.297859,8.170744,10.773692,1.789935,0.978399,0.206728,0.425743,0.593846],[-66.374161,8.628605,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-66.450462,9.086465,14.753694,2.013676,0.978399,0.206728,0.425743,0.593847],[-66.297859,8.170744,14.753694,2.013676,0.978399,0.206728,0.425743,0.593847],[-66.374161,8.628605,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-65.669891,5.392133,2.813692,1.118709,0.978399,0.206728,0.425744,0.593846],[-65.517288,4.476411,2.813692,1.118709,0.978399,0.206728,0.425743,0.593846],[-65.59359,4.934272,3.828205,1.118709,0.978399,0.206728,0.937486,0.281667],[-65.669891,5.392133,6.793692,1.566193,0.978399,0.206728,0.425744,0.593846],[-65.517288,4.476411,6.793692,1.566193,0.978399,0.206728,0.425743,0.593846],[-65.59359,4.934272,7.808205,1.789935,0.978399,0.206728,0.937486,0.281667],[-65.669891,5.392133,10.773692,1.789935,0.978399,0.206728,0.425744,0.593846],[-65.517288,4.476411,10.773692,1.789935,0.978399,0.206728,0.425743,0.593846],[-65.59359,4.934272,11.788205,2.013676,0.978399,0.206728,0.937486,0.281667],[-65.669891,5.392133,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-65.517288,4.476411,14.753694,2.013676,0.978399,0.206728,0.425743,0.593846],[-65.59359,4.934272,15.768206,2.013676,0.978399,0.206728,0.937486,0.281667],[-64.878754,1.647877,2.813692,1.118709,0.978399,0.206728,0.425744,0.593846],[-64.726151,0.732156,2.813692,1.118709,0.978399,0.206728,0.425744,0.593846],[-64.802452,1.190016,3.828205,1.118709,0.978399,0.206728,0.937487,0.281667],[-64.878754,1.647877,6.793692,1.342451,0.978399,0.206728,0.425744,0.593846],[-64.726151,0.732156,6.793692,1.342451,0.978399,0.206728,0.425744,0.593846],[-64.802452,1.190016,7.808205,1.566193,0.978399,0.206728,0.937487,0.281667],[-64.878754,1.647877,10.773692,1.789935,0.978399,0.206728,0.425744,0.593846],[-64.726151,0.732156,10.773692,1.789935,0.978399,0.206728,0.425744,0.593846],[-64.802452,1.190016,11.788205,2.013676,0.978399,0.206728,0.937487,0.281667],[-64.878754,1.647877,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-64.726151,0.732156,14.753694,2.013676,0.978399,0.206728,0.425744,0.593846],[-64.802452,1.190016,15.768206,2.013676,0.978399,0.206728,0.937487,0.281667],[7.291574,31.705126,3.780948,0.223742,-0.206728,0.978399,0.932,0.356949],[4.923415,31.199644,2.286999,0.671225,-0.206728,0.978399,0.4165,0.987],[5.834304,31.392107,2.286999,1.118709,-0.206728,0.978399,0.4165,0.987],[6.561545,31.082026,2.286999,0.447484,0.95263,0.30413,0.402,0.987],[8.231148,31.432741,2.286999,0.223742,0.994235,0.107226,0.402,0.987],[-52.485653,18.039549,3.860474,0.151216,-0.206728,0.978399,0.887002,0.379474],[-50.659962,18.425303,3.860474,0.151216,-0.206728,0.978399,0.886998,0.379475],[-52.447437,18.042513,1.82,0.604865,-0.206728,0.978399,0.846,0.463],[-52.447437,18.042513,2.861,0.604865,-0.206728,0.978399,0.846,0.47],[20.592333,-0.84239,7.665128,1.789935,-0.881385,0.472398,0.714358,0.637821],[20.592333,-0.84239,8.532564,2.013676,-0.881385,0.472398,0.714358,0.229616],[20.592333,-0.84239,3.225897,1.566193,-0.881385,0.472398,0.714359,0.586795],[20.985802,1.533008,2.729872,1.342451,-0.978398,-0.206728,0.761923,0.652051],[20.985802,1.533008,3.648333,1.342451,-0.978398,-0.206728,0.761923,0.26641],[20.376919,4.414718,2.729872,1.118709,-0.978398,-0.206728,0.761923,0.652051],[20.376919,4.414718,3.648333,1.118709,-0.978398,-0.206728,0.761923,0.26641],[19.768038,7.296428,2.729872,1.118709,-0.978398,-0.206728,0.761923,0.652051],[19.768038,7.296428,3.648333,1.118709,-0.978398,-0.206728,0.761923,0.26641],[20.985802,1.533008,6.709872,1.789935,-0.978398,-0.206728,0.761923,0.652051],[20.985802,1.533008,7.628333,1.789935,-0.978398,-0.206728,0.761923,0.26641],[20.376919,4.414718,6.709872,1.789935,-0.978398,-0.206728,0.761923,0.652051],[20.376919,4.414718,7.628333,1.789935,-0.978398,-0.206728,0.761923,0.26641],[19.768038,7.296428,6.709872,1.342451,-0.978398,-0.206728,0.761923,0.652052],[19.768038,7.296428,7.628333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[11.015979,14.078301,3.780949,0.671225,0.206728,-0.978399,0.932,0.356949],[9.102232,13.673942,3.780949,0.894967,0.206728,-0.978399,0.932,0.356949],[11.47039,14.179425,2.287,0.447484,0.206728,-0.978399,0.4165,0.987],[10.559501,13.986961,2.287,0.447484,0.206728,-0.978399,0.4165,0.986999],[11.049277,-6.821598,7.665128,2.013676,0.416508,0.909132,0.714359,0.637821],[11.049277,-6.821598,8.532564,2.013676,0.416508,0.909132,0.714359,0.229615],[11.049277,-6.821598,3.225897,1.789935,0.416508,0.909132,0.714359,0.586795],[12.195668,14.261125,6.709872,1.118709,0.206728,-0.978399,1.071923,0.652052],[12.195668,14.261125,7.628334,1.342451,0.206728,-0.978399,1.071923,0.26641],[8.751706,13.533443,6.709872,1.118709,0.206728,-0.978399,1.071923,0.652051],[8.751706,13.533443,7.628334,1.342451,0.206728,-0.978399,1.071923,0.26641],[5.689317,12.886384,2.729872,0.447484,0.206728,-0.978399,0.761923,0.652051],[5.689317,12.886384,3.648333,0.447484,0.206728,-0.978399,0.761923,0.26641],[5.689317,12.886384,6.709872,0.894967,0.206728,-0.978399,0.761923,0.652051],[5.689317,12.886384,7.628333,0.894967,0.206728,-0.978399,0.761923,0.26641],[4.636108,8.220613,7.537564,1.566193,0.978399,0.206728,0.714359,0.510256],[4.636108,8.220613,8.430512,2.013676,0.978399,0.206728,0.714359,0.382692],[5.184626,5.624596,7.537564,1.789935,0.978399,0.206728,0.714359,0.510256],[5.184626,5.624596,8.430512,1.789935,0.978399,0.206728,0.714359,0.382692],[5.733143,3.028579,7.537564,1.566193,0.978399,0.206728,0.714359,0.510256],[5.733143,3.028579,8.430512,1.789935,0.978399,0.206728,0.714359,0.382692],[6.281661,0.432561,7.537564,1.342451,0.978399,0.206728,0.714359,0.510256],[6.281661,0.432561,8.430512,1.342451,0.978399,0.206728,0.714359,0.382692],[4.636108,8.220613,2.332949,1.118709,0.978399,0.206728,0.714359,0.867436],[4.636108,8.220613,3.506538,1.118709,0.978399,0.206728,0.714359,0.306154],[5.184626,5.624595,2.486026,1.118709,0.978399,0.206728,0.714359,0.714359],[5.184626,5.624595,3.506538,1.118709,0.978399,0.206728,0.714359,0.306154],[5.733144,3.028578,2.639102,0.894967,0.978399,0.206728,0.714359,0.561282],[5.733144,3.028578,3.506538,0.894967,0.978399,0.206728,0.714359,0.306154],[6.281662,0.43256,3.098333,0.894967,0.978399,0.206728,0.714359,0.714359],[-100.325813,-3.128289,2.729871,1.118709,0.924504,-0.381171,0.761923,0.652052],[-100.325813,-3.128289,3.648333,1.118709,0.924504,-0.381171,0.761923,0.26641],[-101.558136,-6.11721,2.729871,1.118709,0.924504,-0.381171,0.761925,0.65205],[-101.558136,-6.11721,3.648333,1.118709,0.924504,-0.381171,0.761925,0.26641],[-102.790466,-9.106133,2.729871,1.118709,0.924504,-0.381171,0.761925,0.65205],[-102.790466,-9.106133,3.648333,1.118709,0.924504,-0.381171,0.761925,0.26641],[-104.022789,-12.095054,2.729871,0.894967,0.924504,-0.381171,0.761924,0.65205],[-104.022789,-12.095054,3.648333,0.894967,0.924504,-0.381171,0.761924,0.26641],[-105.255119,-15.083976,2.729871,1.118709,0.924504,-0.381171,0.761922,0.652052],[-105.255119,-15.083976,3.648333,1.342451,0.924504,-0.381171,0.761922,0.26641],[-100.325813,-3.128289,6.709871,1.342451,0.924504,-0.381171,0.761923,0.652052],[-100.325813,-3.128289,7.628333,1.342451,0.924504,-0.381171,0.761923,0.26641],[-101.558136,-6.11721,6.709871,1.342451,0.924504,-0.381171,0.761925,0.65205],[-101.558136,-6.11721,7.628333,1.342451,0.924504,-0.381171,0.761925,0.26641],[-102.790466,-9.106133,6.709871,1.342451,0.924504,-0.381171,0.761925,0.65205],[-102.790466,-9.106133,7.628333,1.342451,0.924504,-0.381171,0.761925,0.26641],[-104.022789,-12.095054,6.709871,1.118709,0.924504,-0.381171,0.761924,0.65205],[-104.022789,-12.095054,7.628333,1.118709,0.924504,-0.381171,0.761924,0.26641],[-105.255119,-15.083976,6.709871,1.342451,0.924504,-0.381171,0.761922,0.652052],[-105.255119,-15.083976,7.628333,1.342451,0.924504,-0.381171,0.761922,0.26641],[-104.504524,-17.210646,2.729871,2.013676,0.493781,0.869586,0.761925,0.65205],[-104.504524,-17.210646,3.648333,2.013676,0.493781,0.869586,0.761925,0.26641],[-101.647804,-18.83279,2.729871,2.013676,0.493781,0.869586,0.761921,0.652053],[-101.647804,-18.83279,3.648333,2.013676,0.493781,0.869586,0.761921,0.266411],[-98.791084,-20.454935,2.729871,2.013676,0.493781,0.869586,0.761921,0.652053],[-98.791084,-20.454935,3.648333,2.013676,0.493781,0.869586,0.761921,0.266411],[-95.934372,-22.07708,2.729871,2.013676,0.493781,0.869586,0.761925,0.652049],[-95.934372,-22.07708,3.648333,2.013676,0.493781,0.869586,0.761925,0.266409],[-93.077652,-23.699224,2.729871,2.013676,0.493781,0.869586,0.761924,0.652049],[-93.077652,-23.699224,3.648333,2.013676,0.493781,0.869586,0.761924,0.26641],[-90.220932,-25.321369,2.729871,2.013676,0.493781,0.869586,0.761925,0.652049],[-90.220932,-25.321369,3.648333,2.013676,0.493781,0.869586,0.761925,0.266409],[-104.504524,-17.210646,6.709871,2.013676,0.493781,0.869586,0.761925,0.65205],[-104.504524,-17.210646,7.628333,2.013676,0.493781,0.869586,0.761925,0.26641],[-101.647804,-18.83279,6.709871,2.013676,0.493781,0.869586,0.761921,0.652053],[-101.647804,-18.83279,7.628333,2.013676,0.493781,0.869586,0.761921,0.266411],[-98.791084,-20.454935,6.709871,2.013676,0.493781,0.869586,0.761921,0.652053],[-98.791084,-20.454935,7.628333,2.013676,0.493781,0.869586,0.761921,0.266411],[-95.934372,-22.07708,6.709871,2.013676,0.493781,0.869586,0.761925,0.652049],[-95.934372,-22.07708,7.628333,2.013676,0.493781,0.869586,0.761925,0.266409],[-93.077652,-23.699224,6.709871,2.013676,0.493781,0.869586,0.761924,0.65205],[-93.077652,-23.699224,7.628333,2.013676,0.493781,0.869586,0.761924,0.26641],[-90.220932,-25.321369,6.709871,2.013676,0.493781,0.869586,0.761925,0.652049],[-90.220932,-25.321369,7.628333,2.013676,0.493781,0.869586,0.761925,0.266409],[-87.436722,-6.998141,2.729871,1.118709,-0.390594,-0.920563,0.761925,0.65205],[-87.436722,-6.998141,3.648333,1.118709,-0.390594,-0.920563,0.761925,0.26641],[-90.205826,-5.823212,2.729871,1.118709,-0.390594,-0.920563,0.761921,0.652053],[-90.205826,-5.823212,3.648333,1.118709,-0.390594,-0.920563,0.761921,0.266411],[-92.974937,-4.648283,2.729871,1.342451,-0.390594,-0.920563,0.761921,0.652053],[-92.974937,-4.648283,3.648333,1.342451,-0.390594,-0.920563,0.761921,0.266411],[-87.436722,-6.998141,6.709871,1.342451,-0.390594,-0.920563,0.761925,0.65205],[-87.436722,-6.998141,7.628333,1.566193,-0.390594,-0.920563,0.761925,0.26641],[-90.205826,-5.823212,6.709871,1.342451,-0.390594,-0.920563,0.761921,0.652053],[-90.205826,-5.823212,7.628333,1.789935,-0.390594,-0.920563,0.761921,0.266411],[-92.974937,-4.648283,6.709871,1.566193,-0.390594,-0.920563,0.761921,0.652052],[-92.974937,-4.648283,7.628333,1.566193,-0.390594,-0.920563,0.761921,0.266411],[-95.744041,-3.473353,6.709871,1.566193,-0.390594,-0.920563,0.761925,0.652049],[-95.744041,-3.473353,7.628333,1.566193,-0.390594,-0.920563,0.761925,0.266409],[-98.513145,-2.298424,6.709871,1.566193,-0.390594,-0.920563,0.761921,0.652052],[-98.513145,-2.298424,7.628333,1.566193,-0.390594,-0.920563,0.761921,0.266411],[25.303699,11.5625,2.729872,1.566193,-0.978398,-0.206728,0.761924,0.652051],[25.303699,11.5625,3.648333,1.566193,-0.978398,-0.206728,0.761924,0.26641],[24.660002,14.608988,2.729872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[24.660002,14.608988,3.648333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[24.016302,17.655476,2.729872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[24.016302,17.655476,3.648333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[23.372604,20.701963,2.729872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[23.372604,20.701963,3.648333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[22.728907,23.748451,2.729872,1.566193,-0.978398,-0.206728,0.761922,0.652052],[22.728907,23.748451,3.648333,1.566193,-0.978398,-0.206728,0.761922,0.26641],[22.085207,26.794941,2.729872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[22.085207,26.794941,3.648333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[21.441509,29.841431,2.729872,1.566193,-0.978398,-0.206728,0.761923,0.652052],[21.441509,29.841431,3.648333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[20.79781,32.88792,2.729872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[20.79781,32.88792,3.648333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[25.303699,11.5625,6.709872,1.789935,-0.978398,-0.206728,0.761924,0.652051],[25.303699,11.5625,7.628333,1.789935,-0.978398,-0.206728,0.761924,0.26641],[24.660002,14.608988,6.709872,1.789935,-0.978398,-0.206728,0.761923,0.652051],[24.660002,14.608988,7.628333,1.789935,-0.978398,-0.206728,0.761923,0.26641],[24.016302,17.655476,6.709872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[24.016302,17.655476,7.628333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[23.372604,20.701963,6.709872,1.566193,-0.978398,-0.206728,0.761923,0.652052],[23.372604,20.701963,7.628333,1.566193,-0.978398,-0.206728,0.761923,0.26641],[22.728907,23.748451,6.709872,1.566193,-0.978398,-0.206728,0.761922,0.652051],[22.728907,23.748451,7.628333,1.789935,-0.978398,-0.206728,0.761922,0.26641],[22.085207,26.794941,6.709872,1.566193,-0.978398,-0.206728,0.761923,0.652051],[22.085207,26.794941,7.628333,1.789935,-0.978398,-0.206728,0.761923,0.26641],[21.441509,29.841431,6.709872,1.789935,-0.978398,-0.206728,0.761923,0.652052],[21.441509,29.841431,7.628333,1.789935,-0.978398,-0.206728,0.761923,0.26641],[20.79781,32.88792,6.709872,1.789935,-0.978398,-0.206728,0.761923,0.652051],[20.79781,32.88792,7.628333,1.789935,-0.978398,-0.206728,0.761923,0.26641],[11.345735,29.665796,2.817692,0.671225,0.978399,0.206728,1.173591,0.739871],[11.345735,29.665796,3.863718,1.118709,0.978399,0.206728,1.173591,0.306154],[12.10522,26.07131,2.817692,0.671225,0.978399,0.206728,1.17359,0.739872],[12.10522,26.07131,3.863718,1.118709,0.978399,0.206728,1.17359,0.306154],[11.345735,29.665796,6.823205,0.894967,0.978399,0.206728,1.173591,0.714358],[11.345735,29.665796,7.843718,1.342451,0.978399,0.206728,1.173591,0.306154],[12.10522,26.07131,6.823205,1.118709,0.978399,0.206728,1.17359,0.714359],[12.10522,26.07131,7.843718,1.566193,0.978399,0.206728,1.17359,0.306154],[13.138966,21.178816,2.817692,0.894967,0.978399,0.206728,1.17359,0.739872],[13.138966,21.178816,3.863718,1.118709,0.978399,0.206728,1.173591,0.306154],[13.898451,17.58433,2.817692,0.671225,0.978399,0.206728,1.173589,0.739872],[13.898451,17.58433,3.863718,1.118709,0.978399,0.206728,1.17359,0.306154],[13.138966,21.178816,6.823205,1.118709,0.978399,0.206728,1.17359,0.714359],[13.138966,21.178816,7.843718,1.566193,0.978399,0.206728,1.173591,0.306154],[13.898451,17.58433,6.823205,0.894967,0.978399,0.206728,1.173589,0.714359],[13.898451,17.58433,7.843718,1.342451,0.978399,0.206728,1.17359,0.306154],[-50.015366,-5.598101,6.709871,1.118709,-0.660725,-0.750628,0.671922,0.601026],[-50.015366,-5.598101,7.577307,1.118709,-0.660724,-0.750629,0.671922,0.266411],[-50.015366,-5.598101,10.689871,1.118709,-0.660724,-0.750629,0.671922,0.601027],[-50.015366,-5.598101,11.557307,1.118709,-0.660724,-0.750629,0.671922,0.266411],[-53.08366,-6.117476,6.709871,0.447484,0.646294,0.763088,0.671922,0.601027],[-53.08366,-6.117476,7.577307,0.671225,0.646294,0.763088,0.671922,0.266411],[-53.08366,-6.117476,10.689871,0.671225,0.646294,0.763088,0.671922,0.601027],[-53.08366,-6.117476,11.557307,1.342451,0.646294,0.763088,0.671922,0.266411],[92.846283,-109.140312,2.807,1.566193,0.881962,-0.47132,0.775997,0.786004],[91.248505,-112.130165,2.807,1.566193,0.881962,-0.47132,0.775997,0.786003],[89.683723,-115.058281,2.807,1.342451,0.881962,-0.47132,0.775999,0.786001],[87.708893,-118.7537,2.807,0.894967,0.881962,-0.47132,0.776001,0.785999],[82.957993,-127.643883,2.807,0.894967,0.881962,-0.47132,0.776005,0.785995],[81.256531,-130.827774,2.807,1.118709,0.881962,-0.47132,0.776003,0.785997],[79.588058,-133.949921,2.807,1.118709,0.881962,-0.47132,0.776001,0.785999],[77.858315,-137.186722,2.807,1.118709,0.881962,-0.47132,0.776003,0.785997],[97.115036,-104.547089,2.7045,1.566193,0.881962,-0.47132,0.532003,0.514496],[95.893845,-106.832253,2.7045,1.342451,0.881962,-0.47132,0.532001,0.514499],[75.529991,-141.54361,2.824,1.342451,0.881962,-0.47132,0.660999,0.685],[73.837952,-144.709854,2.824,1.342451,0.881962,-0.47132,0.660999,0.685],[102.800339,-103.755211,2.777,2.013676,-0.47132,-0.881962,0.835999,0.756002],[107.130775,-106.069389,2.747,2.013676,-0.47132,-0.881962,0.500998,0.586003],[74.915985,-146.874451,2.807,1.789935,0.47132,0.881962,0.766003,0.785997],[78.188065,-148.623047,2.807,1.789935,0.47132,0.881962,0.765999,0.786001],[81.451324,-150.366928,2.807,1.789935,0.47132,0.881962,0.765999,0.786001],[84.714584,-152.110809,2.807,1.789935,0.47132,0.881962,0.766003,0.785998],[87.977844,-153.854706,2.807,1.789935,0.47132,0.881962,0.765999,0.786001],[91.241104,-155.598587,2.807,1.566193,0.47132,0.881962,0.765999,0.786002],[94.504364,-157.342468,2.807,1.566193,0.47132,0.881962,0.766003,0.785997],[106.900833,-148.341736,2.7955,0.671225,-0.881962,0.47132,0.739,0.7745],[104.926003,-152.03717,2.7955,0.671225,-0.881962,0.47132,0.738998,0.774501],[100.281723,-154.362732,2.7955,0.671225,-0.881962,0.47132,0.738998,0.774501],[98.589684,-157.528961,2.7955,0.894967,-0.881962,0.47132,0.739,0.774499],[87.354713,-118.122231,6.778,1.566193,0.881962,-0.47132,0.775997,0.786003],[85.653252,-121.306114,6.778,1.566193,0.881962,-0.47132,0.775999,0.786001],[83.951782,-124.489998,6.778,1.342451,0.881962,-0.47132,0.776001,0.785999],[82.248863,-127.897461,6.778,1.342451,0.917738,-0.397186,0.775999,0.786001],[80.767387,-131.550156,6.778,1.342451,0.918057,-0.396449,0.776008,0.785993],[79.201576,-134.673126,6.778,1.342451,0.881962,-0.47132,0.776001,0.785999],[77.250313,-138.324448,6.778,1.342451,0.881962,-0.47132,0.775997,0.786003],[92.322426,-108.826347,6.778,1.566193,0.881962,-0.47132,0.776001,0.785999],[90.767067,-111.736824,6.778,1.566193,0.881962,-0.47132,0.775999,0.786001],[87.354713,-118.122231,10.146,1.789935,0.881962,-0.47132,0.775997,0.786003],[85.653252,-121.306114,10.146,2.013676,0.881962,-0.47132,0.775999,0.786001],[83.951782,-124.489998,10.146,2.013676,0.881962,-0.47132,0.776001,0.785999],[82.248863,-127.897461,10.146,1.789935,0.917738,-0.397186,0.775999,0.786001],[80.767387,-131.550156,10.146,1.789935,0.918057,-0.396449,0.776006,0.785995],[79.201576,-134.673126,10.146,1.789935,0.881962,-0.47132,0.776001,0.785999],[77.250313,-138.324448,10.146,1.566193,0.881962,-0.47132,0.775997,0.786003],[92.322426,-108.826347,10.146,2.013676,0.881962,-0.47132,0.776001,0.785999],[90.767067,-111.736824,10.146,2.013676,0.881962,-0.47132,0.775999,0.786001],[87.354713,-118.122231,13.514,2.013676,0.881962,-0.47132,0.775997,0.786003],[85.653252,-121.306114,13.514,2.013676,0.881962,-0.47132,0.775999,0.786001],[83.951782,-124.489998,13.514,2.013676,0.881962,-0.47132,0.776001,0.785999],[82.248863,-127.897461,13.514,2.013676,0.917738,-0.397186,0.775999,0.786001],[80.767387,-131.550156,13.514,2.013676,0.918057,-0.396449,0.776006,0.785995],[79.201576,-134.673126,13.514,2.013676,0.881962,-0.47132,0.776001,0.785999],[77.250313,-138.324448,13.514,2.013676,0.881962,-0.47132,0.775997,0.786003],[92.322426,-108.826347,13.514,2.013676,0.881962,-0.47132,0.776001,0.785999],[90.767067,-111.736824,13.514,2.013676,0.881962,-0.47132,0.775999,0.786001],[97.115036,-104.547089,6.6755,1.566193,0.881962,-0.47132,0.532003,0.514496],[95.893845,-106.832253,6.6755,1.118709,0.881962,-0.47132,0.532001,0.514498],[75.529991,-141.54361,6.795,1.342451,0.881962,-0.47132,0.661001,0.684998],[73.837952,-144.709854,6.795,1.342451,0.881962,-0.47132,0.661005,0.684994],[102.800339,-103.755211,6.381,2.013676,-0.47132,-0.881962,0.870998,0.806002],[107.130775,-106.069389,6.381,2.013676,-0.47132,-0.881962,0.871004,0.805997],[113.18103,-109.302643,6.381,2.013676,-0.47132,-0.881962,0.871002,0.805997],[117.44973,-111.583832,6.381,2.013676,-0.47132,-0.881962,0.870998,0.806001],[123.270683,-114.694542,6.381,2.013676,-0.47132,-0.881962,0.870998,0.806001],[125.402603,-123.522369,6.381,2.013676,-0.881962,0.47132,0.716,0.686],[103.116394,-119.437241,6.361,1.118709,0.47132,0.881962,0.785999,0.786001],[106.238541,-121.105713,6.361,1.118709,0.47132,0.881962,0.785999,0.786001],[109.466522,-122.83075,6.361,1.342451,0.47132,0.881962,0.786001,0.785999],[112.844437,-124.635902,6.361,1.566193,0.47132,0.881962,0.786005,0.785995],[116.813271,-126.756836,6.361,1.566193,0.47132,0.881962,0.786001,0.785999],[120.2882,-128.613846,6.361,1.789935,0.47132,0.881962,0.785997,0.786004],[100.486916,-120.434647,6.361,1.342451,-0.881962,0.47132,0.856001,0.785999],[98.889145,-123.4245,6.361,1.118709,-0.881962,0.47132,0.855999,0.786001],[97.182968,-126.617203,6.361,1.118709,-0.881962,0.47132,0.856001,0.785999],[95.566338,-129.642334,6.361,1.118709,-0.881962,0.47132,0.856003,0.785997],[74.915985,-146.874451,6.778,1.789935,0.47132,0.881962,0.766003,0.785997],[78.188065,-148.623047,6.778,1.789935,0.47132,0.881962,0.765999,0.786001],[81.451324,-150.366928,6.778,1.789935,0.47132,0.881962,0.765999,0.786002],[84.714584,-152.110809,6.778,1.789935,0.47132,0.881962,0.766003,0.785998],[87.977844,-153.854706,6.778,1.789935,0.47132,0.881962,0.765999,0.786001],[91.241104,-155.598587,6.778,1.566193,0.47132,0.881962,0.765999,0.786002],[94.504364,-157.342468,6.778,1.789935,0.47132,0.881962,0.766003,0.785997],[104.657356,-152.539886,6.1085,2.013676,-0.881962,0.47132,0.739,0.774499],[88.869019,-136.55014,6.778,0.447484,-0.47132,-0.881962,0.785999,0.786001],[92.123459,-138.289307,6.778,0.894967,-0.47132,-0.881962,0.785995,0.786005],[95.377899,-140.028473,6.778,0.894967,-0.47132,-0.881962,0.785995,0.786005],[98.632339,-141.767654,6.778,1.342451,-0.47132,-0.881962,0.785999,0.786],[101.88678,-143.506821,6.778,1.342451,-0.47132,-0.881962,0.785999,0.786001],[105.141228,-145.245987,6.778,1.342451,-0.47132,-0.881962,0.786003,0.785997],[97.115036,-104.547089,10.0435,2.013676,0.881962,-0.47132,0.532003,0.514496],[95.893845,-106.832253,10.0435,1.342451,0.881962,-0.47132,0.532001,0.514498],[75.529991,-141.54361,10.163,1.566193,0.881962,-0.47132,0.661001,0.684998],[73.837952,-144.709854,10.163,1.789935,0.881962,-0.47132,0.661005,0.684994],[102.800339,-103.755211,9.749001,2.013676,-0.47132,-0.881962,0.870998,0.806002],[107.130775,-106.069389,9.749001,2.013676,-0.47132,-0.881962,0.871004,0.805997],[113.18103,-109.302643,9.749001,2.013676,-0.47132,-0.881962,0.871002,0.805998],[117.44973,-111.583832,9.749001,2.013676,-0.47132,-0.881962,0.870998,0.806001],[123.270683,-114.694542,9.749001,2.013676,-0.47132,-0.881962,0.870998,0.806001],[125.402603,-123.522369,9.749001,2.013676,-0.881962,0.47132,0.716,0.686001],[103.116394,-119.437241,9.729,1.118709,0.47132,0.881962,0.785999,0.786001],[106.238541,-121.105713,9.729,1.118709,0.47132,0.881962,0.786001,0.785999],[109.466522,-122.83075,9.729,1.342451,0.47132,0.881962,0.786001,0.785999],[112.844437,-124.635902,9.729,1.566193,0.47132,0.881962,0.786005,0.785995],[116.813271,-126.756836,9.729,1.566193,0.47132,0.881962,0.785997,0.786003],[120.2882,-128.613846,9.729,1.789935,0.47132,0.881962,0.785997,0.786004],[100.486916,-120.434647,9.729,1.342451,-0.881962,0.47132,0.856001,0.785999],[98.889145,-123.4245,9.729,1.118709,-0.881962,0.47132,0.855999,0.786001],[97.182968,-126.617203,9.729,1.342451,-0.881962,0.47132,0.856001,0.785999],[95.566338,-129.642334,9.729,1.342451,-0.881962,0.47132,0.856003,0.785998],[74.915985,-146.874451,10.146,2.013676,0.47132,0.881962,0.765995,0.786005],[78.188065,-148.623047,10.146,2.013676,0.47132,0.881962,0.766003,0.785998],[81.451324,-150.366928,10.146,1.789935,0.47132,0.881962,0.766003,0.785998],[84.714584,-152.110809,10.146,2.013676,0.47132,0.881962,0.766003,0.785998],[87.977844,-153.854706,10.146,2.013676,0.47132,0.881962,0.765999,0.786001],[91.241104,-155.598587,10.146,2.013676,0.47132,0.881962,0.765999,0.786002],[94.504364,-157.342468,10.146,2.013676,0.47132,0.881962,0.766003,0.785997],[104.657356,-152.539886,9.4765,2.013676,-0.881962,0.47132,0.739,0.774499],[88.869019,-136.55014,10.146,0.671225,-0.47132,-0.881962,0.785999,0.786001],[92.123459,-138.289307,10.146,1.118709,-0.47132,-0.881962,0.785999,0.786001],[95.377899,-140.028473,10.146,1.118709,-0.47132,-0.881962,0.786003,0.785997],[98.632339,-141.767654,10.146,1.342451,-0.47132,-0.881962,0.785999,0.786],[101.88678,-143.506821,10.146,1.342451,-0.47132,-0.881962,0.785995,0.786005],[105.141228,-145.245987,10.146,1.566193,-0.47132,-0.881962,0.785999,0.786001],[97.115036,-104.547089,13.4115,2.013676,0.881962,-0.47132,0.532003,0.514496],[95.893845,-106.832253,13.4115,1.342451,0.881962,-0.47132,0.532001,0.514498],[75.529991,-141.54361,13.530999,2.013676,0.881962,-0.47132,0.661001,0.684998],[73.837952,-144.709854,13.530999,2.013676,0.881962,-0.47132,0.661005,0.684994],[102.800339,-103.755211,13.117,2.013676,-0.47132,-0.881962,0.870998,0.806002],[107.130775,-106.069389,13.117,2.013676,-0.47132,-0.881962,0.871004,0.805997],[113.18103,-109.302643,13.117,2.013676,-0.47132,-0.881962,0.871002,0.805998],[117.44973,-111.583832,13.117,2.013676,-0.47132,-0.881962,0.870998,0.806001],[123.270683,-114.694542,13.117,2.013676,-0.47132,-0.881962,0.870998,0.806001],[125.402603,-123.522369,13.117001,2.013676,-0.881962,0.47132,0.716,0.686001],[103.116394,-119.437241,13.097,1.342451,0.47132,0.881962,0.785999,0.786001],[106.238541,-121.105713,13.097,1.566193,0.47132,0.881962,0.786001,0.785999],[109.466522,-122.83075,13.097,1.789935,0.47132,0.881962,0.786001,0.785999],[112.844437,-124.635902,13.097,2.013676,0.47132,0.881962,0.786005,0.785995],[116.813271,-126.756836,13.097,2.013676,0.47132,0.881962,0.785997,0.786003],[120.2882,-128.613846,13.097,2.013676,0.47132,0.881962,0.785997,0.786004],[100.486916,-120.434647,13.097,1.342451,-0.881962,0.47132,0.856001,0.785999],[98.889145,-123.4245,13.097,1.566193,-0.881962,0.47132,0.855999,0.786001],[97.182968,-126.617203,13.097,1.789935,-0.881962,0.47132,0.856001,0.785999],[95.566338,-129.642334,13.097,1.566193,-0.881962,0.47132,0.856003,0.785998],[74.915985,-146.874451,13.514,2.013676,0.47132,0.881962,0.765995,0.786005],[78.188065,-148.623047,13.514,2.013676,0.47132,0.881962,0.766003,0.785997],[81.451324,-150.366928,13.514,2.013676,0.47132,0.881962,0.766003,0.785998],[84.714584,-152.110809,13.514,2.013676,0.47132,0.881962,0.766003,0.785998],[87.977844,-153.854706,13.514,2.013676,0.47132,0.881962,0.765999,0.786001],[91.241104,-155.598587,13.514,2.013676,0.47132,0.881962,0.765999,0.786002],[94.504364,-157.342468,13.514,2.013676,0.47132,0.881962,0.766003,0.785997],[104.657356,-152.539886,12.8445,2.013676,-0.881962,0.47132,0.739,0.774499],[88.869019,-136.55014,13.514,0.894967,-0.47132,-0.881962,0.785999,0.786001],[92.123459,-138.289307,13.514,1.118709,-0.47132,-0.881962,0.785999,0.786001],[95.377899,-140.028473,13.514,1.118709,-0.47132,-0.881962,0.786003,0.785997],[98.632339,-141.767654,13.514,1.566193,-0.47132,-0.881962,0.785999,0.786],[101.88678,-143.506821,13.514,1.566193,-0.47132,-0.881962,0.785995,0.786004],[105.141228,-145.245987,13.514,1.566193,-0.47132,-0.881962,0.785999,0.786001],[89.760681,-115.470169,6.935,0.894967,0.881962,-0.47132,0.294996,0.406006],[90.075989,-114.880135,6.7125,0.894967,0.881962,-0.47132,0.189999,0.183501],[89.760681,-115.470169,10.302999,1.118709,0.881962,-0.47132,0.294996,0.406005],[90.075989,-114.880135,10.0805,1.118709,0.881962,-0.47132,0.189999,0.183501],[89.760681,-115.470169,13.671,1.342451,0.881962,-0.47132,0.294996,0.406005],[90.075989,-114.880135,13.448501,1.342451,0.881962,-0.47132,0.189999,0.183501],[102.800339,-103.755211,16.485001,2.013676,-0.47132,-0.881962,0.870998,0.806002],[107.130775,-106.069389,16.485001,2.013676,-0.47132,-0.881962,0.871004,0.805997],[113.18103,-109.302643,16.485001,2.013676,-0.47132,-0.881962,0.871002,0.805997],[117.44973,-111.583832,16.485001,2.013676,-0.47132,-0.881962,0.870998,0.806001],[123.270683,-114.694542,16.485001,2.013676,-0.47132,-0.881962,0.870998,0.806001],[125.402603,-123.522369,16.484999,2.013676,-0.881962,0.47132,0.716,0.686],[103.116394,-119.437241,16.465,1.566193,0.47132,0.881962,0.785999,0.786],[106.238541,-121.105713,16.465,1.789935,0.47132,0.881962,0.785999,0.786001],[109.466522,-122.83075,16.465,2.013676,0.47132,0.881962,0.786001,0.785999],[112.844437,-124.635902,16.465,2.013676,0.47132,0.881962,0.786005,0.785995],[116.813271,-126.756836,16.465,2.013676,0.47132,0.881962,0.786001,0.785999],[120.2882,-128.613846,16.465,2.013676,0.47132,0.881962,0.785997,0.786004],[100.486916,-120.434647,16.465,1.566193,-0.881962,0.47132,0.856001,0.785999],[98.889145,-123.4245,16.465,1.789935,-0.881962,0.47132,0.855999,0.786],[97.182968,-126.617203,16.465,2.013676,-0.881962,0.47132,0.856001,0.785999],[95.566338,-129.642334,16.465,2.013676,-0.881962,0.47132,0.856003,0.785997],[91.252525,-110.828407,16.299,2.013676,0.881962,-0.47132,0.535997,0.441002],[86.422905,-121.011604,1.8175,0.220582,0.881962,-0.47132,0.4375,0.8995],[85.968079,-121.862701,1.8175,0.110291,0.881962,-0.47132,0.4375,0.8995],[84.603615,-124.415985,1.8175,0.110291,0.881962,-0.47132,0.4375,0.8995],[84.148788,-125.267075,1.8175,0.220582,0.881962,-0.47132,0.437494,0.899512],[85.220482,-124.1464,1.7825,0.110291,-0.47132,-0.881962,0.403994,0.986516],[-170.467072,28.139307,2.562564,1.118709,-0.881635,0.471933,0.837997,0.12359],[63.486889,-186.723083,3.514,0.671225,0.88428,-0.466958,0.46231,0.25],[63.173561,-187.316437,3.514,0.671225,0.88428,-0.466958,0.158686,0.250007],[63.537495,-186.605835,2.5095,0.671225,0.88428,-0.466958,0.287,0.628499],[63.282417,-187.17453,2.5095,0.671225,0.88428,-0.466958,0.286999,0.628501],[64.959496,-183.934402,3.514,1.342451,0.88428,-0.466958,0.158694,0.249993],[64.646172,-184.527756,3.514,1.342451,0.88428,-0.466958,0.462301,0.250005],[64.868324,-184.085632,2.5095,1.342451,0.88428,-0.466958,0.287,0.628499],[64.613251,-184.654343,2.5095,1.342451,0.88428,-0.466958,0.287007,0.628484],[58.575169,-189.685516,3.464,0.447484,0.884279,-0.466958,0.535497,0.250002],[58.051708,-190.676788,3.464,0.447484,0.884279,-0.466958,0.535504,0.249998],[58.554886,-189.702515,2.4845,0.447484,0.88428,-0.466958,0.512001,0.603499],[58.08968,-190.669144,2.4845,0.447484,0.88428,-0.466958,0.511993,0.603508],[61.648678,-181.115479,3.514,0.894967,0.466958,0.88428,0.646002,0.249999],[61.368999,-180.979095,2.5095,0.894967,0.466958,0.88428,0.286995,0.628511],[61.937698,-181.234177,2.5095,0.894967,0.466958,0.88428,0.287001,0.628498],[53.269852,-206.071121,3.514,0.671225,0.88428,-0.466958,0.462302,0.250004],[52.956524,-206.664459,3.514,0.671225,0.88428,-0.466958,0.158694,0.249993],[53.320457,-205.953873,2.5095,0.671225,0.88428,-0.466958,0.286999,0.628501],[53.06538,-206.522568,2.5095,0.671225,0.88428,-0.466958,0.28699,0.62852],[52.080799,-208.32283,3.514,1.118709,0.88428,-0.466958,0.158694,0.249993],[51.767471,-208.916183,3.514,1.118709,0.88428,-0.466958,0.462318,0.249995],[51.989628,-208.47406,2.5095,1.118709,0.88428,-0.466958,0.286992,0.628517],[51.73455,-209.04277,2.5095,1.118709,0.88428,-0.466958,0.287,0.628499],[53.298546,-199.677872,3.464,0.223742,0.884279,-0.466958,0.535505,0.249998],[52.775085,-200.669159,3.464,0.223742,0.884279,-0.466958,0.535497,0.250002],[53.278263,-199.69487,2.4845,0.223742,0.88428,-0.466958,0.512001,0.603499],[52.813057,-200.661499,2.4845,0.223742,0.88428,-0.466958,0.512001,0.603499],[47.528461,-208.091644,3.514,0.671225,-0.466958,-0.88428,0.535498,0.250001],[46.537182,-207.568176,3.514,0.671225,-0.466958,-0.88428,0.535498,0.250001],[47.511467,-208.07135,2.5095,0.671225,-0.466958,-0.88428,0.511999,0.628501],[46.544838,-207.606155,2.5095,0.671225,-0.466958,-0.88428,0.512003,0.628496],[74.907013,-170.292099,3.514,1.342451,-0.466958,-0.88428,0.646,0.25],[75.186691,-170.428467,2.5095,1.342451,-0.466958,-0.88428,0.286995,0.628511],[74.617996,-170.173401,2.5095,1.342451,-0.466958,-0.88428,0.286999,0.628503],[76.19693,-179.28511,3.514,1.118709,-0.466958,-0.88428,0.646004,0.249999],[76.476608,-179.421478,2.5095,1.118709,-0.466958,-0.88428,0.286999,0.628502],[75.907906,-179.166412,2.5095,1.118709,-0.466958,-0.88428,0.287003,0.628494],[78.54911,-180.527206,3.514,1.118709,-0.466958,-0.88428,0.646004,0.249999],[78.828789,-180.663589,2.5095,1.118709,-0.466958,-0.88428,0.287003,0.628494],[78.260086,-180.408508,2.5095,1.118709,-0.466958,-0.88428,0.286999,0.628502],[79.514435,-189.835083,3.514,1.118709,-0.466958,-0.88428,0.646,0.25],[79.794113,-189.971466,2.5095,1.118709,-0.466958,-0.88428,0.287003,0.628494],[79.22541,-189.716385,2.5095,1.118709,-0.466958,-0.88428,0.286999,0.628502],[81.866615,-191.077194,3.514,1.118709,-0.466958,-0.88428,0.645996,0.250001],[82.146294,-191.213577,2.5095,1.118709,-0.466958,-0.88428,0.286999,0.628502],[81.577591,-190.958496,2.5095,1.118709,-0.466958,-0.88428,0.286999,0.628502],[76.212334,-173.272507,3.514,1.342451,-0.88428,0.466958,0.645994,0.250002],[76.075951,-173.5522,2.5095,1.342451,-0.88428,0.466958,0.287008,0.628483],[76.331024,-172.98349,2.5095,1.342451,-0.88428,0.466958,0.286997,0.628505],[74.867493,-175.819229,3.514,1.342451,-0.88428,0.466958,0.646002,0.249999],[74.731117,-176.098923,2.5095,1.342451,-0.88428,0.466958,0.287004,0.628491],[74.986191,-175.530212,2.5095,1.342451,-0.88428,0.466958,0.287006,0.628484],[79.670624,-183.727203,3.514,1.342451,-0.88428,0.466958,0.646002,0.249999],[79.534241,-184.006882,2.5095,1.342451,-0.88428,0.466958,0.287008,0.628481],[79.789314,-183.438187,2.5095,1.342451,-0.88428,0.466958,0.286997,0.628506],[78.325783,-186.273941,3.514,1.342451,-0.88428,0.466958,0.646002,0.249999],[78.1894,-186.553619,2.5095,1.342451,-0.88428,0.466958,0.287004,0.62849],[78.444481,-185.984909,2.5095,1.342451,-0.88428,0.466958,0.287006,0.628486],[36.559967,-220.124222,3.514,2.013676,0.466958,0.88428,0.646,0.25],[36.280289,-219.987839,2.5095,2.013676,0.466958,0.88428,0.287003,0.628494],[36.848988,-220.242905,2.5095,2.013676,0.466958,0.88428,0.286997,0.628507],[38.912151,-221.366318,3.514,2.013676,0.466958,0.88428,0.646,0.25],[38.632469,-221.22995,2.5095,2.013676,0.466958,0.88428,0.286999,0.628503],[39.201172,-221.485016,2.5095,2.013676,0.466958,0.88428,0.286999,0.628503],[41.264336,-222.608429,3.514,2.013676,0.466958,0.88428,0.646006,0.249998],[40.984653,-222.472046,2.5095,2.013676,0.466958,0.88428,0.287001,0.628498],[41.553356,-222.727127,2.5095,2.013676,0.466958,0.88428,0.287004,0.62849],[43.616516,-223.85054,3.514,2.013676,0.466958,0.88428,0.645998,0.250001],[43.336838,-223.714157,2.5095,2.013676,0.466958,0.88428,0.286999,0.628503],[43.905537,-223.969238,2.5095,2.013676,0.466958,0.88428,0.287001,0.628499],[45.9687,-225.092651,3.514,2.013676,0.466958,0.88428,0.645998,0.250001],[45.689022,-224.956268,2.5095,2.013676,0.466958,0.88428,0.287001,0.628498],[46.257721,-225.211349,2.5095,2.013676,0.466958,0.88428,0.287003,0.628494],[54.122894,-221.086746,3.514,1.342451,0.466958,0.88428,0.645996,0.250001],[53.843216,-220.950363,2.5095,1.342451,0.466958,0.88428,0.287003,0.628494],[54.411911,-221.205444,2.5095,1.342451,0.466958,0.88428,0.286999,0.628502],[64.706261,-217.87735,3.514,1.342451,0.466958,0.88428,0.646,0.25],[64.426582,-217.740967,2.5095,1.342451,0.466958,0.88428,0.286999,0.628502],[64.995285,-217.996033,2.5095,1.342451,0.466958,0.88428,0.287001,0.628498],[67.058449,-219.119446,3.514,1.342451,0.466958,0.88428,0.646,0.25],[66.778763,-218.983063,2.5095,1.342451,0.466958,0.88428,0.287001,0.628498],[67.347466,-219.238144,2.5095,1.342451,0.466958,0.88428,0.286999,0.628502],[61.202438,-218.70047,3.514,1.342451,-0.88428,0.466958,0.646003,0.249999],[61.066063,-218.980148,2.5095,1.342451,-0.88428,0.466958,0.287006,0.628486],[61.321136,-218.411438,2.5095,1.342451,-0.88428,0.466958,0.287007,0.628484],[59.66148,-221.618591,3.514,1.342451,-0.88428,0.466958,0.646003,0.249999],[59.525097,-221.89827,2.5095,1.342451,-0.88428,0.466958,0.28699,0.628521],[59.780174,-221.329559,2.5095,1.342451,-0.88428,0.466958,0.287,0.6285],[83.000587,-194.018021,3.514,2.013676,-0.88428,0.466958,0.645994,0.250002],[82.864212,-194.297699,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628502],[83.119286,-193.729004,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628502],[81.713188,-196.455978,3.514,2.013676,-0.88428,0.466958,0.645994,0.250002],[81.576813,-196.735657,2.5095,2.013676,-0.88428,0.466958,0.286997,0.628506],[81.831886,-196.166962,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628502],[80.425789,-198.893936,3.514,2.013676,-0.88428,0.466958,0.645994,0.250002],[80.289406,-199.173615,2.5095,2.013676,-0.88428,0.466958,0.287008,0.628481],[80.544479,-198.604919,2.5095,2.013676,-0.88428,0.466958,0.286997,0.628506],[79.138382,-201.331894,3.514,2.013676,-0.88428,0.466958,0.645996,0.250001],[79.002007,-201.611572,2.5095,2.013676,-0.88428,0.466958,0.287004,0.62849],[79.25708,-201.042877,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628502],[77.850983,-203.769852,3.514,2.013676,-0.88428,0.466958,0.645994,0.250002],[77.7146,-204.04953,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628503],[77.969673,-203.480835,2.5095,2.013676,-0.88428,0.466958,0.286991,0.62852],[76.563576,-206.207809,3.514,2.013676,-0.88428,0.466958,0.646002,0.249999],[76.4272,-206.487488,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628503],[76.682274,-205.918793,2.5095,2.013676,-0.88428,0.466958,0.286991,0.628519],[75.276176,-208.645767,3.514,2.013676,-0.88428,0.466958,0.646002,0.249999],[75.139793,-208.925446,2.5095,2.013676,-0.88428,0.466958,0.287001,0.628499],[75.394875,-208.35675,2.5095,2.013676,-0.88428,0.466958,0.286989,0.628524],[73.98877,-211.083725,3.514,2.013676,-0.88428,0.466958,0.646002,0.249999],[73.852394,-211.363419,2.5095,2.013676,-0.88428,0.466958,0.287001,0.628498],[74.107468,-210.794708,2.5095,2.013676,-0.88428,0.466958,0.286999,0.628502],[72.70137,-213.521683,3.514,2.013676,-0.88428,0.466958,0.646011,0.249996],[72.564987,-213.801376,2.5095,2.013676,-0.88428,0.466958,0.287004,0.628489],[72.820068,-213.232666,2.5095,2.013676,-0.88428,0.466958,0.287001,0.628498],[71.413963,-215.959656,3.514,2.013676,-0.88428,0.466958,0.646002,0.249999],[71.277588,-216.239334,2.5095,2.013676,-0.88428,0.466958,0.287006,0.628486],[71.532661,-215.670624,2.5095,2.013676,-0.88428,0.466958,0.287001,0.628498],[70.126564,-218.397614,3.514,2.013676,-0.88428,0.466958,0.646,0.25],[69.990181,-218.677292,2.5095,2.013676,-0.88428,0.466958,0.287004,0.62849],[70.245262,-218.108582,2.5095,2.013676,-0.88428,0.466958,0.287006,0.628486],[59.159184,-171.854294,6.6345,1.566193,0.88428,-0.466958,0.286992,0.603516],[58.904106,-172.422989,6.6345,1.566193,0.88428,-0.466958,0.286991,0.603518],[63.486889,-186.723083,7.614,1.118709,0.88428,-0.466958,0.46231,0.25],[63.173561,-187.316437,7.614,0.894967,0.88428,-0.466958,0.158686,0.250007],[63.537495,-186.605835,6.6345,0.894967,0.88428,-0.466958,0.287,0.603499],[63.282417,-187.17453,6.6345,0.671225,0.88428,-0.466958,0.286999,0.603501],[64.959496,-183.934402,7.614,1.342451,0.88428,-0.466958,0.158694,0.249993],[64.646172,-184.527756,7.614,1.342451,0.88428,-0.466958,0.462301,0.250005],[64.868324,-184.085632,6.6345,1.342451,0.88428,-0.466958,0.287,0.6035],[64.613251,-184.654343,6.6345,1.342451,0.88428,-0.466958,0.287007,0.603483],[60.755116,-180.643616,7.614,1.342451,0.466958,0.88428,0.5355,0.25],[61.746391,-181.167084,7.614,1.342451,0.466958,0.88428,0.535503,0.249998],[60.77211,-180.66391,6.6345,1.342451,0.466958,0.88428,0.512001,0.603499],[61.738735,-181.12912,6.6345,1.118709,0.466958,0.88428,0.512001,0.603499],[64.021835,-182.379974,5.643001,0.894967,0.466958,0.88428,0.287001,0.611999],[64.590538,-182.635056,5.643001,0.894967,0.466958,0.88428,0.287001,0.611998],[53.269852,-206.071121,7.614,0.671225,0.88428,-0.466958,0.462302,0.250004],[52.956524,-206.664459,7.614,1.118709,0.88428,-0.466958,0.158694,0.249993],[53.320457,-205.953873,6.6345,0.671225,0.88428,-0.466958,0.286999,0.603501],[53.06538,-206.522568,6.6345,0.894967,0.88428,-0.466958,0.28699,0.60352],[52.080799,-208.32283,7.614,1.118709,0.88428,-0.466958,0.158694,0.249993],[51.767471,-208.916183,7.614,1.118709,0.88428,-0.466958,0.462318,0.249995],[51.989628,-208.47406,6.6345,1.118709,0.88428,-0.466958,0.286992,0.603516],[51.73455,-209.04277,6.6345,1.118709,0.88428,-0.466958,0.287,0.6035],[47.528461,-208.091644,7.614,1.342451,-0.466958,-0.88428,0.535498,0.250001],[46.537182,-207.568176,7.614,1.342451,-0.466958,-0.88428,0.535498,0.250001],[47.511467,-208.07135,6.6345,1.118709,-0.466958,-0.88428,0.511999,0.603501],[46.544838,-207.606155,6.6345,1.342451,-0.466958,-0.88428,0.512003,0.603496],[50.363266,-209.577301,5.643001,0.671225,-0.466958,-0.88428,0.286995,0.61201],[49.794567,-209.32222,5.643001,0.671225,-0.466958,-0.88428,0.286999,0.612003],[65.498276,-165.323654,7.614,1.342451,-0.466958,-0.88428,0.646008,0.249997],[65.777962,-165.460037,6.6345,1.342451,-0.466958,-0.88428,0.287001,0.603498],[65.209259,-165.204971,6.6345,1.342451,-0.466958,-0.88428,0.287003,0.603494],[67.850464,-166.565765,7.614,1.566193,-0.466958,-0.88428,0.645996,0.250001],[68.130142,-166.702148,6.6345,1.342451,-0.466958,-0.88428,0.287001,0.603499],[67.56144,-166.447067,6.6345,1.342451,-0.466958,-0.88428,0.286997,0.603507],[70.202644,-167.807877,7.614,1.566193,-0.466958,-0.88428,0.645996,0.250001],[70.48233,-167.94426,6.6345,1.566193,-0.466958,-0.88428,0.287001,0.603499],[69.913628,-167.689178,6.6345,1.566193,-0.466958,-0.88428,0.286999,0.603503],[72.554832,-169.049988,7.614,1.566193,-0.466958,-0.88428,0.645998,0.250001],[72.834511,-169.186371,6.6345,1.566193,-0.466958,-0.88428,0.287006,0.603487],[72.265808,-168.93129,6.6345,1.566193,-0.466958,-0.88428,0.286999,0.603503],[74.907013,-170.292099,7.614,1.789935,-0.466958,-0.88428,0.646,0.25],[75.186691,-170.428467,6.6345,1.789935,-0.466958,-0.88428,0.286995,0.60351],[74.617996,-170.173401,6.6345,1.789935,-0.466958,-0.88428,0.286999,0.603502],[76.19693,-179.28511,7.614,1.118709,-0.466958,-0.88428,0.646004,0.249999],[76.476608,-179.421478,6.6345,1.118709,-0.466958,-0.88428,0.286999,0.603502],[75.907906,-179.166412,6.6345,1.118709,-0.466958,-0.88428,0.287003,0.603494],[78.54911,-180.527206,7.614,1.342451,-0.466958,-0.88428,0.646004,0.249999],[78.828789,-180.663589,6.6345,1.342451,-0.466958,-0.88428,0.287003,0.603494],[78.260086,-180.408508,6.6345,1.118709,-0.466958,-0.88428,0.286999,0.603502],[79.514435,-189.835083,7.614,1.342451,-0.466958,-0.88428,0.646,0.25],[79.794113,-189.971466,6.6345,1.118709,-0.466958,-0.88428,0.287003,0.603494],[79.22541,-189.716385,6.6345,1.118709,-0.466958,-0.88428,0.286999,0.603502],[81.866615,-191.077194,7.614,1.566193,-0.466958,-0.88428,0.645996,0.250001],[82.146294,-191.213577,6.6345,1.566193,-0.466958,-0.88428,0.286999,0.603502],[81.577591,-190.958496,6.6345,1.342451,-0.466958,-0.88428,0.286999,0.603502],[76.212334,-173.272507,7.614,1.566193,-0.88428,0.466958,0.645994,0.250002],[76.075951,-173.5522,6.6345,1.342451,-0.88428,0.466958,0.287008,0.603482],[76.331024,-172.98349,6.6345,1.566193,-0.88428,0.466958,0.286997,0.603506],[74.867493,-175.819229,7.614,1.342451,-0.88428,0.466958,0.646002,0.249999],[74.731117,-176.098923,6.6345,1.342451,-0.88428,0.466958,0.287004,0.60349],[74.986191,-175.530212,6.6345,1.342451,-0.88428,0.466958,0.287006,0.603486],[79.670624,-183.727203,7.614,1.566193,-0.88428,0.466958,0.646002,0.249999],[79.534241,-184.006882,6.6345,1.342451,-0.88428,0.466958,0.287008,0.603482],[79.789314,-183.438187,6.6345,1.566193,-0.88428,0.466958,0.286997,0.603506],[78.325783,-186.273941,7.614,1.342451,-0.88428,0.466958,0.646002,0.249999],[78.1894,-186.553619,6.6345,1.342451,-0.88428,0.466958,0.287004,0.60349],[78.444481,-185.984909,6.6345,1.342451,-0.88428,0.466958,0.287006,0.603486],[45.9687,-225.092651,7.614,2.013676,0.466958,0.88428,0.645998,0.250001],[45.689022,-224.956268,6.6345,2.013676,0.466958,0.88428,0.287001,0.603498],[46.257721,-225.211349,6.6345,2.013676,0.466958,0.88428,0.287003,0.603494],[83.000587,-194.018021,7.614,2.013676,-0.88428,0.466958,0.645994,0.250002],[82.864212,-194.297699,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603502],[83.119286,-193.729004,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603502],[81.713188,-196.455978,7.614,2.013676,-0.88428,0.466958,0.645994,0.250002],[81.576813,-196.735657,6.6345,2.013676,-0.88428,0.466958,0.286997,0.603505],[81.831886,-196.166962,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603501],[80.425789,-198.893936,7.614,2.013676,-0.88428,0.466958,0.645994,0.250002],[80.289406,-199.173615,6.6345,2.013676,-0.88428,0.466958,0.287008,0.603483],[80.544479,-198.604919,6.6345,2.013676,-0.88428,0.466958,0.286997,0.603506],[79.138382,-201.331894,7.614,2.013676,-0.88428,0.466958,0.645996,0.250001],[79.002007,-201.611572,6.6345,2.013676,-0.88428,0.466958,0.287004,0.60349],[79.25708,-201.042877,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603502],[77.850983,-203.769852,7.614,2.013676,-0.88428,0.466958,0.645994,0.250002],[77.7146,-204.04953,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603503],[77.969673,-203.480835,6.6345,2.013676,-0.88428,0.466958,0.286991,0.603519],[76.563576,-206.207809,7.614,2.013676,-0.88428,0.466958,0.646002,0.249999],[76.4272,-206.487488,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603502],[76.682274,-205.918793,6.6345,2.013676,-0.88428,0.466958,0.286991,0.603518],[75.276176,-208.645767,7.614,2.013676,-0.88428,0.466958,0.646002,0.249999],[75.139793,-208.925446,6.6345,2.013676,-0.88428,0.466958,0.287001,0.603499],[75.394875,-208.35675,6.6345,2.013676,-0.88428,0.466958,0.286989,0.603523],[73.98877,-211.083725,7.614,2.013676,-0.88428,0.466958,0.646002,0.249999],[73.852394,-211.363419,6.6345,2.013676,-0.88428,0.466958,0.287001,0.603498],[74.107468,-210.794708,6.6345,2.013676,-0.88428,0.466958,0.286999,0.603502],[56.781403,-176.37851,11.464,2.013676,0.88428,-0.466958,0.646002,0.249999],[56.917786,-176.098831,10.4845,2.013676,0.88428,-0.466958,0.286992,0.603516],[56.662708,-176.667542,10.4845,2.013676,0.88428,-0.466958,0.286999,0.603502],[57.902103,-174.256241,11.464,2.013676,0.88428,-0.466958,0.646003,0.249999],[58.038486,-173.976562,10.4845,2.013676,0.88428,-0.466958,0.28699,0.60352],[57.783409,-174.545258,10.4845,2.013676,0.88428,-0.466958,0.287,0.6035],[59.022804,-172.133972,11.464,2.013676,0.88428,-0.466958,0.646002,0.249999],[59.159184,-171.854294,10.4845,2.013676,0.88428,-0.466958,0.286992,0.603516],[58.904106,-172.422989,10.4845,1.789935,0.88428,-0.466958,0.286991,0.603518],[60.143501,-170.011703,11.464,2.013676,0.88428,-0.466958,0.646003,0.249999],[60.279884,-169.732025,10.4845,2.013676,0.88428,-0.466958,0.286998,0.603504],[60.024807,-170.30072,10.4845,2.013676,0.88428,-0.466958,0.286991,0.603518],[61.264198,-167.889435,11.464,2.013676,0.88428,-0.466958,0.646002,0.249999],[61.400581,-167.609756,10.4845,2.013676,0.88428,-0.466958,0.287,0.6035],[61.145504,-168.178452,10.4845,2.013676,0.88428,-0.466958,0.286992,0.603516],[63.486889,-186.723083,11.464,1.566193,0.88428,-0.466958,0.46231,0.25],[63.173561,-187.316437,11.464,1.342451,0.88428,-0.466958,0.158686,0.250007],[63.537495,-186.605835,10.4845,1.566193,0.88428,-0.466958,0.287,0.6035],[63.282417,-187.17453,10.4845,0.894967,0.88428,-0.466958,0.286999,0.603502],[64.868324,-184.085632,10.4845,1.342451,0.88428,-0.466958,0.287,0.6035],[64.613251,-184.654343,10.4845,1.342451,0.88428,-0.466958,0.287007,0.603484],[58.575169,-189.685516,11.464,2.013676,0.884279,-0.466958,0.535497,0.250002],[58.051708,-190.676788,11.464,2.013676,0.884279,-0.466958,0.535504,0.249998],[58.554886,-189.702515,10.4845,2.013676,0.88428,-0.466958,0.512001,0.603499],[58.08968,-190.669144,10.4845,2.013676,0.88428,-0.466958,0.511993,0.603508],[56.819176,-193.010849,11.464,2.013676,0.88428,-0.466958,0.646003,0.249999],[56.955555,-192.731171,10.4845,2.013676,0.88428,-0.466958,0.287,0.603501],[56.700478,-193.299866,10.4845,2.013676,0.88428,-0.466958,0.286998,0.603505],[60.755116,-180.643616,11.464,1.789935,0.466958,0.88428,0.5355,0.25],[61.746391,-181.167084,11.464,1.789935,0.466958,0.88428,0.535503,0.249998],[60.77211,-180.66391,10.4845,1.566193,0.466958,0.88428,0.512001,0.603499],[61.738735,-181.12912,10.4845,1.566193,0.466958,0.88428,0.512001,0.603499],[64.021835,-182.379974,9.643,0.894967,0.466958,0.88428,0.287001,0.761998],[64.590538,-182.635056,9.643,0.894967,0.466958,0.88428,0.287001,0.761999],[40.77409,-206.69162,11.464,2.013676,0.88428,-0.466958,0.646002,0.249999],[40.910473,-206.411926,10.4845,2.013676,0.88428,-0.466958,0.286999,0.603502],[40.655396,-206.980637,10.4845,2.013676,0.88428,-0.466958,0.286992,0.603516],[39.653389,-208.813889,11.464,2.013676,0.88428,-0.466958,0.646003,0.249999],[39.789772,-208.53421,10.4845,2.013676,0.88428,-0.466958,0.286999,0.603502],[39.534695,-209.102905,10.4845,2.013676,0.88428,-0.466958,0.286991,0.603518],[38.532692,-210.936157,11.464,2.013676,0.88428,-0.466958,0.646002,0.249999],[38.669075,-210.656479,10.4845,2.013676,0.88428,-0.466958,0.286991,0.603518],[38.413998,-211.225174,10.4845,2.013676,0.88428,-0.466958,0.286992,0.603516],[37.411995,-213.058426,11.464,2.013676,0.88428,-0.466958,0.646003,0.249999],[37.548374,-212.778748,10.4845,2.013676,0.88428,-0.466958,0.28699,0.60352],[37.293297,-213.347443,10.4845,2.013676,0.88428,-0.466958,0.286999,0.603502],[36.291294,-215.180695,11.464,2.013676,0.88428,-0.466958,0.646002,0.249999],[36.427673,-214.901016,10.4845,2.013676,0.88428,-0.466958,0.286991,0.603518],[36.1726,-215.469711,10.4845,2.013676,0.88428,-0.466958,0.287,0.6035],[53.269852,-206.071121,11.464,1.342451,0.88428,-0.466958,0.462302,0.250004],[52.956524,-206.664459,11.464,1.566193,0.88428,-0.466958,0.158694,0.249993],[53.320457,-205.953873,10.4845,0.894967,0.88428,-0.466958,0.286999,0.603502],[53.06538,-206.522568,10.4845,1.566193,0.88428,-0.466958,0.28699,0.60352],[52.080799,-208.32283,11.464,1.342451,0.88428,-0.466958,0.158694,0.249993],[51.767471,-208.916183,11.464,1.342451,0.88428,-0.466958,0.462318,0.249995],[51.989628,-208.47406,10.4845,1.342451,0.88428,-0.466958,0.286992,0.603516],[51.73455,-209.04277,10.4845,1.342451,0.88428,-0.466958,0.287,0.6035],[53.298546,-199.677872,11.464,2.013676,0.884279,-0.466958,0.535505,0.249998],[52.775085,-200.669159,11.464,2.013676,0.884279,-0.466958,0.535497,0.250002],[53.278263,-199.69487,10.4845,2.013676,0.88428,-0.466958,0.512001,0.603499],[52.813057,-200.661499,10.4845,2.013676,0.88428,-0.466958,0.512001,0.603499],[54.531082,-197.343826,11.464,2.013676,0.88428,-0.466958,0.646003,0.249999],[54.667461,-197.064133,10.4845,2.013676,0.88428,-0.466958,0.287006,0.603487],[54.412384,-197.632843,10.4845,2.013676,0.88428,-0.466958,0.286998,0.603505],[47.528461,-208.091644,11.464,1.789935,-0.466958,-0.88428,0.535498,0.250001],[46.537182,-207.568176,11.464,1.789935,-0.466958,-0.88428,0.535498,0.250001],[47.511467,-208.07135,10.4845,1.566193,-0.466958,-0.88428,0.511999,0.603501],[46.544838,-207.606155,10.4845,1.566193,-0.466958,-0.88428,0.512003,0.603497],[50.363266,-209.577301,9.643,0.894967,-0.466958,-0.88428,0.286995,0.762014],[49.794567,-209.32222,9.643,0.894967,-0.466958,-0.88428,0.286999,0.762003],[55.936859,-194.681702,11.464,2.013676,0.88428,-0.466958,0.535497,0.250002],[55.413399,-195.672974,11.464,2.013676,0.88428,-0.466958,0.535489,0.250005],[55.916573,-194.698685,10.4845,2.013676,0.88428,-0.466958,0.512001,0.603499],[55.451366,-195.665314,10.4845,2.013676,0.88428,-0.466958,0.512001,0.603499],[65.498276,-165.323654,11.464,2.013676,-0.466958,-0.88428,0.646008,0.249997],[65.777962,-165.460037,10.4845,1.566193,-0.466958,-0.88428,0.287001,0.603499],[65.209259,-165.204971,10.4845,1.566193,-0.466958,-0.88428,0.287003,0.603495],[67.850464,-166.565765,11.464,2.013676,-0.466958,-0.88428,0.645996,0.250001],[68.130142,-166.702148,10.4845,1.566193,-0.466958,-0.88428,0.287001,0.603499],[67.56144,-166.447067,10.4845,1.566193,-0.466958,-0.88428,0.286997,0.603507],[70.202644,-167.807877,11.464,2.013676,-0.466958,-0.88428,0.645996,0.250001],[70.48233,-167.94426,10.4845,1.566193,-0.466958,-0.88428,0.287001,0.603499],[69.913628,-167.689178,10.4845,1.566193,-0.466958,-0.88428,0.286999,0.603503],[72.554832,-169.049988,11.464,2.013676,-0.466958,-0.88428,0.645998,0.250001],[72.834511,-169.186371,10.4845,1.566193,-0.466958,-0.88428,0.287006,0.603487],[72.265808,-168.93129,10.4845,1.566193,-0.466958,-0.88428,0.286999,0.603503],[74.907013,-170.292099,11.464,2.013676,-0.466958,-0.88428,0.646,0.25],[75.186691,-170.428467,10.4845,1.789935,-0.466958,-0.88428,0.286995,0.603511],[74.617996,-170.173401,10.4845,1.789935,-0.466958,-0.88428,0.286999,0.603503],[76.19693,-179.28511,11.464,1.566193,-0.466958,-0.88428,0.646004,0.249999],[76.476608,-179.421478,10.4845,1.566193,-0.466958,-0.88428,0.286999,0.603502],[75.907906,-179.166412,10.4845,1.342451,-0.466958,-0.88428,0.287003,0.603494],[78.54911,-180.527206,11.464,1.789935,-0.466958,-0.88428,0.646004,0.249999],[78.828789,-180.663589,10.4845,1.789935,-0.466958,-0.88428,0.287003,0.603494],[78.260086,-180.408508,10.4845,1.566193,-0.466958,-0.88428,0.286999,0.603502],[79.514435,-189.835083,11.464,1.566193,-0.466958,-0.88428,0.646,0.25],[79.794113,-189.971466,10.4845,1.566193,-0.466958,-0.88428,0.287003,0.603494],[79.22541,-189.716385,10.4845,1.342451,-0.466958,-0.88428,0.286999,0.603502],[81.866615,-191.077194,11.464,1.789935,-0.466958,-0.88428,0.645996,0.250001],[82.146294,-191.213577,10.4845,1.789935,-0.466958,-0.88428,0.286999,0.603502],[81.577591,-190.958496,10.4845,1.566193,-0.466958,-0.88428,0.286999,0.603502],[76.212334,-173.272507,11.464,1.789935,-0.88428,0.466958,0.645994,0.250002],[76.075951,-173.5522,10.4845,1.566193,-0.88428,0.466958,0.287008,0.603482],[76.331024,-172.98349,10.4845,1.789935,-0.88428,0.466958,0.286997,0.603506],[74.867493,-175.819229,11.464,1.566193,-0.88428,0.466958,0.646002,0.249999],[74.731117,-176.098923,10.4845,1.342451,-0.88428,0.466958,0.287004,0.60349],[74.986191,-175.530212,10.4845,1.566193,-0.88428,0.466958,0.287006,0.603485],[79.670624,-183.727203,11.464,1.789935,-0.88428,0.466958,0.646002,0.249999],[79.534241,-184.006882,10.4845,1.566193,-0.88428,0.466958,0.287008,0.603482],[79.789314,-183.438187,10.4845,1.789935,-0.88428,0.466958,0.286997,0.603506],[78.325783,-186.273941,11.464,1.566193,-0.88428,0.466958,0.646002,0.249999],[78.1894,-186.553619,10.4845,1.342451,-0.88428,0.466958,0.287004,0.60349],[78.444481,-185.984909,10.4845,1.566193,-0.88428,0.466958,0.287006,0.603486],[36.559967,-220.124222,11.464,2.013676,0.466958,0.88428,0.646,0.25],[36.280289,-219.987839,10.4845,2.013676,0.466958,0.88428,0.287003,0.603495],[36.848988,-220.242905,10.4845,2.013676,0.466958,0.88428,0.286997,0.603507],[38.912151,-221.366318,11.464,2.013676,0.466958,0.88428,0.646,0.25],[38.632469,-221.22995,10.4845,2.013676,0.466958,0.88428,0.286999,0.603503],[39.201172,-221.485016,10.4845,2.013676,0.466958,0.88428,0.286999,0.603503],[41.264336,-222.608429,11.464,2.013676,0.466958,0.88428,0.646006,0.249998],[40.984653,-222.472046,10.4845,2.013676,0.466958,0.88428,0.287001,0.603499],[41.553356,-222.727127,10.4845,2.013676,0.466958,0.88428,0.287004,0.603491],[43.616516,-223.85054,11.464,2.013676,0.466958,0.88428,0.645998,0.250001],[43.336838,-223.714157,10.4845,2.013676,0.466958,0.88428,0.286999,0.603503],[43.905537,-223.969238,10.4845,2.013676,0.466958,0.88428,0.287001,0.603499],[45.9687,-225.092651,11.464,2.013676,0.466958,0.88428,0.645998,0.250001],[45.689022,-224.956268,10.4845,2.013676,0.466958,0.88428,0.287001,0.603499],[46.257721,-225.211349,10.4845,2.013676,0.466958,0.88428,0.287003,0.603495],[54.122894,-221.086746,11.464,1.566193,0.466958,0.88428,0.645996,0.250001],[53.843216,-220.950363,10.4845,1.342451,0.466958,0.88428,0.287003,0.603494],[54.411911,-221.205444,10.4845,1.566193,0.466958,0.88428,0.286999,0.603502],[56.475075,-222.328857,11.464,1.789935,0.466958,0.88428,0.645998,0.250001],[56.195396,-222.192474,10.4845,1.566193,0.466958,0.88428,0.287001,0.603498],[56.764099,-222.447556,10.4845,1.789935,0.466958,0.88428,0.286999,0.603502],[64.706261,-217.87735,11.464,1.566193,0.466958,0.88428,0.646,0.25],[64.426582,-217.740967,10.4845,1.342451,0.466958,0.88428,0.286999,0.603502],[64.995285,-217.996033,10.4845,1.566193,0.466958,0.88428,0.287001,0.603498],[67.058449,-219.119446,11.464,1.789935,0.466958,0.88428,0.646,0.25],[66.778763,-218.983063,10.4845,1.566193,0.466958,0.88428,0.287001,0.603498],[67.347466,-219.238144,10.4845,1.789935,0.466958,0.88428,0.286999,0.603502],[61.202438,-218.70047,11.464,1.566193,-0.88428,0.466958,0.646003,0.249999],[61.066063,-218.980148,10.4845,1.342451,-0.88428,0.466958,0.287006,0.603486],[61.321136,-218.411438,10.4845,1.342451,-0.88428,0.466958,0.287007,0.603484],[59.66148,-221.618591,11.464,1.789935,-0.88428,0.466958,0.646003,0.249999],[59.525097,-221.89827,10.4845,1.789935,-0.88428,0.466958,0.28699,0.60352],[59.780174,-221.329559,10.4845,1.566193,-0.88428,0.466958,0.287,0.6035],[83.000587,-194.018021,11.464,2.013676,-0.88428,0.466958,0.645994,0.250002],[82.864212,-194.297699,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603502],[83.119286,-193.729004,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603502],[81.713188,-196.455978,11.464,2.013676,-0.88428,0.466958,0.645994,0.250002],[81.576813,-196.735657,10.4845,2.013676,-0.88428,0.466958,0.286997,0.603506],[81.831886,-196.166962,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603502],[80.425789,-198.893936,11.464,2.013676,-0.88428,0.466958,0.645994,0.250002],[80.289406,-199.173615,10.4845,2.013676,-0.88428,0.466958,0.287008,0.603483],[80.544479,-198.604919,10.4845,2.013676,-0.88428,0.466958,0.286997,0.603506],[79.138382,-201.331894,11.464,2.013676,-0.88428,0.466958,0.645996,0.250001],[79.002007,-201.611572,10.4845,2.013676,-0.88428,0.466958,0.287004,0.603491],[79.25708,-201.042877,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603503],[77.850983,-203.769852,11.464,2.013676,-0.88428,0.466958,0.645994,0.250002],[77.7146,-204.04953,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603503],[77.969673,-203.480835,10.4845,2.013676,-0.88428,0.466958,0.286991,0.603519],[76.563576,-206.207809,11.464,2.013676,-0.88428,0.466958,0.646002,0.249999],[76.4272,-206.487488,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603503],[76.682274,-205.918793,10.4845,2.013676,-0.88428,0.466958,0.286991,0.603519],[75.276176,-208.645767,11.464,2.013676,-0.88428,0.466958,0.646002,0.249999],[75.139793,-208.925446,10.4845,2.013676,-0.88428,0.466958,0.287001,0.603499],[75.394875,-208.35675,10.4845,2.013676,-0.88428,0.466958,0.286989,0.603523],[73.98877,-211.083725,11.464,2.013676,-0.88428,0.466958,0.646002,0.249999],[73.852394,-211.363419,10.4845,2.013676,-0.88428,0.466958,0.287001,0.603499],[74.107468,-210.794708,10.4845,2.013676,-0.88428,0.466958,0.286999,0.603503],[72.70137,-213.521683,11.464,2.013676,-0.88428,0.466958,0.646011,0.249996],[72.564987,-213.801376,10.4845,2.013676,-0.88428,0.466958,0.287004,0.60349],[72.820068,-213.232666,10.4845,2.013676,-0.88428,0.466958,0.287001,0.603499],[71.413963,-215.959656,11.464,2.013676,-0.88428,0.466958,0.646002,0.249999],[71.277588,-216.239334,10.4845,2.013676,-0.88428,0.466958,0.287006,0.603486],[71.532661,-215.670624,10.4845,2.013676,-0.88428,0.466958,0.287001,0.603498],[70.126564,-218.397614,11.464,2.013676,-0.88428,0.466958,0.646,0.25],[69.990181,-218.677292,10.4845,2.013676,-0.88428,0.466958,0.287004,0.60349],[70.245262,-218.108582,10.4845,2.013676,-0.88428,0.466958,0.287006,0.603486],[64.41256,-182.269669,14.818,2.013676,0.466958,0.88428,0.287004,0.836986],[64.981262,-182.524734,14.818,2.013676,0.466958,0.88428,0.287001,0.836998],[50.435902,-209.932297,14.818,2.013676,-0.466958,-0.88428,0.286999,0.837003],[49.867203,-209.677216,14.818,2.013676,-0.466958,-0.88428,0.287001,0.836998],[56.670959,-193.360046,3.422,0.47802,0.884279,-0.466958,1.006002,0.284999],[55.703426,-195.192276,3.422,0.47802,0.88428,-0.466958,0.986,0.285],[54.735889,-197.024506,3.422,0.47802,0.884279,-0.466958,1.006001,0.285],[56.901173,-192.924103,1.4285,1.19505,0.88428,-0.466958,0.437997,0.426503],[56.901173,-192.924103,2.49,0.47802,0.88428,-0.466958,0.437997,0.405003],[56.422073,-193.831375,1.4285,1.19505,0.88428,-0.466958,0.438005,0.426495],[56.422073,-193.831375,2.49,0.47802,0.88428,-0.466958,0.438005,0.404995],[55.942974,-194.738647,1.4285,1.19505,0.88428,-0.466958,0.437998,0.426502],[55.942974,-194.738647,2.49,0.47802,0.88428,-0.466958,0.437998,0.405002],[54.984776,-196.553177,1.4285,1.19505,0.88428,-0.466958,0.438004,0.426496],[54.984776,-196.553177,2.49,0.47802,0.88428,-0.466958,0.438004,0.404996],[54.505676,-197.460449,1.4285,1.19505,0.88428,-0.466958,0.437997,0.426503],[54.505676,-197.460449,2.49,0.47802,0.88428,-0.466958,0.437997,0.405003],[58.38871,-194.869888,1.9485,0.23901,0.88428,-0.466958,0.438005,0.946488],[57.069286,-222.150162,2.293,0.223742,-0.884279,0.466958,0.279994,0.515011],[-209.819397,-29.177343,2.840849,2.013676,0.88384,-0.467789,0.25428,0.198487],[-210.209259,-29.913967,2.840849,2.013676,0.88384,-0.467789,0.529147,0.198486],[-209.852097,-29.160034,1.997413,2.013676,0.88384,-0.467789,0.225283,0.545955],[-210.209259,-29.913967,1.997413,2.013676,0.88384,-0.467789,0.529151,0.574953],[-209.819397,-29.177343,6.157516,2.013676,0.88384,-0.467789,0.25428,0.198487],[-210.209259,-29.913967,6.157516,2.013676,0.88384,-0.467789,0.529147,0.198486],[-209.852097,-29.160034,5.31408,2.013676,0.88384,-0.467789,0.225283,0.545954],[-210.209259,-29.913967,5.31408,2.013676,0.88384,-0.467789,0.529147,0.574957],[-209.819397,-29.177343,9.474182,2.013676,0.88384,-0.467789,0.25428,0.198487],[-210.209259,-29.913967,9.474182,2.013676,0.88384,-0.467789,0.529147,0.198486],[-209.852097,-29.160034,8.630746,2.013676,0.88384,-0.467789,0.225283,0.545954],[-210.209259,-29.913967,8.630747,2.013676,0.88384,-0.467789,0.529147,0.574957],[-209.819397,-29.177343,12.790849,2.013676,0.88384,-0.467789,0.25428,0.198487],[-210.209259,-29.913967,12.790849,2.013676,0.88384,-0.467789,0.529147,0.198486],[-209.852097,-29.160034,11.947412,2.013676,0.88384,-0.467789,0.225283,0.545954],[-210.209259,-29.913967,11.947413,2.013676,0.88384,-0.467789,0.529147,0.574957],[-211.847031,-33.008354,2.840849,2.013676,0.88384,-0.467789,0.254282,0.198486],[-212.236893,-33.744976,2.840849,2.013676,0.88384,-0.467789,0.529146,0.198487],[-211.87973,-32.991043,1.997413,2.013676,0.88384,-0.467789,0.225286,0.545945],[-212.236893,-33.744976,1.997413,2.013676,0.88384,-0.467789,0.529151,0.574953],[-211.847031,-33.008354,6.157516,2.013676,0.88384,-0.467789,0.254282,0.198486],[-212.236893,-33.744976,6.157516,2.013676,0.88384,-0.467789,0.529146,0.198487],[-211.87973,-32.991043,5.31408,2.013676,0.88384,-0.467789,0.225286,0.545945],[-212.236893,-33.744976,5.31408,2.013676,0.88384,-0.467789,0.529151,0.574953],[-211.847031,-33.008354,9.474182,2.013676,0.88384,-0.467789,0.254282,0.198486],[-212.236893,-33.744976,9.474182,2.013676,0.88384,-0.467789,0.529146,0.198487],[-211.87973,-32.991043,8.630746,2.013676,0.88384,-0.467789,0.225286,0.545945],[-212.236893,-33.744976,8.630747,2.013676,0.88384,-0.467789,0.529151,0.574953],[-211.847031,-33.008354,12.790849,2.013676,0.88384,-0.467789,0.254282,0.198486],[-212.236893,-33.744976,12.790849,2.013676,0.88384,-0.467789,0.529146,0.198487],[-211.87973,-32.991043,11.947412,2.013676,0.88384,-0.467789,0.225286,0.545945],[-212.236893,-33.744976,11.947413,2.013676,0.88384,-0.467789,0.529151,0.574953],[-213.874649,-36.839363,2.840849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-214.264526,-37.575989,2.840849,2.013676,0.88384,-0.467789,0.52915,0.198485],[-213.907364,-36.822056,1.997413,2.013676,0.88384,-0.467789,0.225285,0.54595],[-214.264526,-37.575989,1.997413,2.013676,0.88384,-0.467789,0.529152,0.574952],[-213.874649,-36.839363,6.157516,2.013676,0.88384,-0.467789,0.254284,0.198484],[-214.264526,-37.575989,6.157516,2.013676,0.88384,-0.467789,0.52915,0.198485],[-213.907364,-36.822056,5.31408,2.013676,0.88384,-0.467789,0.225285,0.545949],[-214.264526,-37.575989,5.31408,2.013676,0.88384,-0.467789,0.529152,0.574951],[-213.874649,-36.839363,9.474182,2.013676,0.88384,-0.467789,0.254284,0.198484],[-214.264526,-37.575989,9.474182,2.013676,0.88384,-0.467789,0.52915,0.198485],[-213.907364,-36.822056,8.630746,2.013676,0.88384,-0.467789,0.225285,0.545949],[-214.264526,-37.575989,8.630747,2.013676,0.88384,-0.467789,0.529152,0.574951],[-213.874649,-36.839363,12.790849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-214.264526,-37.575989,12.790849,2.013676,0.88384,-0.467789,0.52915,0.198485],[-213.907364,-36.822056,11.947412,2.013676,0.88384,-0.467789,0.225285,0.545949],[-214.264526,-37.575989,11.947413,2.013676,0.88384,-0.467789,0.529152,0.574951],[-215.902283,-40.67038,2.840849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-216.29216,-41.407001,2.840849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-215.934998,-40.653069,1.997413,2.013676,0.88384,-0.467789,0.225283,0.545955],[-216.29216,-41.407001,1.997413,2.013676,0.88384,-0.467789,0.529152,0.574951],[-215.902283,-40.67038,6.157516,2.013676,0.88384,-0.467789,0.254284,0.198484],[-216.29216,-41.407001,6.157516,2.013676,0.88384,-0.467789,0.529152,0.198484],[-215.934998,-40.653069,5.31408,2.013676,0.88384,-0.467789,0.225283,0.545955],[-216.29216,-41.407001,5.31408,2.013676,0.88384,-0.467789,0.529152,0.574951],[-215.902283,-40.67038,9.474182,2.013676,0.88384,-0.467789,0.254284,0.198484],[-216.29216,-41.407001,9.474182,2.013676,0.88384,-0.467789,0.529152,0.198484],[-215.934998,-40.653069,8.630746,2.013676,0.88384,-0.467789,0.225283,0.545955],[-216.29216,-41.407001,8.630747,2.013676,0.88384,-0.467789,0.529152,0.574951],[-215.902283,-40.67038,12.790849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-216.29216,-41.407001,12.790849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-215.934998,-40.653069,11.947412,2.013676,0.88384,-0.467789,0.225283,0.545955],[-216.29216,-41.407001,11.947413,2.013676,0.88384,-0.467789,0.529152,0.574951],[-217.929916,-44.501392,2.840849,2.013676,0.88384,-0.467789,0.25428,0.198487],[-218.319794,-45.238014,2.840849,2.013676,0.88384,-0.467789,0.529148,0.198486],[-217.962616,-44.484081,1.997413,2.013676,0.88384,-0.467789,0.225285,0.545949],[-218.319794,-45.238014,1.997413,2.013676,0.88384,-0.467789,0.52915,0.574954],[-217.929916,-44.501392,6.157516,2.013676,0.88384,-0.467789,0.25428,0.198487],[-218.319794,-45.238014,6.157516,2.013676,0.88384,-0.467789,0.529148,0.198486],[-217.962616,-44.484081,5.31408,2.013676,0.88384,-0.467789,0.225285,0.545949],[-218.319794,-45.238014,5.31408,2.013676,0.88384,-0.467789,0.52915,0.574954],[-217.929916,-44.501392,9.474182,2.013676,0.88384,-0.467789,0.25428,0.198487],[-218.319794,-45.238014,9.474182,2.013676,0.88384,-0.467789,0.529148,0.198486],[-217.962616,-44.484081,8.630746,2.013676,0.88384,-0.467789,0.225285,0.545949],[-218.319794,-45.238014,8.630747,2.013676,0.88384,-0.467789,0.52915,0.574954],[-217.929916,-44.501392,12.790849,2.013676,0.88384,-0.467789,0.25428,0.198487],[-218.319794,-45.238014,12.790849,2.013676,0.88384,-0.467789,0.529148,0.198486],[-217.962616,-44.484081,11.947412,2.013676,0.88384,-0.467789,0.225285,0.545949],[-218.319794,-45.238014,11.947413,2.013676,0.88384,-0.467789,0.52915,0.574954],[-219.95755,-48.332405,2.840849,2.013676,0.88384,-0.467789,0.254286,0.198483],[-220.347427,-49.069027,2.840849,2.013676,0.88384,-0.467789,0.52915,0.198485],[-219.99025,-48.315094,1.997413,2.013676,0.88384,-0.467789,0.225285,0.545949],[-220.347427,-49.069027,1.997413,2.013676,0.88384,-0.467789,0.52915,0.574953],[-219.95755,-48.332405,6.157516,2.013676,0.88384,-0.467789,0.254286,0.198483],[-220.347427,-49.069027,6.157516,2.013676,0.88384,-0.467789,0.52915,0.198485],[-219.99025,-48.315094,5.31408,2.013676,0.88384,-0.467789,0.225285,0.545949],[-220.347427,-49.069027,5.31408,2.013676,0.88384,-0.467789,0.52915,0.574953],[-219.95755,-48.332405,9.474182,2.013676,0.88384,-0.467789,0.254286,0.198483],[-220.347427,-49.069027,9.474182,2.013676,0.88384,-0.467789,0.52915,0.198485],[-219.99025,-48.315094,8.630746,2.013676,0.88384,-0.467789,0.225285,0.545949],[-220.347427,-49.069027,8.630747,2.013676,0.88384,-0.467789,0.52915,0.574953],[-219.95755,-48.332405,12.790849,2.013676,0.88384,-0.467789,0.254286,0.198483],[-220.347427,-49.069027,12.790849,2.013676,0.88384,-0.467789,0.52915,0.198485],[-219.99025,-48.315094,11.947412,2.013676,0.88384,-0.467789,0.225285,0.545949],[-220.347427,-49.069027,11.947413,2.013676,0.88384,-0.467789,0.52915,0.574953],[-216.493362,-55.897915,2.840849,2.013676,0.953726,0.300676,0.254286,0.198483],[-216.242767,-56.692787,2.840849,2.013676,0.953726,0.300676,0.529152,0.198484],[-216.528656,-55.909042,1.997413,2.013676,0.953726,0.300676,0.225285,0.54595],[-216.242767,-56.692787,1.997413,2.013676,0.953726,0.300676,0.52915,0.574954],[-216.493362,-55.897915,6.157516,2.013676,0.953726,0.300676,0.254286,0.198483],[-216.242767,-56.692787,6.157516,2.013676,0.953726,0.300676,0.529152,0.198484],[-216.528656,-55.909042,5.31408,2.013676,0.953726,0.300676,0.225285,0.54595],[-216.242767,-56.692787,5.31408,2.013676,0.953726,0.300676,0.529152,0.574952],[-216.493362,-55.897915,9.474182,2.013676,0.953726,0.300676,0.254286,0.198483],[-216.242767,-56.692787,9.474182,2.013676,0.953726,0.300676,0.529152,0.198484],[-216.528656,-55.909042,8.630746,2.013676,0.953726,0.300676,0.225285,0.54595],[-216.242767,-56.692787,8.630747,2.013676,0.953726,0.300676,0.529152,0.574952],[-216.493362,-55.897915,12.790849,2.013676,0.953726,0.300676,0.254286,0.198483],[-216.242767,-56.692787,12.790849,2.013676,0.953726,0.300676,0.529152,0.198484],[-216.528656,-55.909042,11.947412,2.013676,0.953726,0.300676,0.225285,0.54595],[-216.242767,-56.692787,11.947413,2.013676,0.953726,0.300676,0.529152,0.574952],[-215.410934,-59.331329,2.840849,2.013676,0.953726,0.300676,0.254282,0.198486],[-215.160339,-60.126202,2.840849,2.013676,0.953726,0.300676,0.52915,0.198485],[-215.446213,-59.342457,1.997413,2.013676,0.953726,0.300676,0.225283,0.545954],[-215.160339,-60.126202,1.997413,2.013676,0.953726,0.300676,0.52915,0.574953],[-215.410934,-59.331329,6.157516,2.013676,0.953726,0.300676,0.254282,0.198486],[-215.160339,-60.126202,6.157516,2.013676,0.953726,0.300676,0.52915,0.198485],[-215.446213,-59.342457,5.31408,2.013676,0.953726,0.300676,0.225283,0.545955],[-215.160339,-60.126202,5.31408,2.013676,0.953726,0.300676,0.52915,0.574953],[-215.410934,-59.331329,9.474182,2.013676,0.953726,0.300676,0.254282,0.198486],[-215.160339,-60.126202,9.474182,2.013676,0.953726,0.300676,0.52915,0.198485],[-215.446213,-59.342457,8.630746,2.013676,0.953726,0.300676,0.225283,0.545955],[-215.160339,-60.126202,8.630747,2.013676,0.953726,0.300676,0.52915,0.574953],[-215.410934,-59.331329,12.790849,2.013676,0.953726,0.300676,0.254282,0.198486],[-215.160339,-60.126202,12.790849,2.013676,0.953726,0.300676,0.52915,0.198485],[-215.446213,-59.342457,11.947412,2.013676,0.953726,0.300676,0.225283,0.545955],[-215.160339,-60.126202,11.947413,2.013676,0.953726,0.300676,0.52915,0.574953],[-214.328491,-62.764744,2.840849,2.013676,0.953726,0.300676,0.254284,0.198484],[-214.077896,-63.559616,2.840849,2.013676,0.953726,0.300676,0.529152,0.198484],[-214.363785,-62.775871,1.997413,2.013676,0.953726,0.300676,0.225283,0.545955],[-214.077896,-63.559616,1.997413,2.013676,0.953726,0.300676,0.529152,0.574951],[-214.328491,-62.764744,6.157516,2.013676,0.953726,0.300676,0.254284,0.198484],[-214.077896,-63.559616,6.157516,2.013676,0.953726,0.300676,0.529152,0.198484],[-214.363785,-62.775871,5.31408,2.013676,0.953726,0.300676,0.225283,0.545955],[-214.077896,-63.559616,5.31408,2.013676,0.953726,0.300676,0.529152,0.574951],[-214.328491,-62.764744,9.474182,2.013676,0.953726,0.300676,0.254284,0.198484],[-214.077896,-63.559616,9.474182,2.013676,0.953726,0.300676,0.529152,0.198484],[-214.363785,-62.775871,8.630746,2.013676,0.953726,0.300676,0.225283,0.545955],[-214.077896,-63.559616,8.630747,2.013676,0.953726,0.300676,0.529152,0.574951],[-214.328491,-62.764744,12.790849,2.013676,0.953726,0.300676,0.254284,0.198484],[-214.077896,-63.559616,12.790849,2.013676,0.953726,0.300676,0.529152,0.198484],[-214.363785,-62.775871,11.947412,2.013676,0.953726,0.300676,0.225283,0.545955],[-214.077896,-63.559616,11.947413,2.013676,0.953726,0.300676,0.529152,0.574951],[-213.246063,-66.198158,2.840849,2.013676,0.953726,0.300676,0.25428,0.198487],[-212.995468,-66.993027,2.840849,2.013676,0.953726,0.300676,0.52915,0.198485],[-213.281342,-66.20929,1.997413,2.013676,0.953726,0.300676,0.225288,0.545941],[-212.995468,-66.993027,1.997413,2.013676,0.953726,0.300676,0.529152,0.574952],[-213.246063,-66.198158,6.157516,2.013676,0.953726,0.300676,0.25428,0.198487],[-212.995468,-66.993027,6.157516,2.013676,0.953726,0.300676,0.52915,0.198485],[-213.281342,-66.20929,5.31408,2.013676,0.953726,0.300676,0.225288,0.54594],[-212.995468,-66.993027,5.31408,2.013676,0.953726,0.300676,0.529152,0.574952],[-213.246063,-66.198158,9.474182,2.013676,0.953726,0.300676,0.25428,0.198487],[-212.995468,-66.993027,9.474182,2.013676,0.953726,0.300676,0.52915,0.198485],[-213.281342,-66.20929,8.630746,2.013676,0.953726,0.300676,0.225288,0.54594],[-212.995468,-66.993027,8.630747,2.013676,0.953726,0.300676,0.529152,0.574952],[-213.246063,-66.198158,12.790849,2.013676,0.953726,0.300676,0.25428,0.198487],[-212.995468,-66.993027,12.790849,2.013676,0.953726,0.300676,0.52915,0.198485],[-213.281342,-66.20929,11.947412,2.013676,0.953726,0.300676,0.225288,0.54594],[-212.995468,-66.993027,11.947413,2.013676,0.953726,0.300676,0.529152,0.574952],[-212.16362,-69.631577,2.840849,2.013676,0.953726,0.300676,0.25428,0.198488],[-211.913025,-70.426445,2.840849,2.013676,0.953726,0.300676,0.529154,0.198484],[-212.198914,-69.6427,1.997413,2.013676,0.953726,0.300676,0.225285,0.545949],[-211.913025,-70.426445,1.997413,2.013676,0.953726,0.300676,0.529154,0.574949],[-212.16362,-69.631577,6.157516,2.013676,0.953726,0.300676,0.25428,0.198488],[-211.913025,-70.426445,6.157516,2.013676,0.953726,0.300676,0.529154,0.198484],[-212.198914,-69.6427,5.31408,2.013676,0.953726,0.300676,0.225285,0.545949],[-211.913025,-70.426445,5.31408,2.013676,0.953726,0.300676,0.529154,0.57495],[-212.16362,-69.631577,9.474182,2.013676,0.953726,0.300676,0.25428,0.198488],[-211.913025,-70.426445,9.474182,2.013676,0.953726,0.300676,0.529154,0.198484],[-212.198914,-69.6427,8.630746,2.013676,0.953726,0.300676,0.225285,0.545949],[-211.913025,-70.426445,8.630747,2.013676,0.953726,0.300676,0.529154,0.57495],[-212.16362,-69.631577,12.790849,2.013676,0.953726,0.300676,0.25428,0.198488],[-211.913025,-70.426445,12.790849,2.013676,0.953726,0.300676,0.529154,0.198484],[-212.198914,-69.6427,11.947412,2.013676,0.953726,0.300676,0.225285,0.545949],[-211.913025,-70.426445,11.947413,2.013676,0.953726,0.300676,0.529154,0.57495],[-211.081192,-73.064987,2.840849,2.013676,0.953726,0.300676,0.254288,0.198482],[-210.830597,-73.859863,2.840849,2.013676,0.953726,0.300676,0.529154,0.198484],[-211.116486,-73.076111,1.997413,2.013676,0.953726,0.300676,0.225283,0.545954],[-210.830597,-73.859863,1.997413,2.013676,0.953726,0.300676,0.52915,0.574954],[-211.081192,-73.064987,6.157516,2.013676,0.953726,0.300676,0.254288,0.198482],[-210.830597,-73.859863,6.157516,2.013676,0.953726,0.300676,0.529154,0.198484],[-211.116486,-73.076111,5.31408,2.013676,0.953726,0.300676,0.225283,0.545952],[-210.830597,-73.859863,5.31408,2.013676,0.953726,0.300676,0.52915,0.574954],[-211.081192,-73.064987,9.474182,2.013676,0.953726,0.300676,0.254288,0.198482],[-210.830597,-73.859863,9.474182,2.013676,0.953726,0.300676,0.529154,0.198484],[-211.116486,-73.076111,8.630746,2.013676,0.953726,0.300676,0.225283,0.545952],[-210.830597,-73.859863,8.630747,2.013676,0.953726,0.300676,0.52915,0.574954],[-211.081192,-73.064987,12.790849,2.013676,0.953726,0.300676,0.254288,0.198482],[-210.830597,-73.859863,12.790849,2.013676,0.953726,0.300676,0.529154,0.198484],[-211.116486,-73.076111,11.947412,2.013676,0.953726,0.300676,0.225283,0.545952],[-210.830597,-73.859863,11.947413,2.013676,0.953726,0.300676,0.52915,0.574954],[-209.998764,-76.498405,2.840849,1.789935,0.953726,0.300676,0.254284,0.198484],[-209.748169,-77.293274,2.840849,1.789935,0.953726,0.300676,0.52915,0.198485],[-210.034042,-76.509529,1.997413,1.789935,0.953726,0.300676,0.225285,0.545949],[-209.748169,-77.293274,1.997413,1.789935,0.953726,0.300676,0.529154,0.574949],[-209.998764,-76.498405,6.157516,2.013676,0.953726,0.300676,0.254284,0.198484],[-209.748169,-77.293274,6.157516,2.013676,0.953726,0.300676,0.52915,0.198485],[-210.034042,-76.509529,5.31408,2.013676,0.953726,0.300676,0.225285,0.545949],[-209.748169,-77.293274,5.31408,2.013676,0.953726,0.300676,0.529154,0.57495],[-209.998764,-76.498405,9.474182,2.013676,0.953726,0.300676,0.254284,0.198484],[-209.748169,-77.293274,9.474182,2.013676,0.953726,0.300676,0.52915,0.198485],[-210.034042,-76.509529,8.630746,2.013676,0.953726,0.300676,0.225285,0.545949],[-209.748169,-77.293274,8.630747,2.013676,0.953726,0.300676,0.529154,0.57495],[-209.998764,-76.498405,12.790849,2.013676,0.953726,0.300676,0.254284,0.198484],[-209.748169,-77.293274,12.790849,2.013676,0.953726,0.300676,0.52915,0.198485],[-210.034042,-76.509529,11.947412,2.013676,0.953726,0.300676,0.225285,0.545949],[-209.748169,-77.293274,11.947413,2.013676,0.953726,0.300676,0.529154,0.57495],[-208.916321,-79.931816,2.840849,1.789935,0.953726,0.300676,0.254286,0.198484],[-208.665726,-80.726685,2.840849,1.789935,0.953726,0.300676,0.52915,0.198485],[-208.951614,-79.942947,1.997413,1.566193,0.953726,0.300676,0.225281,0.545959],[-208.665726,-80.726685,1.997413,1.566193,0.953726,0.300676,0.52915,0.574953],[-208.916321,-79.931816,6.157516,2.013676,0.953726,0.300676,0.254286,0.198484],[-208.665726,-80.726685,6.157516,2.013676,0.953726,0.300676,0.52915,0.198485],[-208.951614,-79.942947,5.31408,2.013676,0.953726,0.300676,0.225281,0.545959],[-208.665726,-80.726685,5.31408,2.013676,0.953726,0.300676,0.52915,0.574953],[-208.916321,-79.931816,9.474182,2.013676,0.953726,0.300676,0.254286,0.198484],[-208.665726,-80.726685,9.474182,2.013676,0.953726,0.300676,0.52915,0.198485],[-208.951614,-79.942947,8.630746,2.013676,0.953726,0.300676,0.225281,0.545959],[-208.665726,-80.726685,8.630747,2.013676,0.953726,0.300676,0.52915,0.574953],[-208.916321,-79.931816,12.790849,2.013676,0.953726,0.300676,0.254286,0.198484],[-208.665726,-80.726685,12.790849,2.013676,0.953726,0.300676,0.52915,0.198485],[-208.951614,-79.942947,11.947412,2.013676,0.953726,0.300676,0.225281,0.545959],[-208.665726,-80.726685,11.947413,2.013676,0.953726,0.300676,0.52915,0.574953],[-207.833893,-83.365234,2.840849,1.566193,0.953726,0.300676,0.254286,0.198483],[-207.583298,-84.160103,2.840849,1.566193,0.953726,0.300676,0.529154,0.198484],[-207.869171,-83.376358,1.997413,1.566193,0.953726,0.300676,0.225281,0.545956],[-207.583298,-84.160103,1.997413,1.566193,0.953726,0.300676,0.52915,0.574955],[-207.833893,-83.365234,6.157516,2.013676,0.953726,0.300676,0.254286,0.198483],[-207.583298,-84.160103,6.157516,2.013676,0.953726,0.300676,0.529154,0.198484],[-207.869171,-83.376358,5.31408,1.789935,0.953726,0.300676,0.225281,0.545956],[-207.583298,-84.160103,5.31408,1.789935,0.953726,0.300676,0.52915,0.574953],[-207.833893,-83.365234,9.474182,2.013676,0.953726,0.300676,0.254286,0.198483],[-207.583298,-84.160103,9.474182,2.013676,0.953726,0.300676,0.529154,0.198484],[-207.869171,-83.376358,8.630746,2.013676,0.953726,0.300676,0.225281,0.545956],[-207.583298,-84.160103,8.630747,2.013676,0.953726,0.300676,0.52915,0.574953],[-207.833893,-83.365234,12.790849,2.013676,0.953726,0.300676,0.254286,0.198483],[-207.583298,-84.160103,12.790849,2.013676,0.953726,0.300676,0.529154,0.198484],[-207.869171,-83.376358,11.947412,2.013676,0.953726,0.300676,0.225281,0.545956],[-207.583298,-84.160103,11.947413,2.013676,0.953726,0.300676,0.52915,0.574953],[-206.75145,-86.798645,2.840849,1.342451,0.953726,0.300676,0.25428,0.198488],[-206.500854,-87.593513,2.840849,1.118709,0.953726,0.300676,0.52915,0.198485],[-206.786743,-86.809769,1.997413,1.118709,0.953726,0.300676,0.225283,0.545952],[-206.500854,-87.593513,1.997413,1.118709,0.953726,0.300676,0.52915,0.574953],[-206.75145,-86.798645,6.157516,2.013676,0.953726,0.300676,0.25428,0.198488],[-206.500854,-87.593513,6.157516,2.013676,0.953726,0.300676,0.52915,0.198485],[-206.786743,-86.809769,5.31408,1.789935,0.953726,0.300676,0.225283,0.545952],[-206.500854,-87.593513,5.31408,1.566193,0.953726,0.300676,0.52915,0.574953],[-206.75145,-86.798645,9.474182,2.013676,0.953726,0.300676,0.25428,0.198488],[-206.500854,-87.593513,9.474182,2.013676,0.953726,0.300676,0.52915,0.198485],[-206.786743,-86.809769,8.630746,2.013676,0.953726,0.300676,0.225283,0.545952],[-206.500854,-87.593513,8.630747,2.013676,0.953726,0.300676,0.52915,0.574953],[-206.75145,-86.798645,12.790849,2.013676,0.953726,0.300676,0.25428,0.198488],[-206.500854,-87.593513,12.790849,2.013676,0.953726,0.300676,0.52915,0.198485],[-206.786743,-86.809769,11.947412,2.013676,0.953726,0.300676,0.225283,0.545952],[-206.500854,-87.593513,11.947413,2.013676,0.953726,0.300676,0.52915,0.574953],[-205.669022,-90.232063,6.230202,2.013676,0.953726,0.300676,0.254284,0.176823],[-205.418427,-91.026932,6.230202,2.013676,0.953726,0.300676,0.529152,0.176824],[-205.7043,-90.243195,5.463305,1.566193,0.953726,0.300676,0.225279,0.49108],[-205.418427,-91.026932,5.463304,1.566193,0.953726,0.300676,0.529152,0.520074],[-205.669022,-90.232063,9.474182,2.013676,0.953726,0.300676,0.254284,0.198484],[-205.418427,-91.026932,9.474182,2.013676,0.953726,0.300676,0.529152,0.198484],[-205.7043,-90.243195,8.630746,2.013676,0.953726,0.300676,0.225283,0.545952],[-205.418427,-91.026932,8.630747,2.013676,0.953726,0.300676,0.529152,0.574951],[-205.669022,-90.232063,12.790849,2.013676,0.953726,0.300676,0.254284,0.198484],[-205.418427,-91.026932,12.790849,2.013676,0.953726,0.300676,0.529152,0.198484],[-205.7043,-90.243195,11.947412,2.013676,0.953726,0.300676,0.225283,0.545952],[-205.418427,-91.026932,11.947413,2.013676,0.953726,0.300676,0.529152,0.574951],[-204.586578,-93.665482,6.230202,2.013676,0.953726,0.300676,0.25428,0.176827],[-204.335983,-94.46035,6.230202,2.013676,0.953726,0.300676,0.52915,0.176825],[-204.621872,-93.676605,5.463305,1.566193,0.953726,0.300676,0.225285,0.491072],[-204.335983,-94.46035,5.463304,1.566193,0.953726,0.300676,0.52915,0.520076],[-204.586578,-93.665482,9.474182,2.013676,0.953726,0.300676,0.25428,0.198487],[-204.335983,-94.46035,9.474182,2.013676,0.953726,0.300676,0.52915,0.198485],[-204.621872,-93.676605,8.630746,2.013676,0.953726,0.300676,0.225281,0.545952],[-204.335983,-94.46035,8.630747,2.013676,0.953726,0.300676,0.52915,0.574953],[-204.586578,-93.665482,12.790849,2.013676,0.953726,0.300676,0.25428,0.198487],[-204.335983,-94.46035,12.790849,2.013676,0.953726,0.300676,0.52915,0.198485],[-204.621872,-93.676605,11.947412,2.013676,0.953726,0.300676,0.225281,0.545952],[-204.335983,-94.46035,11.947413,2.013676,0.953726,0.300676,0.52915,0.574953],[-203.50415,-97.098892,2.840849,1.118709,0.953726,0.300676,0.254284,0.198484],[-203.253555,-97.893761,2.840849,1.342451,0.953726,0.300676,0.529154,0.198483],[-203.539444,-97.110016,1.997413,1.118709,0.953726,0.300676,0.225281,0.545956],[-203.253555,-97.893761,1.997413,1.118709,0.953726,0.300676,0.52915,0.574953],[-203.50415,-97.098892,6.157516,2.013676,0.953726,0.300676,0.254284,0.198484],[-203.253555,-97.893761,6.157516,2.013676,0.953726,0.300676,0.529154,0.198483],[-203.539444,-97.110016,5.31408,1.566193,0.953726,0.300676,0.225281,0.545956],[-203.253555,-97.893761,5.31408,1.789935,0.953726,0.300676,0.52915,0.574953],[-203.50415,-97.098892,9.474182,2.013676,0.953726,0.300676,0.254284,0.198484],[-203.253555,-97.893761,9.474182,2.013676,0.953726,0.300676,0.529154,0.198483],[-203.539444,-97.110016,8.630746,2.013676,0.953726,0.300676,0.225281,0.545956],[-203.253555,-97.893761,8.630747,2.013676,0.953726,0.300676,0.52915,0.574953],[-203.50415,-97.098892,12.790849,2.013676,0.953726,0.300676,0.254284,0.198484],[-203.253555,-97.893761,12.790849,2.013676,0.953726,0.300676,0.529154,0.198483],[-203.539444,-97.110016,11.947412,2.013676,0.953726,0.300676,0.225281,0.545956],[-203.253555,-97.893761,11.947413,2.013676,0.953726,0.300676,0.52915,0.574953],[-202.255096,-101.060814,2.281923,1.566193,0.953726,0.300676,0.808437,0.604333],[-202.421722,-100.532303,6.157516,2.013676,0.953726,0.300676,0.254284,0.198484],[-202.171127,-101.327179,6.157516,2.013676,0.953726,0.300676,0.52915,0.198486],[-202.457001,-100.543434,5.31408,1.789935,0.953726,0.300676,0.225285,0.545947],[-202.171127,-101.327179,5.31408,1.789935,0.953726,0.300676,0.529154,0.574949],[-202.421722,-100.532303,9.474182,2.013676,0.953726,0.300676,0.254284,0.198484],[-202.171127,-101.327179,9.474182,2.013676,0.953726,0.300676,0.52915,0.198486],[-202.457001,-100.543434,8.630746,2.013676,0.953726,0.300676,0.225285,0.545947],[-202.171127,-101.327179,8.630747,2.013676,0.953726,0.300676,0.529154,0.574949],[-202.421722,-100.532303,12.790849,2.013676,0.953726,0.300676,0.254284,0.198484],[-202.171127,-101.327179,12.790849,2.013676,0.953726,0.300676,0.52915,0.198486],[-202.457001,-100.543434,11.947412,2.013676,0.953726,0.300676,0.225285,0.545947],[-202.171127,-101.327179,11.947413,2.013676,0.953726,0.300676,0.529154,0.574949],[-202.352524,-104.134193,2.128846,1.566193,0.88384,-0.467789,0.374718,0.502282],[-202.352524,-104.134193,5.445513,2.013676,0.88384,-0.467789,0.374718,0.502282],[-202.352524,-104.134193,8.762179,2.013676,0.88384,-0.467789,0.374718,0.502282],[-202.352524,-104.134193,12.078846,2.013676,0.88384,-0.467789,0.374718,0.502282],[-205.119888,-109.362862,2.840849,1.789935,0.88384,-0.467789,0.254288,0.198482],[-205.509766,-110.09948,2.840849,1.789935,0.88384,-0.467789,0.529152,0.198484],[-205.152588,-109.345551,1.997413,1.566193,0.88384,-0.467789,0.225281,0.545959],[-205.509766,-110.09948,1.997413,1.789935,0.88384,-0.467789,0.529152,0.574951],[-205.119888,-109.362862,6.157516,2.013676,0.88384,-0.467789,0.254288,0.198482],[-205.509766,-110.09948,6.157516,2.013676,0.88384,-0.467789,0.529152,0.198484],[-205.152588,-109.345551,5.31408,2.013676,0.88384,-0.467789,0.225281,0.545959],[-205.509766,-110.09948,5.31408,2.013676,0.88384,-0.467789,0.529152,0.574951],[-205.119888,-109.362862,9.474182,2.013676,0.88384,-0.467789,0.254288,0.198482],[-205.509766,-110.09948,9.474182,2.013676,0.88384,-0.467789,0.529152,0.198484],[-205.152588,-109.345551,8.630746,2.013676,0.88384,-0.467789,0.225281,0.545959],[-205.509766,-110.09948,8.630747,2.013676,0.88384,-0.467789,0.529152,0.574951],[-205.119888,-109.362862,12.790849,2.013676,0.88384,-0.467789,0.254288,0.198482],[-205.509766,-110.09948,12.790849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-205.152588,-109.345551,11.947412,2.013676,0.88384,-0.467789,0.225281,0.545959],[-205.509766,-110.09948,11.947413,2.013676,0.88384,-0.467789,0.529152,0.574951],[-206.813293,-112.562363,2.840849,1.789935,0.88384,-0.467789,0.254284,0.198484],[-207.203156,-113.298988,2.840849,1.789935,0.88384,-0.467789,0.529148,0.198486],[-206.845993,-112.545052,1.997413,1.789935,0.88384,-0.467789,0.225285,0.54595],[-207.203156,-113.298988,1.997413,1.789935,0.88384,-0.467789,0.529148,0.574956],[-206.813293,-112.562363,6.157516,2.013676,0.88384,-0.467789,0.254284,0.198484],[-207.203156,-113.298988,6.157516,2.013676,0.88384,-0.467789,0.529148,0.198486],[-206.845993,-112.545052,5.31408,2.013676,0.88384,-0.467789,0.225285,0.54595],[-207.203156,-113.298988,5.31408,2.013676,0.88384,-0.467789,0.529148,0.574956],[-206.813293,-112.562363,9.474182,2.013676,0.88384,-0.467789,0.254284,0.198484],[-207.203156,-113.298988,9.474182,2.013676,0.88384,-0.467789,0.529148,0.198486],[-206.845993,-112.545052,8.630746,2.013676,0.88384,-0.467789,0.225285,0.54595],[-207.203156,-113.298988,8.630747,2.013676,0.88384,-0.467789,0.529148,0.574956],[-206.813293,-112.562363,12.790849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-207.203156,-113.298988,12.790849,2.013676,0.88384,-0.467789,0.529148,0.198486],[-206.845993,-112.545052,11.947412,2.013676,0.88384,-0.467789,0.225285,0.54595],[-207.203156,-113.298988,11.947413,2.013676,0.88384,-0.467789,0.529148,0.574956],[-208.506683,-115.761864,2.840849,1.789935,0.88384,-0.467789,0.254284,0.198484],[-208.896545,-116.498489,2.840849,1.789935,0.88384,-0.467789,0.529152,0.198484],[-208.539383,-115.744553,1.997413,1.789935,0.88384,-0.467789,0.225288,0.545942],[-208.896545,-116.498489,1.997413,1.789935,0.88384,-0.467789,0.529156,0.574948],[-208.506683,-115.761864,6.157516,2.013676,0.88384,-0.467789,0.254284,0.198484],[-208.896545,-116.498489,6.157516,2.013676,0.88384,-0.467789,0.529152,0.198484],[-208.539383,-115.744553,5.31408,2.013676,0.88384,-0.467789,0.225288,0.545941],[-208.896545,-116.498489,5.31408,2.013676,0.88384,-0.467789,0.529156,0.574948],[-208.506683,-115.761864,9.474182,2.013676,0.88384,-0.467789,0.254284,0.198484],[-208.896545,-116.498489,9.474182,2.013676,0.88384,-0.467789,0.529152,0.198484],[-208.539383,-115.744553,8.630746,2.013676,0.88384,-0.467789,0.225288,0.545941],[-208.896545,-116.498489,8.630747,2.013676,0.88384,-0.467789,0.529156,0.574948],[-208.506683,-115.761864,12.790849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-208.896545,-116.498489,12.790849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-208.539383,-115.744553,11.947412,2.013676,0.88384,-0.467789,0.225288,0.545941],[-208.896545,-116.498489,11.947413,2.013676,0.88384,-0.467789,0.529156,0.574948],[-210.200073,-118.961365,2.840849,1.789935,0.88384,-0.467789,0.254284,0.198485],[-210.589951,-119.69799,2.840849,1.789935,0.88384,-0.467789,0.529152,0.198484],[-210.232773,-118.944061,1.997413,1.789935,0.88384,-0.467789,0.225285,0.545949],[-210.589951,-119.69799,1.997413,1.789935,0.88384,-0.467789,0.529152,0.574951],[-210.200073,-118.961365,6.157516,2.013676,0.88384,-0.467789,0.254284,0.198485],[-210.589951,-119.69799,6.157516,2.013676,0.88384,-0.467789,0.529152,0.198484],[-210.232773,-118.944061,5.31408,2.013676,0.88384,-0.467789,0.225285,0.545949],[-210.589951,-119.69799,5.31408,2.013676,0.88384,-0.467789,0.529152,0.574952],[-210.200073,-118.961365,9.474182,2.013676,0.88384,-0.467789,0.254284,0.198485],[-210.589951,-119.69799,9.474182,2.013676,0.88384,-0.467789,0.529152,0.198484],[-210.232773,-118.944061,8.630746,2.013676,0.88384,-0.467789,0.225285,0.545949],[-210.589951,-119.69799,8.630747,2.013676,0.88384,-0.467789,0.529152,0.574952],[-210.200073,-118.961365,12.790849,2.013676,0.88384,-0.467789,0.254284,0.198485],[-210.589951,-119.69799,12.790849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-210.232773,-118.944061,11.947412,2.013676,0.88384,-0.467789,0.225285,0.545949],[-210.589951,-119.69799,11.947413,2.013676,0.88384,-0.467789,0.529152,0.574952],[-211.893463,-122.160866,2.840849,2.013676,0.88384,-0.467789,0.25428,0.198487],[-212.28334,-122.897491,2.840849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-211.926178,-122.143562,1.997413,2.013676,0.88384,-0.467789,0.225285,0.545949],[-212.28334,-122.897491,1.997413,2.013676,0.88384,-0.467789,0.529148,0.574956],[-211.893463,-122.160866,6.157516,2.013676,0.88384,-0.467789,0.25428,0.198487],[-212.28334,-122.897491,6.157516,2.013676,0.88384,-0.467789,0.529152,0.198484],[-211.926178,-122.143562,5.31408,2.013676,0.88384,-0.467789,0.225285,0.545949],[-212.28334,-122.897491,5.31408,2.013676,0.88384,-0.467789,0.529148,0.574956],[-211.893463,-122.160866,9.474182,2.013676,0.88384,-0.467789,0.25428,0.198487],[-212.28334,-122.897491,9.474182,2.013676,0.88384,-0.467789,0.529152,0.198484],[-211.926178,-122.143562,8.630746,2.013676,0.88384,-0.467789,0.225285,0.545949],[-212.28334,-122.897491,8.630747,2.013676,0.88384,-0.467789,0.529148,0.574956],[-211.893463,-122.160866,12.790849,2.013676,0.88384,-0.467789,0.25428,0.198487],[-212.28334,-122.897491,12.790849,2.013676,0.88384,-0.467789,0.529152,0.198484],[-211.926178,-122.143562,11.947412,2.013676,0.88384,-0.467789,0.225285,0.545949],[-212.28334,-122.897491,11.947413,2.013676,0.88384,-0.467789,0.529148,0.574956],[-213.586868,-125.360374,2.840849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-213.97673,-126.097,2.840849,2.013676,0.88384,-0.467789,0.529148,0.198486],[-213.619568,-125.343063,1.997413,2.013676,0.88384,-0.467789,0.225281,0.545959],[-213.97673,-126.097,1.997413,2.013676,0.88384,-0.467789,0.529148,0.574955],[-213.586868,-125.360374,6.157516,2.013676,0.88384,-0.467789,0.254284,0.198484],[-213.97673,-126.097,6.157516,2.013676,0.88384,-0.467789,0.529148,0.198486],[-213.619568,-125.343063,5.31408,2.013676,0.88384,-0.467789,0.225281,0.545959],[-213.97673,-126.097,5.31408,2.013676,0.88384,-0.467789,0.529148,0.574956],[-213.586868,-125.360374,9.474182,2.013676,0.88384,-0.467789,0.254284,0.198484],[-213.97673,-126.097,9.474182,2.013676,0.88384,-0.467789,0.529148,0.198486],[-213.619568,-125.343063,8.630746,2.013676,0.88384,-0.467789,0.225281,0.545959],[-213.97673,-126.097,8.630747,2.013676,0.88384,-0.467789,0.529148,0.574956],[-213.586868,-125.360374,12.790849,2.013676,0.88384,-0.467789,0.254284,0.198484],[-213.97673,-126.097,12.790849,2.013676,0.88384,-0.467789,0.529148,0.198486],[-213.619568,-125.343063,11.947412,2.013676,0.88384,-0.467789,0.225281,0.545959],[-213.97673,-126.097,11.947413,2.013676,0.88384,-0.467789,0.529148,0.574956],[-202.012436,-134.842758,2.840849,1.789935,-0.883841,0.467788,0.254284,0.198484],[-201.622574,-134.10614,2.840849,1.789935,-0.883841,0.467788,0.52916,0.198482],[-201.979736,-134.860062,1.997413,1.789935,-0.883841,0.467788,0.225281,0.545959],[-201.622574,-134.10614,1.997413,1.789935,-0.883841,0.467788,0.52916,0.574943],[-202.012436,-134.842758,6.157516,1.789935,-0.883841,0.467788,0.254284,0.198484],[-201.622574,-134.10614,6.157516,1.789935,-0.883841,0.467788,0.52916,0.198482],[-201.979736,-134.860062,5.31408,1.789935,-0.883841,0.467788,0.225281,0.545959],[-201.622574,-134.10614,5.31408,1.789935,-0.883841,0.467788,0.52916,0.574943],[-202.012436,-134.842758,9.474182,1.789935,-0.883841,0.467788,0.254284,0.198484],[-201.622574,-134.10614,9.474182,1.789935,-0.883841,0.467788,0.52916,0.198482],[-201.979736,-134.860062,8.630746,1.789935,-0.883841,0.467788,0.225281,0.545959],[-201.622574,-134.10614,8.630747,1.789935,-0.883841,0.467788,0.52916,0.574943],[-202.012436,-134.842758,12.790849,2.013676,-0.883841,0.467788,0.254284,0.198484],[-201.622574,-134.10614,12.790849,2.013676,-0.883841,0.467788,0.52916,0.198482],[-201.979736,-134.860062,11.947412,1.789935,-0.883841,0.467788,0.225281,0.545959],[-201.622574,-134.10614,11.947413,1.789935,-0.883841,0.467788,0.52916,0.574943],[-200.153748,-131.330948,2.840849,1.566193,-0.883841,0.467788,0.254288,0.198481],[-199.76387,-130.594315,2.840849,1.566193,-0.883841,0.467788,0.529152,0.198484],[-200.121048,-131.348251,1.997413,1.566193,-0.883841,0.467788,0.225281,0.545959],[-199.76387,-130.594315,1.997413,1.566193,-0.883841,0.467788,0.529148,0.574956],[-200.153748,-131.330948,6.157516,1.789935,-0.883841,0.467788,0.254288,0.198481],[-199.76387,-130.594315,6.157516,1.789935,-0.883841,0.467788,0.529152,0.198484],[-200.121048,-131.348251,5.31408,1.789935,-0.883841,0.467788,0.225281,0.545959],[-199.76387,-130.594315,5.31408,1.789935,-0.883841,0.467788,0.529148,0.574956],[-200.153748,-131.330948,9.474182,1.789935,-0.883841,0.467788,0.254288,0.198481],[-199.76387,-130.594315,9.474182,1.789935,-0.883841,0.467788,0.529152,0.198484],[-200.121048,-131.348251,8.630746,1.789935,-0.883841,0.467788,0.225281,0.545959],[-199.76387,-130.594315,8.630747,1.789935,-0.883841,0.467788,0.529148,0.574956],[-200.153748,-131.330948,12.790849,1.789935,-0.883841,0.467788,0.254288,0.198481],[-199.76387,-130.594315,12.790849,1.789935,-0.883841,0.467788,0.529152,0.198484],[-200.121048,-131.348251,11.947412,1.789935,-0.883841,0.467788,0.225281,0.545959],[-199.76387,-130.594315,11.947413,1.789935,-0.883841,0.467788,0.529148,0.574956],[-198.295059,-127.81913,2.840849,1.566193,-0.883841,0.467788,0.254284,0.198484],[-197.905182,-127.082512,2.840849,1.566193,-0.883841,0.467788,0.529152,0.198484],[-198.26236,-127.836441,1.997413,1.566193,-0.883841,0.467788,0.225281,0.54596],[-197.905182,-127.082512,1.997413,1.566193,-0.883841,0.467788,0.529152,0.574951],[-198.295059,-127.81913,6.157516,1.566193,-0.883841,0.467788,0.254284,0.198484],[-197.905182,-127.082512,6.157516,1.566193,-0.883841,0.467788,0.529152,0.198484],[-198.26236,-127.836441,5.31408,1.566193,-0.883841,0.467788,0.225281,0.54596],[-197.905182,-127.082512,5.31408,1.566193,-0.883841,0.467788,0.529152,0.574951],[-198.295059,-127.81913,9.474182,1.789935,-0.883841,0.467788,0.254284,0.198484],[-197.905182,-127.082512,9.474182,1.789935,-0.883841,0.467788,0.529152,0.198484],[-198.26236,-127.836441,8.630746,1.789935,-0.883841,0.467788,0.225281,0.54596],[-197.905182,-127.082512,8.630747,1.789935,-0.883841,0.467788,0.529152,0.574951],[-198.295059,-127.81913,12.790849,1.789935,-0.883841,0.467788,0.254284,0.198484],[-197.905182,-127.082512,12.790849,1.789935,-0.883841,0.467788,0.529152,0.198484],[-198.26236,-127.836441,11.947412,1.789935,-0.883841,0.467788,0.225281,0.54596],[-197.905182,-127.082512,11.947413,1.789935,-0.883841,0.467788,0.529152,0.574951],[-196.436371,-124.30732,2.840849,1.566193,-0.883841,0.467788,0.254284,0.198484],[-196.046494,-123.570694,2.840849,1.566193,-0.883841,0.467788,0.529148,0.198486],[-196.403671,-124.324623,1.997413,1.566193,-0.883841,0.467788,0.225285,0.54595],[-196.046494,-123.570694,1.997413,1.566193,-0.883841,0.467788,0.529148,0.574956],[-196.436371,-124.30732,6.157516,1.566193,-0.883841,0.467788,0.254284,0.198484],[-196.046494,-123.570694,6.157516,1.566193,-0.883841,0.467788,0.529148,0.198486],[-196.403671,-124.324623,5.31408,1.566193,-0.883841,0.467788,0.225285,0.545949],[-196.046494,-123.570694,5.31408,1.566193,-0.883841,0.467788,0.529148,0.574956],[-196.436371,-124.30732,9.474182,1.566193,-0.883841,0.467788,0.254284,0.198484],[-196.046494,-123.570694,9.474182,1.566193,-0.883841,0.467788,0.529148,0.198486],[-196.403671,-124.324623,8.630746,1.566193,-0.883841,0.467788,0.225285,0.545949],[-196.046494,-123.570694,8.630747,1.566193,-0.883841,0.467788,0.529148,0.574956],[-196.436371,-124.30732,12.790849,1.789935,-0.883841,0.467788,0.254284,0.198484],[-196.046494,-123.570694,12.790849,1.789935,-0.883841,0.467788,0.529148,0.198486],[-196.403671,-124.324623,11.947412,1.789935,-0.883841,0.467788,0.225285,0.545949],[-196.046494,-123.570694,11.947413,1.789935,-0.883841,0.467788,0.529148,0.574956],[-194.577682,-120.795502,2.840849,1.566193,-0.883841,0.467788,0.254284,0.198484],[-194.187805,-120.058876,2.840849,1.566193,-0.883841,0.467788,0.529152,0.198484],[-194.544968,-120.812805,1.997413,1.566193,-0.883841,0.467788,0.225285,0.545949],[-194.187805,-120.058876,1.997413,1.566193,-0.883841,0.467788,0.529152,0.574952],[-194.577682,-120.795502,6.157516,1.566193,-0.883841,0.467788,0.254284,0.198484],[-194.187805,-120.058876,6.157516,1.566193,-0.883841,0.467788,0.529152,0.198484],[-194.544968,-120.812805,5.31408,1.566193,-0.883841,0.467788,0.225285,0.545949],[-194.187805,-120.058876,5.31408,1.566193,-0.883841,0.467788,0.529152,0.574952],[-194.577682,-120.795502,9.474182,1.566193,-0.883841,0.467788,0.254284,0.198484],[-194.187805,-120.058876,9.474182,1.566193,-0.883841,0.467788,0.529152,0.198484],[-194.544968,-120.812805,8.630746,1.566193,-0.883841,0.467788,0.225285,0.545949],[-194.187805,-120.058876,8.630747,1.566193,-0.883841,0.467788,0.529152,0.574952],[-194.577682,-120.795502,12.790849,1.789935,-0.883841,0.467788,0.254284,0.198484],[-194.187805,-120.058876,12.790849,1.789935,-0.883841,0.467788,0.529152,0.198484],[-194.544968,-120.812805,11.947412,1.789935,-0.883841,0.467788,0.225285,0.545949],[-194.187805,-120.058876,11.947413,1.789935,-0.883841,0.467788,0.529152,0.574952],[-192.718979,-117.283684,2.840849,1.342451,-0.883841,0.467788,0.254284,0.198484],[-192.329117,-116.547058,2.840849,1.342451,-0.883841,0.467788,0.529148,0.198486],[-192.686279,-117.300995,1.997413,1.342451,-0.883841,0.467788,0.225285,0.545949],[-192.329117,-116.547058,1.997413,1.342451,-0.883841,0.467788,0.529152,0.574951],[-192.718979,-117.283684,6.157516,1.342451,-0.883841,0.467788,0.254284,0.198484],[-192.329117,-116.547058,6.157516,1.342451,-0.883841,0.467788,0.529148,0.198486],[-192.686279,-117.300995,5.31408,1.342451,-0.883841,0.467788,0.225285,0.545949],[-192.329117,-116.547058,5.31408,1.342451,-0.883841,0.467788,0.529152,0.574952],[-192.718979,-117.283684,9.474182,1.566193,-0.883841,0.467788,0.254284,0.198484],[-192.329117,-116.547058,9.474182,1.566193,-0.883841,0.467788,0.529148,0.198486],[-192.686279,-117.300995,8.630746,1.566193,-0.883841,0.467788,0.225285,0.545949],[-192.329117,-116.547058,8.630747,1.566193,-0.883841,0.467788,0.529152,0.574952],[-192.718979,-117.283684,12.790849,1.789935,-0.883841,0.467788,0.254284,0.198484],[-192.329117,-116.547058,12.790849,1.789935,-0.883841,0.467788,0.529148,0.198486],[-192.686279,-117.300995,11.947412,1.789935,-0.883841,0.467788,0.225285,0.545949],[-192.329117,-116.547058,11.947413,1.789935,-0.883841,0.467788,0.529152,0.574952],[-190.860291,-113.771866,2.840849,1.566193,-0.883841,0.467788,0.254284,0.198484],[-190.470428,-113.03524,2.840849,1.566193,-0.883841,0.467788,0.529152,0.198484],[-190.827591,-113.789177,1.997413,1.566193,-0.883841,0.467788,0.225277,0.545966],[-190.470428,-113.03524,1.997413,1.566193,-0.883841,0.467788,0.529156,0.574947],[-190.860291,-113.771866,6.157516,1.566193,-0.883841,0.467788,0.254284,0.198484],[-190.470428,-113.03524,6.157516,1.566193,-0.883841,0.467788,0.529152,0.198484],[-190.827591,-113.789177,5.31408,1.566193,-0.883841,0.467788,0.225277,0.545968],[-190.470428,-113.03524,5.31408,1.566193,-0.883841,0.467788,0.529156,0.574948],[-190.860291,-113.771866,9.474182,1.789935,-0.883841,0.467788,0.254284,0.198484],[-190.470428,-113.03524,9.474182,1.789935,-0.883841,0.467788,0.529152,0.198484],[-190.827591,-113.789177,8.630746,1.789935,-0.883841,0.467788,0.225277,0.545968],[-190.470428,-113.03524,8.630747,1.789935,-0.883841,0.467788,0.529156,0.574948],[-190.860291,-113.771866,12.790849,1.789935,-0.883841,0.467788,0.254284,0.198484],[-190.470428,-113.03524,12.790849,1.789935,-0.883841,0.467788,0.529152,0.198484],[-190.827591,-113.789177,11.947412,1.789935,-0.883841,0.467788,0.225277,0.545968],[-190.470428,-113.03524,11.947413,1.789935,-0.883841,0.467788,0.529156,0.574948],[-189.001602,-110.260048,2.840849,1.342451,-0.883841,0.467788,0.254288,0.198482],[-188.611725,-109.523422,2.840849,1.342451,-0.883841,0.467788,0.529152,0.198484],[-188.968903,-110.277359,1.997413,1.342451,-0.883841,0.467788,0.225281,0.545959],[-188.611725,-109.523422,1.997413,1.342451,-0.883841,0.467788,0.529152,0.574953],[-189.001602,-110.260048,6.157516,1.342451,-0.883841,0.467788,0.254288,0.198482],[-188.611725,-109.523422,6.157516,1.342451,-0.883841,0.467788,0.529152,0.198484],[-188.968903,-110.277359,5.31408,1.342451,-0.883841,0.467788,0.225281,0.545956],[-188.611725,-109.523422,5.31408,1.342451,-0.883841,0.467788,0.529152,0.574951],[-189.001602,-110.260048,9.474182,1.342451,-0.883841,0.467788,0.254288,0.198482],[-188.611725,-109.523422,9.474182,1.342451,-0.883841,0.467788,0.529152,0.198484],[-188.968903,-110.277359,8.630746,1.342451,-0.883841,0.467788,0.225281,0.545956],[-188.611725,-109.523422,8.630747,1.342451,-0.883841,0.467788,0.529152,0.574951],[-189.001602,-110.260048,12.790849,1.566193,-0.883841,0.467788,0.254288,0.198482],[-188.611725,-109.523422,12.790849,1.566193,-0.883841,0.467788,0.529152,0.198484],[-188.968903,-110.277359,11.947412,1.566193,-0.883841,0.467788,0.225281,0.545956],[-188.611725,-109.523422,11.947413,1.566193,-0.883841,0.467788,0.529152,0.574951],[-187.142914,-106.748238,2.840849,1.342451,-0.883841,0.467788,0.254284,0.198485],[-186.753036,-106.011604,2.840849,1.342451,-0.883841,0.467788,0.529152,0.198484],[-187.110214,-106.765541,1.997413,1.342451,-0.883841,0.467788,0.225281,0.545956],[-186.753036,-106.011604,1.997413,1.342451,-0.883841,0.467788,0.529152,0.574951],[-187.142914,-106.748238,6.157516,1.342451,-0.883841,0.467788,0.254284,0.198485],[-186.753036,-106.011604,6.157516,1.342451,-0.883841,0.467788,0.529152,0.198484],[-187.110214,-106.765541,5.31408,1.342451,-0.883841,0.467788,0.225281,0.545956],[-186.753036,-106.011604,5.31408,1.342451,-0.883841,0.467788,0.529152,0.574953],[-187.142914,-106.748238,9.474182,1.342451,-0.883841,0.467788,0.254284,0.198485],[-186.753036,-106.011604,9.474182,1.342451,-0.883841,0.467788,0.529152,0.198484],[-187.110214,-106.765541,8.630746,1.342451,-0.883841,0.467788,0.225281,0.545956],[-186.753036,-106.011604,8.630747,1.342451,-0.883841,0.467788,0.529152,0.574953],[-187.142914,-106.748238,12.790849,1.566193,-0.883841,0.467788,0.254284,0.198485],[-186.753036,-106.011604,12.790849,1.566193,-0.883841,0.467788,0.529152,0.198484],[-187.110214,-106.765541,11.947412,1.566193,-0.883841,0.467788,0.225281,0.545956],[-186.753036,-106.011604,11.947413,1.566193,-0.883841,0.467788,0.529152,0.574953],[-186.804489,-101.968376,2.996282,1.789935,-0.953726,-0.300677,0.629843,0.196129],[-187.336685,-100.280281,2.996282,1.566193,-0.953726,-0.300677,0.629847,0.196128],[-186.804489,-101.968376,6.312949,1.789935,-0.953726,-0.300677,0.629843,0.196129],[-187.336685,-100.280281,6.312949,1.789935,-0.953726,-0.300677,0.629847,0.196128],[-187.070587,-101.124329,8.685641,1.789935,-0.953726,-0.300677,1.522795,0.527795],[-187.070587,-101.124329,12.002308,2.013676,-0.953726,-0.300677,1.522795,0.527795],[-188.29155,-97.25148,2.840849,1.566193,-0.953726,-0.300677,0.25428,0.198487],[-188.542145,-96.456612,2.840849,1.566193,-0.953726,-0.300677,0.52915,0.198485],[-188.256271,-97.240356,1.997413,1.342451,-0.953726,-0.300677,0.225285,0.545949],[-188.542145,-96.456612,1.997413,1.342451,-0.953726,-0.300677,0.52915,0.574953],[-188.29155,-97.25148,6.157516,1.789935,-0.953726,-0.300677,0.25428,0.198487],[-188.542145,-96.456612,6.157516,1.789935,-0.953726,-0.300677,0.52915,0.198485],[-188.256271,-97.240356,5.31408,1.789935,-0.953726,-0.300677,0.225285,0.545949],[-188.542145,-96.456612,5.31408,1.789935,-0.953726,-0.300677,0.52915,0.574954],[-188.29155,-97.25148,9.474182,1.789935,-0.953726,-0.300677,0.25428,0.198487],[-188.542145,-96.456612,9.474182,1.789935,-0.953726,-0.300677,0.52915,0.198485],[-188.256271,-97.240356,8.630746,1.789935,-0.953726,-0.300677,0.225285,0.545949],[-188.542145,-96.456612,8.630747,1.789935,-0.953726,-0.300677,0.52915,0.574954],[-188.29155,-97.25148,12.790849,2.013676,-0.953726,-0.300677,0.25428,0.198487],[-188.542145,-96.456612,12.790849,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-188.256271,-97.240356,11.947412,2.013676,-0.953726,-0.300677,0.225285,0.545949],[-188.542145,-96.456612,11.947413,2.013676,-0.953726,-0.300677,0.52915,0.574954],[-189.376892,-93.808899,6.134886,1.789935,-0.953726,-0.300677,0.254286,0.119062],[-189.627472,-93.01403,6.134886,1.789935,-0.953726,-0.300677,0.52915,0.119063],[-189.341599,-93.797768,5.572091,1.789935,-0.953726,-0.300677,0.225288,0.344725],[-189.627472,-93.01403,5.572091,1.566193,-0.953726,-0.300677,0.52915,0.373733],[-189.376892,-93.808899,9.474182,2.013676,-0.953726,-0.300677,0.254286,0.198483],[-189.627472,-93.01403,9.474182,1.789935,-0.953726,-0.300677,0.52915,0.198485],[-189.341599,-93.797768,8.630746,1.789935,-0.953726,-0.300677,0.225288,0.545941],[-189.627472,-93.01403,8.630747,1.789935,-0.953726,-0.300677,0.52915,0.574953],[-189.376892,-93.808899,12.790849,2.013676,-0.953726,-0.300677,0.254286,0.198483],[-189.627472,-93.01403,12.790849,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-189.341599,-93.797768,11.947412,2.013676,-0.953726,-0.300677,0.225288,0.545941],[-189.627472,-93.01403,11.947413,2.013676,-0.953726,-0.300677,0.52915,0.574953],[-190.462219,-90.36631,6.134886,1.789935,-0.953726,-0.300677,0.254282,0.119063],[-190.712799,-89.571442,6.134886,1.789935,-0.953726,-0.300677,0.529156,0.119062],[-190.426926,-90.355186,5.572091,1.789935,-0.953726,-0.300677,0.225285,0.344732],[-190.712799,-89.571442,5.572091,1.789935,-0.953726,-0.300677,0.529156,0.373729],[-190.462219,-90.36631,9.474182,1.789935,-0.953726,-0.300677,0.254282,0.198486],[-190.712799,-89.571442,9.474182,1.789935,-0.953726,-0.300677,0.529156,0.198483],[-190.426926,-90.355186,8.630746,1.789935,-0.953726,-0.300677,0.225285,0.545951],[-190.712799,-89.571442,8.630747,1.789935,-0.953726,-0.300677,0.529156,0.574949],[-190.462219,-90.36631,12.790849,1.789935,-0.953726,-0.300677,0.254282,0.198486],[-190.712799,-89.571442,12.790849,1.789935,-0.953726,-0.300677,0.529156,0.198483],[-190.426926,-90.355186,11.947412,1.789935,-0.953726,-0.300677,0.225285,0.545951],[-190.712799,-89.571442,11.947413,1.789935,-0.953726,-0.300677,0.529156,0.574949],[-191.547546,-86.923721,6.134886,1.566193,-0.953726,-0.300677,0.254282,0.119064],[-191.798141,-86.128853,6.134886,1.789935,-0.953726,-0.300677,0.529158,0.119062],[-191.512253,-86.912598,5.572091,1.789935,-0.953726,-0.300677,0.225285,0.344731],[-191.798141,-86.128853,5.572091,1.789935,-0.953726,-0.300677,0.529158,0.373728],[-191.547546,-86.923721,9.474182,1.789935,-0.953726,-0.300677,0.254282,0.198486],[-191.798141,-86.128853,9.474182,1.789935,-0.953726,-0.300677,0.529158,0.198482],[-191.512253,-86.912598,8.630746,1.789935,-0.953726,-0.300677,0.225285,0.545949],[-191.798141,-86.128853,8.630747,1.789935,-0.953726,-0.300677,0.529158,0.574945],[-191.547546,-86.923721,12.790849,1.789935,-0.953726,-0.300677,0.254282,0.198486],[-191.798141,-86.128853,12.790849,1.789935,-0.953726,-0.300677,0.529158,0.198482],[-191.512253,-86.912598,11.947412,1.789935,-0.953726,-0.300677,0.225285,0.545949],[-191.798141,-86.128853,11.947413,1.789935,-0.953726,-0.300677,0.529158,0.574945],[-192.632874,-83.481133,2.840849,0.894967,-0.953726,-0.300677,0.254286,0.198484],[-192.883469,-82.686264,2.840849,1.342451,-0.953726,-0.300677,0.52915,0.198485],[-192.59758,-83.470009,1.997413,0.671225,-0.953726,-0.300677,0.225279,0.545963],[-192.883469,-82.686264,1.997413,1.118709,-0.953726,-0.300677,0.52915,0.574953],[-192.632874,-83.481133,6.157516,1.566193,-0.953726,-0.300677,0.254286,0.198484],[-192.883469,-82.686264,6.157516,1.789935,-0.953726,-0.300677,0.52915,0.198485],[-192.59758,-83.470009,5.31408,1.566193,-0.953726,-0.300677,0.225279,0.545963],[-192.883469,-82.686264,5.31408,1.566193,-0.953726,-0.300677,0.52915,0.574954],[-192.632874,-83.481133,9.474182,2.013676,-0.953726,-0.300677,0.254286,0.198484],[-192.883469,-82.686264,9.474182,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-192.59758,-83.470009,8.630746,2.013676,-0.953726,-0.300677,0.225279,0.545963],[-192.883469,-82.686264,8.630747,2.013676,-0.953726,-0.300677,0.52915,0.574954],[-192.632874,-83.481133,12.790849,2.013676,-0.953726,-0.300677,0.254286,0.198484],[-192.883469,-82.686264,12.790849,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-192.59758,-83.470009,11.947412,2.013676,-0.953726,-0.300677,0.225279,0.545963],[-192.883469,-82.686264,11.947413,2.013676,-0.953726,-0.300677,0.52915,0.574954],[-193.718201,-80.038551,2.840849,1.566193,-0.953726,-0.300677,0.25428,0.198487],[-193.968796,-79.243683,2.840849,1.566193,-0.953726,-0.300677,0.52915,0.198485],[-193.682907,-80.027428,1.997413,1.342451,-0.953726,-0.300677,0.225279,0.545963],[-193.968796,-79.243683,1.997413,1.566193,-0.953726,-0.300677,0.52915,0.574954],[-193.718201,-80.038551,6.157516,1.789935,-0.953726,-0.300677,0.25428,0.198487],[-193.968796,-79.243683,6.157516,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-193.682907,-80.027428,5.31408,1.566193,-0.953726,-0.300677,0.225279,0.545963],[-193.968796,-79.243683,5.31408,1.566193,-0.953726,-0.300677,0.52915,0.574954],[-193.718201,-80.038551,9.474182,2.013676,-0.953726,-0.300677,0.25428,0.198487],[-193.968796,-79.243683,9.474182,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-193.682907,-80.027428,8.630746,2.013676,-0.953726,-0.300677,0.225279,0.545963],[-193.968796,-79.243683,8.630747,2.013676,-0.953726,-0.300677,0.52915,0.574954],[-193.718201,-80.038551,12.790849,2.013676,-0.953726,-0.300677,0.25428,0.198487],[-193.968796,-79.243683,12.790849,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-193.682907,-80.027428,11.947412,2.013676,-0.953726,-0.300677,0.225279,0.545963],[-193.968796,-79.243683,11.947413,2.013676,-0.953726,-0.300677,0.52915,0.574954],[-194.803528,-76.595963,2.840849,1.566193,-0.953726,-0.300677,0.25428,0.198487],[-195.054123,-75.801094,2.840849,1.566193,-0.953726,-0.300677,0.529154,0.198484],[-194.768234,-76.584839,1.997413,1.566193,-0.953726,-0.300677,0.225279,0.545961],[-195.054123,-75.801094,1.997413,1.566193,-0.953726,-0.300677,0.529154,0.574949],[-194.803528,-76.595963,6.157516,1.789935,-0.953726,-0.300677,0.25428,0.198487],[-195.054123,-75.801094,6.157516,1.789935,-0.953726,-0.300677,0.529154,0.198484],[-194.768234,-76.584839,5.31408,1.566193,-0.953726,-0.300677,0.225279,0.545961],[-195.054123,-75.801094,5.31408,1.566193,-0.953726,-0.300677,0.529154,0.574949],[-194.803528,-76.595963,9.474182,2.013676,-0.953726,-0.300677,0.25428,0.198487],[-195.054123,-75.801094,9.474182,2.013676,-0.953726,-0.300677,0.529154,0.198484],[-194.768234,-76.584839,8.630746,2.013676,-0.953726,-0.300677,0.225279,0.545961],[-195.054123,-75.801094,8.630747,2.013676,-0.953726,-0.300677,0.529154,0.574949],[-194.803528,-76.595963,12.790849,2.013676,-0.953726,-0.300677,0.25428,0.198487],[-195.054123,-75.801094,12.790849,2.013676,-0.953726,-0.300677,0.529154,0.198484],[-194.768234,-76.584839,11.947412,2.013676,-0.953726,-0.300677,0.225279,0.545961],[-195.054123,-75.801094,11.947413,2.013676,-0.953726,-0.300677,0.529154,0.574949],[-195.888855,-73.153381,2.840849,1.566193,-0.953726,-0.300677,0.254284,0.198484],[-196.13945,-72.358505,2.840849,1.566193,-0.953726,-0.300677,0.52915,0.198485],[-195.853561,-73.14225,1.997413,1.566193,-0.953726,-0.300677,0.225277,0.545966],[-196.13945,-72.358505,1.997413,1.566193,-0.953726,-0.300677,0.52915,0.574953],[-195.888855,-73.153381,6.157516,1.789935,-0.953726,-0.300677,0.254284,0.198484],[-196.13945,-72.358505,6.157516,1.789935,-0.953726,-0.300677,0.52915,0.198485],[-195.853561,-73.14225,5.31408,1.566193,-0.953726,-0.300677,0.225277,0.545966],[-196.13945,-72.358505,5.31408,1.789935,-0.953726,-0.300677,0.52915,0.574953],[-195.888855,-73.153381,9.474182,1.789935,-0.953726,-0.300677,0.254284,0.198484],[-196.13945,-72.358505,9.474182,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-195.853561,-73.14225,8.630746,2.013676,-0.953726,-0.300677,0.225277,0.545966],[-196.13945,-72.358505,8.630747,2.013676,-0.953726,-0.300677,0.52915,0.574953],[-195.888855,-73.153381,12.790849,2.013676,-0.953726,-0.300677,0.254284,0.198484],[-196.13945,-72.358505,12.790849,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-195.853561,-73.14225,11.947412,2.013676,-0.953726,-0.300677,0.225277,0.545966],[-196.13945,-72.358505,11.947413,2.013676,-0.953726,-0.300677,0.52915,0.574953],[-196.974182,-69.710793,2.840849,1.566193,-0.953726,-0.300677,0.25428,0.198488],[-197.224777,-68.915924,2.840849,1.566193,-0.953726,-0.300677,0.52915,0.198485],[-196.938889,-69.699669,1.997413,1.566193,-0.953726,-0.300677,0.225281,0.545956],[-197.224777,-68.915924,1.997413,1.566193,-0.953726,-0.300677,0.52915,0.574953],[-196.974182,-69.710793,6.157516,1.789935,-0.953726,-0.300677,0.25428,0.198488],[-197.224777,-68.915924,6.157516,1.789935,-0.953726,-0.300677,0.52915,0.198485],[-196.938889,-69.699669,5.31408,1.789935,-0.953726,-0.300677,0.225281,0.545956],[-197.224777,-68.915924,5.31408,1.789935,-0.953726,-0.300677,0.52915,0.574955],[-196.974182,-69.710793,9.474182,1.789935,-0.953726,-0.300677,0.25428,0.198488],[-197.224777,-68.915924,9.474182,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-196.938889,-69.699669,8.630746,1.789935,-0.953726,-0.300677,0.225281,0.545956],[-197.224777,-68.915924,8.630747,1.789935,-0.953726,-0.300677,0.52915,0.574955],[-196.974182,-69.710793,12.790849,2.013676,-0.953726,-0.300677,0.25428,0.198488],[-197.224777,-68.915924,12.790849,2.013676,-0.953726,-0.300677,0.52915,0.198485],[-196.938889,-69.699669,11.947412,2.013676,-0.953726,-0.300677,0.225281,0.545956],[-197.224777,-68.915924,11.947413,2.013676,-0.953726,-0.300677,0.52915,0.574955],[-198.059509,-66.268204,2.840849,1.566193,-0.953726,-0.300677,0.254284,0.198484],[-198.310104,-65.473335,2.840849,1.566193,-0.953726,-0.300677,0.529152,0.198485],[-198.024216,-66.25708,1.997413,1.566193,-0.953726,-0.300677,0.225285,0.545943],[-198.310104,-65.473335,1.997413,1.566193,-0.953726,-0.300677,0.529152,0.574953],[-198.059509,-66.268204,6.157516,1.789935,-0.953726,-0.300677,0.254284,0.198484],[-198.310104,-65.473335,6.157516,1.789935,-0.953726,-0.300677,0.529152,0.198485],[-198.024216,-66.25708,5.31408,1.789935,-0.953726,-0.300677,0.225285,0.545947],[-198.310104,-65.473335,5.31408,1.789935,-0.953726,-0.300677,0.529152,0.574951],[-198.059509,-66.268204,9.474182,2.013676,-0.953726,-0.300677,0.254284,0.198484],[-198.310104,-65.473335,9.474182,2.013676,-0.953726,-0.300677,0.529152,0.198485],[-198.024216,-66.25708,8.630746,1.789935,-0.953726,-0.300677,0.225285,0.545947],[-198.310104,-65.473335,8.630747,1.789935,-0.953726,-0.300677,0.529152,0.574951],[-198.059509,-66.268204,12.790849,2.013676,-0.953726,-0.300677,0.254284,0.198484],[-198.310104,-65.473335,12.790849,2.013676,-0.953726,-0.300677,0.529152,0.198485],[-198.024216,-66.25708,11.947412,2.013676,-0.953726,-0.300677,0.225285,0.545947],[-198.310104,-65.473335,11.947413,2.013676,-0.953726,-0.300677,0.529152,0.574951],[-199.144836,-62.825619,2.840849,1.566193,-0.953726,-0.300677,0.254282,0.198486],[-199.395432,-62.030746,2.840849,1.566193,-0.953726,-0.300677,0.529152,0.198485],[-199.109543,-62.814491,1.997413,1.566193,-0.953726,-0.300677,0.225285,0.545947],[-199.395432,-62.030746,1.997413,1.566193,-0.953726,-0.300677,0.529154,0.574949],[-199.144836,-62.825619,6.157516,1.566193,-0.953726,-0.300677,0.254282,0.198486],[-199.395432,-62.030746,6.157516,1.566193,-0.953726,-0.300677,0.529152,0.198485],[-199.109543,-62.814491,5.31408,1.566193,-0.953726,-0.300677,0.225285,0.545947],[-199.395432,-62.030746,5.31408,1.566193,-0.953726,-0.300677,0.529154,0.574951],[-199.144836,-62.825619,9.474182,1.566193,-0.953726,-0.300677,0.254282,0.198486],[-199.395432,-62.030746,9.474182,1.566193,-0.953726,-0.300677,0.529152,0.198485],[-199.109543,-62.814491,8.630746,1.566193,-0.953726,-0.300677,0.225285,0.545947],[-199.395432,-62.030746,8.630747,1.566193,-0.953726,-0.300677,0.529154,0.574951],[-199.144836,-62.825619,12.790849,2.013676,-0.953726,-0.300677,0.254282,0.198486],[-199.395432,-62.030746,12.790849,2.013676,-0.953726,-0.300677,0.529152,0.198485],[-199.109543,-62.814491,11.947412,1.789935,-0.953726,-0.300677,0.225285,0.545947],[-199.395432,-62.030746,11.947413,2.013676,-0.953726,-0.300677,0.529154,0.574951],[-200.230164,-59.38303,2.840849,1.566193,-0.953726,-0.300677,0.254284,0.198484],[-200.480759,-58.588158,2.840849,1.566193,-0.953726,-0.300677,0.529154,0.198483],[-200.19487,-59.371902,1.997413,1.566193,-0.953726,-0.300677,0.225285,0.545947],[-200.480759,-58.588158,1.997413,1.566193,-0.953726,-0.300677,0.529154,0.574949],[-200.230164,-59.38303,6.157516,1.566193,-0.953726,-0.300677,0.254284,0.198484],[-200.480759,-58.588158,6.157516,1.566193,-0.953726,-0.300677,0.529154,0.198483],[-200.19487,-59.371902,5.31408,1.566193,-0.953726,-0.300677,0.225285,0.545947],[-200.480759,-58.588158,5.31408,1.566193,-0.953726,-0.300677,0.529154,0.574949],[-200.230164,-59.38303,9.474182,1.566193,-0.953726,-0.300677,0.254284,0.198484],[-200.480759,-58.588158,9.474182,1.566193,-0.953726,-0.300677,0.529154,0.198483],[-200.19487,-59.371902,8.630746,1.566193,-0.953726,-0.300677,0.225285,0.545947],[-200.480759,-58.588158,8.630747,1.566193,-0.953726,-0.300677,0.529154,0.574949],[-200.230164,-59.38303,12.790849,2.013676,-0.953726,-0.300677,0.254284,0.198484],[-200.480759,-58.588158,12.790849,2.013676,-0.953726,-0.300677,0.529154,0.198483],[-200.19487,-59.371902,11.947412,2.013676,-0.953726,-0.300677,0.225285,0.545947],[-200.480759,-58.588158,11.947413,2.013676,-0.953726,-0.300677,0.529154,0.574949],[-203.63446,-54.449856,2.001282,1.789935,-0.953726,-0.300676,1.497282,0.476769],[-203.63446,-54.449856,5.368974,1.789935,-0.953726,-0.300676,1.497282,0.476769],[-203.63446,-54.449856,8.685641,1.789935,-0.953726,-0.300676,1.497282,0.476769],[-203.63446,-54.449856,12.002308,1.789935,-0.953726,-0.300676,1.497282,0.476769],[-203.869934,-49.392586,2.840849,1.789935,-0.88384,0.467789,0.254282,0.198486],[-203.480057,-48.65596,2.840849,1.789935,-0.88384,0.467789,0.52915,0.198485],[-203.837234,-49.409893,1.997413,1.789935,-0.88384,0.467789,0.225288,0.545941],[-203.480057,-48.65596,1.997413,1.789935,-0.88384,0.467789,0.529152,0.574952],[-203.869934,-49.392586,6.157516,2.013676,-0.88384,0.467789,0.254282,0.198486],[-203.480057,-48.65596,6.157516,2.013676,-0.88384,0.467789,0.52915,0.198485],[-203.837234,-49.409893,5.31408,2.013676,-0.88384,0.467789,0.225288,0.54594],[-203.480057,-48.65596,5.31408,2.013676,-0.88384,0.467789,0.52915,0.574954],[-203.869934,-49.392586,9.474182,2.013676,-0.88384,0.467789,0.254282,0.198486],[-203.480057,-48.65596,9.474182,2.013676,-0.88384,0.467789,0.52915,0.198485],[-203.837234,-49.409893,8.630746,2.013676,-0.88384,0.467789,0.225288,0.54594],[-203.480057,-48.65596,8.630747,2.013676,-0.88384,0.467789,0.52915,0.574954],[-203.869934,-49.392586,12.790849,2.013676,-0.88384,0.467789,0.254282,0.198486],[-203.480057,-48.65596,12.790849,2.013676,-0.88384,0.467789,0.52915,0.198485],[-203.837234,-49.409893,11.947412,2.013676,-0.88384,0.467789,0.225288,0.54594],[-203.480057,-48.65596,11.947413,2.013676,-0.88384,0.467789,0.52915,0.574954],[-201.712357,-45.316082,2.840849,1.789935,-0.88384,0.467789,0.254282,0.198486],[-201.322495,-44.579456,2.840849,1.789935,-0.88384,0.467789,0.529152,0.198485],[-201.679657,-45.333389,1.997413,1.789935,-0.88384,0.467789,0.225285,0.545949],[-201.322495,-44.579456,1.997413,1.789935,-0.88384,0.467789,0.529154,0.57495],[-201.712357,-45.316082,6.157516,1.789935,-0.88384,0.467789,0.254282,0.198486],[-201.322495,-44.579456,6.157516,1.789935,-0.88384,0.467789,0.529152,0.198485],[-201.679657,-45.333389,5.31408,1.789935,-0.88384,0.467789,0.225285,0.54595],[-201.322495,-44.579456,5.31408,1.789935,-0.88384,0.467789,0.529154,0.57495],[-201.712357,-45.316082,9.474182,2.013676,-0.88384,0.467789,0.254282,0.198486],[-201.322495,-44.579456,9.474182,2.013676,-0.88384,0.467789,0.529152,0.198485],[-201.679657,-45.333389,8.630746,2.013676,-0.88384,0.467789,0.225285,0.54595],[-201.322495,-44.579456,8.630747,2.013676,-0.88384,0.467789,0.529154,0.57495],[-201.712357,-45.316082,12.790849,2.013676,-0.88384,0.467789,0.254282,0.198486],[-201.322495,-44.579456,12.790849,2.013676,-0.88384,0.467789,0.529152,0.198485],[-201.679657,-45.333389,11.947412,2.013676,-0.88384,0.467789,0.225285,0.54595],[-201.322495,-44.579456,11.947413,2.013676,-0.88384,0.467789,0.529154,0.57495],[-199.554794,-41.239578,2.840849,1.789935,-0.88384,0.467789,0.254284,0.198484],[-199.164917,-40.502953,2.840849,1.789935,-0.88384,0.467789,0.52915,0.198485],[-199.522095,-41.256886,1.997413,1.789935,-0.88384,0.467789,0.225285,0.54595],[-199.164917,-40.502953,1.997413,1.789935,-0.88384,0.467789,0.529156,0.574947],[-199.554794,-41.239578,6.157516,1.789935,-0.88384,0.467789,0.254284,0.198484],[-199.164917,-40.502953,6.157516,1.789935,-0.88384,0.467789,0.52915,0.198485],[-199.522095,-41.256886,5.31408,1.789935,-0.88384,0.467789,0.225285,0.54595],[-199.164917,-40.502953,5.31408,1.789935,-0.88384,0.467789,0.529156,0.574948],[-199.554794,-41.239578,9.474182,2.013676,-0.88384,0.467789,0.254284,0.198484],[-199.164917,-40.502953,9.474182,2.013676,-0.88384,0.467789,0.52915,0.198485],[-199.522095,-41.256886,8.630746,2.013676,-0.88384,0.467789,0.225285,0.54595],[-199.164917,-40.502953,8.630747,2.013676,-0.88384,0.467789,0.529156,0.574948],[-199.554794,-41.239578,12.790849,2.013676,-0.88384,0.467789,0.254284,0.198484],[-199.164917,-40.502953,12.790849,2.013676,-0.88384,0.467789,0.52915,0.198485],[-199.522095,-41.256886,11.947412,2.013676,-0.88384,0.467789,0.225285,0.54595],[-199.164917,-40.502953,11.947413,2.013676,-0.88384,0.467789,0.529156,0.574948],[-197.397232,-37.163071,2.840849,1.789935,-0.88384,0.467789,0.254286,0.198483],[-197.007355,-36.426449,2.840849,1.789935,-0.88384,0.467789,0.52915,0.198485],[-197.364517,-37.180378,1.997413,1.789935,-0.88384,0.467789,0.225281,0.545959],[-197.007355,-36.426449,1.997413,1.789935,-0.88384,0.467789,0.529151,0.574953],[-197.397232,-37.163071,6.157516,1.789935,-0.88384,0.467789,0.254286,0.198483],[-197.007355,-36.426449,6.157516,1.789935,-0.88384,0.467789,0.52915,0.198485],[-197.364517,-37.180378,5.31408,1.789935,-0.88384,0.467789,0.225281,0.545959],[-197.007355,-36.426449,5.31408,1.789935,-0.88384,0.467789,0.529151,0.574953],[-197.397232,-37.163071,9.474182,2.013676,-0.88384,0.467789,0.254286,0.198483],[-197.007355,-36.426449,9.474182,2.013676,-0.88384,0.467789,0.52915,0.198485],[-197.364517,-37.180378,8.630746,2.013676,-0.88384,0.467789,0.225281,0.545959],[-197.007355,-36.426449,8.630747,2.013676,-0.88384,0.467789,0.529151,0.574953],[-197.397232,-37.163071,12.790849,2.013676,-0.88384,0.467789,0.254286,0.198483],[-197.007355,-36.426449,12.790849,2.013676,-0.88384,0.467789,0.52915,0.198485],[-197.364517,-37.180378,11.947412,2.013676,-0.88384,0.467789,0.225281,0.545959],[-197.007355,-36.426449,11.947413,2.013676,-0.88384,0.467789,0.529151,0.574953],[-210.315094,-133.859161,1.0675,2.013676,0.467788,0.883841,0.397503,0.479496],[-209.492233,-134.294678,1.0675,2.013676,0.467788,0.883841,0.397507,0.479492],[-210.315094,-133.859161,2.286,2.013676,0.467788,0.883841,0.397503,0.534996],[-209.492233,-134.294678,2.286,2.013676,0.467788,0.883841,0.397507,0.53499],[-210.315094,-133.859161,3.145756,2.013676,0.467788,0.883841,0.397503,0.222755],[-209.492233,-134.294678,3.145756,2.013676,0.467788,0.883841,0.397507,0.222753],[-198.612167,-113.905968,15.525001,2.013676,0.467789,0.88384,0.225,0.495],[-198.161407,-114.144547,15.525001,2.013676,0.467789,0.88384,0.225002,0.494996],[-196.141693,-113.197311,15.525001,2.013676,-0.88384,0.467789,0.225002,0.494995],[-195.903122,-112.746552,15.525001,2.013676,-0.88384,0.467789,0.225002,0.494995],[-211.271896,-89.205742,3.941268,0.447484,-0.451641,-0.8922,0.237444,0.169605],[-211.969955,-88.852371,3.941268,0.447484,-0.451641,-0.8922,0.494961,0.169605],[-211.255188,-89.172729,3.199883,0.447484,-0.451641,-0.8922,0.20845,0.47277],[-211.969955,-88.852371,3.199883,0.447484,-0.451641,-0.8922,0.494961,0.501785],[-215.334,-88.18248,2.081436,1.118709,0.023904,-0.999714,0.365428,0.692007],[-215.334,-88.18248,3.587436,1.118709,0.023904,-0.999714,0.365435,0.691993],[-219.307449,-89.468445,2.081436,1.789935,0.56637,-0.824151,0.365429,0.692006],[-219.307449,-89.468445,3.587436,1.789935,0.56637,-0.824151,0.365429,0.692006],[-220.441391,-90.430931,2.081436,2.013676,0.721185,-0.692743,0.365433,0.691998],[-220.441391,-90.430931,3.587436,2.013676,0.721185,-0.692743,0.365433,0.691999],[-222.35582,-94.142654,2.081436,2.013676,0.982548,-0.186007,0.365431,0.692002],[-222.35582,-94.142654,3.587436,2.013676,0.982548,-0.186007,0.365429,0.692006],[-220.273132,-100.74894,2.081436,2.013676,0.698204,0.715899,0.365429,0.692006],[-220.273132,-100.74894,3.587436,2.013676,0.698204,0.715899,0.365429,0.692006],[-216.57608,-102.691521,2.081436,1.566193,0.193469,0.981106,0.365432,0.692],[-216.57608,-102.691521,3.587436,1.566193,0.193469,0.981106,0.365432,0.692],[-215.095169,-102.829674,2.081436,1.118709,-0.008711,0.999962,0.36543,0.692004],[-215.095169,-102.829674,3.587436,1.342451,-0.008711,0.999962,0.36543,0.692004],[-211.102631,-101.60424,2.081436,0.223742,-0.553782,0.832662,0.365433,0.691998],[-211.102631,-101.60424,3.587436,0.223742,-0.553782,0.832662,0.365433,0.691998],[-189.259628,3.910409,2.738798,1.789935,0.469993,0.88267,0.961507,0.198486],[-189.682785,4.113068,1.895362,1.789935,0.469993,0.88267,0.444763,0.515943],[-188.836472,3.70775,1.895362,1.789935,0.469993,0.88267,0.444763,0.515943],[-189.259628,3.910409,6.004439,1.789935,0.469993,0.88267,0.961507,0.198486],[-189.682785,4.113068,5.161003,1.789935,0.469993,0.88267,0.444763,0.515943],[-188.836472,3.70775,5.161003,1.789935,0.469993,0.88267,0.444756,0.515952],[-189.259628,3.910409,9.27008,2.013676,0.469993,0.88267,0.961507,0.198486],[-189.682785,4.113068,8.426644,2.013676,0.469993,0.88267,0.444763,0.515944],[-188.836472,3.70775,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-189.259628,3.910409,12.535721,2.013676,0.469993,0.88267,0.961507,0.198486],[-189.682785,4.113068,11.692286,2.013676,0.469993,0.88267,0.444763,0.515944],[-188.836472,3.70775,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-189.259628,3.910409,15.801362,2.013676,0.469993,0.88267,0.961507,0.198486],[-189.682785,4.113068,14.957926,2.013676,0.469993,0.88267,0.444763,0.515944],[-188.836472,3.70775,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-185.813812,2.075626,2.738798,1.789935,0.469993,0.88267,0.961515,0.198484],[-186.236969,2.278285,1.895362,1.789935,0.469993,0.88267,0.444756,0.515952],[-185.390656,1.872966,1.895362,1.789935,0.469993,0.88267,0.444748,0.515961],[-185.813812,2.075626,6.004439,1.789935,0.469993,0.88267,0.961515,0.198484],[-186.236969,2.278285,5.161003,1.789935,0.469993,0.88267,0.444756,0.515952],[-185.390656,1.872966,5.161003,1.789935,0.469993,0.88267,0.444756,0.515952],[-185.813812,2.075626,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-186.236969,2.278285,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-185.390656,1.872966,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-185.813812,2.075626,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-186.236969,2.278285,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-185.390656,1.872966,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-185.813812,2.075626,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-186.236969,2.278285,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-185.390656,1.872966,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-182.368011,0.240842,2.738798,1.789935,0.469993,0.88267,0.961515,0.198484],[-182.791168,0.443501,1.895362,1.789935,0.469993,0.88267,0.444756,0.515953],[-181.944839,0.038183,1.895362,1.789935,0.469993,0.88267,0.444756,0.515953],[-182.368011,0.240842,6.004439,1.789935,0.469993,0.88267,0.961515,0.198484],[-182.791168,0.443501,5.161003,1.789935,0.469993,0.88267,0.444756,0.515952],[-181.944839,0.038183,5.161003,1.789935,0.469993,0.88267,0.444748,0.515961],[-182.368011,0.240842,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-182.791168,0.443501,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-181.944839,0.038183,8.426644,2.013676,0.469993,0.88267,0.444748,0.515961],[-182.368011,0.240842,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-182.791168,0.443501,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-181.944839,0.038183,11.692286,2.013676,0.469993,0.88267,0.444748,0.515961],[-182.368011,0.240842,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-182.791168,0.443501,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-181.944839,0.038183,14.957926,2.013676,0.469993,0.88267,0.444748,0.515961],[-178.922195,-1.593941,2.738798,1.789935,0.469993,0.88267,0.961507,0.198486],[-179.345352,-1.391282,1.895362,1.789935,0.469993,0.88267,0.444756,0.515953],[-178.499039,-1.796599,1.895362,1.789935,0.469993,0.88267,0.444756,0.515952],[-178.922195,-1.593941,6.004439,1.789935,0.469993,0.88267,0.961507,0.198486],[-179.345352,-1.391282,5.161003,1.789935,0.469993,0.88267,0.444756,0.515953],[-178.499039,-1.796599,5.161003,1.789935,0.469993,0.88267,0.444756,0.515953],[-178.922195,-1.593941,9.27008,2.013676,0.469993,0.88267,0.961507,0.198486],[-179.345352,-1.391282,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-178.499039,-1.796599,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-178.922195,-1.593941,12.535721,2.013676,0.469993,0.88267,0.961507,0.198486],[-179.345352,-1.391282,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-178.499039,-1.796599,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-178.922195,-1.593941,15.801362,2.013676,0.469993,0.88267,0.961507,0.198486],[-179.345352,-1.391282,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-178.499039,-1.796599,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-175.476379,-3.428724,2.738798,2.013676,0.469993,0.88267,0.961507,0.198486],[-175.899536,-3.226064,1.895362,2.013676,0.469993,0.88267,0.444763,0.515943],[-175.053223,-3.631383,1.895362,2.013676,0.469993,0.88267,0.444763,0.515944],[-175.476379,-3.428724,6.004439,2.013676,0.469993,0.88267,0.961507,0.198486],[-175.899536,-3.226064,5.161003,2.013676,0.469993,0.88267,0.444763,0.515943],[-175.053223,-3.631383,5.161003,2.013676,0.469993,0.88267,0.444756,0.515952],[-175.476379,-3.428724,9.27008,2.013676,0.469993,0.88267,0.961507,0.198486],[-175.899536,-3.226064,8.426644,2.013676,0.469993,0.88267,0.444763,0.515944],[-175.053223,-3.631383,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-175.476379,-3.428724,12.535721,2.013676,0.469993,0.88267,0.961507,0.198486],[-175.899536,-3.226064,11.692286,2.013676,0.469993,0.88267,0.444763,0.515944],[-175.053223,-3.631383,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-175.476379,-3.428724,15.801362,2.013676,0.469993,0.88267,0.961507,0.198486],[-175.899536,-3.226064,14.957926,2.013676,0.469993,0.88267,0.444763,0.515944],[-175.053223,-3.631383,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-172.030563,-5.263507,2.738798,2.013676,0.469993,0.88267,0.961515,0.198484],[-172.45372,-5.060848,1.895362,2.013676,0.469993,0.88267,0.444756,0.515953],[-171.607407,-5.466166,1.895362,2.013676,0.469993,0.88267,0.444756,0.515953],[-172.030563,-5.263507,6.004439,2.013676,0.469993,0.88267,0.961515,0.198484],[-172.45372,-5.060848,5.161003,2.013676,0.469993,0.88267,0.444756,0.515952],[-171.607407,-5.466166,5.161003,2.013676,0.469993,0.88267,0.444756,0.515952],[-172.030563,-5.263507,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-172.45372,-5.060848,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-171.607407,-5.466166,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-172.030563,-5.263507,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-172.45372,-5.060848,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-171.607407,-5.466166,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-172.030563,-5.263507,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-172.45372,-5.060848,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-171.607407,-5.466166,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-168.584763,-7.09829,2.738798,2.013676,0.469993,0.88267,0.961515,0.198484],[-169.007919,-6.89563,1.895362,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.161606,-7.30095,1.895362,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.584763,-7.09829,6.004439,2.013676,0.469993,0.88267,0.961515,0.198484],[-169.007919,-6.89563,5.161003,2.013676,0.469993,0.88267,0.444756,0.515953],[-168.161606,-7.30095,5.161003,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.584763,-7.09829,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-169.007919,-6.89563,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.161606,-7.30095,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.584763,-7.09829,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-169.007919,-6.89563,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.161606,-7.30095,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.584763,-7.09829,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-169.007919,-6.89563,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-168.161606,-7.30095,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-165.138947,-8.933074,2.738798,2.013676,0.469993,0.88267,0.961515,0.198484],[-165.562103,-8.730414,1.895362,2.013676,0.469993,0.88267,0.444763,0.515943],[-164.71579,-9.135734,1.895362,2.013676,0.469993,0.88267,0.444763,0.515943],[-165.138947,-8.933074,6.004439,2.013676,0.469993,0.88267,0.961515,0.198484],[-165.562103,-8.730414,5.161003,2.013676,0.469993,0.88267,0.444763,0.515943],[-164.71579,-9.135734,5.161003,2.013676,0.469993,0.88267,0.444763,0.515944],[-165.138947,-8.933074,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-165.562103,-8.730414,8.426644,2.013676,0.469993,0.88267,0.444763,0.515944],[-164.71579,-9.135734,8.426644,2.013676,0.469993,0.88267,0.444763,0.515943],[-165.138947,-8.933074,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-165.562103,-8.730414,11.692286,2.013676,0.469993,0.88267,0.444763,0.515944],[-164.71579,-9.135734,11.692286,2.013676,0.469993,0.88267,0.444763,0.515943],[-165.138947,-8.933074,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-165.562103,-8.730414,14.957926,2.013676,0.469993,0.88267,0.444763,0.515944],[-164.71579,-9.135734,14.957926,2.013676,0.469993,0.88267,0.444763,0.515943],[-161.69313,-10.767857,2.738798,1.789935,0.469993,0.88267,0.961515,0.198484],[-162.116287,-10.565198,1.895362,1.789935,0.469993,0.88267,0.444763,0.515944],[-161.269974,-10.970516,1.895362,1.789935,0.469993,0.88267,0.444763,0.515944],[-161.69313,-10.767857,6.004439,1.789935,0.469993,0.88267,0.961515,0.198484],[-162.116287,-10.565198,5.161003,1.789935,0.469993,0.88267,0.444763,0.515944],[-161.269974,-10.970516,5.161003,1.789935,0.469993,0.88267,0.444763,0.515944],[-161.69313,-10.767857,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-162.116287,-10.565198,8.426644,2.013676,0.469993,0.88267,0.444763,0.515944],[-161.269974,-10.970516,8.426644,2.013676,0.469993,0.88267,0.444763,0.515944],[-161.69313,-10.767857,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-162.116287,-10.565198,11.692286,2.013676,0.469993,0.88267,0.444763,0.515944],[-161.269974,-10.970516,11.692286,2.013676,0.469993,0.88267,0.444763,0.515944],[-161.69313,-10.767857,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-162.116287,-10.565198,14.957926,2.013676,0.469993,0.88267,0.444763,0.515944],[-161.269974,-10.970516,14.957926,2.013676,0.469993,0.88267,0.444763,0.515944],[-158.247314,-12.602639,2.738798,1.789935,0.469993,0.88267,0.961515,0.198484],[-158.670471,-12.399982,1.895362,1.789935,0.469993,0.88267,0.444756,0.515953],[-157.824173,-12.805298,1.895362,1.789935,0.469993,0.88267,0.444756,0.515953],[-158.247314,-12.602639,6.004439,1.789935,0.469993,0.88267,0.961515,0.198484],[-158.670471,-12.399982,5.161003,1.789935,0.469993,0.88267,0.444756,0.515955],[-157.824173,-12.805298,5.161003,1.789935,0.469993,0.88267,0.444756,0.515953],[-158.247314,-12.602639,9.27008,2.013676,0.469993,0.88267,0.961515,0.198484],[-158.670471,-12.399982,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-157.824173,-12.805298,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-158.247314,-12.602639,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-158.670471,-12.399982,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-157.824173,-12.805298,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-158.247314,-12.602639,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-158.670471,-12.399982,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-157.824173,-12.805298,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-150.628311,-7.419421,2.738798,1.118709,0.469993,0.88267,0.961514,0.198484],[-151.051468,-7.216763,1.895362,1.118709,0.469993,0.88267,0.444763,0.515944],[-150.205154,-7.62208,1.895362,1.118709,0.469993,0.88267,0.444756,0.515952],[-150.628311,-7.419421,6.004439,1.118709,0.469993,0.88267,0.961514,0.198484],[-151.051468,-7.216763,5.161003,1.118709,0.469993,0.88267,0.444763,0.515943],[-150.205154,-7.62208,5.161003,1.118709,0.469993,0.88267,0.444756,0.515952],[-150.628311,-7.419421,9.27008,1.342451,0.469993,0.88267,0.961514,0.198484],[-151.051468,-7.216763,8.426644,1.342451,0.469993,0.88267,0.444763,0.515944],[-150.205154,-7.62208,8.426644,1.342451,0.469993,0.88267,0.444756,0.515953],[-150.628311,-7.419421,12.535721,1.342451,0.469993,0.88267,0.961514,0.198484],[-151.051468,-7.216763,11.692286,1.342451,0.469993,0.88267,0.444763,0.515944],[-150.205154,-7.62208,11.692286,1.342451,0.469993,0.88267,0.444756,0.515953],[-150.628311,-7.419421,15.801362,1.342451,0.469993,0.88267,0.961514,0.198484],[-151.051468,-7.216763,14.957926,1.342451,0.469993,0.88267,0.444763,0.515944],[-150.205154,-7.62208,14.957926,1.342451,0.469993,0.88267,0.444756,0.515953],[-147.466934,-9.102753,2.738798,1.342451,0.469993,0.88267,0.961514,0.198484],[-147.890091,-8.900093,1.895362,1.342451,0.469993,0.88267,0.444756,0.515952],[-147.043777,-9.305411,1.895362,1.342451,0.469993,0.88267,0.444748,0.515961],[-147.466934,-9.102753,6.004439,1.342451,0.469993,0.88267,0.961514,0.198484],[-147.890091,-8.900093,5.161003,1.342451,0.469993,0.88267,0.444748,0.515961],[-147.043777,-9.305411,5.161003,1.342451,0.469993,0.88267,0.444756,0.515952],[-147.466934,-9.102753,9.27008,1.342451,0.469993,0.88267,0.961514,0.198484],[-147.890091,-8.900093,8.426644,1.342451,0.469993,0.88267,0.444748,0.515961],[-147.043777,-9.305411,8.426644,1.342451,0.469993,0.88267,0.444756,0.515952],[-147.466934,-9.102753,12.535721,1.342451,0.469993,0.88267,0.961514,0.198484],[-147.890091,-8.900093,11.692286,1.342451,0.469993,0.88267,0.444748,0.515961],[-147.043777,-9.305411,11.692286,1.342451,0.469993,0.88267,0.444756,0.515952],[-147.466934,-9.102753,15.801362,1.566193,0.469993,0.88267,0.961514,0.198484],[-147.890091,-8.900093,14.957926,1.566193,0.469993,0.88267,0.444748,0.515961],[-147.043777,-9.305411,14.957926,1.566193,0.469993,0.88267,0.444756,0.515952],[-144.305557,-10.786083,2.738798,1.789935,0.469993,0.88267,0.961514,0.198484],[-144.728714,-10.583424,1.895362,1.789935,0.469993,0.88267,0.444752,0.515957],[-143.882401,-10.988742,1.895362,1.566193,0.469993,0.88267,0.444755,0.515953],[-144.305557,-10.786083,6.004439,2.013676,0.469993,0.88267,0.961514,0.198484],[-144.728714,-10.583424,5.161003,2.013676,0.469993,0.88267,0.444756,0.515953],[-143.882401,-10.988742,5.161003,2.013676,0.469993,0.88267,0.444755,0.515953],[-144.305557,-10.786083,9.27008,2.013676,0.469993,0.88267,0.961514,0.198484],[-144.728714,-10.583424,8.426644,2.013676,0.469993,0.88267,0.444756,0.515953],[-143.882401,-10.988742,8.426644,2.013676,0.469993,0.88267,0.444755,0.515953],[-144.305557,-10.786083,12.535721,2.013676,0.469993,0.88267,0.961514,0.198484],[-144.728714,-10.583424,11.692286,2.013676,0.469993,0.88267,0.444756,0.515953],[-143.882401,-10.988742,11.692286,2.013676,0.469993,0.88267,0.444755,0.515953],[-144.305557,-10.786083,15.801362,2.013676,0.469993,0.88267,0.961514,0.198484],[-144.728714,-10.583424,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-143.882401,-10.988742,14.957926,2.013676,0.469993,0.88267,0.444755,0.515953],[-141.14418,-12.469414,2.738798,1.566193,0.469993,0.88267,0.961514,0.198484],[-141.567337,-12.266754,1.895362,1.566193,0.469993,0.88267,0.444752,0.515957],[-140.721008,-12.672072,1.895362,1.566193,0.469993,0.88267,0.444752,0.515957],[-141.14418,-12.469414,6.004439,1.789935,0.469993,0.88267,0.961514,0.198484],[-141.567337,-12.266754,5.161003,1.789935,0.469993,0.88267,0.444752,0.515956],[-140.721008,-12.672072,5.161003,1.789935,0.469993,0.88267,0.444752,0.515957],[-141.14418,-12.469414,9.27008,1.789935,0.469993,0.88267,0.961514,0.198484],[-141.567337,-12.266754,8.426644,1.789935,0.469993,0.88267,0.444752,0.515957],[-140.721008,-12.672072,8.426644,1.789935,0.469993,0.88267,0.444752,0.515956],[-141.14418,-12.469414,12.535721,2.013676,0.469993,0.88267,0.961514,0.198484],[-141.567337,-12.266754,11.692286,2.013676,0.469993,0.88267,0.444752,0.515957],[-140.721008,-12.672072,11.692286,1.789935,0.469993,0.88267,0.444752,0.515956],[-141.14418,-12.469414,15.801362,2.013676,0.469993,0.88267,0.961514,0.198484],[-141.567337,-12.266754,14.957926,2.013676,0.469993,0.88267,0.444752,0.515957],[-140.721008,-12.672072,14.957926,2.013676,0.469993,0.88267,0.444752,0.515956],[-137.982788,-14.152743,2.738798,1.566193,0.469993,0.88267,0.961515,0.198484],[-138.405945,-13.950085,1.895362,1.566193,0.469993,0.88267,0.444756,0.515953],[-137.559631,-14.355402,1.895362,1.566193,0.469993,0.88267,0.444752,0.515957],[-137.982788,-14.152743,6.004439,1.789935,0.469993,0.88267,0.961515,0.198484],[-138.405945,-13.950085,5.161003,1.789935,0.469993,0.88267,0.444756,0.515953],[-137.559631,-14.355402,5.161003,1.789935,0.469993,0.88267,0.444752,0.515957],[-137.982788,-14.152743,9.27008,1.789935,0.469993,0.88267,0.961515,0.198484],[-138.405945,-13.950085,8.426644,1.789935,0.469993,0.88267,0.444756,0.515953],[-137.559631,-14.355402,8.426644,1.789935,0.469993,0.88267,0.444752,0.515957],[-137.982788,-14.152743,12.535721,2.013676,0.469993,0.88267,0.961515,0.198484],[-138.405945,-13.950085,11.692286,1.789935,0.469993,0.88267,0.444756,0.515953],[-137.559631,-14.355402,11.692286,1.789935,0.469993,0.88267,0.444752,0.515957],[-137.982788,-14.152743,15.801362,2.013676,0.469993,0.88267,0.961515,0.198484],[-138.405945,-13.950085,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-137.559631,-14.355402,14.957926,2.013676,0.469993,0.88267,0.444752,0.515957],[-134.821411,-15.836074,2.738798,1.566193,0.469993,0.88267,0.961518,0.198483],[-135.244568,-15.633416,1.895362,1.566193,0.469993,0.88267,0.444755,0.515953],[-134.398254,-16.038731,1.895362,1.566193,0.469993,0.88267,0.444756,0.515952],[-134.821411,-15.836074,6.004439,1.789935,0.469993,0.88267,0.961518,0.198483],[-135.244568,-15.633416,5.161003,1.789935,0.469993,0.88267,0.444755,0.515953],[-134.398254,-16.038731,5.161003,1.789935,0.469993,0.88267,0.444756,0.515952],[-134.821411,-15.836074,9.27008,1.789935,0.469993,0.88267,0.961518,0.198483],[-135.244568,-15.633416,8.426644,1.789935,0.469993,0.88267,0.444755,0.515953],[-134.398254,-16.038731,8.426644,1.789935,0.469993,0.88267,0.444756,0.515953],[-134.821411,-15.836074,12.535721,2.013676,0.469993,0.88267,0.961518,0.198483],[-135.244568,-15.633416,11.692286,1.789935,0.469993,0.88267,0.444755,0.515953],[-134.398254,-16.038731,11.692286,1.789935,0.469993,0.88267,0.444756,0.515953],[-134.821411,-15.836074,15.801362,2.013676,0.469993,0.88267,0.961518,0.198483],[-135.244568,-15.633416,14.957926,2.013676,0.469993,0.88267,0.444755,0.515953],[-134.398254,-16.038731,14.957926,2.013676,0.469993,0.88267,0.444756,0.515953],[-131.660034,-17.519403,2.738798,1.566193,0.469993,0.88267,0.961514,0.198484],[-132.083191,-17.316744,1.895362,1.566193,0.469993,0.88267,0.444751,0.515957],[-131.236877,-17.722061,1.895362,1.566193,0.469993,0.88267,0.444756,0.515952],[-131.660034,-17.519403,6.004439,2.013676,0.469993,0.88267,0.961514,0.198484],[-132.083191,-17.316744,5.161003,1.789935,0.469993,0.88267,0.444752,0.515957],[-131.236877,-17.722061,5.161003,2.013676,0.469993,0.88267,0.444756,0.515952],[-131.660034,-17.519403,9.27008,2.013676,0.469993,0.88267,0.961514,0.198484],[-132.083191,-17.316744,8.426644,2.013676,0.469993,0.88267,0.444752,0.515957],[-131.236877,-17.722061,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-131.660034,-17.519403,12.535721,2.013676,0.469993,0.88267,0.961514,0.198484],[-132.083191,-17.316744,11.692286,2.013676,0.469993,0.88267,0.444752,0.515957],[-131.236877,-17.722061,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-131.660034,-17.519403,15.801362,2.013676,0.469993,0.88267,0.961514,0.198484],[-132.083191,-17.316744,14.957926,2.013676,0.469993,0.88267,0.444752,0.515957],[-131.236877,-17.722061,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-128.498657,-19.202734,2.738798,2.013676,0.469993,0.88267,0.961514,0.198484],[-128.921814,-19.000074,1.895362,2.013676,0.469993,0.88267,0.444752,0.515958],[-128.0755,-19.405392,1.895362,1.789935,0.469993,0.88267,0.444756,0.515953],[-128.498657,-19.202734,6.004439,2.013676,0.469993,0.88267,0.961514,0.198484],[-128.921814,-19.000074,5.161003,2.013676,0.469993,0.88267,0.444751,0.515957],[-128.0755,-19.405392,5.161003,2.013676,0.469993,0.88267,0.444756,0.515952],[-128.498657,-19.202734,9.27008,2.013676,0.469993,0.88267,0.961514,0.198484],[-128.921814,-19.000074,8.426644,2.013676,0.469993,0.88267,0.444751,0.515958],[-128.0755,-19.405392,8.426644,2.013676,0.469993,0.88267,0.444756,0.515952],[-128.498657,-19.202734,12.535721,2.013676,0.469993,0.88267,0.961514,0.198484],[-128.921814,-19.000074,11.692286,2.013676,0.469993,0.88267,0.444751,0.515958],[-128.0755,-19.405392,11.692286,2.013676,0.469993,0.88267,0.444756,0.515952],[-128.498657,-19.202734,15.801362,2.013676,0.469993,0.88267,0.961514,0.198484],[-128.921814,-19.000074,14.957926,2.013676,0.469993,0.88267,0.444751,0.515958],[-128.0755,-19.405392,14.957926,2.013676,0.469993,0.88267,0.444756,0.515952],[-121.424698,-6.610087,2.738798,0.894967,-0.469993,-0.88267,0.961511,0.198485],[-121.001541,-6.812747,1.895362,0.894967,-0.469993,-0.88267,0.444756,0.515952],[-121.847855,-6.407428,1.895362,0.894967,-0.469993,-0.88267,0.444759,0.515948],[-121.424698,-6.610087,6.004439,1.342451,-0.469993,-0.88267,0.961511,0.198485],[-121.001541,-6.812747,5.161003,0.894967,-0.469993,-0.88267,0.444752,0.515957],[-121.847855,-6.407428,5.161003,0.894967,-0.469993,-0.88267,0.444759,0.515948],[-121.424698,-6.610087,9.27008,1.566193,-0.469993,-0.88267,0.961511,0.198485],[-121.001541,-6.812747,8.426644,1.566193,-0.469993,-0.88267,0.444752,0.515957],[-121.847855,-6.407428,8.426644,1.566193,-0.469993,-0.88267,0.444759,0.515948],[-121.424698,-6.610087,12.535721,2.013676,-0.469993,-0.88267,0.961511,0.198485],[-121.001541,-6.812747,11.692286,2.013676,-0.469993,-0.88267,0.444752,0.515957],[-121.847855,-6.407428,11.692286,2.013676,-0.469993,-0.88267,0.444759,0.515948],[-121.424698,-6.610087,15.801362,2.013676,-0.469993,-0.88267,0.961511,0.198485],[-121.001541,-6.812747,14.957926,2.013676,-0.469993,-0.88267,0.444752,0.515957],[-121.847855,-6.407428,14.957926,2.013676,-0.469993,-0.88267,0.444759,0.515948],[-124.54847,-4.946781,2.738798,0.894967,-0.469993,-0.88267,0.961511,0.198485],[-124.125313,-5.14944,1.895362,0.894967,-0.469993,-0.88267,0.444759,0.515948],[-124.971626,-4.744123,1.895362,0.894967,-0.469993,-0.88267,0.444752,0.515957],[-124.54847,-4.946781,6.004439,1.342451,-0.469993,-0.88267,0.961511,0.198485],[-124.125313,-5.14944,5.161003,0.894967,-0.469993,-0.88267,0.444759,0.515947],[-124.971626,-4.744123,5.161003,0.894967,-0.469993,-0.88267,0.444752,0.515957],[-124.54847,-4.946781,9.27008,1.566193,-0.469993,-0.88267,0.961511,0.198485],[-124.125313,-5.14944,8.426644,1.566193,-0.469993,-0.88267,0.444759,0.515948],[-124.971626,-4.744123,8.426644,1.566193,-0.469993,-0.88267,0.444752,0.515957],[-124.54847,-4.946781,12.535721,2.013676,-0.469993,-0.88267,0.961511,0.198485],[-124.125313,-5.14944,11.692286,2.013676,-0.469993,-0.88267,0.444759,0.515948],[-124.971626,-4.744123,11.692286,2.013676,-0.469993,-0.88267,0.444752,0.515957],[-124.54847,-4.946781,15.801362,2.013676,-0.469993,-0.88267,0.961511,0.198485],[-124.125313,-5.14944,14.957926,2.013676,-0.469993,-0.88267,0.444759,0.515948],[-124.971626,-4.744123,14.957926,2.013676,-0.469993,-0.88267,0.444752,0.515957],[-127.7733,-3.229661,9.27008,1.566193,-0.469993,-0.88267,0.961511,0.198485],[-127.350143,-3.43232,8.426644,1.566193,-0.469993,-0.88267,0.44476,0.515948],[-128.196457,-3.027001,8.426644,1.566193,-0.469993,-0.88267,0.44476,0.515948],[-127.7733,-3.229661,12.535721,2.013676,-0.469993,-0.88267,0.961511,0.198485],[-127.350143,-3.43232,11.692286,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-128.196457,-3.027001,11.692286,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-127.7733,-3.229661,15.801362,2.013676,-0.469993,-0.88267,0.961511,0.198485],[-127.350143,-3.43232,14.957926,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-128.196457,-3.027001,14.957926,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-134.663239,0.439005,2.738798,0.671225,-0.469993,-0.88267,0.961519,0.198483],[-134.240082,0.236347,1.895362,0.671225,-0.469993,-0.88267,0.444756,0.515953],[-135.086395,0.641664,1.895362,0.671225,-0.469993,-0.88267,0.444756,0.515952],[-134.663239,0.439005,6.004439,1.342451,-0.469993,-0.88267,0.961519,0.198483],[-134.240082,0.236347,5.161003,0.671225,-0.469993,-0.88267,0.444756,0.515953],[-135.086395,0.641664,5.161003,0.671225,-0.469993,-0.88267,0.444756,0.515952],[-134.663239,0.439005,9.27008,1.342451,-0.469993,-0.88267,0.961519,0.198483],[-134.240082,0.236347,8.426644,1.342451,-0.469993,-0.88267,0.444756,0.515953],[-135.086395,0.641664,8.426644,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-134.663239,0.439005,12.535721,2.013676,-0.469993,-0.88267,0.961519,0.198483],[-134.240082,0.236347,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-135.086395,0.641664,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-134.663239,0.439005,15.801362,2.013676,-0.469993,-0.88267,0.961519,0.198483],[-134.240082,0.236347,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-135.086395,0.641664,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-137.81398,2.116676,2.738798,0.894967,-0.469993,-0.88267,0.961507,0.198486],[-137.390823,1.914016,1.895362,0.894967,-0.469993,-0.88267,0.444763,0.515944],[-138.237137,2.319335,1.895362,0.894967,-0.469993,-0.88267,0.44476,0.515949],[-137.81398,2.116676,6.004439,1.118709,-0.469993,-0.88267,0.961507,0.198486],[-137.390823,1.914016,5.161003,0.894967,-0.469993,-0.88267,0.44476,0.515948],[-138.237137,2.319335,5.161003,0.894967,-0.469993,-0.88267,0.44476,0.515948],[-137.81398,2.116676,9.27008,1.566193,-0.469993,-0.88267,0.961507,0.198486],[-137.390823,1.914016,8.426644,1.566193,-0.469993,-0.88267,0.44476,0.515948],[-138.237137,2.319335,8.426644,1.566193,-0.469993,-0.88267,0.44476,0.515948],[-137.81398,2.116676,12.535721,2.013676,-0.469993,-0.88267,0.961507,0.198486],[-137.390823,1.914016,11.692286,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-138.237137,2.319335,11.692286,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-137.81398,2.116676,15.801362,2.013676,-0.469993,-0.88267,0.961507,0.198486],[-137.390823,1.914016,14.957926,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-138.237137,2.319335,14.957926,2.013676,-0.469993,-0.88267,0.44476,0.515948],[-140.964722,3.794347,2.738798,0.894967,-0.469993,-0.88267,0.60433,0.198485],[-140.699203,3.675624,1.895362,0.894967,-0.469993,-0.88267,0.266169,0.515949],[-141.230255,3.91307,1.895362,0.894967,-0.469993,-0.88267,0.266165,0.515954],[-140.964722,3.794347,6.004439,1.342451,-0.469993,-0.88267,0.60433,0.198485],[-140.699203,3.675624,5.161003,0.894967,-0.469993,-0.88267,0.266169,0.515947],[-141.230255,3.91307,5.161003,0.894967,-0.469993,-0.88267,0.266165,0.515954],[-140.964722,3.794347,9.27008,1.566193,-0.469993,-0.88267,0.60433,0.198485],[-140.699203,3.675624,8.426644,1.566193,-0.469993,-0.88267,0.266169,0.515947],[-141.230255,3.91307,8.426644,1.566193,-0.469993,-0.88267,0.266165,0.515954],[-140.964722,3.794347,12.535721,2.013676,-0.469993,-0.88267,0.60433,0.198485],[-140.699203,3.675624,11.692286,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-141.230255,3.91307,11.692286,2.013676,-0.469993,-0.88267,0.266165,0.515954],[-140.964722,3.794347,15.801362,2.013676,-0.469993,-0.88267,0.60433,0.198485],[-140.699203,3.675624,14.957926,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-141.230255,3.91307,14.957926,2.013676,-0.469993,-0.88267,0.266165,0.515954],[-144.115479,5.472019,2.738798,0.894967,-0.469993,-0.88267,0.60433,0.198485],[-143.849945,5.353295,1.895362,0.894967,-0.469993,-0.88267,0.266162,0.515961],[-144.380997,5.590742,1.895362,0.894967,-0.469993,-0.88267,0.266169,0.515947],[-144.115479,5.472019,6.004439,1.342451,-0.469993,-0.88267,0.60433,0.198485],[-143.849945,5.353295,5.161003,0.894967,-0.469993,-0.88267,0.266162,0.515961],[-144.380997,5.590742,5.161003,0.894967,-0.469993,-0.88267,0.266169,0.515947],[-144.115479,5.472019,9.27008,1.566193,-0.469993,-0.88267,0.60433,0.198485],[-143.849945,5.353295,8.426644,1.566193,-0.469993,-0.88267,0.266162,0.515961],[-144.380997,5.590742,8.426644,1.566193,-0.469993,-0.88267,0.266169,0.515947],[-144.115479,5.472019,12.535721,2.013676,-0.469993,-0.88267,0.60433,0.198485],[-143.849945,5.353295,11.692286,2.013676,-0.469993,-0.88267,0.266162,0.515961],[-144.380997,5.590742,11.692286,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-144.115479,5.472019,15.801362,2.013676,-0.469993,-0.88267,0.60433,0.198485],[-143.849945,5.353295,14.957926,2.013676,-0.469993,-0.88267,0.266162,0.515961],[-144.380997,5.590742,14.957926,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-155.238876,2.154759,2.738798,1.118709,-0.469993,-0.88267,0.961507,0.198486],[-154.81572,1.9521,1.895362,1.118709,-0.469993,-0.88267,0.444763,0.515944],[-155.662033,2.357418,1.895362,1.118709,-0.469993,-0.88267,0.444763,0.515944],[-155.238876,2.154759,6.004439,1.118709,-0.469993,-0.88267,0.961507,0.198486],[-154.81572,1.9521,5.161003,1.118709,-0.469993,-0.88267,0.444763,0.515943],[-155.662033,2.357418,5.161003,1.118709,-0.469993,-0.88267,0.444756,0.515952],[-155.238876,2.154759,9.27008,1.342451,-0.469993,-0.88267,0.961507,0.198486],[-154.81572,1.9521,8.426644,1.342451,-0.469993,-0.88267,0.444763,0.515944],[-155.662033,2.357418,8.426644,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-155.238876,2.154759,12.535721,1.566193,-0.469993,-0.88267,0.961507,0.198486],[-154.81572,1.9521,11.692286,1.342451,-0.469993,-0.88267,0.444763,0.515944],[-155.662033,2.357418,11.692286,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-155.238876,2.154759,15.801362,1.566193,-0.469993,-0.88267,0.961507,0.198486],[-154.81572,1.9521,14.957926,1.342451,-0.469993,-0.88267,0.444763,0.515944],[-155.662033,2.357418,14.957926,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-158.610229,3.949898,2.738798,1.566193,-0.469993,-0.88267,0.961515,0.198484],[-158.187073,3.747239,1.895362,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-159.033386,4.152557,1.895362,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-158.610229,3.949898,6.004439,1.566193,-0.469993,-0.88267,0.961515,0.198484],[-158.187073,3.747239,5.161003,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-159.033386,4.152557,5.161003,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-158.610229,3.949898,9.27008,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-158.187073,3.747239,8.426644,1.789935,-0.469993,-0.88267,0.444756,0.515952],[-159.033386,4.152557,8.426644,1.789935,-0.469993,-0.88267,0.444756,0.515953],[-158.610229,3.949898,12.535721,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-158.187073,3.747239,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-159.033386,4.152557,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-158.610229,3.949898,15.801362,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-158.187073,3.747239,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-159.033386,4.152557,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-161.981598,5.745037,2.738798,1.566193,-0.469993,-0.88267,0.961515,0.198484],[-161.558441,5.542377,1.895362,1.566193,-0.469993,-0.88267,0.444756,0.515953],[-162.404755,5.947696,1.895362,1.566193,-0.469993,-0.88267,0.444763,0.515943],[-161.981598,5.745037,6.004439,1.566193,-0.469993,-0.88267,0.961515,0.198484],[-161.558441,5.542377,5.161003,1.566193,-0.469993,-0.88267,0.444756,0.515953],[-162.404755,5.947696,5.161003,1.566193,-0.469993,-0.88267,0.444756,0.515953],[-161.981598,5.745037,9.27008,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-161.558441,5.542377,8.426644,1.789935,-0.469993,-0.88267,0.444756,0.515952],[-162.404755,5.947696,8.426644,1.789935,-0.469993,-0.88267,0.444756,0.515953],[-161.981598,5.745037,12.535721,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-161.558441,5.542377,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-162.404755,5.947696,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-161.981598,5.745037,15.801362,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-161.558441,5.542377,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-162.404755,5.947696,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-165.352951,7.540175,2.738798,1.566193,-0.469993,-0.88267,0.961514,0.198484],[-164.929794,7.337515,1.895362,1.566193,-0.469993,-0.88267,0.444763,0.515944],[-165.776108,7.742834,1.895362,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-165.352951,7.540175,6.004439,1.566193,-0.469993,-0.88267,0.961514,0.198484],[-164.929794,7.337515,5.161003,1.566193,-0.469993,-0.88267,0.444763,0.515944],[-165.776108,7.742834,5.161003,1.566193,-0.469993,-0.88267,0.444756,0.515953],[-165.352951,7.540175,9.27008,2.013676,-0.469993,-0.88267,0.961514,0.198484],[-164.929794,7.337515,8.426644,1.789935,-0.469993,-0.88267,0.444763,0.515944],[-165.776108,7.742834,8.426644,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-165.352951,7.540175,12.535721,2.013676,-0.469993,-0.88267,0.961514,0.198484],[-164.929794,7.337515,11.692286,2.013676,-0.469993,-0.88267,0.444763,0.515944],[-165.776108,7.742834,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-165.352951,7.540175,15.801362,2.013676,-0.469993,-0.88267,0.961514,0.198484],[-164.929794,7.337515,14.957926,2.013676,-0.469993,-0.88267,0.444763,0.515944],[-165.776108,7.742834,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-168.724304,9.335315,2.738798,1.789935,-0.469993,-0.88267,0.961515,0.198484],[-168.301163,9.132655,1.895362,1.566193,-0.469993,-0.88267,0.444756,0.515952],[-169.147461,9.537972,1.895362,1.566193,-0.469993,-0.88267,0.444756,0.515953],[-168.724304,9.335315,6.004439,1.789935,-0.469993,-0.88267,0.961515,0.198484],[-168.301163,9.132655,5.161003,1.789935,-0.469993,-0.88267,0.444756,0.515952],[-169.147461,9.537972,5.161003,1.789935,-0.469993,-0.88267,0.444748,0.515961],[-168.724304,9.335315,9.27008,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-168.301163,9.132655,8.426644,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-169.147461,9.537972,8.426644,2.013676,-0.469993,-0.88267,0.444748,0.515962],[-168.724304,9.335315,12.535721,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-168.301163,9.132655,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-169.147461,9.537972,11.692286,2.013676,-0.469993,-0.88267,0.444748,0.515962],[-168.724304,9.335315,15.801362,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-168.301163,9.132655,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-169.147461,9.537972,14.957926,2.013676,-0.469993,-0.88267,0.444748,0.515962],[-172.320526,11.250183,6.004439,1.789935,-0.469993,-0.88267,0.961515,0.198484],[-171.897369,11.047524,5.161003,1.789935,-0.469993,-0.88267,0.444756,0.515952],[-172.743683,11.452842,5.161003,1.789935,-0.469993,-0.88267,0.444756,0.515952],[-172.320526,11.250183,9.27008,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-171.897369,11.047524,8.426644,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-172.743683,11.452842,8.426644,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-172.320526,11.250183,12.535721,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-171.897369,11.047524,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-172.743683,11.452842,11.692286,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-172.320526,11.250183,15.801362,2.013676,-0.469993,-0.88267,0.961515,0.198484],[-171.897369,11.047524,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515952],[-172.743683,11.452842,14.957926,2.013676,-0.469993,-0.88267,0.444756,0.515953],[-179.328705,14.981811,2.738798,1.789935,-0.469993,-0.88267,0.604326,0.198487],[-179.063187,14.863089,1.895362,1.566193,-0.469993,-0.88267,0.266169,0.515947],[-179.594238,15.100534,1.895362,1.566193,-0.469993,-0.88267,0.266162,0.515961],[-179.328705,14.981811,6.004439,1.789935,-0.469993,-0.88267,0.604326,0.198487],[-179.063187,14.863089,5.161003,1.789935,-0.469993,-0.88267,0.266169,0.515947],[-179.594238,15.100534,5.161003,1.789935,-0.469993,-0.88267,0.266162,0.515961],[-179.328705,14.981811,9.27008,2.013676,-0.469993,-0.88267,0.604326,0.198487],[-179.063187,14.863089,8.426644,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-179.594238,15.100534,8.426644,2.013676,-0.469993,-0.88267,0.266162,0.515961],[-179.328705,14.981811,12.535721,2.013676,-0.469993,-0.88267,0.604326,0.198487],[-179.063187,14.863089,11.692286,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-179.594238,15.100534,11.692286,2.013676,-0.469993,-0.88267,0.266162,0.515961],[-179.328705,14.981811,15.801362,2.013676,-0.469993,-0.88267,0.604326,0.198487],[-179.063187,14.863089,14.957926,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-179.594238,15.100534,14.957926,2.013676,-0.469993,-0.88267,0.266162,0.515961],[-182.715958,16.785408,2.738798,1.789935,-0.469993,-0.88267,0.604341,0.198482],[-182.450439,16.666685,1.895362,1.566193,-0.469993,-0.88267,0.266169,0.515947],[-182.981476,16.904131,1.895362,1.566193,-0.469993,-0.88267,0.266169,0.515947],[-182.715958,16.785408,6.004439,1.789935,-0.469993,-0.88267,0.604341,0.198482],[-182.450439,16.666685,5.161003,1.789935,-0.469993,-0.88267,0.266169,0.515947],[-182.981476,16.904131,5.161003,1.789935,-0.469993,-0.88267,0.266169,0.515947],[-182.715958,16.785408,9.27008,2.013676,-0.469993,-0.88267,0.604341,0.198482],[-182.450439,16.666685,8.426644,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-182.981476,16.904131,8.426644,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-182.715958,16.785408,12.535721,2.013676,-0.469993,-0.88267,0.604341,0.198482],[-182.450439,16.666685,11.692286,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-182.981476,16.904131,11.692286,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-182.715958,16.785408,15.801362,2.013676,-0.469993,-0.88267,0.604341,0.198482],[-182.450439,16.666685,14.957926,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-182.981476,16.904131,14.957926,2.013676,-0.469993,-0.88267,0.266169,0.515947],[-150.597855,1.951334,2.738798,1.118709,-0.469993,-0.88267,0.961515,0.198484],[-150.174698,1.748675,1.895362,1.118709,-0.469993,-0.88267,0.444756,0.515952],[-151.021027,2.153993,1.895362,1.118709,-0.469993,-0.88267,0.444756,0.515952],[-150.597855,1.951334,6.004439,1.118709,-0.469993,-0.88267,0.961515,0.198484],[-150.174698,1.748675,5.161003,1.118709,-0.469993,-0.88267,0.444756,0.515952],[-151.021027,2.153993,5.161003,1.118709,-0.469993,-0.88267,0.444756,0.515952],[-150.597855,1.951334,9.27008,1.342451,-0.469993,-0.88267,0.961515,0.198484],[-150.174698,1.748675,8.426644,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-151.021027,2.153993,8.426644,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-150.597855,1.951334,12.535721,1.342451,-0.469993,-0.88267,0.961515,0.198484],[-150.174698,1.748675,11.692286,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-151.021027,2.153993,11.692286,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-150.597855,1.951334,15.801362,1.342451,-0.469993,-0.88267,0.961515,0.198484],[-150.174698,1.748675,14.957926,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-151.021027,2.153993,14.957926,1.342451,-0.469993,-0.88267,0.444756,0.515952],[-123.400902,-13.737473,2.738798,1.789935,-0.88267,0.469993,0.604333,0.198485],[-123.519623,-14.002995,1.895362,1.566193,-0.88267,0.469993,0.266166,0.515952],[-123.282173,-13.471951,1.895362,1.566193,-0.88267,0.469993,0.266166,0.515953],[-123.400902,-13.737473,6.004439,1.789935,-0.88267,0.469993,0.604333,0.198485],[-123.519623,-14.002995,5.161003,1.789935,-0.88267,0.469993,0.266166,0.515952],[-123.282173,-13.471951,5.161003,1.789935,-0.88267,0.469993,0.266166,0.515952],[-123.400902,-13.737473,9.27008,2.013676,-0.88267,0.469993,0.604333,0.198485],[-123.519623,-14.002995,8.426644,1.789935,-0.88267,0.469993,0.266166,0.515953],[-123.282173,-13.471951,8.426644,2.013676,-0.88267,0.469993,0.266166,0.515953],[-123.400902,-13.737473,12.535721,2.013676,-0.88267,0.469993,0.604333,0.198485],[-123.519623,-14.002995,11.692286,2.013676,-0.88267,0.469993,0.266166,0.515953],[-123.282173,-13.471951,11.692286,2.013676,-0.88267,0.469993,0.266166,0.515953],[-123.400902,-13.737473,15.801362,2.013676,-0.88267,0.469993,0.604333,0.198485],[-123.519623,-14.002995,14.957926,2.013676,-0.88267,0.469993,0.266166,0.515953],[-123.282173,-13.471951,14.957926,2.013676,-0.88267,0.469993,0.266166,0.515953],[-187.658142,11.237311,2.738798,2.013676,0.88267,-0.469993,0.604335,0.198484],[-187.539429,11.502833,1.895362,2.013676,0.88267,-0.469993,0.266165,0.515955],[-187.776871,10.97179,1.895362,2.013676,0.88267,-0.469993,0.266164,0.515956],[-187.658142,11.237311,6.004439,2.013676,0.88267,-0.469993,0.604335,0.198484],[-187.539429,11.502833,5.161003,2.013676,0.88267,-0.469993,0.266165,0.515955],[-187.776871,10.97179,5.161003,2.013676,0.88267,-0.469993,0.266164,0.515956],[-187.658142,11.237311,9.27008,2.013676,0.88267,-0.469993,0.604335,0.198484],[-187.539429,11.502833,8.426644,2.013676,0.88267,-0.469993,0.266165,0.515956],[-187.776871,10.97179,8.426644,2.013676,0.88267,-0.469993,0.266164,0.515956],[-187.658142,11.237311,12.535721,2.013676,0.88267,-0.469993,0.604335,0.198484],[-187.539429,11.502833,11.692286,2.013676,0.88267,-0.469993,0.266165,0.515956],[-187.776871,10.97179,11.692286,2.013676,0.88267,-0.469993,0.266164,0.515956],[-187.658142,11.237311,15.801362,2.013676,0.88267,-0.469993,0.604335,0.198484],[-187.539429,11.502833,14.957926,2.013676,0.88267,-0.469993,0.266165,0.515956],[-187.776871,10.97179,14.957926,2.013676,0.88267,-0.469993,0.266164,0.515956],[-189.404404,4.580017,18.172501,2.013676,0.469993,0.88267,0.418509,0.405491],[-188.604446,4.19938,18.172501,2.013676,0.469993,0.88267,0.418494,0.405505],[-189.003952,4.390581,18.899666,2.013676,0.469993,0.88267,0.994997,0.132501],[-185.958588,2.745234,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-185.15863,2.364597,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-185.558136,2.555798,18.899666,2.013676,0.469993,0.88267,0.995004,0.1325],[-182.512787,0.910451,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-181.712814,0.529814,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-182.112335,0.721015,18.899666,2.013676,0.469993,0.88267,0.994997,0.132501],[-179.066971,-0.924332,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-178.266998,-1.304969,18.172501,2.013676,0.469993,0.88267,0.418494,0.405505],[-178.666519,-1.113768,18.899666,2.013676,0.469993,0.88267,0.994997,0.132501],[-175.621155,-2.759115,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-174.821198,-3.139753,18.172501,2.013676,0.469993,0.88267,0.418494,0.405505],[-175.220703,-2.948551,18.899666,2.013676,0.469993,0.88267,0.995004,0.1325],[-172.175339,-4.593898,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-171.375381,-4.974535,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-171.774887,-4.783336,18.899666,2.013676,0.469993,0.88267,0.994997,0.132501],[-168.729538,-6.428681,18.172501,2.013676,0.469993,0.88267,0.418494,0.405506],[-167.929565,-6.809319,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-168.329086,-6.618117,18.899666,2.013676,0.469993,0.88267,0.994997,0.132501],[-165.283722,-8.263465,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-164.483749,-8.644103,18.172501,2.013676,0.469993,0.88267,0.418494,0.405506],[-164.88327,-8.452902,18.899666,2.013676,0.469993,0.88267,0.994997,0.132501],[-161.837906,-10.098249,18.172501,2.013676,0.469993,0.88267,0.418502,0.405499],[-161.037949,-10.478884,18.172501,2.013676,0.469993,0.88267,0.418502,0.405498],[-161.437454,-10.287683,18.899666,2.013676,0.469993,0.88267,0.994989,0.132502],[-158.39209,-11.933031,18.172501,2.013676,0.469993,0.88267,0.418502,0.405498],[-157.592133,-12.313669,18.172501,2.013676,0.469993,0.88267,0.418502,0.405499],[-157.991638,-12.122466,18.899666,2.013676,0.469993,0.88267,0.994996,0.132501],[-150.773087,-6.749813,18.172501,1.342451,0.469993,0.88267,0.418501,0.405498],[-149.973114,-7.13045,18.172501,1.566193,0.469993,0.88267,0.418494,0.405506],[-150.372635,-6.939249,18.899666,1.566193,0.469993,0.88267,0.994996,0.132501],[-147.61171,-8.433144,18.172501,1.566193,0.469993,0.88267,0.418509,0.405491],[-146.811737,-8.813781,18.172501,1.789935,0.469993,0.88267,0.418494,0.405506],[-147.211258,-8.62258,18.899666,1.789935,0.469993,0.88267,0.995004,0.1325],[-144.450333,-10.116474,18.172501,2.013676,0.469993,0.88267,0.418494,0.405505],[-143.65036,-10.497111,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-144.049881,-10.30591,18.899666,2.013676,0.469993,0.88267,0.995,0.1325],[-141.28894,-11.799805,18.172501,2.013676,0.469993,0.88267,0.418497,0.405502],[-140.488983,-12.180442,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-140.888504,-11.989241,18.899666,2.013676,0.469993,0.88267,0.995004,0.1325],[-138.127563,-13.483135,18.172501,2.013676,0.469993,0.88267,0.418497,0.405502],[-137.327606,-13.863771,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-137.727112,-13.672571,18.899666,2.013676,0.469993,0.88267,0.995,0.1325],[-134.966187,-15.166466,18.172501,2.013676,0.469993,0.88267,0.418494,0.405505],[-134.166229,-15.547102,18.172501,2.013676,0.469993,0.88267,0.418505,0.405495],[-134.565735,-15.355901,18.899666,2.013676,0.469993,0.88267,0.995,0.1325],[-131.80481,-16.849794,18.172501,2.013676,0.469993,0.88267,0.418501,0.405499],[-131.004852,-17.230431,18.172501,2.013676,0.469993,0.88267,0.418501,0.405497],[-131.404358,-17.03923,18.899666,2.013676,0.469993,0.88267,0.995,0.1325],[-128.643433,-18.533125,18.172501,2.013676,0.469993,0.88267,0.418505,0.405495],[-127.843475,-18.913761,18.172501,2.013676,0.469993,0.88267,0.418501,0.405498],[-128.242981,-18.722561,18.899666,2.013676,0.469993,0.88267,0.995004,0.1325],[-121.279922,-7.279696,18.172501,2.013676,-0.469993,-0.88267,0.418498,0.405502],[-122.079887,-6.899059,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-121.680374,-7.09026,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-124.403694,-5.61639,18.172501,2.013676,-0.469993,-0.88267,0.418502,0.405498],[-125.203659,-5.235752,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-124.804146,-5.426954,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-127.628525,-3.899269,18.172501,2.013676,-0.469993,-0.88267,0.418498,0.405502],[-128.428497,-3.518632,18.172501,2.013676,-0.469993,-0.88267,0.418498,0.405502],[-128.028976,-3.709834,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-134.518463,-0.230603,18.172501,2.013676,-0.469993,-0.88267,0.418494,0.405506],[-135.31842,0.150034,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-134.918915,-0.041167,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-137.669205,1.447067,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-138.469162,1.827705,18.172501,2.013676,-0.469993,-0.88267,0.418498,0.405502],[-138.069656,1.636504,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-140.819946,3.124738,18.172501,2.013676,-0.469993,-0.88267,0.418505,0.405495],[-141.619919,3.505376,18.172501,2.013676,-0.469993,-0.88267,0.418502,0.405498],[-141.220398,3.314176,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-143.970703,4.80241,18.172501,2.013676,-0.469993,-0.88267,0.418494,0.405506],[-144.77066,5.183047,18.172501,2.013676,-0.469993,-0.88267,0.418502,0.405497],[-144.371155,4.991845,18.899666,2.013676,-0.469993,-0.88267,0.995001,0.1325],[-155.094101,1.485151,18.172501,1.342451,-0.469993,-0.88267,0.418501,0.405498],[-155.894058,1.865788,18.172501,1.789935,-0.469993,-0.88267,0.418501,0.405498],[-155.494553,1.674587,18.899666,1.342451,-0.469993,-0.88267,0.995004,0.1325],[-158.465454,3.28029,18.172501,2.013676,-0.469993,-0.88267,0.418494,0.405505],[-159.265427,3.660927,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-158.865906,3.469725,18.899666,2.013676,-0.469993,-0.88267,0.994997,0.132501],[-161.836823,5.075428,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-162.63678,5.456065,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-162.237274,5.264863,18.899666,2.013676,-0.469993,-0.88267,0.995004,0.1325],[-165.208176,6.870566,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-166.008148,7.251204,18.172501,2.013676,-0.469993,-0.88267,0.418494,0.405506],[-165.608627,7.060002,18.899666,2.013676,-0.469993,-0.88267,0.994997,0.132501],[-168.579544,8.665706,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-169.379501,9.046342,18.172501,2.013676,-0.469993,-0.88267,0.418502,0.405498],[-168.97998,8.855142,18.899666,2.013676,-0.469993,-0.88267,0.995004,0.1325],[-172.175751,10.580575,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405497],[-172.975723,10.961211,18.172501,2.013676,-0.469993,-0.88267,0.418494,0.405506],[-172.576202,10.77001,18.899666,2.013676,-0.469993,-0.88267,0.994997,0.132501],[-179.183929,14.312203,18.172501,2.013676,-0.469993,-0.88267,0.418494,0.405506],[-179.983902,14.69284,18.172501,2.013676,-0.469993,-0.88267,0.418501,0.405498],[-179.584381,14.501638,18.899666,2.013676,-0.469993,-0.88267,0.995004,0.1325],[-182.571182,16.115799,18.172501,2.013676,-0.469993,-0.88267,0.418502,0.405499],[-183.37114,16.496437,18.172501,2.013676,-0.469993,-0.88267,0.418502,0.405498],[-182.971634,16.305237,18.899666,2.013676,-0.469993,-0.88267,0.994989,0.132502],[-123.400902,-13.737473,19.067003,2.013676,-0.88267,0.469993,0.604333,0.198485],[-123.519623,-14.002995,18.223566,2.013676,-0.88267,0.469993,0.266166,0.515953],[-123.282173,-13.471951,18.223566,2.013676,-0.88267,0.469993,0.266166,0.515953],[-150.597855,1.951334,19.067003,1.566193,-0.469993,-0.88267,0.961515,0.198484],[-150.174698,1.748675,18.223566,1.342451,-0.469993,-0.88267,0.444756,0.515953],[-151.021027,2.153993,18.223566,1.566193,-0.469993,-0.88267,0.444756,0.515953],[-187.658142,11.237311,19.067003,2.013676,0.88267,-0.469993,0.604335,0.198484],[-187.539429,11.502833,18.223566,2.013676,0.88267,-0.469993,0.266165,0.515956],[-187.776871,10.97179,18.223566,2.013676,0.88267,-0.469993,0.266164,0.515957],[-126.96743,-3.171718,1.16,0.894967,-0.970152,0.242496,0.3425,0.414],[-126.96743,-3.171718,2.280942,0.894967,-0.970153,0.242495,0.3425,0.422942],[-128.175079,-2.528681,1.16,0.894967,0.74275,-0.669569,0.342498,0.414002],[-128.175079,-2.528681,2.280942,0.894967,0.74275,-0.669569,0.342498,0.422944],[-172.350601,11.193691,3.032942,0.223742,-0.469993,-0.88267,0.822993,0.172059],[-171.514648,11.308125,1.2295,0.671225,-0.970153,0.242493,0.3425,0.4835],[-171.514648,11.308125,2.272942,0.671225,-0.970153,0.242493,0.3425,0.430943],[-172.722305,11.951161,1.2295,1.118709,0.742748,-0.669571,0.342494,0.483509],[-172.722305,11.951161,2.272942,1.342451,0.742748,-0.669571,0.342498,0.430945],[-127.7733,-3.229661,5.946601,1.118709,-0.469993,-0.88267,0.961511,0.377452],[-127.350143,-3.43232,4.938256,0.894967,-0.469993,-0.88267,0.44476,0.293203],[-128.196457,-3.027001,4.938256,0.894967,-0.469993,-0.88267,0.44476,0.293203],[-130.84314,-1.731027,4.786641,0.671225,-0.469992,-0.88267,0.378,0.468],[-131.591644,-1.332473,4.786641,0.671225,-0.469992,-0.88267,0.378,0.468],[-130.84314,-1.731027,8.052282,1.342451,-0.469992,-0.88267,0.378,0.468],[-131.591644,-1.332473,8.052282,1.342451,-0.469992,-0.88267,0.378,0.468],[-130.84314,-1.731027,11.317924,2.013676,-0.469992,-0.88267,0.378,0.468],[-131.591644,-1.332473,11.317924,2.013676,-0.469992,-0.88267,0.378,0.468],[-130.84314,-1.731027,14.583564,2.013676,-0.469992,-0.88267,0.378,0.468],[-131.591644,-1.332473,14.583564,2.013676,-0.469992,-0.88267,0.378,0.468],[-130.84314,-1.731027,17.849205,2.013676,-0.469992,-0.88267,0.378,0.468001],[-131.591644,-1.332473,17.849205,2.013676,-0.469992,-0.88267,0.378,0.468001],[-131.218338,-1.533515,21.415627,2.013676,-0.469992,-0.88267,0.986996,0.617974],[-175.390366,12.748827,4.786641,1.789935,-0.469994,-0.88267,0.378,0.467999],[-176.13887,13.147382,4.786641,1.789935,-0.469994,-0.88267,0.377993,0.468009],[-175.390366,12.748827,8.052282,2.013676,-0.469994,-0.88267,0.378,0.467999],[-176.13887,13.147382,8.052282,2.013676,-0.469994,-0.88267,0.377993,0.468009],[-175.390366,12.748827,11.317924,2.013676,-0.469994,-0.88267,0.378,0.467999],[-176.13887,13.147382,11.317924,2.013676,-0.469994,-0.88267,0.377993,0.468009],[-175.390366,12.748827,14.583564,2.013676,-0.469994,-0.88267,0.378,0.467999],[-176.13887,13.147382,14.583564,2.013676,-0.469994,-0.88267,0.377993,0.468009],[-175.390366,12.748827,17.849205,2.013676,-0.469994,-0.88267,0.378,0.468],[-176.13887,13.147382,17.849205,2.013676,-0.469994,-0.88267,0.377993,0.46801],[-175.765549,12.946339,21.415627,2.013676,-0.469994,-0.88267,0.987005,0.617968],[-104.800735,26.415552,1.131,1.118709,-0.883402,0.468617,0.366665,0.396002],[-104.800735,26.415552,2.31,0.447484,-0.883402,0.468617,0.366667,0.544],[-104.383049,27.202957,1.131,0.671225,-0.883402,0.468617,0.366668,0.395999],[-104.383049,27.202957,2.31,0.223742,-0.883402,0.468617,0.366668,0.543998],[-103.129967,29.565174,1.131,0.894967,-0.883402,0.468617,0.366667,0.396],[-103.129967,29.565174,2.31,0.447484,-0.883402,0.468617,0.366667,0.544],[-102.712273,30.352579,1.131,0.894967,-0.883402,0.468617,0.366667,0.396],[-102.712273,30.352579,2.31,0.447484,-0.883402,0.468617,0.366665,0.544002],[-133.434631,21.555508,3.2415,0.223742,0.883402,-0.468617,0.849999,0.2185],[-132.659348,21.967463,1.2095,0.223742,0.668411,0.743792,0.355997,0.483505],[-138.085083,44.647217,3.3365,1.342451,0.250573,-0.968098,1.266997,0.313501],[-137.488586,44.870819,1.2365,2.013676,0.250573,-0.968098,0.564496,0.456504],[-137.488586,44.870819,2.344,2.013676,0.250573,-0.968098,0.564496,0.522004],[-138.715164,44.553341,1.2365,2.013676,0.250573,-0.968098,0.564504,0.456497],[-138.715164,44.553341,2.344,2.013676,0.250573,-0.968098,0.564504,0.521997],[-125.063004,48.519745,3.460862,2.013676,0.250573,-0.968098,0.884975,0.241805],[-124.65126,48.646973,2.464349,2.013676,0.250573,-0.968098,0.406488,0.625706],[-125.474747,48.392513,2.464349,2.013676,0.250573,-0.968098,0.406485,0.625712],[-129.545303,47.359589,3.460862,2.013676,0.250573,-0.968098,0.884975,0.241805],[-129.13356,47.48682,2.464349,2.013676,0.250573,-0.968098,0.406484,0.625712],[-129.957047,47.232361,2.464349,2.013676,0.250573,-0.968098,0.406484,0.625712],[-134.027588,46.199436,3.460862,2.013676,0.250573,-0.968098,0.884979,0.241804],[-133.615845,46.326668,2.464349,2.013676,0.250573,-0.968098,0.406481,0.625717],[-134.439331,46.072208,2.464349,2.013676,0.250573,-0.968098,0.406496,0.625695],[-142.992172,43.879131,3.460862,2.013676,0.250573,-0.968098,0.425748,0.241802],[-142.802719,43.948826,2.464349,2.013676,0.250573,-0.968098,0.176869,0.625714],[-143.181625,43.809437,2.464349,2.013676,0.250573,-0.968098,0.176877,0.625688],[-151.759369,35.049114,3.460862,1.342451,0.468616,0.883402,0.833946,0.241806],[-152.126495,35.221226,2.464349,1.118709,0.468616,0.883402,0.380963,0.625726],[-151.392242,34.877007,2.464349,1.342451,0.468616,0.883402,0.380973,0.62571],[-147.987244,33.048126,3.460862,1.342451,0.468616,0.883402,0.833945,0.241806],[-148.35437,33.220238,2.464349,1.342451,0.468616,0.883402,0.380972,0.625712],[-147.620117,32.876019,2.464349,1.342451,0.468616,0.883402,0.38098,0.625699],[-144.215118,31.047138,3.460862,1.118709,0.468616,0.883402,0.833946,0.241806],[-144.582245,31.219246,2.464349,0.894967,0.468616,0.883402,0.380976,0.625705],[-143.847992,30.875029,2.464349,1.118709,0.468616,0.883402,0.380976,0.625705],[-140.442993,29.046148,3.460862,0.671225,0.468616,0.883402,0.833954,0.241804],[-140.81012,29.218258,2.464349,0.671225,0.468616,0.883402,0.380976,0.625705],[-140.075867,28.874039,2.464349,0.671225,0.468616,0.883402,0.380976,0.625705],[-136.670853,27.04516,3.460862,0.447484,0.468616,0.883402,0.833953,0.241804],[-137.037994,27.21727,2.464349,0.447484,0.468616,0.883402,0.380976,0.625705],[-136.303741,26.873051,2.464349,0.447484,0.468616,0.883402,0.380976,0.625704],[-98.042503,36.796715,3.675782,2.013676,-0.468616,-0.883402,0.451254,0.282015],[-98.0411,36.799366,1.296632,2.013676,-0.468616,-0.883402,0.451262,0.384423],[-98.0411,36.799366,2.117987,2.013676,-0.468616,-0.883402,0.451258,0.366926],[-98.0411,36.799366,2.939341,2.013676,-0.468616,-0.883402,0.451262,0.384423],[-104.014305,39.964558,3.460862,2.013676,-0.468616,-0.883402,0.808434,0.241806],[-103.658447,39.798428,2.464349,2.013676,-0.468616,-0.883402,0.368218,0.625707],[-104.370163,40.130692,2.464349,2.013676,-0.468616,-0.883402,0.368218,0.625707],[-107.157448,41.631893,3.460862,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-106.80159,41.465763,2.464349,2.013676,-0.468616,-0.883402,0.368221,0.625702],[-107.513306,41.798023,2.464349,2.013676,-0.468616,-0.883402,0.368222,0.6257],[-110.300591,43.299229,3.460862,2.013676,-0.468616,-0.883402,0.808434,0.241806],[-109.944733,43.133099,2.464349,2.013676,-0.468616,-0.883402,0.368221,0.625702],[-110.656448,43.465359,2.464349,2.013676,-0.468616,-0.883402,0.368217,0.625708],[-113.443733,44.966564,3.460862,2.013676,-0.468616,-0.883402,0.808437,0.241805],[-113.087875,44.80043,2.464349,2.013676,-0.468616,-0.883402,0.368214,0.625714],[-113.799591,45.132694,2.464349,2.013676,-0.468616,-0.883402,0.368214,0.625715],[-116.586884,46.6339,3.460862,2.013676,-0.468616,-0.883402,0.808434,0.241806],[-116.231026,46.467766,2.464349,2.013676,-0.468616,-0.883402,0.368215,0.625713],[-116.942741,46.80003,2.464349,2.013676,-0.468616,-0.883402,0.368214,0.625714],[-119.730026,48.301235,3.460862,2.013676,-0.468616,-0.883402,0.808434,0.241806],[-119.374168,48.135101,2.464349,2.013676,-0.468616,-0.883402,0.368218,0.625705],[-120.085884,48.467365,2.464349,2.013676,-0.468616,-0.883402,0.368218,0.625705],[-115.922928,8.329583,3.460862,0.223742,0.468616,0.883402,0.757407,0.241806],[-116.256241,8.483758,2.464349,0.447484,0.468616,0.883402,0.342703,0.625712],[-115.589607,8.175407,2.464349,0.447484,0.468616,0.883402,0.342703,0.625712],[-118.462318,9.676646,3.438716,0.223742,0.468616,0.883402,0.680873,0.212924],[-118.791901,9.828841,2.544255,0.447484,0.468616,0.883402,0.270392,0.552537],[-118.192879,9.556357,2.544255,0.447484,0.468616,0.883402,0.338475,0.552542],[-123.19735,12.188426,2.497359,0.447484,0.468616,0.883402,0.274997,0.564647],[-122.41996,11.776045,2.497359,0.447484,0.468616,0.883402,0.535001,0.56464],[-121.150642,11.102715,2.497359,0.447484,0.468616,0.883402,0.831844,0.564643],[-123.19735,12.188426,3.39182,0.223742,0.468616,0.883402,0.274997,0.259823],[-122.41996,11.776045,3.39182,0.223742,0.468616,0.883402,0.535001,0.25982],[-121.150642,11.102715,3.39182,0.223742,0.468616,0.883402,0.831844,0.259821],[-112.998764,11.082845,3.460862,0.223742,-0.883402,0.468616,2.39023,0.241805],[-113.535522,10.028306,2.464349,0.447484,-0.883402,0.468616,1.159114,0.625708],[-112.462006,12.137384,2.464349,0.671225,-0.883402,0.468616,1.159114,0.625708],[-109.976189,16.780788,3.460862,0.223742,-0.883402,0.468616,2.390231,0.241805],[-110.512947,15.72625,2.464349,0.671225,-0.883402,0.468616,1.159113,0.625709],[-109.43943,17.835325,2.464349,0.671225,-0.883402,0.468616,1.159114,0.625708],[-107.483345,21.437443,2.464349,0.447484,-0.883402,0.468616,1.159113,0.625709],[-106.409828,23.54652,2.464349,0.447484,-0.883402,0.468616,1.159114,0.625708],[-99.476723,31.434126,1.349244,1.566193,-0.883403,0.468615,0.426255,0.41204],[-99.476723,31.434126,3.552392,1.566193,-0.883403,0.468615,0.426255,0.380404],[-99.345451,31.681593,2.466636,1.566193,-0.883403,0.468615,0.146129,0.623352],[-99.541702,31.26469,2.466636,1.566193,-0.883403,0.468615,0.209129,0.586351],[-97.546036,35.073742,1.349244,1.566193,-0.883403,0.468615,0.426254,0.412041],[-97.414764,35.321209,2.466636,1.566193,-0.883403,0.468615,0.146127,0.62336],[-97.611008,34.904308,2.466636,1.566193,-0.883403,0.468615,0.209128,0.586354],[-125.063004,48.519745,7.747015,2.013676,0.250573,-0.968098,0.884975,0.241805],[-124.65126,48.646973,6.750503,2.013676,0.250573,-0.968098,0.406488,0.625706],[-125.474747,48.392513,6.750503,2.013676,0.250573,-0.968098,0.406485,0.625712],[-125.063004,48.519745,11.675989,2.013676,0.250573,-0.968098,0.884975,0.241805],[-124.65126,48.646973,10.679477,2.013676,0.250573,-0.968098,0.406488,0.625706],[-125.474747,48.392513,10.679477,2.013676,0.250573,-0.968098,0.406485,0.625712],[-129.545303,47.359589,7.747015,2.013676,0.250573,-0.968098,0.884975,0.241805],[-129.13356,47.48682,6.750503,2.013676,0.250573,-0.968098,0.406484,0.625712],[-129.957047,47.232361,6.750503,2.013676,0.250573,-0.968098,0.406484,0.625712],[-129.545303,47.359589,11.675989,2.013676,0.250573,-0.968098,0.884975,0.241805],[-129.13356,47.48682,10.679477,2.013676,0.250573,-0.968098,0.406484,0.625712],[-129.957047,47.232361,10.679477,2.013676,0.250573,-0.968098,0.406484,0.625712],[-134.027588,46.199436,7.747015,2.013676,0.250573,-0.968098,0.884979,0.241804],[-133.615845,46.326668,6.750503,2.013676,0.250573,-0.968098,0.406481,0.625717],[-134.439331,46.072208,6.750503,2.013676,0.250573,-0.968098,0.406496,0.625695],[-134.027588,46.199436,11.675989,2.013676,0.250573,-0.968098,0.884979,0.241804],[-133.615845,46.326668,10.679477,2.013676,0.250573,-0.968098,0.406481,0.625717],[-134.439331,46.072208,10.679477,2.013676,0.250573,-0.968098,0.406496,0.625695],[-138.509888,45.039284,7.747015,2.013676,0.250573,-0.968098,0.884979,0.241804],[-138.098145,45.166515,6.750503,2.013676,0.250573,-0.968098,0.406488,0.625707],[-138.921631,44.912052,6.750503,2.013676,0.250573,-0.968098,0.40648,0.625718],[-138.509888,45.039284,11.675989,2.013676,0.250573,-0.968098,0.884979,0.241804],[-138.098145,45.166515,10.679477,2.013676,0.250573,-0.968098,0.406488,0.625707],[-138.921631,44.912052,10.679477,2.013676,0.250573,-0.968098,0.40648,0.625718],[-142.992172,43.879131,7.747015,2.013676,0.250573,-0.968098,0.425741,0.241806],[-142.802719,43.948826,6.750503,2.013676,0.250573,-0.968098,0.176869,0.625714],[-143.181625,43.809437,6.750503,2.013676,0.250573,-0.968098,0.176877,0.625688],[-142.992172,43.879131,11.675989,2.013676,0.250573,-0.968098,0.425741,0.241806],[-142.802719,43.948826,10.679477,2.013676,0.250573,-0.968098,0.176869,0.625714],[-143.181625,43.809437,10.679477,2.013676,0.250573,-0.968098,0.176877,0.625688],[-151.759369,35.049114,7.747015,1.342451,0.468616,0.883402,0.833946,0.241806],[-152.126495,35.221226,6.750503,1.342451,0.468616,0.883402,0.380972,0.625712],[-151.392242,34.877007,6.750503,1.342451,0.468616,0.883402,0.380973,0.62571],[-151.759369,35.049114,11.675989,1.566193,0.468616,0.883402,0.833946,0.241806],[-152.126495,35.221226,10.679477,1.566193,0.468616,0.883402,0.380972,0.625712],[-151.392242,34.877007,10.679477,1.566193,0.468616,0.883402,0.380973,0.62571],[-147.987244,33.048126,7.747015,1.566193,0.468616,0.883402,0.833945,0.241806],[-148.35437,33.220238,6.750503,1.342451,0.468616,0.883402,0.380964,0.625724],[-147.620117,32.876019,6.750503,1.342451,0.468616,0.883402,0.380972,0.625712],[-147.987244,33.048126,11.675989,1.566193,0.468616,0.883402,0.833945,0.241806],[-148.35437,33.220238,10.679477,1.566193,0.468616,0.883402,0.380964,0.625724],[-147.620117,32.876019,10.679477,1.566193,0.468616,0.883402,0.380972,0.625712],[-144.215118,31.047138,7.747015,1.342451,0.468616,0.883402,0.833946,0.241806],[-144.582245,31.219246,6.750503,1.118709,0.468616,0.883402,0.38098,0.625699],[-143.847992,30.875029,6.750503,1.118709,0.468616,0.883402,0.380976,0.625705],[-144.215118,31.047138,11.675989,1.342451,0.468616,0.883402,0.833946,0.241806],[-144.582245,31.219246,10.679477,1.342451,0.468616,0.883402,0.38098,0.625699],[-143.847992,30.875029,10.679477,1.342451,0.468616,0.883402,0.380976,0.625705],[-140.442993,29.046148,7.747015,1.118709,0.468616,0.883402,0.833954,0.241804],[-140.81012,29.218258,6.750503,1.118709,0.468616,0.883402,0.380976,0.625705],[-140.075867,28.874039,6.750503,1.118709,0.468616,0.883402,0.380976,0.625705],[-140.442993,29.046148,11.675989,1.342451,0.468616,0.883402,0.833954,0.241804],[-140.81012,29.218258,10.679477,1.342451,0.468616,0.883402,0.380976,0.625705],[-140.075867,28.874039,10.679477,1.342451,0.468616,0.883402,0.380976,0.625705],[-136.670853,27.04516,7.747015,0.894967,0.468616,0.883402,0.833953,0.241804],[-137.037994,27.21727,6.750503,0.894967,0.468616,0.883402,0.380976,0.625704],[-136.303741,26.873051,6.750503,0.894967,0.468616,0.883402,0.380976,0.625704],[-136.670853,27.04516,11.675989,1.118709,0.468616,0.883402,0.833953,0.241804],[-137.037994,27.21727,10.679477,1.118709,0.468616,0.883402,0.380976,0.625704],[-136.303741,26.873051,10.679477,0.894967,0.468616,0.883402,0.380976,0.625704],[-104.014305,39.964558,7.747015,2.013676,-0.468616,-0.883402,0.808434,0.241806],[-103.658447,39.798428,6.750503,2.013676,-0.468616,-0.883402,0.368218,0.625707],[-104.370163,40.130692,6.750503,2.013676,-0.468616,-0.883402,0.368218,0.625707],[-104.014305,39.964558,11.675989,2.013676,-0.468616,-0.883402,0.808434,0.241806],[-103.658447,39.798428,10.679477,2.013676,-0.468616,-0.883402,0.368218,0.625707],[-104.370163,40.130692,10.679477,2.013676,-0.468616,-0.883402,0.368218,0.625707],[-107.157448,41.631893,7.747015,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-106.80159,41.465763,6.750503,2.013676,-0.468616,-0.883402,0.368221,0.625702],[-107.513306,41.798023,6.750503,2.013676,-0.468616,-0.883402,0.368222,0.6257],[-107.157448,41.631893,11.675989,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-106.80159,41.465763,10.679477,2.013676,-0.468616,-0.883402,0.368221,0.625702],[-107.513306,41.798023,10.679477,2.013676,-0.468616,-0.883402,0.368222,0.6257],[-110.300591,43.299229,7.747015,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-109.944733,43.133099,6.750503,2.013676,-0.468616,-0.883402,0.368221,0.625702],[-110.656448,43.465359,6.750503,2.013676,-0.468616,-0.883402,0.368214,0.625715],[-110.300591,43.299229,11.675989,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-109.944733,43.133099,10.679477,2.013676,-0.468616,-0.883402,0.368221,0.625702],[-110.656448,43.465359,10.679477,2.013676,-0.468616,-0.883402,0.368214,0.625715],[-113.443733,44.966564,7.747015,2.013676,-0.468616,-0.883402,0.808437,0.241804],[-113.087875,44.80043,6.750503,2.013676,-0.468616,-0.883402,0.368215,0.625712],[-113.799591,45.132694,6.750503,2.013676,-0.468616,-0.883402,0.368214,0.625715],[-113.443733,44.966564,11.675989,2.013676,-0.468616,-0.883402,0.808437,0.241804],[-113.087875,44.80043,10.679477,2.013676,-0.468616,-0.883402,0.368215,0.625712],[-113.799591,45.132694,10.679477,2.013676,-0.468616,-0.883402,0.368214,0.625715],[-116.586884,46.6339,7.747015,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-116.231026,46.467766,6.750503,2.013676,-0.468616,-0.883402,0.368215,0.625712],[-116.942741,46.80003,6.750503,2.013676,-0.468616,-0.883402,0.368215,0.625713],[-116.586884,46.6339,11.675989,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-116.231026,46.467766,10.679477,2.013676,-0.468616,-0.883402,0.368215,0.625712],[-116.942741,46.80003,10.679477,2.013676,-0.468616,-0.883402,0.368215,0.625713],[-119.730026,48.301235,7.747015,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-119.374168,48.135101,6.750503,2.013676,-0.468616,-0.883402,0.368218,0.625705],[-120.085884,48.467365,6.750503,2.013676,-0.468616,-0.883402,0.368219,0.625704],[-119.730026,48.301235,11.675989,2.013676,-0.468616,-0.883402,0.808434,0.241805],[-119.374168,48.135101,10.679477,2.013676,-0.468616,-0.883402,0.368218,0.625705],[-120.085884,48.467365,10.679477,2.013676,-0.468616,-0.883402,0.368219,0.625704],[-137.423935,16.952232,7.747015,0.671225,0.468616,0.883402,0.757407,0.241806],[-137.757263,17.106409,6.750503,0.671225,0.468616,0.883402,0.342707,0.625705],[-137.090622,16.798058,6.750503,0.671225,0.468616,0.883402,0.342707,0.625705],[-137.423935,16.952232,11.675989,0.894967,0.468616,0.883402,0.757407,0.241806],[-137.757263,17.106409,10.679477,0.894967,0.468616,0.883402,0.342707,0.625705],[-137.090622,16.798058,10.679477,0.894967,0.468616,0.883402,0.342707,0.625705],[-134.65712,15.484528,7.747015,0.671225,0.468616,0.883402,0.757411,0.241805],[-134.990448,15.638703,6.750503,0.447484,0.468616,0.883402,0.342703,0.625712],[-134.323807,15.330352,6.750503,0.447484,0.468616,0.883402,0.34271,0.625698],[-134.65712,15.484528,11.675989,0.894967,0.468616,0.883402,0.757411,0.241805],[-134.990448,15.638703,10.679477,0.894967,0.468616,0.883402,0.342703,0.625712],[-134.323807,15.330352,10.679477,0.894967,0.468616,0.883402,0.34271,0.625698],[-115.289413,5.210598,7.747015,1.118709,0.468616,0.883402,0.757411,0.241805],[-115.622734,5.364774,6.750503,0.894967,0.468616,0.883402,0.342707,0.625703],[-114.956093,5.056423,6.750503,0.894967,0.468616,0.883402,0.342707,0.625703],[-115.289413,5.210598,11.675989,1.118709,0.468616,0.883402,0.757411,0.241805],[-115.622734,5.364774,10.679477,1.118709,0.468616,0.883402,0.342707,0.625703],[-114.956093,5.056423,10.679477,1.118709,0.468616,0.883402,0.342707,0.625703],[-118.740486,7.018639,7.001795,1.118709,0.468616,0.883402,0.266168,0.723918],[-118.209076,6.782021,7.001795,1.118709,0.468616,0.883402,0.266164,0.723933],[-118.740486,7.018639,10.726667,1.118709,0.468616,0.883402,0.266168,0.723918],[-118.209076,6.782021,10.726667,1.118709,0.468616,0.883402,0.266164,0.723933],[-120.860657,8.143316,7.001795,1.118709,0.468616,0.883402,0.266168,0.723918],[-120.329239,7.906699,7.001795,1.118709,0.468616,0.883402,0.266168,0.723918],[-120.860657,8.143316,10.726667,1.118709,0.468616,0.883402,0.266168,0.723918],[-120.329239,7.906699,10.726667,1.118709,0.468616,0.883402,0.266168,0.723918],[-122.98082,9.267995,7.001795,1.118709,0.468616,0.883402,0.266164,0.723929],[-122.449409,9.031378,7.001795,1.118709,0.468616,0.883402,0.266164,0.723929],[-122.98082,9.267995,10.726667,1.118709,0.468616,0.883402,0.266164,0.723929],[-122.449409,9.031378,10.726667,1.118709,0.468616,0.883402,0.266164,0.723929],[-125.100983,10.392673,7.001795,0.447484,0.468616,0.883402,0.266168,0.723921],[-124.569572,10.156054,7.001795,0.447484,0.468616,0.883402,0.266165,0.723929],[-125.100983,10.392673,10.726667,0.671225,0.468616,0.883402,0.266168,0.723921],[-124.569572,10.156054,10.726667,0.671225,0.468616,0.883402,0.266165,0.723929],[-127.221153,11.517349,7.001795,0.671225,0.468616,0.883402,0.266168,0.72392],[-126.689735,11.280732,7.001795,0.447484,0.468616,0.883402,0.266165,0.723928],[-127.221153,11.517349,10.726667,0.671225,0.468616,0.883402,0.266168,0.72392],[-126.689735,11.280732,10.726667,0.671225,0.468616,0.883402,0.266165,0.723928],[-129.341309,12.642027,7.001795,0.671225,0.468616,0.883402,0.266165,0.723928],[-128.809906,12.40541,7.001795,0.671225,0.468616,0.883402,0.266168,0.723919],[-129.341309,12.642027,10.726667,0.671225,0.468616,0.883402,0.266165,0.723928],[-128.809906,12.40541,10.726667,0.671225,0.468616,0.883402,0.266168,0.723919],[-131.461487,13.766705,7.001795,0.671225,0.468616,0.883402,0.266165,0.723929],[-130.930069,13.530087,7.001795,0.671225,0.468616,0.883402,0.266168,0.723918],[-131.461487,13.766705,10.726667,0.894967,0.468616,0.883402,0.266165,0.723929],[-130.930069,13.530087,10.726667,0.894967,0.468616,0.883402,0.266168,0.723918],[-112.994301,5.845039,7.688285,1.566193,-0.883402,0.468616,0.553307,0.198485],[-113.100655,5.601871,6.84485,1.566193,-0.883402,0.468616,0.240655,0.515949],[-112.887947,6.088207,6.84485,1.566193,-0.883402,0.468616,0.240655,0.51595],[-113.100655,5.601871,10.803205,2.013676,-0.883402,0.468616,0.240655,0.749432],[-112.887947,6.088207,10.803205,2.013676,-0.883402,0.468616,0.240655,0.749433],[-111.968033,7.77969,7.688285,1.566193,-0.883402,0.468616,0.553308,0.198484],[-112.074387,7.536522,6.84485,1.566193,-0.883402,0.468616,0.240653,0.515954],[-111.861679,8.022858,6.84485,1.566193,-0.883402,0.468616,0.240653,0.515954],[-112.074387,7.536522,10.803205,2.013676,-0.883402,0.468616,0.240653,0.749439],[-111.861679,8.022858,10.803205,2.013676,-0.883402,0.468616,0.240653,0.749439],[-110.941765,9.71434,7.688285,1.789935,-0.883402,0.468616,0.553308,0.198484],[-111.048119,9.471172,6.84485,1.566193,-0.883402,0.468616,0.240653,0.515953],[-110.835411,9.957508,6.84485,1.789935,-0.883402,0.468616,0.240653,0.515953],[-111.048119,9.471172,10.803205,2.013676,-0.883402,0.468616,0.240653,0.749438],[-110.835411,9.957508,10.803205,2.013676,-0.883402,0.468616,0.240653,0.749438],[-109.915497,11.648991,7.688285,1.789935,-0.883402,0.468616,0.553307,0.198485],[-110.021851,11.405822,6.84485,1.789935,-0.883402,0.468616,0.240656,0.515946],[-109.809143,11.892159,6.84485,1.789935,-0.883402,0.468616,0.240655,0.515949],[-110.021851,11.405822,10.803205,2.013676,-0.883402,0.468616,0.240656,0.749428],[-109.809143,11.892159,10.803205,2.013676,-0.883402,0.468616,0.240655,0.749432],[-108.889229,13.58364,7.664864,1.789935,-0.883402,0.468616,0.553309,0.221905],[-108.752556,13.841289,6.821428,1.789935,-0.883402,0.468616,0.261654,0.551531],[-109.337044,13.307421,6.821428,0.447484,-0.70931,-0.704897,0.211655,0.501529],[-108.995583,13.340473,10.803205,1.789935,-0.883402,0.468616,0.240653,0.749438],[-108.782875,13.82681,10.803205,1.789935,-0.883402,0.468616,0.240653,0.749439],[-107.862961,15.518291,7.664864,1.789935,-0.883402,0.468616,0.553309,0.221905],[-107.726288,15.775939,6.821428,1.789935,-0.883402,0.468616,0.261656,0.551526],[-108.004936,15.263456,6.821428,1.789935,-0.883402,0.468616,0.211655,0.501529],[-107.969315,15.275124,10.803205,1.789935,-0.883402,0.468616,0.240653,0.749438],[-107.756607,15.76146,10.803205,1.789935,-0.883402,0.468616,0.240653,0.749438],[-106.836693,17.452942,7.664864,1.789935,-0.883402,0.468616,0.553307,0.221906],[-106.70002,17.71059,6.821428,1.789935,-0.883402,0.468616,0.261654,0.551532],[-106.978668,17.198107,6.821428,1.789935,-0.883402,0.468616,0.211653,0.501534],[-106.943047,17.209774,10.803205,1.789935,-0.883402,0.468616,0.240655,0.749432],[-106.730339,17.69611,10.803205,1.789935,-0.883402,0.468616,0.240657,0.749425],[-105.810425,19.387592,7.688285,1.789935,-0.883402,0.468616,0.553308,0.198484],[-105.916779,19.144423,6.84485,1.566193,-0.883402,0.468616,0.240652,0.515954],[-105.704071,19.63076,6.84485,1.566193,-0.883402,0.468616,0.240655,0.51595],[-105.916779,19.144423,10.803205,1.789935,-0.883402,0.468616,0.240652,0.749443],[-105.704071,19.63076,10.803205,1.789935,-0.883402,0.468616,0.240655,0.749434],[-104.784157,21.322243,7.688285,1.789935,-0.883402,0.468616,0.553309,0.198484],[-104.890511,21.079073,6.84485,1.566193,-0.883402,0.468616,0.240653,0.515954],[-104.677803,21.565411,6.84485,1.566193,-0.883402,0.468616,0.240653,0.515954],[-104.890511,21.079073,10.803205,1.789935,-0.883402,0.468616,0.240653,0.749438],[-104.677803,21.565411,10.803205,1.789935,-0.883402,0.468616,0.240653,0.749438],[-103.757889,23.256895,7.688285,1.342451,-0.883402,0.468616,0.553308,0.198485],[-103.864243,23.013725,6.84485,1.342451,-0.883402,0.468616,0.240655,0.51595],[-103.651535,23.500063,6.84485,1.342451,-0.883402,0.468616,0.240655,0.51595],[-103.864243,23.013725,10.803205,1.789935,-0.883402,0.468616,0.240655,0.749434],[-103.651535,23.500063,10.803205,1.789935,-0.883402,0.468616,0.240655,0.74943],[-102.731621,25.191544,7.688285,1.342451,-0.883402,0.468616,0.553307,0.198485],[-102.837975,24.948376,6.84485,1.342451,-0.883402,0.468616,0.240654,0.515952],[-102.625267,25.434713,6.84485,1.342451,-0.883402,0.468616,0.240653,0.515952],[-102.837975,24.948376,10.803205,1.789935,-0.883402,0.468616,0.240654,0.749437],[-102.625267,25.434713,10.803205,1.789935,-0.883402,0.468616,0.240653,0.74944],[-101.705353,27.126194,7.688285,1.342451,-0.883402,0.468616,0.553309,0.198484],[-101.811707,26.883024,6.84485,1.342451,-0.883402,0.468616,0.240653,0.515954],[-101.598999,27.369362,6.84485,1.342451,-0.883402,0.468616,0.240652,0.515954],[-101.811707,26.883024,10.803205,1.789935,-0.883402,0.468616,0.240653,0.74944],[-101.598999,27.369362,10.803205,1.789935,-0.883402,0.468616,0.240652,0.749443],[-100.679085,29.060843,7.688285,1.342451,-0.883402,0.468616,0.553309,0.198484],[-100.785439,28.817677,6.84485,1.342451,-0.883402,0.468616,0.240655,0.51595],[-100.572731,29.304014,6.84485,1.342451,-0.883402,0.468616,0.240655,0.515948],[-100.785439,28.817677,10.803205,1.789935,-0.883402,0.468616,0.240655,0.74943],[-100.572731,29.304014,10.803205,1.789935,-0.883402,0.468616,0.240655,0.74943],[127.108246,138.08847,9.599999,1.96,-0.469934,-0.882702,0.937996,0.733681],[127.108246,138.08847,13.209998,1.96,-0.469934,-0.882702,0.937996,0.73368],[127.108246,138.08847,16.819998,1.96,-0.469934,-0.882702,0.937996,0.733681],[132.733551,135.227341,4.24641,1.96,-0.469934,-0.882702,2.68,1.81141],[138.100372,132.370148,4.24641,1.96,-0.469934,-0.882702,2.679998,1.811411],[143.467194,129.512955,4.24641,1.96,-0.469934,-0.882702,2.68,1.81141],[148.834015,126.655746,4.24641,1.96,-0.469934,-0.882702,2.679995,1.811414],[153.962509,123.92543,4.24641,1.96,-0.469934,-0.882702,2.410004,1.811407],[125.245537,140.760712,23.168163,1.306667,0.882701,-0.469934,1.184998,1.090015],[156.722687,124.002876,13.659972,1.306667,-0.882702,0.469934,1.184998,1.090016],[93.277809,76.908188,3.2765,1.96,0.469934,0.882702,0.438499,0.412501],[94.117264,76.461281,3.2765,1.742222,0.469934,0.882702,0.410498,0.384502],[94.956711,76.014374,3.2765,1.742222,0.469934,0.882702,0.438499,0.412499],[95.796158,75.567467,3.2765,1.742222,0.469934,0.882702,0.410505,0.384494],[93.277809,76.908188,5.522,1.96,0.469934,0.882702,0.438499,0.413001],[94.117264,76.461281,5.522,1.96,0.469934,0.882702,0.410498,0.385002],[94.956711,76.014374,5.522,1.96,0.469934,0.882702,0.438499,0.413],[95.796158,75.567467,5.522,1.96,0.469934,0.882702,0.410505,0.384995],[94.314384,76.490013,9.6,1.96,0.469934,0.882702,0.938002,0.733676],[94.314384,76.490013,13.210001,1.96,0.469934,0.882702,0.938002,0.733676],[94.314384,76.490013,16.820002,1.96,0.469934,0.882702,0.938002,0.733676],[99.828781,73.42057,4.373974,1.96,0.469934,0.882702,2.68,1.683846],[110.562431,67.706177,4.24641,1.742222,0.469934,0.882702,2.68,1.81141],[115.929253,64.848976,4.24641,1.742222,0.469934,0.882702,2.68,1.81141],[119.718254,62.831787,2.9195,1.742222,0.469934,0.882702,0.438501,0.412501],[120.557701,62.38488,2.9195,1.742222,0.469934,0.882702,0.410501,0.3845],[121.397156,61.937973,2.9195,1.742222,0.469934,0.882702,0.4385,0.4125],[122.236595,61.491066,2.9195,1.742222,0.469934,0.882702,0.410497,0.384502],[119.718254,62.831787,5.165,1.742222,0.469934,0.882702,0.438501,0.412999],[120.557701,62.38488,5.165,1.742222,0.469934,0.882702,0.410501,0.385002],[121.397156,61.937973,5.165,1.742222,0.469934,0.882702,0.4385,0.413],[122.236595,61.491066,5.165,1.742222,0.469934,0.882702,0.410497,0.385002],[91.057426,76.543381,23.168165,1.306667,0.882702,-0.469934,1.184999,1.090012],[122.534561,59.785538,13.659972,1.306667,-0.882702,0.469934,1.185001,1.090012],[137.970245,71.830032,12.835,0.435556,0.469934,0.882702,1.810007,0.753395],[135.278534,67.598625,14.2375,1.088889,0.469934,0.882702,2.290002,0.84836],[159.099365,108.139816,15.075001,1.524444,-0.469934,-0.882702,1.470003,0.478698],[102.850151,128.694244,6.27,1.96,0.882702,-0.469934,2.57,2.790001],[103.895195,130.618896,12.075,1.306667,0.882702,-0.469934,0.336,0.710999],[103.895195,130.618896,14.684999,1.306667,0.882701,-0.469934,0.336,1.150995],[103.895195,130.618896,17.68,0.871111,0.882701,-0.469934,0.336,1.095997],[101.836884,126.752663,12.075,1.306667,0.882701,-0.469934,0.336,0.710999],[101.836884,126.752663,14.684999,1.306667,0.882701,-0.469934,0.336,1.150998],[101.836884,126.752663,17.68,0.871111,0.882701,-0.469934,0.336,1.095997],[100.001648,123.343742,4.475,0.217778,0.882701,-0.469934,2.5515,0.995],[99.99295,123.327415,7.385,1.96,0.882701,-0.469934,2.570002,1.674999],[101.037994,125.252075,12.075,1.306667,0.882701,-0.469934,0.336,0.710999],[101.037994,125.252075,14.684999,1.306667,0.882701,-0.469934,0.336,1.150998],[101.037994,125.252075,17.68,0.871111,0.882701,-0.469934,0.336,1.095997],[98.979683,121.385841,12.075,1.306667,0.882701,-0.469934,0.336004,0.710991],[98.979683,121.385841,14.684999,1.306667,0.882701,-0.469934,0.336004,1.150985],[98.979683,121.385841,17.68,0.871111,0.882701,-0.469934,0.336004,1.095986],[97.135757,117.960587,7.385,1.96,0.882701,-0.469934,2.569998,1.675002],[98.180801,119.885246,12.075,1.306667,0.882701,-0.469934,0.335997,0.711007],[98.180801,119.885246,14.684999,1.306667,0.882701,-0.469934,0.335997,1.151011],[98.180801,119.885246,17.68,0.871111,0.882701,-0.469934,0.335997,1.096011],[96.12249,116.019012,12.075,1.306667,0.882701,-0.469934,0.335997,0.711007],[96.12249,116.019012,14.684999,1.306667,0.882701,-0.469934,0.335997,1.151011],[96.12249,116.019012,17.68,0.871111,0.882701,-0.469934,0.335997,1.096011],[94.278557,112.593765,7.385,1.96,0.882701,-0.469934,2.570004,1.674998],[95.323601,114.518417,12.075,1.306667,0.882701,-0.469934,0.336,0.710999],[95.323601,114.518417,14.684999,1.306667,0.882701,-0.469934,0.336,1.150998],[95.323601,114.518417,17.68,0.871111,0.882701,-0.469934,0.336,1.095998],[93.265289,110.652191,12.075,1.306667,0.882701,-0.469934,0.336,0.710999],[93.265289,110.652191,14.684999,1.306667,0.882701,-0.469934,0.336,1.150998],[93.265289,110.652191,17.68,0.871111,0.882701,-0.469934,0.336,1.095999],[91.412666,107.210609,4.475,0.217778,0.882701,-0.469934,2.551498,0.995],[91.421356,107.226936,7.385,1.96,0.882701,-0.469934,2.57,1.675],[92.4664,109.151596,12.075,1.306667,0.882701,-0.469934,0.335997,0.711008],[92.4664,109.151596,14.684999,1.306667,0.882701,-0.469934,0.335997,1.151011],[92.4664,109.151596,17.68,0.871111,0.882701,-0.469934,0.335997,1.096011],[90.408089,105.285362,12.075,1.306667,0.882701,-0.469934,0.335997,0.711008],[90.408089,105.285362,14.684999,1.306667,0.882701,-0.469934,0.335997,1.151011],[90.408089,105.285362,17.68,0.871111,0.882701,-0.469934,0.335997,1.09601],[88.564163,101.860115,6.27,1.96,0.882702,-0.469934,2.569998,2.790003],[89.609207,103.784767,12.075,1.306667,0.882701,-0.469934,0.336,0.710999],[89.609207,103.784767,14.684999,1.306667,0.882701,-0.469934,0.336,1.150998],[89.609207,103.784767,17.68,0.871111,0.882701,-0.469934,0.336,1.095997],[87.550896,99.918541,12.075,1.306667,0.882702,-0.469934,0.336,0.710999],[87.550896,99.918541,14.684999,1.306667,0.882701,-0.469934,0.336,1.150995],[87.550896,99.918541,17.68,0.871111,0.882701,-0.469934,0.336,1.095997],[105.778549,134.028824,5.715,1.306667,0.882701,-0.469934,2.575003,2.614998],[85.77346,96.452217,5.715,1.306667,0.882701,-0.469934,2.575001,2.615],[134.032974,68.888229,2.78,0.653333,-0.882702,0.469934,0.338001,0.454997],[134.3638,69.509651,2.78,0.653333,-0.882702,0.469934,0.338001,0.454997],[134.971664,70.651428,2.78,0.217778,-0.882702,0.469934,0.335499,0.455001],[135.300156,71.268433,2.78,0.217778,-0.882702,0.469934,0.335497,0.455004],[98.20874,119.884529,2.5245,0.337898,0.882701,-0.469934,0.330498,1.221508],[96.13868,115.996231,2.5245,0.337898,0.882701,-0.469934,0.330502,1.221494],[97.694916,119.253471,2.5255,0.168949,0.882701,-0.469934,0.383995,1.130515],[97.000946,119.056488,2.5255,0.168949,0.469934,0.882702,0.383997,1.130509],[96.375336,116.774849,2.5255,0.337898,0.882701,-0.469934,0.384001,1.130498],[95.35154,114.517708,2.5245,0.337898,0.882701,-0.469934,0.330503,1.221487],[93.281487,110.629402,2.5245,0.337898,0.882701,-0.469934,0.3305,1.221501],[94.837715,113.88665,2.5255,0.337898,0.882701,-0.469934,0.384005,1.130486],[93.518143,111.40802,2.5255,0.337898,0.882701,-0.469934,0.383999,1.130504],[218.646805,93.6045,7.41,2.478,-0.469934,-0.882702,0.593746,0.389718],[219.732086,93.026718,7.41,2.478,-0.469934,-0.882702,0.593748,0.38972],[220.817368,92.448936,7.41,2.478,-0.469934,-0.882702,0.593746,0.389722],[221.902649,91.871147,7.41,2.478,-0.469934,-0.882702,0.593752,0.389715],[224.19017,90.653313,7.41,2.478,-0.469934,-0.882702,0.593746,0.389722],[225.275452,90.075531,7.41,2.478,-0.469934,-0.882702,0.593748,0.38972],[226.360733,89.497749,7.41,2.478,-0.469934,-0.882702,0.593746,0.389718],[227.445999,88.919968,7.41,2.478,-0.469934,-0.882702,0.593748,0.38972],[229.733536,87.702133,7.41,2.478,-0.469934,-0.882702,0.593746,0.389722],[230.818817,87.124344,7.41,2.478,-0.469934,-0.882702,0.593754,0.389713],[231.904099,86.546562,7.41,2.478,-0.469934,-0.882702,0.593746,0.389722],[232.98938,85.968773,7.41,2.478,-0.469934,-0.882702,0.593754,0.389717],[164.317001,105.177391,15.205379,1.742222,0.469934,0.882702,0.637259,0.632001],[165.202652,104.705894,15.205379,1.742222,0.469934,0.882702,0.280075,0.632001],[166.088303,104.23439,15.205379,1.742222,0.469934,0.882702,0.637255,0.632005],[166.973938,103.762894,15.205379,1.742222,0.469934,0.882702,0.280075,0.631987],[167.859589,103.291389,15.205379,1.96,0.469934,0.882702,0.637266,0.631997],[168.745224,102.819893,15.205379,1.96,0.469934,0.882702,0.280073,0.631998],[171.592651,120.181244,9.011689,1.96,-0.469934,-0.882702,0.549671,0.284996],[176.815308,117.40081,9.011689,1.96,-0.469934,-0.882702,0.549673,0.284997],[180.178711,96.732918,15.205379,1.96,0.469934,0.882702,0.606739,0.632013],[181.024628,96.28257,15.205379,1.96,0.469934,0.882702,0.265583,0.631993],[181.870544,95.832214,15.205379,1.96,0.469934,0.882702,0.606756,0.631995],[182.716461,95.381866,15.205379,1.96,0.469934,0.882702,0.265585,0.632003],[183.562393,94.931503,15.205379,1.96,0.469934,0.882702,0.606756,0.631995],[184.40831,94.481155,15.205379,1.96,0.469934,0.882702,0.265583,0.632],[185.713242,93.786438,15.205379,1.96,0.469934,0.882702,0.606758,0.63199],[186.559174,93.336082,15.205379,1.96,0.469934,0.882702,0.265575,0.632019],[187.40509,92.885727,15.205379,1.96,0.469934,0.882702,0.60675,0.632001],[188.251007,92.435379,15.205379,1.96,0.469934,0.882702,0.265583,0.632],[189.096924,91.985023,15.205379,1.96,0.469934,0.882702,0.60675,0.631997],[189.942856,91.534676,15.205379,1.96,0.469934,0.882702,0.265583,0.632],[191.689484,109.482063,9.011689,1.96,-0.469934,-0.882702,0.553453,0.285001],[196.945587,106.683815,9.011689,1.96,-0.469934,-0.882702,0.55345,0.285001],[201.384644,85.443275,15.205379,1.96,0.469934,0.882702,0.640648,0.632004],[202.274689,84.969429,15.205379,1.96,0.469934,0.882702,0.281696,0.631972],[203.164749,84.495575,15.205379,1.96,0.469934,0.882702,0.640656,0.63199],[204.05481,84.021729,15.205379,1.96,0.469934,0.882702,0.281681,0.631993],[204.94487,83.547882,15.205379,1.96,0.469934,0.882702,0.640652,0.632],[205.83493,83.07402,15.205379,1.96,0.469934,0.882702,0.281681,0.632007],[212.85527,98.213799,9.011689,1.96,-0.469934,-0.882702,0.552168,0.284998],[28.513102,-139.100266,2.5644,1.769118,0.883281,-0.468845,0.260138,0.771984],[28.125811,-139.915222,2.5644,1.769118,0.883281,-0.468845,0.593288,0.771992],[28.554729,-139.090103,3.8019,1.474265,0.883281,-0.468845,0.279634,0.326499],[28.105381,-139.936646,3.8019,1.474265,0.883281,-0.468845,0.612783,0.326499],[28.513102,-139.100266,7.433699,2.358824,0.883281,-0.468845,0.260139,0.771983],[28.125811,-139.915222,7.433699,2.358824,0.883281,-0.468845,0.593288,0.771992],[28.554729,-139.090103,8.6712,2.358824,0.883281,-0.468845,0.279634,0.326499],[28.105381,-139.936646,8.6712,2.358824,0.883281,-0.468845,0.612783,0.326499],[28.513102,-139.100266,12.302999,2.653678,0.883281,-0.468845,0.260139,0.771983],[28.125811,-139.915222,12.302999,2.653678,0.883281,-0.468845,0.593288,0.771992],[28.554729,-139.090103,13.540499,2.653678,0.883281,-0.468845,0.279634,0.326499],[28.105381,-139.936646,13.540499,2.653678,0.883281,-0.468845,0.612783,0.326499],[26.723791,-142.471237,2.5644,1.179412,0.883281,-0.468845,0.289443,0.772005],[26.46521,-143.043701,2.5644,0.884559,0.883281,-0.468845,0.289443,0.772005],[26.622765,-142.772476,3.8119,1.179412,0.883281,-0.468845,0.700895,0.376497],[26.723791,-142.471237,7.433699,2.358824,0.883281,-0.468845,0.289443,0.772005],[26.46521,-143.043701,7.433699,1.474265,0.883281,-0.468845,0.289447,0.771995],[26.622765,-142.772476,8.6812,1.474265,0.883281,-0.468845,0.700895,0.376497],[26.723791,-142.471237,12.302999,2.653678,0.883281,-0.468845,0.289443,0.772005],[26.46521,-143.043701,12.302999,1.769118,0.883281,-0.468845,0.289443,0.772005],[26.622765,-142.772476,13.550499,1.769118,0.883281,-0.468845,0.700895,0.376497],[66.466911,-92.193016,12.870001,2.653678,-0.468844,-0.883281,0.360569,0.959998],[67.145416,-92.553162,12.870001,2.653678,-0.468844,-0.883281,0.360565,0.960008],[57.808167,-87.596962,12.870001,1.769118,-0.468844,-0.883281,0.345869,0.960005],[58.460709,-87.943329,12.870001,1.769118,-0.468844,-0.883281,0.345869,0.960004],[60.09293,-88.809715,12.870001,2.063971,-0.468844,-0.883281,0.345871,0.959998],[60.745476,-89.156082,12.870001,2.063971,-0.468844,-0.883281,0.345871,0.959998],[62.291157,-89.976532,12.870001,2.063971,-0.468844,-0.883281,0.336073,0.96],[62.926388,-90.313713,12.870001,2.358824,-0.468844,-0.883281,0.336073,0.96],[39.416828,-67.418747,12.805,2.653678,-0.468844,-0.883281,0.311574,0.785009],[40.008789,-67.732956,12.805,2.653678,-0.468844,-0.883281,0.311579,0.784997],[58.585373,-83.754082,12.4935,2.358824,-0.883281,0.468844,0.901419,0.1865],[34.421089,-64.765907,3.6705,0.294853,-0.468844,-0.883281,0.879861,0.186501],[68.243256,-93.134789,3.6705,1.769118,-0.468844,-0.883281,0.879866,0.1865],[49.136894,-65.867012,1.783499,2.653678,-0.468844,-0.883281,0.282182,0.613504],[49.676929,-66.153664,1.783499,2.653678,-0.468844,-0.883281,0.282181,0.613506],[55.804474,-69.406151,1.691,2.653678,-0.468844,-0.883281,0.233931,0.506995],[56.259266,-69.647552,1.691,2.653678,-0.468844,-0.883281,0.233927,0.507003],[65.976967,-77.938072,2.313499,1.769118,0.883281,-0.468844,0.53889,0.1865],[47.658321,-142.272202,3.2575,2.063971,-0.883281,0.468844,0.221988,0.674499],[48.070858,-141.494995,3.257499,2.063971,-0.883281,0.468844,0.54392,0.709498],[48.483398,-140.717804,3.2575,2.063971,-0.883281,0.468844,0.221988,0.674499],[47.658321,-142.272202,4.360499,2.063971,-0.883281,0.468844,0.257984,0.327504],[48.070858,-141.494995,4.360499,2.063971,-0.883281,0.468844,0.54392,0.327499],[48.483398,-140.717804,4.360499,2.063971,-0.883281,0.468844,0.257984,0.327504],[49.128326,-139.502792,3.2575,2.063971,-0.883281,0.468844,0.221988,0.674499],[49.540863,-138.725586,3.257499,2.063971,-0.883281,0.468844,0.543916,0.709503],[49.953403,-137.948395,3.2575,2.063971,-0.883281,0.468844,0.221988,0.674499],[49.128326,-139.502792,4.360499,2.063971,-0.883281,0.468844,0.257984,0.327504],[49.540863,-138.725586,4.360499,2.063971,-0.883281,0.468844,0.543916,0.327501],[49.953403,-137.948395,4.360499,2.063971,-0.883281,0.468844,0.257988,0.327499],[51.333324,-135.348663,3.2575,2.063971,-0.883281,0.468844,0.221984,0.674511],[51.745861,-134.571457,3.257499,1.769118,-0.883281,0.468844,0.543916,0.709503],[52.158401,-133.794266,3.2575,1.474265,-0.883281,0.468844,0.221984,0.674511],[51.333324,-135.348663,4.360499,2.063971,-0.883281,0.468844,0.257989,0.327498],[51.745861,-134.571457,4.360499,1.769118,-0.883281,0.468844,0.543916,0.327501],[52.158401,-133.794266,4.360499,1.769118,-0.883281,0.468844,0.257988,0.327499],[52.803329,-132.579254,3.2575,1.474265,-0.883281,0.468844,0.221984,0.674511],[53.215866,-131.802048,3.257499,1.474265,-0.883281,0.468844,0.543916,0.709503],[53.628407,-131.024857,3.2575,1.474265,-0.883281,0.468844,0.221988,0.674499],[52.803329,-132.579254,4.360499,1.474265,-0.883281,0.468844,0.257989,0.327498],[53.215866,-131.802048,4.360499,1.474265,-0.883281,0.468844,0.543916,0.327501],[53.628407,-131.024857,4.360499,1.474265,-0.883281,0.468844,0.257989,0.327498],[55.008331,-128.425125,3.2575,1.474265,-0.883281,0.468844,0.221988,0.674499],[55.420868,-127.647919,3.257499,1.474265,-0.883281,0.468844,0.54392,0.709498],[55.833408,-126.870712,3.2575,1.474265,-0.883281,0.468844,0.221988,0.674499],[55.008331,-128.425125,4.360499,1.474265,-0.883281,0.468844,0.257984,0.327504],[55.420868,-127.647919,4.360499,1.474265,-0.883281,0.468844,0.54392,0.327499],[55.833408,-126.870712,4.360499,1.474265,-0.883281,0.468844,0.257989,0.327498],[56.478329,-125.655716,3.2575,1.474265,-0.883281,0.468844,0.221992,0.674488],[56.890865,-124.87851,3.257499,1.474265,-0.883281,0.468844,0.543916,0.709503],[57.303406,-124.101303,3.2575,1.474265,-0.883281,0.468844,0.221984,0.674511],[56.478329,-125.655716,4.360499,1.474265,-0.883281,0.468844,0.257988,0.327499],[56.890865,-124.87851,4.360499,1.474265,-0.883281,0.468844,0.543916,0.327501],[57.303406,-124.101303,4.360499,1.474265,-0.883281,0.468844,0.257988,0.327499],[59.590141,-119.793213,3.2575,1.769118,-0.883281,0.468844,0.221992,0.674488],[60.002678,-119.016006,3.257499,1.769118,-0.883281,0.468844,0.543916,0.709503],[60.415218,-118.2388,3.2575,1.769118,-0.883281,0.468844,0.221984,0.674511],[59.590141,-119.793213,4.360499,1.769118,-0.883281,0.468844,0.257988,0.327499],[60.002678,-119.016006,4.360499,1.769118,-0.883281,0.468844,0.543916,0.327501],[60.415218,-118.2388,4.360499,1.769118,-0.883281,0.468844,0.257989,0.327498],[62.358337,-114.578049,3.2575,1.179412,-0.883281,0.468844,0.221992,0.674488],[62.770874,-113.800842,3.257499,1.179412,-0.883281,0.468844,0.543915,0.709504],[63.183414,-113.023636,3.2575,1.179412,-0.883281,0.468844,0.221988,0.674499],[62.358337,-114.578049,4.360499,1.179412,-0.883281,0.468844,0.257989,0.327498],[62.770874,-113.800842,4.360499,1.179412,-0.883281,0.468844,0.543915,0.327502],[63.183414,-113.023636,4.360499,1.474265,-0.883281,0.468844,0.257989,0.327498],[63.828335,-111.80864,3.2575,1.179412,-0.883281,0.468844,0.221992,0.674488],[64.240868,-111.031433,3.257499,1.179412,-0.883281,0.468844,0.543916,0.709503],[64.653404,-110.254227,3.2575,1.179412,-0.883281,0.468844,0.221982,0.674517],[63.828335,-111.80864,4.360499,1.474265,-0.883281,0.468844,0.257988,0.327499],[64.240868,-111.031433,4.360499,1.474265,-0.883281,0.468844,0.543916,0.327501],[64.653404,-110.254227,4.360499,1.474265,-0.883281,0.468844,0.257989,0.327498],[66.033333,-107.654526,3.2575,1.769118,-0.883281,0.468844,0.221992,0.674485],[66.445869,-106.877319,3.257499,1.769118,-0.883281,0.468844,0.543916,0.709503],[66.858406,-106.100113,3.2575,1.769118,-0.883281,0.468844,0.221983,0.674514],[66.033333,-107.654526,4.360499,1.769118,-0.883281,0.468844,0.257992,0.327495],[66.445869,-106.877319,4.360499,1.769118,-0.883281,0.468844,0.543916,0.327501],[66.858406,-106.100113,4.360499,1.769118,-0.883281,0.468844,0.257988,0.327499],[67.503342,-104.885109,3.2575,1.769118,-0.883281,0.468844,0.221989,0.674496],[67.915878,-104.107903,3.257499,1.769118,-0.883281,0.468844,0.543916,0.709503],[68.328415,-103.330696,3.2575,1.769118,-0.883281,0.468844,0.221987,0.674502],[67.503342,-104.885109,4.360499,1.769118,-0.883281,0.468844,0.257992,0.327495],[67.915878,-104.107903,4.360499,1.769118,-0.883281,0.468844,0.543916,0.327501],[68.328415,-103.330696,4.360499,1.769118,-0.883281,0.468844,0.257988,0.327499],[69.708336,-100.73098,3.2575,1.769118,-0.883281,0.468844,0.221992,0.674485],[70.120872,-99.953773,3.257499,1.769118,-0.883281,0.468844,0.543921,0.709497],[70.533409,-99.176567,3.2575,1.769118,-0.883281,0.468844,0.221987,0.674502],[69.708336,-100.73098,4.360499,1.769118,-0.883281,0.468844,0.257988,0.327499],[70.120872,-99.953773,4.360499,1.769118,-0.883281,0.468844,0.543921,0.327499],[70.533409,-99.176567,4.360499,1.769118,-0.883281,0.468844,0.257984,0.327504],[71.178337,-97.961571,3.2575,1.769118,-0.883281,0.468844,0.221992,0.674485],[71.590874,-97.184364,3.257499,1.474265,-0.883281,0.468844,0.543917,0.709502],[72.00341,-96.407158,3.2575,1.474265,-0.883281,0.468844,0.221987,0.674502],[71.178337,-97.961571,4.360499,1.769118,-0.883281,0.468844,0.257988,0.327499],[71.590874,-97.184364,4.360499,1.474265,-0.883281,0.468844,0.543917,0.327501],[72.00341,-96.407158,4.360499,1.474265,-0.883281,0.468844,0.257988,0.327499],[47.658321,-142.272202,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[48.070858,-141.494995,7.880499,2.063971,-0.883281,0.468844,0.54392,0.709498],[48.483398,-140.717804,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[47.658321,-142.272202,8.9835,2.063971,-0.883281,0.468844,0.257984,0.327504],[48.070858,-141.494995,8.9835,2.063971,-0.883281,0.468844,0.54392,0.327499],[48.483398,-140.717804,8.9835,2.063971,-0.883281,0.468844,0.257984,0.327504],[49.128326,-139.502792,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[49.540863,-138.725586,7.880499,2.063971,-0.883281,0.468844,0.543916,0.709503],[49.953403,-137.948395,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[49.128326,-139.502792,8.9835,2.063971,-0.883281,0.468844,0.257984,0.327504],[49.540863,-138.725586,8.9835,2.063971,-0.883281,0.468844,0.543916,0.327501],[49.953403,-137.948395,8.9835,2.063971,-0.883281,0.468844,0.257988,0.327499],[51.333324,-135.348663,7.880499,2.063971,-0.883281,0.468844,0.221984,0.674511],[51.745861,-134.571457,7.880499,1.769118,-0.883281,0.468844,0.543916,0.709503],[52.158401,-133.794266,7.880499,1.769118,-0.883281,0.468844,0.221984,0.674511],[51.333324,-135.348663,8.9835,2.063971,-0.883281,0.468844,0.257989,0.327498],[51.745861,-134.571457,8.9835,1.769118,-0.883281,0.468844,0.543916,0.327501],[52.158401,-133.794266,8.9835,1.769118,-0.883281,0.468844,0.257988,0.327499],[52.803329,-132.579254,7.880499,1.769118,-0.883281,0.468844,0.221984,0.674511],[53.215866,-131.802048,7.880499,2.063971,-0.883281,0.468844,0.543916,0.709503],[53.628407,-131.024857,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[52.803329,-132.579254,8.9835,2.063971,-0.883281,0.468844,0.257989,0.327498],[53.215866,-131.802048,8.9835,2.063971,-0.883281,0.468844,0.543916,0.327501],[53.628407,-131.024857,8.9835,2.063971,-0.883281,0.468844,0.257989,0.327498],[55.008331,-128.425125,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[55.420868,-127.647919,7.880499,2.063971,-0.883281,0.468844,0.54392,0.709498],[55.833408,-126.870712,7.880499,2.063971,-0.883281,0.468844,0.221988,0.674499],[55.008331,-128.425125,8.9835,2.063971,-0.883281,0.468844,0.257984,0.327504],[55.420868,-127.647919,8.9835,2.063971,-0.883281,0.468844,0.54392,0.327499],[55.833408,-126.870712,8.9835,2.063971,-0.883281,0.468844,0.257989,0.327498],[56.478329,-125.655716,7.880499,2.063971,-0.883281,0.468844,0.221992,0.674488],[56.890865,-124.87851,7.880499,2.063971,-0.883281,0.468844,0.543916,0.709503],[57.303406,-124.101303,7.880499,2.063971,-0.883281,0.468844,0.221984,0.674511],[56.478329,-125.655716,8.9835,2.063971,-0.883281,0.468844,0.257988,0.327499],[56.890865,-124.87851,8.9835,2.063971,-0.883281,0.468844,0.543916,0.327501],[57.303406,-124.101303,8.9835,2.063971,-0.883281,0.468844,0.257988,0.327499],[59.590141,-119.793213,7.880499,2.063971,-0.883281,0.468844,0.221992,0.674488],[60.002678,-119.016006,7.880499,2.063971,-0.883281,0.468844,0.543916,0.709503],[60.415218,-118.2388,7.880499,2.063971,-0.883281,0.468844,0.221984,0.674511],[59.590141,-119.793213,8.9835,2.063971,-0.883281,0.468844,0.257988,0.327499],[60.002678,-119.016006,8.9835,2.063971,-0.883281,0.468844,0.543916,0.327501],[60.415218,-118.2388,8.9835,2.063971,-0.883281,0.468844,0.257989,0.327498],[62.358337,-114.578049,7.880499,1.769118,-0.883281,0.468844,0.221992,0.674488],[62.770874,-113.800842,7.880499,1.769118,-0.883281,0.468844,0.543915,0.709504],[63.183414,-113.023636,7.880499,1.769118,-0.883281,0.468844,0.221988,0.674499],[62.358337,-114.578049,8.9835,1.769118,-0.883281,0.468844,0.257989,0.327498],[62.770874,-113.800842,8.9835,1.769118,-0.883281,0.468844,0.543915,0.327502],[63.183414,-113.023636,8.9835,1.769118,-0.883281,0.468844,0.257989,0.327498],[63.828335,-111.80864,7.880499,1.769118,-0.883281,0.468844,0.221992,0.674488],[64.240868,-111.031433,7.880499,1.769118,-0.883281,0.468844,0.543916,0.709503],[64.653404,-110.254227,7.880499,1.474265,-0.883281,0.468844,0.221982,0.674517],[63.828335,-111.80864,8.9835,1.769118,-0.883281,0.468844,0.257988,0.327499],[64.240868,-111.031433,8.9835,1.769118,-0.883281,0.468844,0.543916,0.327501],[64.653404,-110.254227,8.9835,1.179412,-0.883281,0.468844,0.257989,0.327498],[69.708336,-100.73098,7.880499,1.769118,-0.883281,0.468844,0.221992,0.674485],[70.120872,-99.953773,7.880499,2.063971,-0.883281,0.468844,0.543921,0.709497],[70.533409,-99.176567,7.880499,2.063971,-0.883281,0.468844,0.221987,0.674502],[69.708336,-100.73098,8.9835,1.474265,-0.883281,0.468844,0.257988,0.327499],[70.120872,-99.953773,8.9835,2.063971,-0.883281,0.468844,0.543921,0.327499],[70.533409,-99.176567,8.9835,2.063971,-0.883281,0.468844,0.257984,0.327504],[71.178337,-97.961571,7.880499,2.063971,-0.883281,0.468844,0.221992,0.674485],[71.590874,-97.184364,7.880499,2.063971,-0.883281,0.468844,0.543917,0.709502],[72.00341,-96.407158,7.880499,2.063971,-0.883281,0.468844,0.221987,0.674502],[71.178337,-97.961571,8.9835,2.063971,-0.883281,0.468844,0.257988,0.327499],[71.590874,-97.184364,8.9835,2.063971,-0.883281,0.468844,0.543917,0.327501],[72.00341,-96.407158,8.9835,2.063971,-0.883281,0.468844,0.257988,0.327499],[47.658321,-142.272202,11.801498,2.653678,-0.883281,0.468844,0.221988,0.674499],[48.070858,-141.494995,11.801498,2.653678,-0.883281,0.468844,0.54392,0.709498],[48.483398,-140.717804,11.801498,2.653678,-0.883281,0.468844,0.221988,0.674499],[47.658321,-142.272202,12.904499,2.653678,-0.883281,0.468844,0.257984,0.327504],[48.070858,-141.494995,12.904499,2.653678,-0.883281,0.468844,0.54392,0.327499],[48.483398,-140.717804,12.904499,2.653678,-0.883281,0.468844,0.257984,0.327504],[49.128326,-139.502792,11.801498,2.653678,-0.883281,0.468844,0.221988,0.674499],[49.540863,-138.725586,11.801498,2.653678,-0.883281,0.468844,0.543916,0.709503],[49.953403,-137.948395,11.801498,2.653678,-0.883281,0.468844,0.221988,0.674499],[49.128326,-139.502792,12.904499,2.653678,-0.883281,0.468844,0.257984,0.327504],[49.540863,-138.725586,12.904499,2.653678,-0.883281,0.468844,0.543916,0.327501],[49.953403,-137.948395,12.904499,2.653678,-0.883281,0.468844,0.257988,0.327499],[51.333324,-135.348663,11.801498,2.358824,-0.883281,0.468844,0.221984,0.674511],[51.745861,-134.571457,11.801498,2.358824,-0.883281,0.468844,0.543916,0.709503],[52.158401,-133.794266,11.801498,2.358824,-0.883281,0.468844,0.221984,0.674511],[51.333324,-135.348663,12.904499,2.653678,-0.883281,0.468844,0.257989,0.327498],[51.745861,-134.571457,12.904499,2.653678,-0.883281,0.468844,0.543916,0.327501],[52.158401,-133.794266,12.904499,2.653678,-0.883281,0.468844,0.257988,0.327499],[52.803329,-132.579254,11.801498,2.358824,-0.883281,0.468844,0.221984,0.674511],[53.215866,-131.802048,11.801498,2.358824,-0.883281,0.468844,0.543916,0.709503],[53.628407,-131.024857,11.801498,2.358824,-0.883281,0.468844,0.221988,0.674499],[52.803329,-132.579254,12.904499,2.358824,-0.883281,0.468844,0.257989,0.327498],[53.215866,-131.802048,12.904499,2.358824,-0.883281,0.468844,0.543916,0.327501],[53.628407,-131.024857,12.904499,2.358824,-0.883281,0.468844,0.257989,0.327498],[55.008331,-128.425125,11.801498,2.358824,-0.883281,0.468844,0.221988,0.674499],[55.420868,-127.647919,11.801498,2.358824,-0.883281,0.468844,0.54392,0.709498],[55.833408,-126.870712,11.801498,2.358824,-0.883281,0.468844,0.221988,0.674499],[55.008331,-128.425125,12.904499,2.358824,-0.883281,0.468844,0.257984,0.327504],[55.420868,-127.647919,12.904499,2.358824,-0.883281,0.468844,0.54392,0.327499],[55.833408,-126.870712,12.904499,2.358824,-0.883281,0.468844,0.257989,0.327498],[56.478329,-125.655716,11.801498,2.358824,-0.883281,0.468844,0.221992,0.674488],[56.890865,-124.87851,11.801498,2.358824,-0.883281,0.468844,0.543916,0.709503],[57.303406,-124.101303,11.801498,2.358824,-0.883281,0.468844,0.221984,0.674511],[56.478329,-125.655716,12.904499,2.358824,-0.883281,0.468844,0.257988,0.327499],[56.890865,-124.87851,12.904499,2.358824,-0.883281,0.468844,0.543916,0.327501],[57.303406,-124.101303,12.904499,2.358824,-0.883281,0.468844,0.257988,0.327499],[59.590141,-119.793213,11.801498,2.358824,-0.883281,0.468844,0.221992,0.674488],[60.002678,-119.016006,11.801498,2.358824,-0.883281,0.468844,0.543916,0.709503],[60.415218,-118.2388,11.801498,2.358824,-0.883281,0.468844,0.221984,0.674511],[59.590141,-119.793213,12.904499,2.358824,-0.883281,0.468844,0.257988,0.327499],[60.002678,-119.016006,12.904499,2.358824,-0.883281,0.468844,0.543916,0.327501],[60.415218,-118.2388,12.904499,2.358824,-0.883281,0.468844,0.257989,0.327498],[62.358337,-114.578049,11.801498,2.063971,-0.883281,0.468844,0.221992,0.674488],[62.770874,-113.800842,11.801498,2.063971,-0.883281,0.468844,0.543915,0.709504],[63.183414,-113.023636,11.801498,1.474265,-0.883281,0.468844,0.221988,0.674499],[62.358337,-114.578049,12.904499,2.063971,-0.883281,0.468844,0.257989,0.327498],[62.770874,-113.800842,12.904499,2.063971,-0.883281,0.468844,0.543915,0.327502],[63.183414,-113.023636,12.904499,2.063971,-0.883281,0.468844,0.257989,0.327498],[63.828335,-111.80864,11.801498,1.179412,-0.883281,0.468844,0.221992,0.674488],[64.240868,-111.031433,11.801498,2.063971,-0.883281,0.468844,0.543916,0.709503],[64.653404,-110.254227,11.801498,1.474265,-0.883281,0.468844,0.221982,0.674517],[63.828335,-111.80864,12.904499,2.358824,-0.883281,0.468844,0.257988,0.327499],[64.240868,-111.031433,12.904499,2.358824,-0.883281,0.468844,0.543916,0.327501],[64.653404,-110.254227,12.904499,1.474265,-0.883281,0.468844,0.257989,0.327498],[68.494186,-106.184174,13.047001,2.358824,-0.883281,0.468844,1.473003,1.156063],[18.598883,-68.088158,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690002],[18.598883,-68.088158,3.934,2.653678,0.883281,-0.468844,0.205984,0.295001],[18.263643,-68.719734,2.888999,2.653678,0.883281,-0.468844,0.45026,0.689999],[18.263643,-68.719734,3.934,2.653678,0.883281,-0.468844,0.45026,0.295],[17.928406,-69.351303,2.888999,2.653678,0.883281,-0.468844,0.205986,0.689995],[17.928406,-69.351303,3.934,2.653678,0.883281,-0.468844,0.205986,0.294998],[16.669966,-71.722145,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690002],[16.669966,-71.722145,3.934,2.653678,0.883281,-0.468844,0.205984,0.295001],[16.334726,-72.353722,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[16.334726,-72.353722,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[15.999488,-72.985291,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[15.999488,-72.985291,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[14.984515,-74.897453,2.888999,2.653678,0.883281,-0.468844,0.205984,0.69],[14.984515,-74.897453,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[14.649277,-75.52903,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[14.649277,-75.52903,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[14.314038,-76.160599,2.888999,2.653678,0.883281,-0.468844,0.205984,0.69],[14.314038,-76.160599,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[13.410695,-77.862457,2.888999,2.653678,0.883281,-0.468844,0.205984,0.69],[13.410695,-77.862457,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[13.075457,-78.494034,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[13.075457,-78.494034,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[12.740218,-79.125603,2.888999,2.653678,0.883281,-0.468844,0.205988,0.689987],[12.740218,-79.125603,3.934,2.653678,0.883281,-0.468844,0.205988,0.294995],[11.75878,-80.974586,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[11.75878,-80.974586,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[11.423542,-81.606163,2.888999,2.653678,0.883281,-0.468844,0.450262,0.689996],[11.423542,-81.606163,3.934,2.653678,0.883281,-0.468844,0.450262,0.294998],[11.088304,-82.237732,2.888999,2.653678,0.883281,-0.468844,0.205984,0.69],[11.088304,-82.237732,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[9.890502,-84.494347,2.888999,2.653678,0.883281,-0.468844,0.205984,0.69],[9.890502,-84.494347,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[9.555264,-85.125923,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[9.555264,-85.125923,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[9.220025,-85.757492,2.888999,2.653678,0.883281,-0.468844,0.205984,0.69],[9.220025,-85.757492,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[8.063564,-87.936203,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[8.063564,-87.936203,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[7.728326,-88.56778,2.888999,2.653678,0.883281,-0.468844,0.450261,0.689996],[7.728326,-88.56778,3.934,2.653678,0.883281,-0.468844,0.450261,0.294998],[7.393087,-89.199348,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[7.393087,-89.199348,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[6.365712,-91.134872,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[6.365712,-91.134872,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[6.030474,-91.766449,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[6.030474,-91.766449,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[5.695235,-92.398018,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[5.695235,-92.398018,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[4.668321,-94.332687,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[4.668321,-94.332687,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[4.333082,-94.964264,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[4.333082,-94.964264,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[3.997844,-95.595833,2.888999,1.769118,0.883281,-0.468844,0.205984,0.690001],[3.997844,-95.595833,3.934,1.769118,0.883281,-0.468844,0.205984,0.295],[18.598883,-68.088158,6.855,2.653678,0.883281,-0.468844,0.205984,0.780002],[18.598883,-68.088158,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295001],[18.263643,-68.719734,6.855,2.653678,0.883281,-0.468844,0.45026,0.779999],[18.263643,-68.719734,7.989999,2.653678,0.883281,-0.468844,0.45026,0.295],[17.928406,-69.351303,6.855,2.653678,0.883281,-0.468844,0.205986,0.779995],[17.928406,-69.351303,7.989999,2.653678,0.883281,-0.468844,0.205986,0.294998],[16.669966,-71.722145,6.855,2.653678,0.883281,-0.468844,0.205984,0.780002],[16.669966,-71.722145,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295001],[16.334726,-72.353722,6.855,2.653678,0.883281,-0.468844,0.450258,0.780002],[16.334726,-72.353722,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[15.999488,-72.985291,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[15.999488,-72.985291,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[14.984515,-74.897453,6.855,2.653678,0.883281,-0.468844,0.205984,0.78],[14.984515,-74.897453,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[14.649277,-75.52903,6.855,2.653678,0.883281,-0.468844,0.450258,0.780002],[14.649277,-75.52903,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[14.314038,-76.160599,6.855,2.653678,0.883281,-0.468844,0.205984,0.78],[14.314038,-76.160599,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[13.410695,-77.862457,6.855,2.653678,0.883281,-0.468844,0.205984,0.78],[13.410695,-77.862457,7.989999,2.653678,0.883281,-0.468844,0.205988,0.294995],[13.075457,-78.494034,6.855,2.653678,0.883281,-0.468844,0.450258,0.780002],[13.075457,-78.494034,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[12.740218,-79.125603,6.855,2.653678,0.883281,-0.468844,0.205988,0.779986],[12.740218,-79.125603,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[11.75878,-80.974586,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[11.75878,-80.974586,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[11.423542,-81.606163,6.855,2.653678,0.883281,-0.468844,0.450262,0.779996],[11.423542,-81.606163,7.989999,2.653678,0.883281,-0.468844,0.450262,0.294998],[11.088304,-82.237732,6.855,2.653678,0.883281,-0.468844,0.205984,0.78],[11.088304,-82.237732,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[9.890502,-84.494347,6.855,2.653678,0.883281,-0.468844,0.205984,0.78],[9.890502,-84.494347,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[9.555264,-85.125923,6.855,2.653678,0.883281,-0.468844,0.450258,0.780002],[9.555264,-85.125923,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[9.220025,-85.757492,6.855,2.653678,0.883281,-0.468844,0.205984,0.78],[9.220025,-85.757492,7.989999,2.653678,0.883281,-0.468844,0.205988,0.294995],[8.063564,-87.936203,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[8.063564,-87.936203,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[7.728326,-88.56778,6.855,2.653678,0.883281,-0.468844,0.450261,0.779996],[7.728326,-88.56778,7.989999,2.653678,0.883281,-0.468844,0.450261,0.294998],[7.393087,-89.199348,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[7.393087,-89.199348,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[6.365712,-91.134872,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[6.365712,-91.134872,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[6.030474,-91.766449,6.855,2.653678,0.883281,-0.468844,0.450258,0.780003],[6.030474,-91.766449,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[5.695235,-92.398018,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[5.695235,-92.398018,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[4.668321,-94.332687,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[4.668321,-94.332687,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[4.333082,-94.964264,6.855,2.653678,0.883281,-0.468844,0.450258,0.780003],[4.333082,-94.964264,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[3.997844,-95.595833,6.855,1.769118,0.883281,-0.468844,0.205984,0.780001],[3.997844,-95.595833,7.989999,1.769118,0.883281,-0.468844,0.205984,0.295],[18.598883,-68.088158,12.195,2.653678,0.883281,-0.468844,0.205984,0.880002],[18.598883,-68.088158,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295001],[18.263643,-68.719734,12.195,2.653678,0.883281,-0.468844,0.45026,0.879999],[18.263643,-68.719734,13.429999,2.653678,0.883281,-0.468844,0.45026,0.295],[17.928406,-69.351303,12.195,2.653678,0.883281,-0.468844,0.205986,0.879994],[17.928406,-69.351303,13.429999,2.653678,0.883281,-0.468844,0.205986,0.294998],[16.669966,-71.722145,12.195,2.653678,0.883281,-0.468844,0.205984,0.880002],[16.669966,-71.722145,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295001],[16.334726,-72.353722,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[16.334726,-72.353722,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[15.999488,-72.985291,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[15.999488,-72.985291,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[14.984515,-74.897453,12.195,2.653678,0.883281,-0.468844,0.205984,0.88],[14.984515,-74.897453,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[14.649277,-75.52903,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[14.649277,-75.52903,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[14.314038,-76.160599,12.195,2.653678,0.883281,-0.468844,0.205984,0.88],[14.314038,-76.160599,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[13.410695,-77.862457,12.195,2.653678,0.883281,-0.468844,0.205984,0.88],[13.410695,-77.862457,13.429999,2.653678,0.883281,-0.468844,0.205988,0.294995],[13.075457,-78.494034,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[13.075457,-78.494034,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[12.740218,-79.125603,12.195,2.653678,0.883281,-0.468844,0.205988,0.879984],[12.740218,-79.125603,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[11.75878,-80.974586,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[11.75878,-80.974586,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[11.423542,-81.606163,12.195,2.653678,0.883281,-0.468844,0.450262,0.879995],[11.423542,-81.606163,13.429999,2.653678,0.883281,-0.468844,0.450262,0.294998],[11.088304,-82.237732,12.195,2.653678,0.883281,-0.468844,0.205984,0.88],[11.088304,-82.237732,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[9.890502,-84.494347,12.195,2.653678,0.883281,-0.468844,0.205984,0.88],[9.890502,-84.494347,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[9.555264,-85.125923,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[9.555264,-85.125923,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[9.220025,-85.757492,12.195,2.653678,0.883281,-0.468844,0.205984,0.88],[9.220025,-85.757492,13.429999,2.653678,0.883281,-0.468844,0.205988,0.294995],[8.063564,-87.936203,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[8.063564,-87.936203,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[7.728326,-88.56778,12.195,2.653678,0.883281,-0.468844,0.450261,0.879995],[7.728326,-88.56778,13.429999,2.653678,0.883281,-0.468844,0.450261,0.294998],[7.393087,-89.199348,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[7.393087,-89.199348,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[6.365712,-91.134872,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[6.365712,-91.134872,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[6.030474,-91.766449,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[6.030474,-91.766449,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[5.695235,-92.398018,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[5.695235,-92.398018,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[4.668321,-94.332687,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[4.668321,-94.332687,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[4.333082,-94.964264,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[4.333082,-94.964264,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[3.997844,-95.595833,12.195,1.769118,0.883281,-0.468844,0.205984,0.880001],[3.997844,-95.595833,13.429999,1.769118,0.883281,-0.468844,0.205984,0.295],[-2.118493,-107.118729,2.888999,1.769118,0.883281,-0.468844,0.205984,0.690001],[-2.118493,-107.118729,3.934,1.769118,0.883281,-0.468844,0.205984,0.295],[-2.453732,-107.750305,2.888999,2.653678,0.883281,-0.468844,0.450262,0.689996],[-2.453732,-107.750305,3.934,2.653678,0.883281,-0.468844,0.450262,0.294998],[-2.78897,-108.381874,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[-2.78897,-108.381874,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[-3.816802,-110.318275,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[-3.816802,-110.318275,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[-4.15204,-110.949852,2.888999,2.653678,0.883281,-0.468844,0.450258,0.690002],[-4.15204,-110.949852,3.934,2.653678,0.883281,-0.468844,0.450258,0.295001],[-4.487279,-111.581421,2.888999,2.653678,0.883281,-0.468844,0.205984,0.690001],[-4.487279,-111.581421,3.934,2.653678,0.883281,-0.468844,0.205984,0.295],[-2.118493,-107.118729,6.855,1.769118,0.883281,-0.468844,0.205984,0.780001],[-2.118493,-107.118729,7.989999,1.769118,0.883281,-0.468844,0.205988,0.294995],[-2.453732,-107.750305,6.855,2.653678,0.883281,-0.468844,0.450262,0.779996],[-2.453732,-107.750305,7.989999,2.653678,0.883281,-0.468844,0.450262,0.294998],[-2.78897,-108.381874,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[-2.78897,-108.381874,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[-3.816802,-110.318275,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[-3.816802,-110.318275,7.989999,2.653678,0.883281,-0.468844,0.205984,0.295],[-4.15204,-110.949852,6.855,2.653678,0.883281,-0.468844,0.450258,0.780002],[-4.15204,-110.949852,7.989999,2.653678,0.883281,-0.468844,0.450258,0.295001],[-4.487279,-111.581421,6.855,2.653678,0.883281,-0.468844,0.205984,0.780001],[-4.487279,-111.581421,7.989999,2.653678,0.883281,-0.468844,0.205988,0.294995],[-2.118493,-107.118729,12.195,1.769118,0.883281,-0.468844,0.205984,0.880001],[-2.118493,-107.118729,13.429999,1.769118,0.883281,-0.468844,0.205988,0.294995],[-2.453732,-107.750305,12.195,2.653678,0.883281,-0.468844,0.450262,0.879995],[-2.453732,-107.750305,13.429999,2.653678,0.883281,-0.468844,0.450262,0.294998],[-2.78897,-108.381874,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[-2.78897,-108.381874,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[-3.816802,-110.318275,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[-3.816802,-110.318275,13.429999,2.653678,0.883281,-0.468844,0.205984,0.295],[-4.15204,-110.949852,12.195,2.653678,0.883281,-0.468844,0.450258,0.880003],[-4.15204,-110.949852,13.429999,2.653678,0.883281,-0.468844,0.450258,0.295001],[-4.487279,-111.581421,12.195,2.653678,0.883281,-0.468844,0.205984,0.880001],[-4.487279,-111.581421,13.429999,2.653678,0.883281,-0.468844,0.205988,0.294995],[-4.052003,-112.895134,2.888999,1.769118,0.468844,0.883281,0.205984,0.689999],[-4.052003,-112.895134,3.934,1.769118,0.468844,0.883281,0.205984,0.295],[-3.420429,-113.23037,2.888999,1.769118,0.468844,0.883281,0.450258,0.690002],[-3.420429,-113.23037,3.934,1.769118,0.468844,0.883281,0.450258,0.295001],[-2.788856,-113.565605,2.888999,1.769118,0.468844,0.883281,0.205984,0.69],[-2.788856,-113.565605,3.934,1.769118,0.468844,0.883281,0.205984,0.295],[-0.777172,-114.633423,2.888999,1.769118,0.468844,0.883281,0.205986,0.689993],[-0.777172,-114.633423,3.934,1.769118,0.468844,0.883281,0.205986,0.294997],[-0.145598,-114.968658,2.888999,1.769118,0.468844,0.883281,0.450258,0.690002],[-0.145598,-114.968658,3.934,1.769118,0.468844,0.883281,0.450258,0.295001],[0.485976,-115.303894,2.888999,1.179412,0.468844,0.883281,0.205986,0.689993],[0.485976,-115.303894,3.934,1.179412,0.468844,0.883281,0.205986,0.294997],[-4.052003,-112.895134,6.855,2.653678,0.468844,0.883281,0.205984,0.779999],[-4.052003,-112.895134,7.989999,1.769118,0.468844,0.883281,0.205986,0.294997],[-3.420429,-113.23037,6.855,2.653678,0.468844,0.883281,0.450258,0.780002],[-3.420429,-113.23037,7.989999,1.769118,0.468844,0.883281,0.450258,0.295001],[-2.788856,-113.565605,6.855,2.653678,0.468844,0.883281,0.205984,0.78],[-2.788856,-113.565605,7.989999,1.769118,0.468844,0.883281,0.205986,0.294997],[-0.777172,-114.633423,6.855,2.653678,0.468844,0.883281,0.205986,0.779992],[-0.777172,-114.633423,7.989999,1.769118,0.468844,0.883281,0.205986,0.294997],[-0.145598,-114.968658,6.855,2.653678,0.468844,0.883281,0.450258,0.780002],[-0.145598,-114.968658,7.989999,1.769118,0.468844,0.883281,0.450258,0.295001],[0.485976,-115.303894,6.855,1.769118,0.468844,0.883281,0.205986,0.779992],[0.485976,-115.303894,7.989999,1.179412,0.468844,0.883281,0.205986,0.294997],[-4.052003,-112.895134,12.195,2.653678,0.468844,0.883281,0.205984,0.879999],[-4.052003,-112.895134,13.429999,2.653678,0.468844,0.883281,0.205986,0.294997],[-3.420429,-113.23037,12.195,2.653678,0.468844,0.883281,0.450258,0.880003],[-3.420429,-113.23037,13.429999,2.653678,0.468844,0.883281,0.450258,0.295001],[-2.788856,-113.565605,12.195,2.653678,0.468844,0.883281,0.205984,0.88],[-2.788856,-113.565605,13.429999,2.653678,0.468844,0.883281,0.205986,0.294997],[-0.777172,-114.633423,12.195,2.653678,0.468844,0.883281,0.205986,0.879991],[-0.777172,-114.633423,13.429999,2.653678,0.468844,0.883281,0.205986,0.294997],[-0.145598,-114.968658,12.195,2.653678,0.468844,0.883281,0.450258,0.880003],[-0.145598,-114.968658,13.429999,2.653678,0.468844,0.883281,0.450258,0.295001],[0.485976,-115.303894,12.195,2.653678,0.468844,0.883281,0.205986,0.879991],[0.485976,-115.303894,13.429999,2.653678,0.468844,0.883281,0.205986,0.294997],[12.102627,-119.276154,3.324999,1.769118,-0.883281,0.468844,0.264467,0.745003],[12.102627,-119.276154,4.424999,1.769118,-0.883281,0.468844,0.264467,0.295001],[12.518398,-118.492859,3.324999,1.474265,-0.883281,0.468844,0.563546,0.744997],[12.518398,-118.492859,4.424999,1.474265,-0.883281,0.468844,0.563546,0.294999],[12.93417,-117.709564,3.324999,1.474265,-0.883281,0.468844,0.264471,0.744993],[12.93417,-117.709564,4.424999,1.474265,-0.883281,0.468844,0.264471,0.294997],[13.52669,-116.593277,3.324999,1.474265,-0.883281,0.468844,0.264467,0.745003],[13.52669,-116.593277,4.424999,1.474265,-0.883281,0.468844,0.264467,0.295001],[13.942462,-115.809982,3.324999,1.474265,-0.883281,0.468844,0.563542,0.745002],[13.942462,-115.809982,4.424999,1.474265,-0.883281,0.468844,0.563542,0.295001],[14.358233,-115.026688,3.324999,1.474265,-0.883281,0.468844,0.264467,0.745003],[14.358233,-115.026688,4.424999,1.769118,-0.883281,0.468844,0.264467,0.295001],[15.543348,-112.793999,3.324999,1.769118,-0.883281,0.468844,0.264467,0.745003],[15.543348,-112.793999,4.424999,1.769118,-0.883281,0.468844,0.264467,0.295001],[15.95912,-112.010704,3.324999,1.769118,-0.883281,0.468844,0.563546,0.744998],[15.95912,-112.010704,4.424999,1.769118,-0.883281,0.468844,0.563546,0.294999],[16.374891,-111.227409,3.324999,1.769118,-0.883281,0.468844,0.264471,0.744993],[16.374891,-111.227409,4.424999,1.769118,-0.883281,0.468844,0.264471,0.294997],[16.967413,-110.111115,3.324999,1.474265,-0.883281,0.468844,0.264468,0.745003],[16.967413,-110.111115,4.424999,1.769118,-0.883281,0.468844,0.264468,0.295001],[17.383184,-109.32782,3.324999,1.474265,-0.883281,0.468844,0.563542,0.745002],[17.383184,-109.32782,4.424999,1.474265,-0.883281,0.468844,0.563542,0.295001],[17.798956,-108.544525,3.324999,1.474265,-0.883281,0.468844,0.264468,0.745003],[17.798956,-108.544525,4.424999,1.474265,-0.883281,0.468844,0.264468,0.295001],[19.032341,-106.220886,4.46,1.474265,-0.883281,0.468844,0.769144,0.260001],[12.102627,-119.276154,8.08,1.769118,-0.883281,0.468844,0.264467,0.770004],[12.102627,-119.276154,9.205,1.769118,-0.883281,0.468844,0.264467,0.295001],[12.518398,-118.492859,8.08,1.769118,-0.883281,0.468844,0.563546,0.769997],[12.518398,-118.492859,9.205,1.769118,-0.883281,0.468844,0.563546,0.294999],[12.93417,-117.709564,8.08,1.769118,-0.883281,0.468844,0.264471,0.769993],[12.93417,-117.709564,9.205,1.769118,-0.883281,0.468844,0.264471,0.294997],[13.52669,-116.593277,8.08,1.769118,-0.883281,0.468844,0.264467,0.770004],[13.52669,-116.593277,9.205,1.769118,-0.883281,0.468844,0.264467,0.295001],[13.942462,-115.809982,8.08,1.769118,-0.883281,0.468844,0.563542,0.770002],[13.942462,-115.809982,9.205,1.769118,-0.883281,0.468844,0.563542,0.295001],[14.358233,-115.026688,8.08,1.769118,-0.883281,0.468844,0.264467,0.770004],[14.358233,-115.026688,9.205,1.769118,-0.883281,0.468844,0.264467,0.295001],[15.543348,-112.793999,8.08,1.769118,-0.883281,0.468844,0.264467,0.770004],[15.543348,-112.793999,9.205,1.769118,-0.883281,0.468844,0.264467,0.295001],[15.95912,-112.010704,8.08,1.769118,-0.883281,0.468844,0.563546,0.769998],[15.95912,-112.010704,9.205,1.769118,-0.883281,0.468844,0.563546,0.294999],[16.374891,-111.227409,8.08,1.769118,-0.883281,0.468844,0.264471,0.769993],[16.374891,-111.227409,9.205,1.769118,-0.883281,0.468844,0.264471,0.294997],[16.967413,-110.111115,8.08,1.769118,-0.883281,0.468844,0.264468,0.770003],[16.967413,-110.111115,9.205,1.769118,-0.883281,0.468844,0.264468,0.295001],[17.383184,-109.32782,8.08,1.769118,-0.883281,0.468844,0.563542,0.770002],[17.383184,-109.32782,9.205,1.769118,-0.883281,0.468844,0.563542,0.295001],[17.798956,-108.544525,8.08,1.769118,-0.883281,0.468844,0.264468,0.770003],[17.798956,-108.544525,9.205,1.769118,-0.883281,0.468844,0.264468,0.295001],[19.17202,-106.001625,8.08,1.769118,-0.883281,0.468844,0.540361,0.711001],[19.666143,-104.987122,8.08,1.769118,-0.883281,0.468844,0.540361,0.711001],[19.418217,-105.493912,9.205,1.769118,-0.883281,0.468844,1.151271,0.295],[20.596087,-103.318756,8.08,1.474265,-0.883281,0.468844,0.540361,0.711001],[21.09021,-102.304253,8.08,1.474265,-0.883281,0.468844,0.54036,0.711002],[20.842283,-102.811043,9.205,1.474265,-0.883281,0.468844,1.151271,0.295],[22.748259,-99.26416,8.08,1.179412,-0.883281,0.468844,0.770616,0.711],[23.458288,-97.842903,8.08,1.179412,-0.883281,0.468844,0.77062,0.710996],[23.102407,-98.55307,9.205,1.179412,-0.883281,0.468844,1.611777,0.295],[12.280258,-118.941505,11.98,2.358824,-0.883281,0.468844,0.662931,0.660004],[12.280258,-118.941505,12.97,2.653678,-0.883281,0.468844,0.662931,0.270002],[12.737337,-118.080391,11.98,2.358824,-0.883281,0.468844,0.253182,0.659999],[12.737337,-118.080391,12.97,2.358824,-0.883281,0.468844,0.253182,0.269999],[13.924822,-115.843231,11.98,2.358824,-0.883281,0.468844,0.662935,0.660001],[13.924822,-115.843231,12.97,2.653678,-0.883281,0.468844,0.662935,0.27],[14.381901,-114.982117,11.98,2.358824,-0.883281,0.468844,0.253182,0.659999],[14.381901,-114.982117,12.97,2.653678,-0.883281,0.468844,0.253182,0.269999],[15.716386,-112.467995,11.98,2.653678,-0.883281,0.468844,0.662935,0.660001],[15.716386,-112.467995,12.97,2.653678,-0.883281,0.468844,0.662935,0.27],[16.173466,-111.60688,11.98,2.653678,-0.883281,0.468844,0.253186,0.659989],[16.173466,-111.60688,12.97,2.653678,-0.883281,0.468844,0.253186,0.269995],[17.370136,-109.352402,11.98,2.653678,-0.883281,0.468844,0.662931,0.660004],[17.370136,-109.352402,12.97,2.653678,-0.883281,0.468844,0.662931,0.270002],[17.827215,-108.491287,11.98,2.653678,-0.883281,0.468844,0.253181,0.66],[17.827215,-108.491287,12.97,2.653678,-0.883281,0.468844,0.253181,0.27],[19.175482,-105.951218,11.98,2.358824,-0.883281,0.468844,0.662935,0.66],[19.175482,-105.951218,12.97,2.653678,-0.883281,0.468844,0.662935,0.27],[19.632561,-105.090103,11.98,2.358824,-0.883281,0.468844,0.253185,0.65999],[19.632561,-105.090103,12.97,2.653678,-0.883281,0.468844,0.253185,0.269996],[20.833828,-102.826981,11.98,2.358824,-0.883281,0.468844,0.662931,0.660004],[20.833828,-102.826981,12.97,2.358824,-0.883281,0.468844,0.662931,0.270002],[21.290907,-101.965866,11.98,2.358824,-0.883281,0.468844,0.253182,0.659999],[21.290907,-101.965866,12.97,2.358824,-0.883281,0.468844,0.253182,0.269999],[22.52557,-99.639809,11.955,2.063971,-0.883281,0.468844,0.381434,0.635006],[22.52557,-99.639809,12.945001,2.358824,-0.883281,0.468844,0.381434,0.295003],[23.102407,-98.55307,11.955,2.063971,-0.883281,0.468844,0.790115,0.634999],[23.102407,-98.55307,12.945001,2.063971,-0.883281,0.468844,0.790111,0.295001],[23.679245,-97.466339,11.955,1.769118,-0.883281,0.468844,0.381438,0.635],[23.679245,-97.466339,12.945001,2.063971,-0.883281,0.468844,0.381438,0.295],[32.217899,-132.226273,6.855,2.063971,0.883281,-0.468844,0.231366,0.780009],[32.217899,-132.226273,7.989999,2.063971,0.883281,-0.468844,0.231366,0.295004],[31.84771,-132.923706,6.855,2.063971,0.883281,-0.468844,0.499423,0.78001],[31.84771,-132.923706,7.989999,2.358824,0.883281,-0.468844,0.499423,0.295004],[31.477516,-133.621124,6.855,2.063971,0.883281,-0.468844,0.231374,0.779984],[31.477516,-133.621124,7.989999,2.358824,0.883281,-0.468844,0.231374,0.294994],[33.992928,-128.882202,6.855,2.063971,0.883281,-0.468844,0.231365,0.780013],[33.992928,-128.882202,7.989999,2.063971,0.883281,-0.468844,0.231365,0.295005],[33.622734,-129.579636,6.855,2.063971,0.883281,-0.468844,0.499426,0.780005],[33.622734,-129.579636,7.989999,2.063971,0.883281,-0.468844,0.499426,0.295002],[33.252541,-130.277054,6.855,2.063971,0.883281,-0.468844,0.231373,0.779987],[33.252541,-130.277054,7.989999,2.063971,0.883281,-0.468844,0.231373,0.294995],[35.778522,-125.518257,6.855,2.063971,0.883281,-0.468844,0.231369,0.78],[35.778522,-125.518257,7.989999,2.063971,0.883281,-0.468844,0.231369,0.295],[35.408329,-126.215683,6.855,2.063971,0.883281,-0.468844,0.49943,0.78],[35.408329,-126.215683,7.989999,2.063971,0.883281,-0.468844,0.499431,0.294999],[35.038136,-126.913109,6.855,2.063971,0.883281,-0.468844,0.23137,0.779997],[35.038136,-126.913109,7.989999,2.063971,0.883281,-0.468844,0.23137,0.294999],[37.564571,-122.153412,6.855,2.063971,0.883281,-0.468844,0.231369,0.78],[37.564571,-122.153412,7.989999,2.063971,0.883281,-0.468844,0.231369,0.295],[37.194378,-122.850838,6.855,2.063971,0.883281,-0.468844,0.499426,0.780006],[37.194378,-122.850838,7.989999,2.063971,0.883281,-0.468844,0.499426,0.295002],[36.824184,-123.548264,6.855,2.063971,0.883281,-0.468844,0.231369,0.78],[36.824184,-123.548264,7.989999,2.063971,0.883281,-0.468844,0.231369,0.295],[32.217899,-132.226273,12.195,2.653678,0.883281,-0.468844,0.231366,0.880011],[32.217899,-132.226273,13.429999,2.653678,0.883281,-0.468844,0.231366,0.295004],[31.84771,-132.923706,12.195,2.653678,0.883281,-0.468844,0.499423,0.880012],[31.84771,-132.923706,13.429999,2.653678,0.883281,-0.468844,0.499423,0.295004],[31.477516,-133.621124,12.195,2.653678,0.883281,-0.468844,0.231374,0.879982],[31.477516,-133.621124,13.429999,2.653678,0.883281,-0.468844,0.231374,0.294994],[33.992928,-128.882202,12.195,2.653678,0.883281,-0.468844,0.231365,0.880014],[33.992928,-128.882202,13.429999,2.653678,0.883281,-0.468844,0.231365,0.295005],[33.622734,-129.579636,12.195,2.653678,0.883281,-0.468844,0.499426,0.880007],[33.622734,-129.579636,13.429999,2.653678,0.883281,-0.468844,0.499426,0.295002],[33.252541,-130.277054,12.195,2.653678,0.883281,-0.468844,0.231373,0.879985],[33.252541,-130.277054,13.429999,2.653678,0.883281,-0.468844,0.231373,0.294995],[35.778522,-125.518257,12.195,2.653678,0.883281,-0.468844,0.231369,0.88],[35.778522,-125.518257,13.429999,2.653678,0.883281,-0.468844,0.231369,0.295],[35.408329,-126.215683,12.195,2.653678,0.883281,-0.468844,0.499431,0.879998],[35.408329,-126.215683,13.429999,2.653678,0.883281,-0.468844,0.499431,0.294999],[35.038136,-126.913109,12.195,2.653678,0.883281,-0.468844,0.23137,0.879996],[35.038136,-126.913109,13.429999,2.653678,0.883281,-0.468844,0.23137,0.294999],[37.564571,-122.153412,12.195,2.653678,0.883281,-0.468844,0.231369,0.88],[37.564571,-122.153412,13.429999,2.653678,0.883281,-0.468844,0.231369,0.295],[37.194378,-122.850838,12.195,2.653678,0.883281,-0.468844,0.499426,0.880007],[37.194378,-122.850838,13.429999,2.653678,0.883281,-0.468844,0.499426,0.295002],[36.824184,-123.548264,12.195,2.653678,0.883281,-0.468844,0.231369,0.88],[36.824184,-123.548264,13.429999,2.653678,0.883281,-0.468844,0.231369,0.295],[30.202778,-136.02269,2.914,2.063971,0.883281,-0.468844,0.552413,0.715001],[30.202778,-136.02269,3.958999,2.063971,0.883281,-0.468844,0.552413,0.27],[29.819199,-136.745331,2.914,1.769118,0.883281,-0.468844,0.206937,0.714992],[29.819199,-136.745331,3.958999,2.063971,0.883281,-0.468844,0.206937,0.269997],[30.202778,-136.02269,6.879999,2.358824,0.883281,-0.468844,0.552413,0.805001],[30.202778,-136.02269,8.014999,2.358824,0.883281,-0.468844,0.552413,0.27],[29.819199,-136.745331,6.879999,2.358824,0.883281,-0.468844,0.206937,0.804991],[29.819199,-136.745331,8.014999,2.358824,0.883281,-0.468844,0.206937,0.269997],[30.202778,-136.02269,12.219999,2.653678,0.883281,-0.468844,0.552413,0.905001],[30.202778,-136.02269,13.454999,2.653678,0.883281,-0.468844,0.552413,0.27],[29.819199,-136.745331,12.219999,2.653678,0.883281,-0.468844,0.206937,0.90499],[29.819199,-136.745331,13.454999,2.653678,0.883281,-0.468844,0.206937,0.269997],[39.095463,-119.269272,6.879999,2.063971,0.883281,-0.468844,0.57866,0.805003],[39.095463,-119.269272,8.014999,2.063971,0.883281,-0.468844,0.57866,0.270001],[38.694427,-120.024803,6.879999,2.063971,0.883281,-0.468844,0.217919,0.804996],[38.694427,-120.024803,8.014999,2.063971,0.883281,-0.468844,0.217919,0.269999],[44.379658,-109.314102,6.879999,1.179412,0.883281,-0.468844,0.578664,0.804998],[44.379658,-109.314102,8.014999,1.179412,0.883281,-0.468844,0.578664,0.269999],[43.978622,-110.069633,6.879999,1.179412,0.883281,-0.468844,0.217922,0.804985],[43.978622,-110.069633,8.014999,1.179412,0.883281,-0.468844,0.217922,0.269995],[39.095463,-119.269272,12.219999,2.653678,0.883281,-0.468844,0.57866,0.905004],[39.095463,-119.269272,13.454999,2.653678,0.883281,-0.468844,0.57866,0.270001],[38.694427,-120.024803,12.219999,2.653678,0.883281,-0.468844,0.217919,0.904995],[38.694427,-120.024803,13.454999,2.653678,0.883281,-0.468844,0.217918,0.27],[40.881973,-115.903572,12.219999,2.358824,0.883281,-0.468844,0.57866,0.905004],[40.881973,-115.903572,13.454999,2.653678,0.883281,-0.468844,0.57866,0.270001],[40.480938,-116.659103,12.219999,2.358824,0.883281,-0.468844,0.217923,0.904979],[40.480938,-116.659103,13.454999,2.653678,0.883281,-0.468844,0.217922,0.269995],[42.667568,-112.539597,12.219999,2.358824,0.883281,-0.468844,0.57866,0.905004],[42.667568,-112.539597,13.454999,2.358824,0.883281,-0.468844,0.57866,0.270001],[42.266533,-113.295128,12.219999,2.358824,0.883281,-0.468844,0.217919,0.904995],[42.266533,-113.295128,13.454999,2.358824,0.883281,-0.468844,0.217922,0.269995],[44.379658,-109.314102,12.219999,2.063971,0.883281,-0.468844,0.578664,0.904998],[44.379658,-109.314102,13.454999,2.358824,0.883281,-0.468844,0.578664,0.269999],[43.978622,-110.069633,12.219999,2.063971,0.883281,-0.468844,0.217922,0.904983],[43.978622,-110.069633,13.454999,2.358824,0.883281,-0.468844,0.217918,0.27],[38.537697,-159.511871,2.888999,1.769118,-0.883281,0.468844,0.211958,0.689997],[38.537697,-159.511871,3.934,1.769118,-0.883281,0.468844,0.211958,0.294999],[38.881161,-158.864807,2.888999,1.769118,-0.883281,0.468844,0.46183,0.689998],[38.881161,-158.864807,3.934,1.769118,-0.883281,0.468844,0.461831,0.294998],[39.224625,-158.217743,2.888999,1.769118,-0.883281,0.468844,0.211958,0.689997],[39.224625,-158.217743,3.934,1.769118,-0.883281,0.468844,0.211951,0.295008],[40.132187,-156.507935,2.888999,1.769118,-0.883281,0.468844,0.211959,0.689994],[40.132187,-156.507935,3.934,1.769118,-0.883281,0.468844,0.211958,0.294999],[40.475651,-155.86087,2.888999,1.769118,-0.883281,0.468844,0.46183,0.689998],[40.475651,-155.86087,3.934,1.769118,-0.883281,0.468844,0.461838,0.294994],[40.819115,-155.213806,2.888999,1.769118,-0.883281,0.468844,0.211958,0.689997],[40.819115,-155.213806,3.934,1.769118,-0.883281,0.468844,0.211951,0.295008],[42.103371,-152.794312,2.888999,1.769118,-0.883281,0.468844,0.21195,0.690022],[42.103371,-152.794312,3.934,1.769118,-0.883281,0.468844,0.211959,0.294997],[42.446835,-152.147247,2.888999,2.063971,-0.883281,0.468844,0.461838,0.689986],[42.446835,-152.147247,3.934,2.063971,-0.883281,0.468844,0.461831,0.294998],[42.790298,-151.500183,2.888999,2.063971,-0.883281,0.468844,0.211959,0.689994],[42.790298,-151.500183,3.934,2.063971,-0.883281,0.468844,0.211958,0.294999],[43.826942,-149.54718,2.888999,2.063971,-0.883281,0.468844,0.211959,0.689994],[43.826942,-149.54718,3.934,2.063971,-0.883281,0.468844,0.211959,0.294997],[44.170406,-148.900116,2.888999,2.063971,-0.883281,0.468844,0.461831,0.689996],[44.170406,-148.900116,3.934,2.063971,-0.883281,0.468844,0.46183,0.294999],[44.51387,-148.253052,2.888999,2.063971,-0.883281,0.468844,0.211959,0.689994],[44.51387,-148.253052,3.934,2.063971,-0.883281,0.468844,0.21195,0.295009],[45.550522,-146.300018,2.888999,2.063971,-0.883281,0.468844,0.211959,0.689994],[45.550522,-146.300018,3.934,2.063971,-0.883281,0.468844,0.211959,0.294997],[45.893986,-145.652954,2.888999,2.063971,-0.883281,0.468844,0.461839,0.689985],[45.893986,-145.652954,3.934,2.063971,-0.883281,0.468844,0.46183,0.294999],[46.23745,-145.00589,2.888999,2.063971,-0.883281,0.468844,0.211954,0.69001],[46.23745,-145.00589,3.934,2.063971,-0.883281,0.468844,0.211958,0.294999],[38.537697,-159.511871,6.855,2.063971,-0.883281,0.468844,0.211958,0.779997],[38.537697,-159.511871,7.989999,2.358824,-0.883281,0.468844,0.211958,0.294999],[38.881161,-158.864807,6.855,2.063971,-0.883281,0.468844,0.461831,0.779996],[38.881161,-158.864807,7.989999,2.063971,-0.883281,0.468844,0.461831,0.294998],[39.224625,-158.217743,6.855,2.063971,-0.883281,0.468844,0.211951,0.780021],[39.224625,-158.217743,7.989999,2.063971,-0.883281,0.468844,0.211951,0.295008],[40.132187,-156.507935,6.855,2.063971,-0.883281,0.468844,0.211958,0.779997],[40.132187,-156.507935,7.989999,2.063971,-0.883281,0.468844,0.211958,0.294999],[40.475651,-155.86087,6.855,2.063971,-0.883281,0.468844,0.461838,0.779985],[40.475651,-155.86087,7.989999,2.063971,-0.883281,0.468844,0.461838,0.294994],[40.819115,-155.213806,6.855,2.063971,-0.883281,0.468844,0.211951,0.780021],[40.819115,-155.213806,7.989999,2.063971,-0.883281,0.468844,0.211951,0.295008],[42.103371,-152.794312,6.855,2.063971,-0.883281,0.468844,0.211959,0.779993],[42.103371,-152.794312,7.989999,2.063971,-0.883281,0.468844,0.211959,0.294998],[42.446835,-152.147247,6.855,2.358824,-0.883281,0.468844,0.461831,0.779996],[42.446835,-152.147247,7.989999,2.358824,-0.883281,0.468844,0.461831,0.294998],[42.790298,-151.500183,6.855,2.358824,-0.883281,0.468844,0.211958,0.779997],[42.790298,-151.500183,7.989999,2.358824,-0.883281,0.468844,0.211958,0.294999],[43.826942,-149.54718,6.855,2.358824,-0.883281,0.468844,0.211959,0.779993],[43.826942,-149.54718,7.989999,2.063971,-0.883281,0.468844,0.211959,0.294998],[44.170406,-148.900116,6.855,2.063971,-0.883281,0.468844,0.46183,0.779998],[44.170406,-148.900116,7.989999,2.063971,-0.883281,0.468844,0.46183,0.294999],[44.51387,-148.253052,6.855,2.063971,-0.883281,0.468844,0.21195,0.780025],[44.51387,-148.253052,7.989999,2.063971,-0.883281,0.468844,0.21195,0.295009],[45.550522,-146.300018,6.855,2.063971,-0.883281,0.468844,0.211959,0.779993],[45.550522,-146.300018,7.989999,2.063971,-0.883281,0.468844,0.211959,0.294998],[45.893986,-145.652954,6.855,2.063971,-0.883281,0.468844,0.46183,0.779998],[45.893986,-145.652954,7.989999,2.063971,-0.883281,0.468844,0.46183,0.294999],[46.23745,-145.00589,6.855,2.063971,-0.883281,0.468844,0.211958,0.779997],[46.23745,-145.00589,7.989999,2.063971,-0.883281,0.468844,0.211958,0.294999],[38.537697,-159.511871,12.195,2.653678,-0.883281,0.468844,0.211958,0.879997],[38.537697,-159.511871,13.429999,2.653678,-0.883281,0.468844,0.211958,0.294999],[38.881161,-158.864807,12.195,2.653678,-0.883281,0.468844,0.46183,0.879997],[38.881161,-158.864807,13.429999,2.653678,-0.883281,0.468844,0.461831,0.294998],[39.224625,-158.217743,12.195,2.653678,-0.883281,0.468844,0.211951,0.880024],[39.224625,-158.217743,13.429999,2.653678,-0.883281,0.468844,0.211951,0.295008],[40.132187,-156.507935,12.195,2.653678,-0.883281,0.468844,0.211958,0.879997],[40.132187,-156.507935,13.429999,2.653678,-0.883281,0.468844,0.211958,0.294999],[40.475651,-155.86087,12.195,2.653678,-0.883281,0.468844,0.46183,0.879997],[40.475651,-155.86087,13.429999,2.653678,-0.883281,0.468844,0.461838,0.294994],[40.819115,-155.213806,12.195,2.653678,-0.883281,0.468844,0.211951,0.880024],[40.819115,-155.213806,13.429999,2.653678,-0.883281,0.468844,0.211951,0.295008],[42.103371,-152.794312,12.195,2.653678,-0.883281,0.468844,0.211959,0.879993],[42.103371,-152.794312,13.429999,2.653678,-0.883281,0.468844,0.211959,0.294998],[42.446835,-152.147247,12.195,2.653678,-0.883281,0.468844,0.461838,0.879983],[42.446835,-152.147247,13.429999,2.653678,-0.883281,0.468844,0.461831,0.294998],[42.790298,-151.500183,12.195,2.653678,-0.883281,0.468844,0.211958,0.879997],[42.790298,-151.500183,13.429999,2.653678,-0.883281,0.468844,0.211958,0.294999],[43.826942,-149.54718,12.195,2.653678,-0.883281,0.468844,0.211959,0.879993],[43.826942,-149.54718,13.429999,2.653678,-0.883281,0.468844,0.211959,0.294998],[44.170406,-148.900116,12.195,2.653678,-0.883281,0.468844,0.461831,0.879995],[44.170406,-148.900116,13.429999,2.653678,-0.883281,0.468844,0.46183,0.294999],[44.51387,-148.253052,12.195,2.653678,-0.883281,0.468844,0.21195,0.880028],[44.51387,-148.253052,13.429999,2.653678,-0.883281,0.468844,0.21195,0.295009],[45.550522,-146.300018,12.195,2.653678,-0.883281,0.468844,0.211959,0.879993],[45.550522,-146.300018,13.429999,2.653678,-0.883281,0.468844,0.211959,0.294998],[45.893986,-145.652954,12.195,2.653678,-0.883281,0.468844,0.461839,0.879981],[45.893986,-145.652954,13.429999,2.653678,-0.883281,0.468844,0.46183,0.294999],[46.23745,-145.00589,12.195,2.653678,-0.883281,0.468844,0.211958,0.879997],[46.23745,-145.00589,13.429999,2.653678,-0.883281,0.468844,0.211958,0.294999],[29.941502,-156.126099,2.888999,1.474265,0.468844,0.883281,0.16492,0.690003],[29.941502,-156.126099,3.934,0.884559,0.468844,0.883281,0.164924,0.294994],[30.466549,-156.404785,2.888999,1.474265,0.468844,0.883281,0.370719,0.689999],[30.466549,-156.404785,3.934,0.884559,0.468844,0.883281,0.370719,0.295],[30.991594,-156.683472,2.888999,1.474265,0.468844,0.883281,0.164923,0.689991],[30.991594,-156.683472,3.934,0.884559,0.468844,0.883281,0.164923,0.294996],[29.941502,-156.126099,6.855,1.769118,0.468844,0.883281,0.16492,0.780004],[29.941502,-156.126099,7.989999,1.179412,0.468844,0.883281,0.16492,0.295001],[30.466549,-156.404785,6.855,1.769118,0.468844,0.883281,0.370719,0.779999],[30.466549,-156.404785,7.989999,1.179412,0.468844,0.883281,0.370723,0.294997],[30.991594,-156.683472,6.855,1.769118,0.468844,0.883281,0.164923,0.77999],[30.991594,-156.683472,7.989999,1.179412,0.468844,0.883281,0.164923,0.294996],[29.941502,-156.126099,12.195,1.769118,0.468844,0.883281,0.16492,0.880004],[29.941502,-156.126099,13.429999,1.769118,0.468844,0.883281,0.16492,0.295001],[30.466549,-156.404785,12.195,1.769118,0.468844,0.883281,0.370719,0.879999],[30.466549,-156.404785,13.429999,1.769118,0.468844,0.883281,0.370723,0.294997],[30.991594,-156.683472,12.195,1.769118,0.468844,0.883281,0.164923,0.879989],[30.991594,-156.683472,13.429999,1.769118,0.468844,0.883281,0.164923,0.294996],[32.568233,-157.520355,6.879999,2.653678,0.468844,0.883281,0.365908,0.805],[32.568233,-157.520355,8.014999,1.769118,0.468844,0.883281,0.365908,0.27],[33.057209,-157.779907,6.879999,2.653678,0.468844,0.883281,0.128893,0.805002],[33.057209,-157.779907,8.014999,2.063971,0.468844,0.883281,0.128893,0.270001],[32.568233,-157.520355,12.219999,2.653678,0.468844,0.883281,0.365908,0.905],[32.568233,-157.520355,13.454999,2.653678,0.468844,0.883281,0.365908,0.27],[33.057209,-157.779907,12.219999,2.653678,0.468844,0.883281,0.128893,0.905002],[33.057209,-157.779907,13.454999,2.653678,0.468844,0.883281,0.128893,0.270001],[-2.734247,-104.682083,13.477444,2.063971,0.468842,0.883282,0.731582,0.757445],[71.85025,-96.637619,12.623499,2.063971,-0.883281,0.468844,0.492834,1.099514],[71.366066,-97.549797,12.623499,2.358824,-0.883281,0.468844,0.492842,1.099499],[70.055931,-100.018044,12.623499,2.358824,-0.883281,0.468844,0.492842,1.099499],[69.571747,-100.930214,12.623499,1.474265,-0.883281,0.468844,0.492844,1.099495],[31.945175,-156.661285,1.825999,0.589706,-0.852099,0.52338,0.445318,0.418001],[31.945175,-156.661285,2.986,0.294853,-0.852099,0.52338,0.445318,0.612002],[32.584782,-157.544678,3.991999,1.474265,0.468844,0.883281,0.994496,0.248001],[28.745319,-146.419952,16.385,2.653678,-0.468844,-0.883281,0.265037,0.485002],[29.255062,-146.690521,16.385,2.653678,-0.468844,-0.883281,0.265036,0.485002],[24.859352,-148.553101,16.180359,2.013676,0.938134,0.346271,0.620566,0.476495],[24.332771,-147.126465,16.180359,2.013676,0.938134,0.346273,0.620567,0.476496],[24.332771,-147.126465,14.659641,2.013676,0.938134,0.346273,0.620575,0.47649],[24.85935,-148.553116,14.659642,2.013676,0.938133,0.346274,0.620567,0.476496],[4.47497,-118.040512,1.826,0.623864,0.413431,0.910535,0.296218,0.418005],[4.47497,-118.040512,2.945,0.623864,0.413431,0.910535,0.296218,0.571007],[34.845341,-101.853127,12.245,2.653678,0.468846,0.88328,1.717293,1.120999],[27.448612,-103.34729,2.8835,0.589706,0.835485,0.549514,0.481273,0.823498],[28.944815,-98.72113,12.245,2.358824,0.468847,0.88328,1.00246,1.121001],[26.060175,-97.189964,12.245,1.769118,0.468846,0.88328,1.002462,1.121],[37.752716,-108.816689,2.8835,0.589706,-0.01305,0.999915,0.48127,0.823501],[40.745869,-104.985115,12.245,2.358824,0.468847,0.883279,1.00246,1.121],[43.630505,-106.516273,12.245,2.063971,0.468846,0.88328,1.002462,1.120999],[29.366129,-104.870445,2.726,0.294853,0.468841,0.883282,0.298246,0.519997],[30.829391,-104.063988,1.89,0.294853,0.468842,0.883282,0.353965,0.473001],[30.829391,-104.063988,3.08,0.294853,0.468842,0.883282,0.353966,0.574],[31.651329,-104.500275,1.8905,0.294853,0.468845,0.883281,0.44073,0.473501],[31.651329,-104.500275,3.08,0.294853,0.468845,0.883281,0.44073,0.574001],[34.442688,-105.981918,1.8905,0.294853,0.468842,0.883282,0.440729,0.4735],[34.442688,-105.981918,3.08,0.294853,0.468842,0.883282,0.440731,0.573998],[31.921268,-102.2752,6.6685,0.294853,0.468846,0.88328,0.573137,1.118504],[32.860626,-102.773811,6.0235,0.884559,0.468843,0.883281,0.354492,0.473503],[32.860626,-102.773811,7.213,0.294853,0.468843,0.883281,0.354492,0.574004],[35.194962,-104.012878,6.0235,0.589706,0.468848,0.883279,0.354495,0.4735],[35.194962,-104.012878,7.213,0.294853,0.468848,0.883279,0.354497,0.573997],[36.134323,-104.51149,6.6685,0.294853,0.468844,0.883281,0.573141,1.118495],[3.901748,-117.436691,1.826,0.294853,-0.798255,0.60232,0.324464,0.417999],[3.901748,-117.436691,2.946,0.294853,-0.798255,0.60232,0.324464,0.571998],[2.383582,-116.613602,2.491,1.769118,0.647335,0.762206,0.168427,1.122981],[3.870198,-117.876129,2.491,1.769118,0.647322,0.762217,0.16842,1.123006],[3.12748,-117.244186,4.324,0.294853,0.647324,0.762215,1.151874,0.660002],[61.804703,1.756363,1.047,0.223742,-0.161884,0.98681,0.402749,0.390001],[61.805672,1.750442,2.2,0.223742,-0.161884,0.98681,0.402751,0.682998],[68.718636,2.959491,1.449,0.223742,-0.161884,0.98681,0.428249,0.390001],[69.713837,3.122751,1.449,0.223742,-0.161884,0.98681,0.428253,0.389997],[130.489624,0.840254,13.255001,1.789935,0.566251,0.824233,0.440872,0.269],[131.336624,0.325182,13.255001,1.789935,0.47132,0.881962,0.44087,0.269002],[132.235519,-0.09275,13.255001,1.789935,0.37057,0.928805,0.440874,0.268999],[134.485855,-0.665259,13.255001,1.789935,0.11835,0.992972,0.440875,0.268998],[135.475189,-0.727716,13.255001,1.789935,0.007464,0.999972,0.440874,0.268999],[136.465347,-0.680036,13.255001,1.789935,-0.103514,0.994628,0.440866,0.269004],[138.723984,-0.141186,13.255001,1.789935,-0.356663,0.934233,0.440879,0.268996],[139.629028,0.263281,13.255001,1.789935,-0.458101,0.8889,0.440874,0.268999],[140.483612,0.765651,13.255001,1.789935,-0.553883,0.832594,0.440868,0.269003],[142.233124,2.292416,13.255001,1.342451,-0.749969,0.661473,0.440872,0.269],[142.846512,3.071147,13.255001,1.342451,-0.818721,0.574192,0.440873,0.269],[143.369751,3.91312,13.255001,1.342451,-0.877366,0.479822,0.440872,0.269],[144.209335,6.078036,13.255001,1.118709,-0.971467,0.237177,0.440873,0.268999],[144.390594,7.052634,13.255001,0.894967,-0.991782,0.127943,0.440873,0.269],[144.462616,8.041324,13.255001,0.894967,-0.999853,0.01713,0.440872,0.269001],[144.199936,10.348434,13.255001,0.223742,-0.970412,-0.241453,0.440873,0.269],[142.207047,14.125316,13.255001,0.223742,-0.747049,-0.664769,0.440875,0.268999],[141.50795,14.828118,13.255001,0.671225,-0.668691,-0.74354,0.440871,0.269001],[140.735184,15.449028,13.255001,0.671225,-0.582079,-0.813132,0.440875,0.268999],[138.687241,16.543442,13.255001,1.118709,-0.352546,-0.935794,0.440866,0.269004],[137.741592,16.840849,13.255001,1.118709,-0.246557,-0.969128,0.440871,0.269001],[136.768799,17.031513,13.255001,0.894967,-0.137525,-0.990498,0.440871,0.269001],[134.446838,17.048845,13.255001,1.789935,0.122722,-0.992441,0.440874,0.268999],[133.471313,16.872723,13.255001,1.789935,0.232061,-0.972701,0.440871,0.269001],[132.521332,16.589468,13.255001,1.789935,0.338536,-0.940954,0.440873,0.269],[130.457291,15.52575,13.255001,1.789935,0.569875,-0.821731,0.440876,0.268998],[129.675339,14.916447,13.255001,1.789935,0.657517,-0.75344,0.440876,0.268998],[128.96582,14.224158,13.255001,1.789935,0.737042,-0.675847,0.440877,0.268997],[127.63253,12.323075,13.255001,1.566193,0.886477,-0.462773,0.440871,0.269001],[127.223312,11.420175,13.255001,1.566193,0.932343,-0.361575,0.440873,0.269],[126.916771,10.47745,13.255001,1.789935,0.9667,-0.255913,0.440873,0.269],[126.61969,8.174517,13.255001,1.789935,0.999998,0.002201,0.440872,0.269],[126.676941,7.184862,13.255001,1.789935,0.993581,0.113123,0.440873,0.269],[126.843628,6.207667,13.255001,1.789935,0.974899,0.222648,0.440873,0.269],[127.650787,4.030458,13.255001,1.789935,0.884431,0.466671,0.440872,0.269],[128.161392,3.180768,13.255001,1.789935,0.827201,0.561906,0.440874,0.268999],[128.763123,2.392966,13.255001,1.789935,0.75976,0.650203,0.440873,0.269],[126.361679,2.838338,7.140608,0.223742,0.863747,0.503925,0.452081,0.285609],[145.109589,3.691903,9.841,0.223742,0.904827,-0.42578,0.094451,0.392993],[138.491333,-2.385995,9.841,0.223742,0.808762,0.588136,0.089532,0.393012],[125.815277,3.985121,10.701609,0.223742,-0.917755,-0.397148,0.452081,0.285609],[125.837303,3.994653,9.841,0.223742,-0.917755,-0.397148,0.094448,0.393003],[65.635956,-3.744703,7.399733,1.342451,-0.165724,0.986172,0.53008,0.237589],[66.801773,-3.54879,7.399733,1.566193,-0.165724,0.986172,0.53008,0.237589],[65.388885,-3.789265,6.450653,1.342451,-0.165724,0.986172,0.21804,0.570497],[65.894295,-3.7672,6.450653,1.342451,-0.165724,0.986172,0.21804,0.570497],[66.56498,-3.654494,6.450653,1.342451,-0.165724,0.986172,0.21804,0.570497],[67.049843,-3.510144,6.450653,1.566193,-0.165724,0.986172,0.21804,0.570497],[65.635956,-3.744703,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230192],[66.801773,-3.54879,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230192],[65.388885,-3.789265,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[65.894295,-3.7672,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[66.56498,-3.654494,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[67.049843,-3.510144,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[69.165527,-3.151566,7.399733,1.789935,-0.165724,0.986172,0.53008,0.237589],[70.331345,-2.955652,7.399733,1.789935,-0.165724,0.986172,0.53008,0.237589],[68.918457,-3.196128,6.450653,1.566193,-0.165724,0.986172,0.218036,0.570507],[69.423866,-3.174063,6.450653,1.566193,-0.165724,0.986172,0.21804,0.570497],[70.094551,-3.061357,6.450653,1.789935,-0.165724,0.986172,0.21804,0.570497],[70.579414,-2.917007,6.450653,1.789935,-0.165724,0.986172,0.218044,0.570487],[69.165527,-3.151566,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[70.331345,-2.955652,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[68.918457,-3.196128,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[69.423866,-3.174063,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[70.094551,-3.061357,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[70.579414,-2.917007,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[73.283363,-2.459573,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[74.449181,-2.263659,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[73.036293,-2.504135,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[73.541702,-2.48207,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[74.212387,-2.369364,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[74.69725,-2.225014,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[73.283363,-2.459573,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[74.449181,-2.263659,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[73.036293,-2.504135,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[73.541702,-2.48207,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[74.212387,-2.369364,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[74.69725,-2.225014,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[76.812927,-1.866436,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[77.978745,-1.670522,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[76.565857,-1.910998,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[77.071266,-1.888933,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[77.741951,-1.776227,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[78.226814,-1.631877,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[76.812927,-1.866436,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[77.978745,-1.670522,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[76.565857,-1.910998,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[77.071266,-1.888933,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[77.741951,-1.776227,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[78.226814,-1.631877,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[80.930763,-1.174442,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[82.096581,-0.978529,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[80.683693,-1.219005,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[81.189102,-1.19694,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[81.859787,-1.084234,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[82.34465,-0.939884,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[80.930763,-1.174442,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[82.096581,-0.978529,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[80.683693,-1.219005,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[81.189102,-1.19694,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[81.859787,-1.084234,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[82.34465,-0.939884,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[84.460327,-0.581305,3.525093,2.013676,-0.165724,0.986172,0.53008,0.237589],[85.626144,-0.385392,3.525093,2.013676,-0.165724,0.986172,0.53008,0.237589],[84.213257,-0.625867,2.576013,1.789935,-0.165724,0.986172,0.218036,0.570507],[84.718666,-0.603803,2.576013,1.789935,-0.165724,0.986172,0.21804,0.570497],[85.389351,-0.491097,2.576013,1.789935,-0.165724,0.986172,0.21804,0.570497],[85.874214,-0.346747,2.576013,1.789935,-0.165724,0.986172,0.218044,0.570487],[84.460327,-0.581305,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[85.626144,-0.385392,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[84.213257,-0.625867,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[84.718666,-0.603803,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[85.389351,-0.491097,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[85.874214,-0.346747,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[84.460327,-0.581305,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[85.626144,-0.385392,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[84.213257,-0.625867,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[84.718666,-0.603803,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[85.389351,-0.491097,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[85.874214,-0.346747,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[88.578163,0.110688,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[89.74398,0.306602,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[88.331093,0.066126,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[88.836502,0.08819,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[89.507187,0.200897,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[89.99205,0.345247,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[88.578163,0.110688,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[89.74398,0.306602,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[88.331093,0.066126,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[88.836502,0.08819,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[89.507187,0.200897,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[89.99205,0.345247,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[92.107727,0.703825,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[93.273544,0.899739,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[91.860657,0.659263,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[92.366066,0.681328,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[93.036751,0.794034,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[93.521614,0.938384,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[92.107727,0.703825,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[93.273544,0.899739,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[91.860657,0.659263,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[92.366066,0.681328,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[93.036751,0.794034,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[93.521614,0.938384,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[96.225563,1.395818,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[97.39138,1.591732,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[95.978493,1.351256,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[96.483902,1.373321,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[97.154587,1.486027,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[97.63945,1.630377,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[96.225563,1.395818,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[97.39138,1.591732,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[95.978493,1.351256,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[96.483902,1.373321,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[97.154587,1.486027,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[97.63945,1.630377,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[99.755135,1.988955,3.525093,2.013676,-0.165724,0.986172,0.53008,0.237589],[100.920952,2.184869,3.525093,2.013676,-0.165724,0.986172,0.53008,0.237589],[99.508064,1.944393,2.576013,2.013676,-0.165724,0.986172,0.218036,0.570507],[100.013474,1.966458,2.576013,2.013676,-0.165724,0.986172,0.21804,0.570497],[100.684158,2.079164,2.576013,2.013676,-0.165724,0.986172,0.21804,0.570497],[101.169022,2.223514,2.576013,2.013676,-0.165724,0.986172,0.218044,0.570487],[99.755135,1.988955,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[100.920952,2.184869,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[99.508064,1.944393,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[100.013474,1.966458,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[100.684158,2.079164,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[101.169022,2.223514,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[99.755135,1.988955,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[100.920952,2.184869,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[99.508064,1.944393,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[100.013474,1.966458,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[100.684158,2.079164,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[101.169022,2.223514,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[103.872963,2.680948,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[105.03878,2.876862,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[103.625893,2.636386,6.450653,1.342451,-0.165724,0.986172,0.21804,0.570497],[104.131302,2.658451,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[104.801987,2.771157,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[105.28685,2.915507,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[103.872963,2.680948,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[105.03878,2.876862,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[103.625893,2.636386,10.10625,1.566193,-0.165724,0.986172,0.21804,0.552734],[104.131302,2.658451,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[104.801987,2.771157,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[105.28685,2.915507,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[107.402534,3.274086,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[108.568352,3.469999,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[107.155464,3.229523,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[107.660873,3.251588,6.450653,2.013676,-0.165724,0.986172,0.218044,0.570487],[108.331558,3.364294,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[108.816422,3.508644,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[107.402534,3.274086,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230192],[108.568352,3.469999,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[107.155464,3.229523,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[107.660873,3.251588,10.10625,2.013676,-0.165724,0.986172,0.218044,0.552724],[108.331558,3.364294,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[108.816422,3.508644,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[111.520363,3.966079,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[112.68618,4.161993,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[111.273293,3.921517,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[111.778702,3.943581,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[112.449387,4.056288,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[112.93425,4.200638,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[111.520363,3.966079,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230192],[112.68618,4.161993,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230191],[111.273293,3.921517,10.10625,1.566193,-0.165724,0.986172,0.21804,0.552734],[111.778702,3.943581,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[112.449387,4.056288,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[112.93425,4.200638,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552734],[115.049934,4.559216,3.525093,1.789935,-0.165724,0.986172,0.53008,0.237589],[116.215752,4.75513,3.525093,1.342451,-0.165724,0.986172,0.530081,0.237589],[114.802864,4.514654,2.576013,1.789935,-0.165724,0.986172,0.218036,0.570507],[115.308273,4.536719,2.576013,1.789935,-0.165724,0.986172,0.21804,0.570497],[115.978958,4.649425,2.576013,1.342451,-0.165724,0.986172,0.21804,0.570497],[116.463821,4.793775,2.576013,1.342451,-0.165724,0.986172,0.218044,0.570487],[115.049934,4.559216,7.399733,2.013676,-0.165724,0.986172,0.53008,0.237589],[116.215752,4.75513,7.399733,1.566193,-0.165724,0.986172,0.530081,0.237589],[114.802864,4.514654,6.450653,2.013676,-0.165724,0.986172,0.218036,0.570507],[115.308273,4.536719,6.450653,2.013676,-0.165724,0.986172,0.21804,0.570497],[115.978958,4.649425,6.450653,1.566193,-0.165724,0.986172,0.21804,0.570497],[116.463821,4.793775,6.450653,1.566193,-0.165724,0.986172,0.218044,0.570487],[115.049934,4.559216,11.030169,2.013676,-0.165724,0.986172,0.53008,0.230192],[116.215752,4.75513,11.030169,1.789935,-0.165724,0.986172,0.530081,0.230191],[114.802864,4.514654,10.10625,2.013676,-0.165724,0.986172,0.218036,0.552743],[115.308273,4.536719,10.10625,2.013676,-0.165724,0.986172,0.21804,0.552733],[115.978958,4.649425,10.10625,1.789935,-0.165724,0.986172,0.21804,0.552734],[116.463821,4.793775,10.10625,1.789935,-0.165724,0.986172,0.218044,0.552724],[119.137901,5.246191,3.525093,0.894967,-0.165724,0.986172,0.300964,0.237588],[119.147179,5.190965,2.576013,1.118709,-0.165724,0.986172,0.239962,0.570497],[119.137901,5.246191,7.399733,1.342451,-0.165724,0.986172,0.300964,0.237588],[119.147179,5.190965,6.450653,1.342451,-0.165724,0.986172,0.239962,0.570497],[119.137901,5.246191,11.030169,1.342451,-0.165724,0.986172,0.300964,0.230191],[119.147179,5.190965,10.10625,1.342451,-0.165724,0.986172,0.239962,0.552734],[62.037647,-4.396938,10.76641,2.013676,-0.161884,0.98681,0.234998,0.402259],[62.742229,-4.281353,10.76641,2.013676,-0.161884,0.98681,0.235,0.402256],[62.028584,-4.341676,7.357816,0.223742,-0.161884,0.98681,0.295999,0.24903],[62.733166,-4.226091,7.357816,0.223742,-0.161884,0.98681,0.295999,0.24903],[62.037647,-4.396938,6.369816,0.447484,-0.161884,0.98681,0.234998,0.597974],[62.742229,-4.281353,6.369816,0.447484,-0.161884,0.98681,0.235,0.597969],[60.849834,-8.157989,3.275765,0.447484,-0.98681,-0.161884,0.621,0.24903],[60.900791,-8.450091,2.287765,0.671225,-0.98681,-0.161884,0.2635,0.59797],[60.865978,-7.854877,2.287765,0.447484,-0.98681,-0.161884,0.2635,0.59797],[60.741165,-7.094047,2.287765,0.223742,-0.98681,-0.161884,0.2635,0.59797],[60.583984,-6.518905,2.287765,0.447484,-0.98681,-0.161884,0.2635,0.59797],[60.900791,-8.450091,6.369816,0.447484,-0.98681,-0.161884,0.2635,0.59797],[60.865978,-7.854877,6.369816,0.223742,-0.98681,-0.161884,0.2635,0.59797],[60.741165,-7.094047,6.369816,0.223742,-0.98681,-0.161884,0.2635,0.59797],[60.583984,-6.518905,6.369816,0.447484,-0.98681,-0.161884,0.2635,0.59797],[43.021149,-12.194956,2.857436,2.013676,0.379341,0.925257,0.607999,0.616335],[42.142719,-11.866157,2.857436,2.013676,0.379341,0.925257,0.222501,0.573332],[43.877575,-12.57742,2.857436,2.013676,0.379341,0.925257,0.222503,0.573326],[42.241051,-11.835448,7.023139,2.013676,0.406971,0.913441,0.3385,0.226527],[42.153675,-11.799804,6.111678,2.013676,0.406971,0.913441,0.183179,0.543937],[42.412064,-11.982801,6.111678,2.013676,0.406971,0.913441,0.07932,0.561931],[43.832146,-12.489359,7.023139,2.013676,0.365394,0.930853,0.3385,0.226527],[43.743252,-12.457687,6.111678,2.013676,0.365394,0.930853,0.183181,0.543931],[44.009628,-12.628855,6.111678,2.013676,0.365394,0.930853,0.079322,0.561922],[50.392975,-14.376826,2.857436,1.789935,0.17776,0.984074,0.607999,0.616334],[49.465252,-14.238715,2.857436,1.789935,0.17776,0.984074,0.2225,0.573333],[51.31039,-14.572015,2.857436,1.789935,0.17776,0.984074,0.222498,0.573338],[49.55629,-14.18161,7.023139,2.013676,0.207249,0.978288,0.338502,0.226526],[49.463394,-14.164997,6.111678,2.013676,0.207249,0.978288,0.18318,0.543934],[49.754303,-14.290002,6.111678,2.013676,0.207249,0.978288,0.079321,0.561925],[51.247005,-14.498665,7.023139,2.013676,0.162954,0.986634,0.338502,0.226526],[51.153458,-14.486255,6.111678,2.013676,0.162954,0.986634,0.183182,0.543927],[51.449703,-14.598023,6.111678,2.013676,0.162954,0.986634,0.079319,0.561938],[57.867916,-15.017843,2.857436,2.013676,-0.016636,0.999862,0.607998,0.616335],[56.93103,-15.062435,2.857436,2.013676,-0.016636,0.999862,0.222498,0.573337],[58.805771,-15.031243,2.857436,2.013676,-0.016636,0.999862,0.222498,0.573337],[57.009254,-14.993484,7.023139,2.013676,0.013417,0.99991,0.338501,0.226527],[56.914906,-14.995218,6.111678,2.013676,0.013417,0.99991,0.183182,0.543927],[57.224545,-15.061378,6.111678,2.013676,0.013417,0.99991,0.07932,0.561934],[58.729298,-14.969222,7.023139,2.013676,-0.031657,0.999499,0.338499,0.226528],[58.63512,-14.975207,6.111678,2.013676,-0.031657,0.999499,0.18318,0.543933],[58.947426,-15.027347,6.111678,2.013676,-0.031657,0.999499,0.07932,0.561932],[120.317513,4.395005,3.428842,0.894967,0.931504,0.363732,0.343501,0.249029],[120.611771,3.641418,3.428842,1.118709,0.931504,0.363732,0.343501,0.249029],[120.265343,4.374636,2.440842,1.118709,0.931504,0.363732,0.282501,0.597968],[120.559608,3.621049,2.440842,1.118709,0.931504,0.363732,0.282501,0.597968],[120.317513,4.395005,7.357816,1.342451,0.931504,0.363732,0.343501,0.249029],[120.611771,3.641418,7.357816,1.342451,0.931504,0.363732,0.343501,0.249029],[120.265343,4.374636,6.369816,1.342451,0.931504,0.363732,0.282501,0.597968],[120.559608,3.621049,6.369816,1.342451,0.931504,0.363732,0.282501,0.597968],[120.317513,4.395005,10.944613,1.342451,0.931504,0.363732,0.343501,0.234028],[120.611771,3.641418,10.944613,1.566193,0.931504,0.363732,0.343501,0.234028],[120.265343,4.374636,10.007638,1.342451,0.931504,0.363732,0.282501,0.561944],[120.559608,3.621049,10.007638,1.342451,0.931504,0.363732,0.282501,0.561944],[121.334511,2.267846,3.428842,1.118709,0.821233,0.570593,0.339263,0.249028],[121.791283,1.610433,3.428842,1.118709,0.821233,0.570593,0.339259,0.249031],[121.288521,2.235893,2.440842,0.894967,0.821233,0.570593,0.27826,0.597969],[121.745293,1.578479,2.440842,0.894967,0.821233,0.570593,0.27826,0.59797],[121.334511,2.267846,7.357816,1.566193,0.821233,0.570593,0.339263,0.249028],[121.791283,1.610433,7.357816,1.789935,0.821233,0.570593,0.339259,0.249031],[121.288521,2.235893,6.369816,1.566193,0.821233,0.570593,0.27826,0.597969],[121.745293,1.578479,6.369816,1.566193,0.821233,0.570593,0.27826,0.59797],[121.334511,2.267846,10.944613,1.789935,0.821233,0.570593,0.339263,0.234026],[121.791283,1.610433,10.944613,2.013676,0.821233,0.570593,0.339259,0.234029],[121.288521,2.235893,10.007638,1.789935,0.821233,0.570593,0.27826,0.561945],[121.745293,1.578479,10.007638,1.789935,0.821233,0.570593,0.27826,0.561945],[123.69207,-1.825806,11.030169,2.013676,0.751104,0.660184,0.310819,0.230191],[124.183006,-2.384356,11.030169,2.013676,0.751104,0.660184,0.310819,0.230191],[123.650009,-1.862776,10.10625,2.013676,0.751104,0.660184,0.249821,0.552728],[124.140945,-2.421327,10.10625,2.013676,0.751104,0.660184,0.249821,0.552728],[126.5345,-4.501981,11.030169,2.013676,0.57082,0.821076,0.310821,0.23019],[127.145081,-4.926465,11.030169,2.013676,0.57082,0.821076,0.310821,0.23019],[126.502533,-4.547961,10.10625,2.013676,0.57082,0.821076,0.249823,0.552723],[127.113113,-4.972445,10.10625,2.013676,0.57082,0.821076,0.249823,0.552723],[129.527542,-6.199655,11.030169,2.013676,0.365406,0.930848,0.310823,0.230188],[130.219757,-6.471386,11.030169,2.013676,0.365406,0.930848,0.310823,0.230188],[129.50708,-6.251783,10.10625,2.013676,0.365406,0.930848,0.249818,0.552735],[130.199295,-6.523514,10.10625,2.013676,0.365406,0.930848,0.249818,0.552735],[133.287048,-7.249549,11.030169,2.013676,0.131459,0.991322,0.310822,0.230189],[134.024246,-7.347308,11.030169,2.013676,0.131459,0.991322,0.310822,0.230189],[133.279694,-7.305063,10.10625,2.013676,0.131459,0.991322,0.249824,0.552722],[134.016876,-7.402822,10.10625,2.013676,0.131459,0.991322,0.249816,0.552739],[135.813873,-6.803181,3.428842,1.118709,-0.02722,0.999629,0.343493,0.249035],[136.622574,-6.78116,3.428842,1.118709,-0.02722,0.999629,0.343501,0.249029],[135.815399,-6.85916,2.440842,1.566193,-0.02722,0.999629,0.282497,0.597976],[136.6241,-6.837139,2.440842,1.566193,-0.02722,0.999629,0.282497,0.597976],[135.813873,-6.803181,7.357816,1.342451,-0.02722,0.999629,0.343493,0.249035],[136.622574,-6.78116,7.357816,1.342451,-0.02722,0.999629,0.343501,0.249029],[135.815399,-6.85916,6.369816,2.013676,-0.02722,0.999629,0.282497,0.597976],[136.6241,-6.837139,6.369816,2.013676,-0.02722,0.999629,0.282497,0.597976],[136.294006,-7.141893,11.030169,2.013676,-0.16268,0.986679,0.343502,0.230189],[137.092224,-7.010284,11.030169,2.013676,-0.16268,0.986679,0.34351,0.230184],[136.303116,-7.197147,10.10625,2.013676,-0.16268,0.986679,0.282493,0.552743],[137.101334,-7.065539,10.10625,2.013676,-0.16268,0.986679,0.282493,0.552743],[140.798462,-5.790792,7.357816,2.013676,-0.424538,0.90541,0.343495,0.249033],[141.530945,-5.44734,7.357816,2.013676,-0.424538,0.90541,0.343492,0.249036],[140.822235,-5.841495,6.369816,2.013676,-0.424538,0.90541,0.282498,0.597974],[141.554718,-5.498044,6.369816,2.013676,-0.424538,0.90541,0.282502,0.597966],[140.798462,-5.790792,10.944613,2.013676,-0.424538,0.90541,0.343495,0.234032],[141.530945,-5.44734,10.944613,2.013676,-0.424538,0.90541,0.343492,0.234034],[140.822235,-5.841495,10.007638,2.013676,-0.424538,0.90541,0.282498,0.561949],[141.554718,-5.498044,10.007638,2.013676,-0.424538,0.90541,0.282502,0.561942],[144.912811,-3.599289,7.357816,2.013676,-0.551443,0.834212,0.343499,0.249031],[145.587692,-3.153172,7.357816,2.013676,-0.551443,0.834212,0.343499,0.249031],[144.943695,-3.646005,6.369816,2.013676,-0.551443,0.834212,0.282499,0.597971],[145.618576,-3.199888,6.369816,2.013676,-0.551443,0.834212,0.2825,0.597971],[144.912811,-3.599289,10.944613,2.013676,-0.551443,0.834212,0.343499,0.234029],[145.587692,-3.153172,10.944613,2.013676,-0.551443,0.834212,0.343499,0.234029],[144.943695,-3.646005,10.007638,2.013676,-0.551443,0.834212,0.282499,0.561947],[145.618576,-3.199888,10.007638,2.013676,-0.551443,0.834212,0.2825,0.561947],[131.828842,26.437551,3.428842,1.789935,0.232061,-0.972701,0.560996,0.249032],[130.618805,26.148867,3.428842,1.789935,0.232061,-0.972701,0.561,0.24903],[130.862946,26.273937,2.440842,1.789935,0.232061,-0.972701,0.233503,0.597963],[130.358887,26.089941,2.440842,1.789935,0.232061,-0.972701,0.233499,0.597973],[131.828842,26.437551,7.357816,1.789935,0.232061,-0.972701,0.560996,0.249032],[130.618805,26.148867,7.357816,1.789935,0.232061,-0.972701,0.561,0.24903],[132.087372,26.502314,6.369816,1.789935,0.232061,-0.972701,0.233506,0.597953],[130.862946,26.273937,6.369816,1.789935,0.232061,-0.972701,0.233503,0.597963],[130.358887,26.089941,6.252846,1.789935,0.232061,-0.972701,0.233499,0.481002],[131.828842,26.437551,10.944613,2.013676,0.232061,-0.972701,0.560996,0.23403],[130.618805,26.148867,10.944613,2.013676,0.232061,-0.972701,0.561,0.234029],[132.087372,26.502314,10.007638,1.789935,0.232061,-0.972701,0.233506,0.56193],[131.554535,26.438932,10.007638,1.789935,0.232061,-0.972701,0.233503,0.56194],[130.862946,26.273937,10.007638,1.789935,0.232061,-0.972701,0.233503,0.56194],[130.358887,26.089941,10.007638,2.013676,0.232061,-0.972701,0.233499,0.561949],[139.010086,22.575214,7.357816,1.118709,-0.270872,-0.962615,0.525997,0.249031],[137.879974,22.893217,7.357816,1.118709,-0.270872,-0.962615,0.525997,0.249031],[139.250595,22.510654,6.369816,1.118709,-0.270872,-0.962615,0.215998,0.597977],[138.787994,22.705231,6.369816,1.118709,-0.270872,-0.962615,0.215998,0.597976],[138.137268,22.88834,6.369816,1.118709,-0.270872,-0.962615,0.215998,0.597976],[137.641098,22.963552,6.369816,1.118709,-0.270872,-0.962615,0.215998,0.597977],[139.010086,22.575214,10.944613,1.118709,-0.270872,-0.962615,0.525997,0.23403],[137.879974,22.893217,10.944613,1.118709,-0.270872,-0.962615,0.525997,0.23403],[139.250595,22.510654,10.007638,1.118709,-0.270872,-0.962615,0.215998,0.561952],[138.787994,22.705231,10.007638,1.118709,-0.270872,-0.962615,0.215998,0.561952],[138.120483,22.828659,10.007638,1.118709,-0.270872,-0.962615,0.215998,0.561951],[137.657898,23.023235,10.007638,1.118709,-0.270872,-0.962615,0.215998,0.561952],[125.315514,-1.234224,3.428842,0.447484,0.47132,0.881962,0.343503,0.249028],[126.029022,-1.615522,3.428842,0.671225,0.47132,0.881962,0.343503,0.249028],[125.289124,-1.283614,2.440842,0.894967,0.47132,0.881962,0.282497,0.597976],[126.002632,-1.664912,2.440842,0.894967,0.47132,0.881962,0.282501,0.597968],[125.315514,-1.234224,7.040427,0.447484,0.47132,0.881962,0.343503,0.194332],[126.029022,-1.615522,7.040427,0.671225,0.47132,0.881962,0.343503,0.194332],[125.289124,-1.283614,6.23847,0.894967,0.47132,0.881962,0.282497,0.466629],[126.002632,-1.664912,6.23847,1.342451,0.47132,0.881962,0.282501,0.466622],[127.846756,-2.586912,7.040427,0.447484,0.47132,0.881962,0.343506,0.19433],[128.560272,-2.96821,7.040427,0.447484,0.47132,0.881962,0.343503,0.194332],[127.820366,-2.636302,6.23847,0.671225,0.47132,0.881962,0.282497,0.466629],[128.533875,-3.0176,6.23847,0.894967,0.47132,0.881962,0.282501,0.466622],[130.369156,-3.934887,7.040427,0.447484,0.47132,0.881962,0.343499,0.194334],[131.082672,-4.316184,7.040427,0.447484,0.47132,0.881962,0.343503,0.194332],[130.342758,-3.984277,6.23847,0.894967,0.47132,0.881962,0.282497,0.466629],[131.056274,-4.365574,6.23847,0.671225,0.47132,0.881962,0.282497,0.466628],[132.900391,-5.287574,3.428842,0.671225,0.47132,0.881962,0.343503,0.249028],[133.613907,-5.668872,3.428842,0.447484,0.47132,0.881962,0.343503,0.249028],[132.873993,-5.336965,2.440842,0.894967,0.47132,0.881962,0.282497,0.597976],[133.587509,-5.718262,2.440842,0.894967,0.47132,0.881962,0.282501,0.597968],[132.900391,-5.287574,7.040427,0.671225,0.47132,0.881962,0.343503,0.194332],[133.613907,-5.668872,7.040427,0.447484,0.47132,0.881962,0.343503,0.194332],[132.873993,-5.336965,6.23847,1.342451,0.47132,0.881962,0.282497,0.466628],[133.587509,-5.718262,6.23847,0.894967,0.47132,0.881962,0.282501,0.466622],[79.737915,17.098307,3.525093,0.195942,0.165326,-0.986239,0.537264,0.237586],[78.557861,16.900492,3.525093,0.195942,0.165326,-0.986239,0.537264,0.237586],[79.988548,17.143362,2.576013,0.195942,0.165326,-0.986239,0.221626,0.570502],[79.476044,17.120316,2.576013,0.195942,0.165326,-0.986239,0.22163,0.570492],[78.798241,17.006693,2.576013,0.195942,0.165326,-0.986239,0.221634,0.570482],[78.306236,16.861353,2.576013,0.195942,0.165326,-0.986239,0.221626,0.570502],[79.737915,17.098307,7.392336,1.789935,0.165326,-0.986239,0.537264,0.244983],[78.557861,16.900492,7.392336,1.789935,0.165326,-0.986239,0.537264,0.244983],[79.988548,17.143362,6.418096,1.789935,0.165326,-0.986239,0.221626,0.588265],[79.476044,17.120316,6.418096,1.789935,0.165326,-0.986239,0.22163,0.588255],[78.798241,17.006693,6.418096,1.789935,0.165326,-0.986239,0.221634,0.588245],[78.306236,16.861353,6.418096,1.789935,0.165326,-0.986239,0.221626,0.588266],[79.737915,17.098307,11.116015,1.789935,0.165326,-0.986239,0.537264,0.244983],[78.557861,16.900492,11.116015,1.789935,0.165326,-0.986239,0.537264,0.244983],[79.988548,17.143362,10.141775,1.789935,0.165326,-0.986239,0.221626,0.588265],[79.476044,17.120316,10.141775,1.789935,0.165326,-0.986239,0.22163,0.588255],[78.798241,17.006693,10.141775,1.789935,0.165326,-0.986239,0.221634,0.588245],[78.306236,16.861353,10.141775,1.789935,0.165326,-0.986239,0.221626,0.588266],[75.569199,16.399494,3.525093,0.195942,0.165326,-0.986239,0.537264,0.237586],[74.389145,16.201679,3.525093,0.195942,0.165326,-0.986239,0.53726,0.237588],[75.819832,16.44455,2.576013,0.195942,0.165326,-0.986239,0.221626,0.570502],[75.307327,16.421503,2.576013,0.195942,0.165326,-0.986239,0.22163,0.570492],[74.629524,16.30788,2.576013,0.195942,0.165326,-0.986239,0.221634,0.570482],[74.13752,16.16254,2.576013,0.195942,0.165326,-0.986239,0.221627,0.570501],[75.569199,16.399494,7.392336,1.789935,0.165326,-0.986239,0.537264,0.244983],[74.389145,16.201679,7.392336,1.789935,0.165326,-0.986239,0.53726,0.244985],[75.819832,16.44455,6.418096,1.789935,0.165326,-0.986239,0.221626,0.588265],[75.307327,16.421503,6.418096,1.789935,0.165326,-0.986239,0.22163,0.588255],[74.629524,16.30788,6.418096,1.789935,0.165326,-0.986239,0.221634,0.588245],[74.13752,16.16254,6.418096,1.789935,0.165326,-0.986239,0.221627,0.588265],[75.569199,16.399494,11.116015,1.789935,0.165326,-0.986239,0.537264,0.244983],[74.389145,16.201679,11.116015,1.789935,0.165326,-0.986239,0.53726,0.244985],[75.819832,16.44455,10.141775,1.789935,0.165326,-0.986239,0.221626,0.588265],[75.307327,16.421503,10.141775,1.789935,0.165326,-0.986239,0.22163,0.588255],[74.629524,16.30788,10.141775,1.789935,0.165326,-0.986239,0.221634,0.588245],[74.13752,16.16254,10.141775,1.789935,0.165326,-0.986239,0.221627,0.588265],[72.095268,15.817151,3.525093,0.195942,0.165326,-0.986239,0.537264,0.237586],[70.915215,15.619335,3.525093,0.195942,0.165326,-0.986239,0.537264,0.237586],[72.345901,15.862206,2.576013,0.195942,0.165326,-0.986239,0.22163,0.570492],[71.833397,15.83916,2.576013,0.195942,0.165326,-0.986239,0.22163,0.570492],[71.155594,15.725538,2.576013,0.195942,0.165326,-0.986239,0.221634,0.570483],[70.663589,15.580197,2.576013,0.195942,0.165326,-0.986239,0.221626,0.570502],[72.095268,15.817151,7.392336,1.789935,0.165326,-0.986239,0.537264,0.244983],[70.915215,15.619335,7.392336,1.789935,0.165326,-0.986239,0.537264,0.244983],[72.345901,15.862206,6.418096,1.789935,0.165326,-0.986239,0.22163,0.588255],[71.833397,15.83916,6.418096,1.789935,0.165326,-0.986239,0.22163,0.588255],[71.155594,15.725538,6.418096,1.789935,0.165326,-0.986239,0.221634,0.588245],[70.663589,15.580197,6.418096,1.789935,0.165326,-0.986239,0.221626,0.588265],[72.095268,15.817151,11.116015,1.789935,0.165326,-0.986239,0.537264,0.244983],[70.915215,15.619335,11.116015,1.789935,0.165326,-0.986239,0.537264,0.244983],[72.345901,15.862206,10.141775,1.789935,0.165326,-0.986239,0.22163,0.588255],[71.833397,15.83916,10.141775,1.789935,0.165326,-0.986239,0.22163,0.588255],[71.155594,15.725538,10.141775,1.789935,0.165326,-0.986239,0.221634,0.588245],[70.663589,15.580197,10.141775,1.789935,0.165326,-0.986239,0.221626,0.588265],[68.011971,15.172201,5.31928,0.195942,0.165326,-0.986239,0.3818,0.39388],[67.144478,15.02678,5.31928,0.195942,0.165326,-0.986239,0.3818,0.39388],[68.011971,15.172201,9.04296,0.195942,0.165326,-0.986239,0.3818,0.39388],[67.144478,15.02678,9.04296,0.195942,0.165326,-0.986239,0.3818,0.39388],[68.011971,15.172201,13.06856,0.195942,0.165326,-0.986239,0.3818,0.39388],[67.144478,15.02678,13.06856,0.195942,0.165326,-0.986239,0.3818,0.39388],[64.303749,14.511038,7.392336,1.789935,0.165326,-0.986239,0.537258,0.244985],[63.123688,14.313222,7.392336,1.789935,0.165326,-0.986239,0.537258,0.244985],[64.554375,14.556093,6.418096,1.789935,0.165326,-0.986239,0.221632,0.58825],[64.041878,14.533047,6.418096,1.789935,0.165326,-0.986239,0.221628,0.58826],[63.364067,14.419425,6.418096,1.789935,0.165326,-0.986239,0.22163,0.588255],[62.872066,14.274084,6.418096,1.789935,0.165326,-0.986239,0.22163,0.588255],[64.303749,14.511038,11.116015,1.789935,0.165326,-0.986239,0.537258,0.244985],[63.123688,14.313222,11.116015,1.789935,0.165326,-0.986239,0.537258,0.244985],[64.554375,14.556093,10.141775,1.789935,0.165326,-0.986239,0.221632,0.58825],[64.041878,14.533047,10.141775,1.789935,0.165326,-0.986239,0.221628,0.58826],[63.364067,14.419425,10.141775,1.789935,0.165326,-0.986239,0.22163,0.588255],[62.872066,14.274084,10.141775,1.789935,0.165326,-0.986239,0.22163,0.588255],[59.838139,13.790848,3.528076,0.195942,0.165326,-0.986239,0.842601,0.243604],[60.257526,13.840872,2.551996,0.195942,0.165326,-0.986239,0.349709,0.545477],[59.452595,13.77286,2.551996,0.195942,0.165326,-0.986239,0.388389,0.545477],[59.838139,13.790848,7.395042,0.195942,0.165326,-0.986239,0.842601,0.251278],[60.257526,13.840872,6.393802,0.195942,0.165326,-0.986239,0.349709,0.562964],[59.452595,13.77286,6.393802,0.195942,0.165326,-0.986239,0.388389,0.562963],[59.838139,13.790848,11.118721,0.195942,0.165326,-0.986239,0.842601,0.251278],[60.257526,13.840872,10.117481,0.195942,0.165326,-0.986239,0.349709,0.562964],[59.452595,13.77286,10.117481,0.195942,0.165326,-0.986239,0.388389,0.562963],[53.29512,10.608279,3.528076,0.195942,0.960708,-0.277561,0.681925,0.243604],[53.408421,10.928391,2.551996,0.195942,0.960708,-0.277561,0.271943,0.545477],[53.166145,10.327605,2.551996,0.195942,0.960708,-0.277561,0.305481,0.545475],[53.29512,10.608279,7.395042,0.220434,0.960708,-0.277561,0.681925,0.251278],[53.408421,10.928391,6.393802,0.220434,0.960708,-0.277561,0.271943,0.562963],[53.166145,10.327605,6.393802,0.220434,0.960708,-0.277561,0.305481,0.562962],[53.29512,10.608279,11.118721,0.220434,0.960708,-0.277561,0.681925,0.251278],[53.408421,10.928391,10.117481,0.220434,0.960708,-0.277561,0.271943,0.562963],[53.166145,10.327605,10.117481,0.220434,0.960708,-0.277561,0.305481,0.562962],[52.33046,7.269339,3.528076,0.146956,0.960708,-0.277561,0.681925,0.243604],[52.44376,7.589449,2.551996,0.146956,0.960708,-0.277561,0.271944,0.545475],[52.201485,6.988664,2.551996,0.146956,0.960708,-0.277561,0.305482,0.545474],[52.33046,7.269339,7.395042,0.146956,0.960708,-0.277561,0.681925,0.251278],[52.44376,7.589449,6.393802,0.146956,0.960708,-0.277561,0.271944,0.562961],[52.201485,6.988664,6.393802,0.146956,0.960708,-0.277561,0.305482,0.56296],[52.33046,7.269339,11.118721,0.220434,0.960708,-0.277561,0.681925,0.251278],[52.44376,7.589449,10.117481,0.220434,0.960708,-0.277561,0.271944,0.562961],[52.201485,6.988664,10.117481,0.220434,0.960708,-0.277561,0.305482,0.56296],[51.627636,4.836681,11.233829,0.220434,0.960708,-0.277561,0.681925,0.136171],[51.740936,5.156792,10.609989,0.220434,0.960708,-0.277561,0.271944,0.300668],[51.498661,4.556007,10.609989,0.220434,0.960708,-0.277561,0.305482,0.300668],[47.97184,6.246643,3.528076,0.195942,0.89038,-0.455218,0.889501,0.243604],[48.192715,6.634727,2.551996,0.195942,0.89038,-0.455218,0.372411,0.545474],[47.746105,5.906168,2.551996,0.171449,0.89038,-0.455218,0.41259,0.545475],[47.97184,6.246643,7.395042,0.220434,0.89038,-0.455218,0.8895,0.251278],[48.192715,6.634727,6.393802,0.195942,0.89038,-0.455218,0.372411,0.56296],[47.746105,5.906168,6.393802,0.195942,0.89038,-0.455218,0.41259,0.562961],[45.872829,2.1411,3.528076,0.195942,0.89038,-0.455218,0.9955,0.243604],[46.118603,2.577886,2.551996,0.171449,0.89038,-0.455218,0.423714,0.545475],[45.623737,1.754946,2.551996,0.171449,0.89038,-0.455218,0.467287,0.545475],[45.872829,2.1411,7.395042,0.220434,0.89038,-0.455218,0.9955,0.251278],[46.118603,2.577886,6.393802,0.195942,0.89038,-0.455218,0.423714,0.562961],[45.623737,1.754946,6.393802,0.195942,0.89038,-0.455218,0.467287,0.562961],[83.845398,17.786856,7.357816,1.789935,0.165326,-0.986239,0.533503,0.249029],[82.67276,17.590284,7.357816,1.789935,0.165326,-0.986239,0.533503,0.249029],[84.094177,17.8316,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[83.585381,17.809175,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[82.911285,17.696175,6.369816,1.789935,0.165326,-0.986239,0.219755,0.597956],[82.422989,17.551456,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[83.845398,17.786856,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[82.67276,17.590284,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[84.094177,17.8316,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[83.585381,17.809175,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[82.911285,17.696175,10.007638,1.789935,0.165326,-0.986239,0.219755,0.561933],[82.422989,17.551456,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[87.750908,18.441545,7.357816,1.789935,0.165326,-0.986239,0.533503,0.249029],[86.57827,18.244974,7.357816,1.789935,0.165326,-0.986239,0.533499,0.249031],[87.999687,18.48629,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[87.490891,18.463865,6.369816,1.789935,0.165326,-0.986239,0.219755,0.597956],[86.816795,18.350864,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[86.328499,18.206146,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[87.750908,18.441545,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[86.57827,18.244974,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[87.999687,18.48629,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[87.490891,18.463865,10.007638,1.789935,0.165326,-0.986239,0.219755,0.561932],[86.816795,18.350864,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[86.328499,18.206146,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[91.656418,19.096235,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[90.48378,18.899664,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[91.905197,19.14098,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[91.3964,19.118555,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[90.722305,19.005554,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[90.234009,18.860836,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[91.656418,19.096235,10.944613,2.013676,0.165326,-0.986239,0.533503,0.234027],[90.48378,18.899664,10.944613,2.013676,0.165326,-0.986239,0.533503,0.234027],[91.905197,19.14098,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[91.3964,19.118555,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[90.722305,19.005554,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[90.234009,18.860836,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[95.56192,19.750925,3.428842,1.566193,0.165326,-0.986239,0.533503,0.249029],[94.389282,19.554354,3.428842,1.566193,0.165326,-0.986239,0.533503,0.249029],[95.810699,19.79567,2.440842,1.566193,0.165326,-0.986239,0.219748,0.597977],[95.301903,19.773245,2.440842,1.566193,0.165326,-0.986239,0.219751,0.597966],[94.627808,19.660244,2.440842,1.566193,0.165326,-0.986239,0.219751,0.597966],[94.139511,19.515526,2.440842,1.789935,0.165326,-0.986239,0.219751,0.597966],[95.56192,19.750925,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[94.389282,19.554354,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[95.810699,19.79567,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[95.301903,19.773245,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[94.627808,19.660244,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[94.139511,19.515526,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[95.56192,19.750925,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[94.389282,19.554354,10.944613,2.013676,0.165326,-0.986239,0.533503,0.234027],[95.810699,19.79567,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[95.301903,19.773245,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[94.627808,19.660244,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[94.139511,19.515526,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[99.46743,20.405615,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[98.294792,20.209044,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[99.716209,20.450359,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[99.207413,20.427935,6.369816,1.566193,0.165326,-0.986239,0.219755,0.597956],[98.533318,20.314934,6.369816,1.566193,0.165326,-0.986239,0.219755,0.597956],[98.045021,20.170216,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[99.46743,20.405615,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[98.294792,20.209044,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[99.716209,20.450359,10.007638,1.566193,0.165326,-0.986239,0.219748,0.561952],[99.207413,20.427935,10.007638,1.566193,0.165326,-0.986239,0.219755,0.561932],[98.533318,20.314934,10.007638,1.566193,0.165326,-0.986239,0.219755,0.561932],[98.045021,20.170216,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[103.372932,21.060305,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[102.200294,20.863733,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[103.621712,21.105049,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[103.112915,21.082624,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[102.43882,20.969624,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[101.950523,20.824905,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[103.372932,21.060305,10.944613,1.566193,0.165326,-0.986239,0.533503,0.234027],[102.200294,20.863733,10.944613,1.566193,0.165326,-0.986239,0.533503,0.234027],[103.621712,21.105049,10.007638,1.566193,0.165326,-0.986239,0.219748,0.561952],[103.112915,21.082624,10.007638,1.566193,0.165326,-0.986239,0.219751,0.561942],[102.43882,20.969624,10.007638,1.566193,0.165326,-0.986239,0.219751,0.561942],[101.950523,20.824905,10.007638,1.566193,0.165326,-0.986239,0.219748,0.561952],[107.278442,21.714994,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[106.105804,21.518423,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[107.527222,21.759739,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[107.018425,21.737314,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[106.34433,21.624313,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[105.856033,21.479595,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[107.278442,21.714994,10.944613,1.566193,0.165326,-0.986239,0.533503,0.234027],[106.105804,21.518423,10.944613,1.566193,0.165326,-0.986239,0.533503,0.234027],[107.527222,21.759739,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[107.018425,21.737314,10.007638,1.566193,0.165326,-0.986239,0.219751,0.561942],[106.34433,21.624313,10.007638,1.566193,0.165326,-0.986239,0.219751,0.561942],[105.856033,21.479595,10.007638,1.566193,0.165326,-0.986239,0.219748,0.561952],[111.183945,22.369686,3.428842,1.566193,0.165326,-0.986239,0.533503,0.249029],[110.011307,22.173115,3.428842,1.566193,0.165326,-0.986239,0.533503,0.249029],[111.432724,22.414431,2.440842,1.566193,0.165326,-0.986239,0.219748,0.597977],[110.923927,22.392006,2.440842,1.566193,0.165326,-0.986239,0.219751,0.597966],[110.249832,22.279005,2.440842,1.566193,0.165326,-0.986239,0.219751,0.597966],[109.761536,22.134287,2.440842,1.566193,0.165326,-0.986239,0.219748,0.597977],[111.183945,22.369686,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[110.011307,22.173115,7.357816,1.566193,0.165326,-0.986239,0.533503,0.249029],[111.432724,22.414431,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[110.923927,22.392006,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[110.249832,22.279005,6.369816,1.566193,0.165326,-0.986239,0.219751,0.597966],[109.761536,22.134287,6.369816,1.566193,0.165326,-0.986239,0.219748,0.597977],[111.183945,22.369686,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[110.011307,22.173115,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[111.432724,22.414431,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[110.923927,22.392006,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[110.249832,22.279005,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[109.761536,22.134287,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[115.089455,23.024376,7.357816,1.789935,0.165326,-0.986239,0.533499,0.24903],[113.916817,22.827805,7.357816,1.789935,0.165326,-0.986239,0.533503,0.249029],[115.338234,23.06912,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[114.829437,23.046696,6.369816,1.789935,0.165326,-0.986239,0.219755,0.597956],[114.155342,22.933695,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[113.667046,22.788977,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[115.089455,23.024376,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[113.916817,22.827805,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[115.338234,23.06912,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[114.829437,23.046696,10.007638,1.789935,0.165326,-0.986239,0.219755,0.561932],[114.155342,22.933695,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[113.667046,22.788977,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[118.994957,23.679066,7.357816,1.789935,0.165326,-0.986239,0.533503,0.249029],[117.822319,23.482494,7.357816,1.789935,0.165326,-0.986239,0.533503,0.249029],[119.243736,23.72381,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[118.73494,23.701385,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[118.060844,23.588385,6.369816,1.789935,0.165326,-0.986239,0.219751,0.597966],[117.572548,23.443666,6.369816,1.789935,0.165326,-0.986239,0.219748,0.597977],[118.994957,23.679066,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[117.822319,23.482494,10.944613,1.789935,0.165326,-0.986239,0.533503,0.234027],[119.243736,23.72381,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[118.73494,23.701385,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[118.060844,23.588385,10.007638,1.789935,0.165326,-0.986239,0.219751,0.561942],[117.572548,23.443666,10.007638,1.789935,0.165326,-0.986239,0.219748,0.561952],[153.540009,6.33783,6.709484,1.342451,0.471301,0.881973,0.328499,0.234029],[154.227051,5.970686,6.709484,1.342451,0.471301,0.881973,0.328499,0.234029],[153.513611,6.288439,5.77251,1.342451,0.471301,0.881973,0.26751,0.561925],[154.200668,5.921296,5.77251,1.342451,0.471301,0.881973,0.267502,0.561941],[153.540009,6.33783,10.281279,1.566193,0.471301,0.881973,0.328499,0.234029],[154.227051,5.970686,10.281279,1.566193,0.471301,0.881973,0.328499,0.234029],[153.513611,6.288439,9.344304,1.342451,0.471301,0.881973,0.26751,0.561925],[154.200668,5.921296,9.344304,1.566193,0.471301,0.881973,0.267502,0.561941],[153.540009,6.33783,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[154.227051,5.970686,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[153.513611,6.288439,12.9161,2.013676,0.471301,0.881973,0.26751,0.561925],[154.200668,5.921296,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[153.540009,6.33783,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[154.227051,5.970686,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[153.513611,6.288439,16.487894,2.013676,0.471301,0.881973,0.26751,0.561925],[154.200668,5.921296,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[153.540009,6.33783,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[154.227051,5.970686,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[153.513611,6.288439,20.059689,2.013676,0.471301,0.881973,0.26751,0.561925],[154.200668,5.921296,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[156.794479,4.59873,6.709484,1.566193,0.471301,0.881973,0.328499,0.234029],[157.481522,4.231586,6.709484,1.566193,0.471301,0.881973,0.328492,0.234035],[156.768082,4.549339,5.77251,1.566193,0.471301,0.881973,0.267502,0.561941],[157.455139,4.182196,5.77251,1.566193,0.471301,0.881973,0.267502,0.561941],[156.794479,4.59873,10.281279,1.789935,0.471301,0.881973,0.328499,0.234029],[157.481522,4.231586,10.281279,1.789935,0.471301,0.881973,0.328492,0.234035],[156.768082,4.549339,9.344304,1.566193,0.471301,0.881973,0.267502,0.561941],[157.455139,4.182196,9.344304,1.789935,0.471301,0.881973,0.267502,0.561941],[156.794479,4.59873,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[157.481522,4.231586,13.853074,2.013676,0.471301,0.881973,0.328492,0.234035],[156.768082,4.549339,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[157.455139,4.182196,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[156.794479,4.59873,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[157.481522,4.231586,17.42487,2.013676,0.471301,0.881973,0.328492,0.234035],[156.768082,4.549339,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[157.455139,4.182196,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[156.794479,4.59873,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[157.481522,4.231586,20.996664,2.013676,0.471301,0.881973,0.328492,0.234035],[156.768082,4.549339,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[157.455139,4.182196,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[160.048965,2.85963,6.709484,1.566193,0.471301,0.881973,0.328499,0.234029],[160.736008,2.492486,6.709484,1.789935,0.471301,0.881973,0.328499,0.234029],[160.022568,2.810239,5.77251,1.566193,0.471301,0.881973,0.267502,0.561941],[160.709625,2.443096,5.77251,1.566193,0.471301,0.881973,0.267502,0.561941],[160.048965,2.85963,10.281279,1.789935,0.471301,0.881973,0.328499,0.234029],[160.736008,2.492486,10.281279,1.789935,0.471301,0.881973,0.328499,0.234029],[160.022568,2.810239,9.344304,1.789935,0.471301,0.881973,0.267502,0.561941],[160.709625,2.443096,9.344304,1.789935,0.471301,0.881973,0.267502,0.561941],[160.048965,2.85963,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[160.736008,2.492486,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[160.022568,2.810239,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[160.709625,2.443096,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[160.048965,2.85963,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[160.736008,2.492486,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[160.022568,2.810239,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[160.709625,2.443096,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[160.048965,2.85963,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[160.736008,2.492486,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[160.022568,2.810239,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[160.709625,2.443096,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[163.303452,1.12053,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[163.990494,0.753386,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[163.277054,1.071139,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[163.964111,0.703996,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[163.303452,1.12053,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[163.990494,0.753386,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[163.277054,1.071139,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[163.964111,0.703996,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[163.303452,1.12053,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[163.990494,0.753386,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[163.277054,1.071139,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[163.964111,0.703996,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[163.303452,1.12053,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[163.990494,0.753386,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[163.277054,1.071139,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[163.964111,0.703996,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[163.303452,1.12053,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[163.990494,0.753386,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[163.277054,1.071139,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[163.964111,0.703996,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[166.557922,-0.61857,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[167.244965,-0.985714,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[166.531525,-0.667961,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[167.218582,-1.035104,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[166.557922,-0.61857,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[167.244965,-0.985714,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[166.531525,-0.667961,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[167.218582,-1.035104,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[166.557922,-0.61857,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[167.244965,-0.985714,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[166.531525,-0.667961,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[167.218582,-1.035104,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[166.557922,-0.61857,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[167.244965,-0.985714,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[166.531525,-0.667961,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[167.218582,-1.035104,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[166.557922,-0.61857,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[167.244965,-0.985714,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[166.531525,-0.667961,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[167.218582,-1.035104,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[169.812408,-2.35767,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[170.499451,-2.724814,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[169.786011,-2.407061,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[170.473068,-2.774204,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[169.812408,-2.35767,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[170.499451,-2.724814,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[169.786011,-2.407061,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[170.473068,-2.774204,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[169.812408,-2.35767,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[170.499451,-2.724814,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[169.786011,-2.407061,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[170.473068,-2.774204,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[169.812408,-2.35767,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[170.499451,-2.724814,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[169.786011,-2.407061,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[170.473068,-2.774204,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[169.812408,-2.35767,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[170.499451,-2.724814,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[169.786011,-2.407061,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[170.473068,-2.774204,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[173.066879,-4.096771,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[173.753922,-4.463914,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[173.040482,-4.146161,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[173.727539,-4.513305,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[173.066879,-4.096771,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[173.753922,-4.463914,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[173.040482,-4.146161,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[173.727539,-4.513305,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[173.066879,-4.096771,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[173.753922,-4.463914,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[173.040482,-4.146161,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[173.727539,-4.513305,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[173.066879,-4.096771,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[173.753922,-4.463914,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[173.040482,-4.146161,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[173.727539,-4.513305,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[173.066879,-4.096771,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[173.753922,-4.463914,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[173.040482,-4.146161,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[173.727539,-4.513305,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[176.321365,-5.835871,6.709484,2.013676,0.471301,0.881973,0.328492,0.234034],[177.008408,-6.203014,6.709484,2.013676,0.471301,0.881973,0.328499,0.234029],[176.294968,-5.885261,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[176.982025,-6.252405,5.77251,2.013676,0.471301,0.881973,0.267502,0.561941],[176.321365,-5.835871,10.281279,2.013676,0.471301,0.881973,0.328492,0.234034],[177.008408,-6.203014,10.281279,2.013676,0.471301,0.881973,0.328499,0.234029],[176.294968,-5.885261,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[176.982025,-6.252405,9.344304,2.013676,0.471301,0.881973,0.267502,0.561941],[176.321365,-5.835871,13.853074,2.013676,0.471301,0.881973,0.328492,0.234034],[177.008408,-6.203014,13.853074,2.013676,0.471301,0.881973,0.328499,0.234029],[176.294968,-5.885261,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[176.982025,-6.252405,12.9161,2.013676,0.471301,0.881973,0.267502,0.561941],[176.321365,-5.835871,17.42487,2.013676,0.471301,0.881973,0.328492,0.234034],[177.008408,-6.203014,17.42487,2.013676,0.471301,0.881973,0.328499,0.234029],[176.294968,-5.885261,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[176.982025,-6.252405,16.487894,2.013676,0.471301,0.881973,0.267502,0.561941],[176.321365,-5.835871,20.996664,2.013676,0.471301,0.881973,0.328492,0.234034],[177.008408,-6.203014,20.996664,2.013676,0.471301,0.881973,0.328499,0.234029],[176.294968,-5.885261,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[176.982025,-6.252405,20.059689,2.013676,0.471301,0.881973,0.267502,0.561941],[188.26918,7.458483,17.42487,0.671225,-0.471879,-0.881663,0.328503,0.234026],[187.582367,7.826077,17.42487,0.671225,-0.471879,-0.881663,0.328495,0.234032],[188.295609,7.507856,16.487894,0.447484,-0.471879,-0.881663,0.267496,0.561955],[187.608795,7.87545,16.487894,0.223742,-0.471879,-0.881663,0.267496,0.561955],[188.26918,7.458483,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[187.582367,7.826077,20.996664,2.013676,-0.471879,-0.881663,0.328495,0.234032],[188.295609,7.507856,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[187.608795,7.87545,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[184.962952,9.22803,17.42487,0.671225,-0.471879,-0.881663,0.328503,0.234026],[184.276138,9.595624,17.42487,0.447484,-0.471879,-0.881663,0.328503,0.234026],[184.962952,9.22803,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[184.276138,9.595624,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[184.98938,9.277404,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[184.302567,9.644998,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[181.656708,10.997578,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[180.969894,11.365171,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[181.683136,11.046951,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[180.996323,11.414545,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.56194],[178.422928,12.765783,3.385705,0.894967,-0.471879,-0.881663,0.264008,0.19011],[178.422928,12.765783,2.482244,0.894967,-0.471879,-0.881663,0.264,0.649345],[177.757263,13.122052,3.385705,0.894967,-0.471879,-0.881663,0.417003,0.190114],[177.757263,13.122052,2.482244,0.894967,-0.471879,-0.881663,0.417003,0.649341],[178.350479,12.767124,6.709484,1.342451,-0.471879,-0.881663,0.328495,0.234032],[177.663666,13.134718,6.709484,1.342451,-0.471879,-0.881663,0.328503,0.234026],[178.376907,12.816498,5.77251,1.342451,-0.471879,-0.881663,0.267496,0.561955],[177.690094,13.184092,5.77251,1.342451,-0.471879,-0.881663,0.267503,0.56194],[178.350479,12.767124,10.281279,1.342451,-0.471879,-0.881663,0.328495,0.234032],[177.663666,13.134718,10.281279,1.342451,-0.471879,-0.881663,0.328503,0.234026],[178.376907,12.816498,9.344304,1.342451,-0.471879,-0.881663,0.267496,0.561955],[177.690094,13.184092,9.344304,1.342451,-0.471879,-0.881663,0.267503,0.56194],[178.350479,12.767124,13.853074,1.342451,-0.471879,-0.881663,0.328495,0.234032],[177.663666,13.134718,13.853074,1.342451,-0.471879,-0.881663,0.328503,0.234026],[178.376907,12.816498,12.9161,1.342451,-0.471879,-0.881663,0.267496,0.561955],[177.690094,13.184092,12.9161,1.342451,-0.471879,-0.881663,0.267503,0.56194],[178.350479,12.767124,17.42487,1.566193,-0.471879,-0.881663,0.328495,0.234032],[177.663666,13.134718,17.42487,1.789935,-0.471879,-0.881663,0.328503,0.234026],[178.376907,12.816498,16.487894,1.566193,-0.471879,-0.881663,0.267496,0.561955],[177.690094,13.184092,16.487894,1.566193,-0.471879,-0.881663,0.267503,0.56194],[178.350479,12.767124,20.996664,2.013676,-0.471879,-0.881663,0.328495,0.234032],[177.663666,13.134718,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[178.376907,12.816498,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[177.690094,13.184092,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.56194],[175.116684,14.535331,3.385705,0.894967,-0.471879,-0.881663,0.264008,0.19011],[175.116684,14.535331,2.482244,0.894967,-0.471879,-0.881663,0.264,0.649345],[174.451019,14.8916,3.385705,0.894967,-0.471879,-0.881663,0.417004,0.190114],[174.451019,14.8916,2.482244,0.894967,-0.471879,-0.881663,0.417004,0.649341],[175.044235,14.536672,6.709484,1.342451,-0.471879,-0.881663,0.328495,0.234032],[174.357422,14.904265,6.709484,1.342451,-0.471879,-0.881663,0.328503,0.234026],[175.070663,14.586045,5.77251,1.342451,-0.471879,-0.881663,0.267496,0.561955],[174.38385,14.953639,5.77251,1.342451,-0.471879,-0.881663,0.267503,0.561939],[175.044235,14.536672,10.281279,1.342451,-0.471879,-0.881663,0.328495,0.234032],[174.357422,14.904265,10.281279,1.566193,-0.471879,-0.881663,0.328503,0.234026],[175.070663,14.586045,9.344304,1.342451,-0.471879,-0.881663,0.267496,0.561955],[174.38385,14.953639,9.344304,1.342451,-0.471879,-0.881663,0.267503,0.561939],[175.044235,14.536672,13.853074,1.566193,-0.471879,-0.881663,0.328495,0.234032],[174.357422,14.904265,13.853074,1.566193,-0.471879,-0.881663,0.328503,0.234026],[175.070663,14.586045,12.9161,1.566193,-0.471879,-0.881663,0.267496,0.561955],[174.38385,14.953639,12.9161,1.566193,-0.471879,-0.881663,0.267503,0.561939],[175.044235,14.536672,17.42487,1.789935,-0.471879,-0.881663,0.328495,0.234032],[174.357422,14.904265,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234026],[175.070663,14.586045,16.487894,1.789935,-0.471879,-0.881663,0.267496,0.561955],[174.38385,14.953639,16.487894,1.789935,-0.471879,-0.881663,0.267503,0.561939],[175.044235,14.536672,20.996664,2.013676,-0.471879,-0.881663,0.328495,0.234032],[174.357422,14.904265,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[175.070663,14.586045,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[174.38385,14.953639,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[171.810455,16.304878,3.385705,1.118709,-0.471879,-0.881663,0.264008,0.19011],[171.810455,16.304878,2.482244,0.894967,-0.471879,-0.881663,0.264,0.649346],[171.144791,16.661148,3.385705,1.118709,-0.471879,-0.881663,0.417004,0.190114],[171.144791,16.661148,2.482244,0.894967,-0.471879,-0.881663,0.417004,0.649341],[171.738007,16.306221,6.709484,1.566193,-0.471879,-0.881663,0.328496,0.234032],[171.051193,16.673815,6.709484,1.566193,-0.471879,-0.881663,0.328503,0.234027],[171.764435,16.355593,5.77251,1.566193,-0.471879,-0.881663,0.267496,0.561955],[171.077621,16.723186,5.77251,1.566193,-0.471879,-0.881663,0.267503,0.561939],[171.738007,16.306221,10.281279,1.566193,-0.471879,-0.881663,0.328496,0.234032],[171.051193,16.673815,10.281279,1.566193,-0.471879,-0.881663,0.328503,0.234027],[171.764435,16.355593,9.344304,1.566193,-0.471879,-0.881663,0.267496,0.561955],[171.077621,16.723186,9.344304,1.566193,-0.471879,-0.881663,0.267503,0.561939],[171.738007,16.306221,13.853074,1.789935,-0.471879,-0.881663,0.328496,0.234032],[171.051193,16.673815,13.853074,1.789935,-0.471879,-0.881663,0.328503,0.234027],[171.764435,16.355593,12.9161,1.789935,-0.471879,-0.881663,0.267496,0.561955],[171.077621,16.723186,12.9161,1.789935,-0.471879,-0.881663,0.267503,0.561939],[171.738007,16.306221,17.42487,2.013676,-0.471879,-0.881663,0.328496,0.234032],[171.051193,16.673815,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234027],[171.764435,16.355593,16.487894,2.013676,-0.471879,-0.881663,0.267496,0.561955],[171.077621,16.723186,16.487894,2.013676,-0.471879,-0.881663,0.267503,0.561939],[171.738007,16.306221,20.996664,2.013676,-0.471879,-0.881663,0.328496,0.234032],[171.051193,16.673815,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234027],[171.764435,16.355593,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[171.077621,16.723186,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[168.504211,18.074425,3.385705,1.342451,-0.471879,-0.881663,0.264008,0.19011],[168.504211,18.074425,2.482244,1.342451,-0.471879,-0.881663,0.264,0.649346],[167.838547,18.430695,3.385705,1.342451,-0.471879,-0.881663,0.417003,0.190114],[167.838547,18.430695,2.482244,1.342451,-0.471879,-0.881663,0.417003,0.649341],[168.431763,18.075768,6.709484,2.013676,-0.471879,-0.881663,0.328496,0.234032],[167.744949,18.443361,6.709484,2.013676,-0.471879,-0.881663,0.328503,0.234027],[168.458191,18.125139,5.77251,2.013676,-0.471879,-0.881663,0.267496,0.561955],[167.771378,18.492733,5.77251,2.013676,-0.471879,-0.881663,0.267503,0.561939],[168.431763,18.075768,10.281279,2.013676,-0.471879,-0.881663,0.328496,0.234032],[167.744949,18.443361,10.281279,2.013676,-0.471879,-0.881663,0.328503,0.234027],[168.458191,18.125139,9.344304,2.013676,-0.471879,-0.881663,0.267496,0.561955],[167.771378,18.492733,9.344304,2.013676,-0.471879,-0.881663,0.267503,0.561939],[168.431763,18.075768,13.853074,2.013676,-0.471879,-0.881663,0.328496,0.234032],[167.744949,18.443361,13.853074,2.013676,-0.471879,-0.881663,0.328503,0.234027],[168.458191,18.125139,12.9161,2.013676,-0.471879,-0.881663,0.267496,0.561955],[167.771378,18.492733,12.9161,2.013676,-0.471879,-0.881663,0.267503,0.561939],[168.431763,18.075768,17.42487,2.013676,-0.471879,-0.881663,0.328496,0.234032],[167.744949,18.443361,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234027],[168.458191,18.125139,16.487894,2.013676,-0.471879,-0.881663,0.267496,0.561955],[167.771378,18.492733,16.487894,2.013676,-0.471879,-0.881663,0.267503,0.561939],[168.431763,18.075768,20.996664,2.013676,-0.471879,-0.881663,0.328496,0.234032],[167.744949,18.443361,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234027],[168.458191,18.125139,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[167.771378,18.492733,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[165.125534,19.845316,3.349293,1.566193,-0.471879,-0.881663,0.328496,0.226531],[164.438721,20.21291,3.349293,1.566193,-0.471879,-0.881663,0.328503,0.226526],[165.151962,19.894688,2.437831,1.566193,-0.471879,-0.881663,0.267496,0.543943],[164.465149,20.262281,2.437831,1.566193,-0.471879,-0.881663,0.267503,0.543927],[165.125534,19.845316,6.709484,2.013676,-0.471879,-0.881663,0.328496,0.234032],[164.438721,20.21291,6.709484,2.013676,-0.471879,-0.881663,0.328503,0.234027],[165.151962,19.894688,5.77251,2.013676,-0.471879,-0.881663,0.267496,0.561955],[164.465149,20.262281,5.77251,2.013676,-0.471879,-0.881663,0.267503,0.561939],[165.125534,19.845316,10.281279,2.013676,-0.471879,-0.881663,0.328496,0.234032],[164.438721,20.21291,10.281279,2.013676,-0.471879,-0.881663,0.328503,0.234027],[165.151962,19.894688,9.344304,2.013676,-0.471879,-0.881663,0.267496,0.561955],[164.465149,20.262281,9.344304,2.013676,-0.471879,-0.881663,0.267503,0.561939],[165.125534,19.845316,13.853074,2.013676,-0.471879,-0.881663,0.328496,0.234032],[164.438721,20.21291,13.853074,2.013676,-0.471879,-0.881663,0.328503,0.234027],[165.151962,19.894688,12.9161,2.013676,-0.471879,-0.881663,0.267496,0.561955],[164.465149,20.262281,12.9161,2.013676,-0.471879,-0.881663,0.267503,0.561939],[165.125534,19.845316,17.42487,2.013676,-0.471879,-0.881663,0.328496,0.234032],[164.438721,20.21291,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234027],[165.151962,19.894688,16.487894,2.013676,-0.471879,-0.881663,0.267496,0.561955],[164.465149,20.262281,16.487894,2.013676,-0.471879,-0.881663,0.267503,0.561939],[165.125534,19.845316,20.996664,2.013676,-0.471879,-0.881663,0.328496,0.234032],[164.438721,20.21291,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234027],[165.151962,19.894688,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[164.465149,20.262281,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[161.81929,21.614862,3.349293,1.566193,-0.471879,-0.881663,0.328496,0.226531],[161.132477,21.982456,3.349293,1.566193,-0.471879,-0.881663,0.328503,0.226526],[161.845718,21.664234,2.437831,1.566193,-0.471879,-0.881663,0.267496,0.543943],[161.158905,22.031828,2.437831,1.566193,-0.471879,-0.881663,0.267503,0.543927],[161.81929,21.614862,6.709484,2.013676,-0.471879,-0.881663,0.328496,0.234032],[161.132477,21.982456,6.709484,2.013676,-0.471879,-0.881663,0.328503,0.234027],[161.845718,21.664234,5.77251,2.013676,-0.471879,-0.881663,0.267496,0.561955],[161.158905,22.031828,5.77251,1.789935,-0.471879,-0.881663,0.267503,0.561939],[161.81929,21.614862,10.281279,2.013676,-0.471879,-0.881663,0.328496,0.234032],[161.132477,21.982456,10.281279,2.013676,-0.471879,-0.881663,0.328503,0.234027],[161.845718,21.664234,9.344304,2.013676,-0.471879,-0.881663,0.267496,0.561955],[161.158905,22.031828,9.344304,2.013676,-0.471879,-0.881663,0.267503,0.561939],[161.81929,21.614862,13.853074,2.013676,-0.471879,-0.881663,0.328496,0.234032],[161.132477,21.982456,13.853074,2.013676,-0.471879,-0.881663,0.328503,0.234027],[161.845718,21.664234,12.9161,2.013676,-0.471879,-0.881663,0.267496,0.561955],[161.158905,22.031828,12.9161,2.013676,-0.471879,-0.881663,0.267503,0.561939],[161.81929,21.614862,17.42487,2.013676,-0.471879,-0.881663,0.328496,0.234032],[161.132477,21.982456,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234027],[161.845718,21.664234,16.487894,2.013676,-0.471879,-0.881663,0.267496,0.561955],[161.158905,22.031828,16.487894,2.013676,-0.471879,-0.881663,0.267503,0.561939],[161.81929,21.614862,20.996664,2.013676,-0.471879,-0.881663,0.328496,0.234032],[161.132477,21.982456,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234027],[161.845718,21.664234,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[161.158905,22.031828,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[158.513046,23.384411,3.349293,1.566193,-0.471879,-0.881663,0.328496,0.226531],[157.826233,23.752005,3.349293,1.566193,-0.471879,-0.881663,0.328503,0.226526],[158.539474,23.433783,2.437831,1.566193,-0.471879,-0.881663,0.267496,0.543943],[157.852661,23.801376,2.437831,1.566193,-0.471879,-0.881663,0.267503,0.543927],[158.513046,23.384411,6.709484,1.789935,-0.471879,-0.881663,0.328496,0.234032],[157.826233,23.752005,6.709484,1.789935,-0.471879,-0.881663,0.328503,0.234027],[158.539474,23.433783,5.77251,1.789935,-0.471879,-0.881663,0.267496,0.561955],[157.852661,23.801376,5.77251,1.789935,-0.471879,-0.881663,0.267503,0.561939],[158.513046,23.384411,10.281279,2.013676,-0.471879,-0.881663,0.328496,0.234032],[157.826233,23.752005,10.281279,2.013676,-0.471879,-0.881663,0.328503,0.234027],[158.539474,23.433783,9.344304,2.013676,-0.471879,-0.881663,0.267496,0.561955],[157.852661,23.801376,9.344304,2.013676,-0.471879,-0.881663,0.267503,0.561939],[158.513046,23.384411,13.853074,2.013676,-0.471879,-0.881663,0.328496,0.234032],[157.826233,23.752005,13.853074,2.013676,-0.471879,-0.881663,0.328503,0.234027],[158.539474,23.433783,12.9161,2.013676,-0.471879,-0.881663,0.267496,0.561955],[157.852661,23.801376,12.9161,2.013676,-0.471879,-0.881663,0.267503,0.561939],[158.513046,23.384411,17.42487,2.013676,-0.471879,-0.881663,0.328496,0.234032],[157.826233,23.752005,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234027],[158.539474,23.433783,16.487894,2.013676,-0.471879,-0.881663,0.267496,0.561955],[157.852661,23.801376,16.487894,2.013676,-0.471879,-0.881663,0.267503,0.561939],[158.513046,23.384411,20.996664,2.013676,-0.471879,-0.881663,0.328496,0.234032],[157.826233,23.752005,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234027],[158.539474,23.433783,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[157.852661,23.801376,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[186.828751,1.158602,6.072051,2.013676,-0.877362,0.479828,0.309001,0.808432],[187.180939,1.802586,6.072051,2.013676,-0.877362,0.479828,0.308998,0.808442],[186.828751,1.158602,9.643847,2.013676,-0.877362,0.479828,0.309001,0.808432],[187.180939,1.802586,9.643847,2.013676,-0.877362,0.479828,0.308998,0.808442],[186.828751,1.158602,13.215641,2.013676,-0.877362,0.479828,0.309001,0.808432],[187.180939,1.802586,13.215641,2.013676,-0.877362,0.479828,0.308998,0.808442],[186.828751,1.158602,16.787436,2.013676,-0.877362,0.479828,0.309001,0.808432],[187.180939,1.802586,16.787436,2.013676,-0.877362,0.479828,0.308998,0.808442],[186.828751,1.158602,20.35923,2.013676,-0.877362,0.479828,0.309001,0.808432],[187.180939,1.802586,20.35923,2.013676,-0.877362,0.479828,0.308998,0.808442],[143.237396,22.480402,16.761923,2.013676,0.881102,-0.472926,0.371997,0.733929],[143.237396,22.480402,20.07859,2.013676,0.881102,-0.472926,0.371997,0.733929],[150.446915,16.545389,20.07859,1.118709,0.480989,0.876727,0.306506,0.692876],[151.160263,16.15403,20.07859,1.789935,0.480989,0.876727,0.403144,0.692879],[151.875198,15.761807,20.07859,1.566193,0.480989,0.876727,0.194304,0.692856],[152.300735,15.528347,20.07859,1.566193,0.480989,0.876727,0.187079,0.692861],[152.703079,15.307613,20.07859,1.566193,0.480989,0.876727,0.167843,0.69286],[153.109344,15.084727,20.07859,1.566193,0.480989,0.876727,0.191556,0.692859],[153.83873,14.684576,20.07859,1.342451,0.480989,0.876727,0.42238,0.692879],[154.648453,14.240346,20.07859,1.342451,0.480989,0.876727,0.397196,0.692865],[150.479202,-3.686132,1.702718,1.566193,0.177679,0.984089,0.374312,0.227001],[150.479202,-3.686132,2.524744,1.118709,0.177679,0.984089,0.374312,0.537029],[150.479202,-3.686132,3.296769,0.671225,0.177679,0.984089,0.374312,0.177001],[151.261688,-3.82741,1.702718,1.566193,0.177679,0.984089,0.358816,0.226999],[151.261688,-3.82741,2.524744,0.894967,0.177679,0.984089,0.358816,0.537023],[151.261688,-3.82741,3.296769,0.671225,0.177679,0.984089,0.358816,0.176999],[152.028915,-3.965934,1.702718,1.118709,0.177679,0.984089,0.358824,0.226994],[152.028915,-3.965934,2.524744,1.342451,0.177679,0.984089,0.358824,0.537012],[152.028915,-3.965934,3.296769,0.894967,0.177679,0.984089,0.358824,0.176995],[152.796127,-4.104457,1.702718,0.894967,0.177679,0.984089,0.358808,0.227004],[152.796127,-4.104457,2.524744,0.894967,0.177679,0.984089,0.358816,0.537023],[152.796127,-4.104457,3.296769,0.671225,0.177679,0.984089,0.358816,0.176999],[153.578613,-4.245735,1.702718,1.118709,0.177679,0.984089,0.374312,0.227001],[153.578613,-4.245735,2.524744,0.894967,0.177679,0.984089,0.374312,0.537028],[153.578613,-4.245735,3.296769,0.671225,0.177679,0.984089,0.374312,0.177001],[154.810089,-4.679391,1.702718,1.118709,0.480989,0.876727,0.36115,0.227007],[154.810089,-4.679391,2.524744,1.118709,0.480989,0.876727,0.361158,0.537031],[154.810089,-4.679391,3.296769,0.671225,0.480989,0.876727,0.36115,0.177006],[155.484131,-5.049187,1.702718,1.342451,0.480989,0.876727,0.345663,0.226999],[155.484131,-5.049187,2.524744,1.342451,0.480989,0.876727,0.345663,0.537024],[155.484131,-5.049187,3.296769,0.671225,0.480989,0.876727,0.345663,0.177],[156.144592,-5.411527,1.702718,1.118709,0.480989,0.876727,0.345663,0.226999],[156.144592,-5.411527,2.524744,1.118709,0.480989,0.876727,0.345663,0.537024],[156.144592,-5.411527,3.296769,0.671225,0.480989,0.876727,0.345663,0.177],[156.818649,-5.781322,1.702718,1.118709,0.480989,0.876727,0.361166,0.226998],[156.818649,-5.781322,2.524744,0.894967,0.480989,0.876727,0.361166,0.53702],[156.818649,-5.781322,3.296769,0.671225,0.480989,0.876727,0.361166,0.176998],[157.87114,-6.467822,1.702718,1.118709,0.609508,0.79278,0.350513,0.226998],[157.87114,-6.467822,2.524744,0.671225,0.609508,0.79278,0.350509,0.537027],[157.87114,-6.467822,3.296769,0.671225,0.609508,0.79278,0.350509,0.177],[158.46376,-6.923441,1.702718,0.894967,0.609508,0.79278,0.335012,0.226999],[158.46376,-6.923441,2.524744,1.118709,0.609508,0.79278,0.335012,0.537022],[158.46376,-6.923441,3.296769,0.447484,0.609508,0.79278,0.335012,0.176999],[159.056381,-7.37906,1.702718,1.118709,0.609508,0.79278,0.350513,0.226998],[159.056381,-7.37906,2.524744,1.118709,0.609508,0.79278,0.350509,0.537027],[159.056381,-7.37906,3.296769,0.447484,0.609508,0.79278,0.350509,0.177],[160.019623,-8.119624,1.702718,1.118709,0.609508,0.79278,0.350509,0.227001],[160.019623,-8.119624,2.524744,1.118709,0.609508,0.79278,0.350513,0.537021],[160.612244,-8.575244,1.702718,1.342451,0.609508,0.79278,0.335012,0.226999],[160.612244,-8.575244,2.524744,1.118709,0.609508,0.79278,0.335012,0.537022],[160.612244,-8.575244,3.296769,0.447484,0.609508,0.79278,0.335012,0.176999],[161.204865,-9.030863,1.702718,1.118709,0.609508,0.79278,0.350513,0.226998],[161.204865,-9.030863,2.524744,1.118709,0.609508,0.79278,0.350509,0.537027],[161.204865,-9.030863,3.296769,0.223742,0.609508,0.79278,0.350509,0.177001],[162.122925,-9.736689,1.702718,1.566193,0.609508,0.79278,0.293512,0.227003],[162.122925,-9.736689,2.524744,1.789935,0.609508,0.79278,0.293512,0.537032],[162.122925,-9.736689,3.296769,0.447484,0.609508,0.79278,0.293512,0.177002],[162.637466,-10.132277,1.702718,1.342451,0.609508,0.79278,0.293512,0.227003],[162.637466,-10.132277,2.524744,2.013676,0.609508,0.79278,0.293512,0.537032],[162.637466,-10.132277,3.296769,0.447484,0.609508,0.79278,0.293512,0.177002],[164.342224,-11.385646,1.702718,0.894967,0.54928,0.835638,0.366254,0.226999],[164.342224,-11.385646,2.524744,1.342451,0.54928,0.835638,0.366254,0.537023],[164.342224,-11.385646,3.296769,0.671225,0.54928,0.835638,0.366254,0.176999],[164.993195,-11.813538,1.702718,1.118709,0.54928,0.835638,0.350752,0.227001],[164.993195,-11.813538,2.524744,1.566193,0.54928,0.835638,0.350752,0.537027],[164.993195,-11.813538,3.296769,0.894967,0.54928,0.835638,0.350752,0.177],[165.63121,-12.232917,1.702718,1.118709,0.54928,0.835638,0.35076,0.226996],[165.63121,-12.232917,2.524744,1.789935,0.54928,0.835638,0.35076,0.537015],[165.63121,-12.232917,3.296769,0.894967,0.54928,0.835638,0.35076,0.176997],[166.282181,-12.660809,1.702718,1.342451,0.54928,0.835638,0.366247,0.227004],[166.282181,-12.660809,2.524744,1.789935,0.54928,0.835638,0.366247,0.537034],[166.282181,-12.660809,3.296769,1.118709,0.54928,0.835638,0.366247,0.177003],[167.331467,-13.132973,1.702718,1.342451,0.258858,0.965915,0.357767,0.226998],[167.331467,-13.132973,2.524744,1.566193,0.258858,0.965915,0.357767,0.537021],[167.331467,-13.132973,3.296769,0.894967,0.258858,0.965915,0.357767,0.176998],[168.06752,-13.33023,1.702718,1.118709,0.258858,0.965915,0.342263,0.227],[168.06752,-13.33023,2.524744,1.342451,0.258858,0.965915,0.342263,0.537027],[168.06752,-13.33023,3.296769,0.671225,0.258858,0.965915,0.342263,0.177],[168.788589,-13.523474,1.702718,0.894967,0.258858,0.965915,0.342263,0.227001],[168.788589,-13.523474,2.524744,1.118709,0.258858,0.965915,0.34227,0.537015],[168.788589,-13.523474,3.296769,0.671225,0.258858,0.965915,0.342263,0.177],[169.509674,-13.716719,1.702718,1.118709,0.258858,0.965915,0.342263,0.227],[169.509674,-13.716719,2.524744,1.342451,0.258858,0.965915,0.342263,0.537027],[169.509674,-13.716719,3.296769,0.671225,0.258858,0.965915,0.342263,0.177],[170.245728,-13.913976,1.702718,1.342451,0.258858,0.965915,0.357759,0.227003],[170.245728,-13.913976,2.524744,1.118709,0.258858,0.965915,0.357759,0.537032],[170.245728,-13.913976,3.296769,0.447484,0.258858,0.965915,0.357759,0.177002],[171.437103,-14.092708,1.702718,0.671225,0.04184,0.999124,0.389957,0.227005],[171.437103,-14.092708,2.524744,0.894967,0.04184,0.999124,0.389957,0.537037],[171.437103,-14.092708,3.296769,0.447484,0.04184,0.999124,0.389957,0.177004],[172.262817,-14.127286,1.702718,1.118709,0.04184,0.999124,0.374465,0.227],[172.262817,-14.127286,2.524744,0.894967,0.04184,0.999124,0.374465,0.537026],[172.262817,-14.127286,3.296769,0.894967,0.04184,0.999124,0.374465,0.177],[173.088516,-14.161863,1.702718,0.894967,0.04184,0.999124,0.389965,0.227],[173.088516,-14.161863,2.524744,0.894967,0.04184,0.999124,0.389965,0.537026],[173.088516,-14.161863,3.296769,0.894967,0.04184,0.999124,0.389965,0.177],[174.381317,-14.216001,1.702718,1.342451,0.04184,0.999124,0.389957,0.227005],[174.381317,-14.216001,2.524744,1.566193,0.04184,0.999124,0.389957,0.537037],[174.381317,-14.216001,3.296769,1.118709,0.04184,0.999124,0.389957,0.177004],[175.207031,-14.250579,1.702718,0.894967,0.04184,0.999124,0.374465,0.227],[175.207031,-14.250579,2.524744,0.894967,0.04184,0.999124,0.374465,0.537026],[175.207031,-14.250579,3.296769,1.342451,0.04184,0.999124,0.374465,0.177],[176.03273,-14.285156,1.702718,1.342451,0.04184,0.999124,0.389965,0.227],[176.03273,-14.285156,2.524744,1.118709,0.04184,0.999124,0.389965,0.537026],[176.03273,-14.285156,3.296769,1.566193,0.04184,0.999124,0.389965,0.177],[177.136002,-14.145247,1.702718,2.013676,-0.314935,0.949113,0.308931,0.226998],[177.136002,-14.145247,2.524744,1.566193,-0.314935,0.949113,0.308938,0.537008],[177.136002,-14.145247,3.296769,1.566193,-0.314935,0.949113,0.308931,0.176999],[177.766556,-13.936017,1.702718,1.789935,-0.314935,0.949113,0.293424,0.227003],[177.766556,-13.936017,2.524744,1.566193,-0.314935,0.949113,0.293424,0.537034],[177.766556,-13.936017,3.296769,1.566193,-0.314935,0.949113,0.293432,0.176998],[178.382385,-13.731669,1.702718,2.013676,-0.314935,0.949113,0.293424,0.227003],[178.382385,-13.731669,2.524744,1.789935,-0.314935,0.949113,0.293424,0.537034],[178.382385,-13.731669,3.296769,2.013676,-0.314935,0.949113,0.293424,0.177003],[179.012939,-13.52244,1.702718,1.789935,-0.314935,0.949113,0.308938,0.226993],[179.012939,-13.52244,2.524744,1.789935,-0.314935,0.949113,0.308931,0.537022],[179.012939,-13.52244,3.296769,1.789935,-0.314935,0.949113,0.308938,0.176994],[180.087189,-13.165978,1.702718,1.789935,-0.314935,0.949113,0.308931,0.226998],[180.087189,-13.165978,2.524744,1.789935,-0.314935,0.949113,0.308938,0.537008],[180.087189,-13.165978,3.296769,1.789935,-0.314935,0.949113,0.308931,0.176999],[180.717743,-12.956749,1.702718,1.789935,-0.314935,0.949113,0.293424,0.227004],[180.717743,-12.956749,2.524744,1.789935,-0.314935,0.949113,0.293424,0.537034],[180.717743,-12.956749,3.296769,1.789935,-0.314935,0.949113,0.293431,0.176998],[181.333572,-12.752401,1.702718,1.789935,-0.314935,0.949113,0.293424,0.227004],[181.333572,-12.752401,2.524744,1.789935,-0.314935,0.949113,0.293424,0.537034],[181.333572,-12.752401,3.296769,1.789935,-0.314935,0.949113,0.293424,0.177003],[181.964127,-12.543172,1.702718,2.013676,-0.314935,0.949113,0.308938,0.226993],[181.964127,-12.543172,2.524744,1.789935,-0.314935,0.949113,0.308931,0.537022],[181.964127,-12.543172,3.296769,1.789935,-0.314935,0.949113,0.308938,0.176994],[182.949738,-12.081515,1.702718,2.013676,-0.524598,0.85135,0.325199,0.227002],[182.949738,-12.081515,2.524744,2.013676,-0.524598,0.85135,0.325199,0.537029],[182.949738,-12.081515,3.296769,2.013676,-0.524598,0.85135,0.325199,0.177001],[183.543045,-11.715921,1.702718,2.013676,-0.524598,0.85135,0.309703,0.226999],[183.543045,-11.715921,2.524744,2.013676,-0.524598,0.85135,0.309703,0.537023],[183.543045,-11.715921,3.296769,2.013676,-0.524598,0.85135,0.309703,0.176999],[184.136353,-11.350327,1.702718,2.013676,-0.524598,0.85135,0.325199,0.227002],[184.136353,-11.350327,2.524744,2.013676,-0.524598,0.85135,0.325199,0.53703],[184.136353,-11.350327,3.296769,2.013676,-0.524598,0.85135,0.325199,0.177001],[185.127655,-10.739484,1.702718,2.013676,-0.524598,0.85135,0.325199,0.227002],[185.127655,-10.739484,2.524744,2.013676,-0.524598,0.85135,0.325199,0.537029],[185.127655,-10.739484,3.296769,2.013676,-0.524598,0.85135,0.325199,0.177001],[185.720963,-10.373889,1.702718,2.013676,-0.524598,0.85135,0.309703,0.226999],[185.720963,-10.373889,2.524744,2.013676,-0.524598,0.85135,0.309703,0.537023],[186.31427,-10.008295,1.702718,2.013676,-0.524598,0.85135,0.325199,0.227002],[186.31427,-10.008295,2.524744,2.013676,-0.524598,0.85135,0.325199,0.53703],[186.31427,-10.008295,3.296769,2.013676,-0.524598,0.85135,0.325199,0.177001],[187.346024,-9.074233,1.702718,2.013676,-0.752941,0.658088,0.385664,0.227001],[187.346024,-9.074233,2.524744,2.013676,-0.752941,0.658088,0.385664,0.537027],[187.346024,-9.074233,3.296769,2.013676,-0.752941,0.658088,0.385664,0.177001],[187.884232,-8.458455,1.702718,2.013676,-0.752941,0.658088,0.370167,0.226999],[187.884232,-8.458455,2.524744,2.013676,-0.752941,0.658088,0.370167,0.537023],[187.884232,-8.458455,3.296769,2.013676,-0.752941,0.658088,0.370167,0.176999],[188.42244,-7.842678,1.702718,2.013676,-0.752941,0.658088,0.385672,0.226996],[188.42244,-7.842678,2.524744,2.013676,-0.752941,0.658088,0.385672,0.537016],[188.42244,-7.842678,3.296769,2.013676,-0.752941,0.658088,0.385672,0.176997],[189.597336,-6.49843,1.702718,2.013676,-0.752941,0.658088,0.38566,0.227003],[189.597336,-6.49843,2.524744,2.013676,-0.752941,0.658088,0.38566,0.537032],[189.597336,-6.49843,3.296769,2.013676,-0.752941,0.658088,0.38566,0.177002],[190.135544,-5.882652,1.702718,2.013676,-0.752941,0.658088,0.370167,0.226999],[190.135544,-5.882652,2.524744,2.013676,-0.752941,0.658088,0.370167,0.537023],[190.135544,-5.882652,3.296769,2.013676,-0.752941,0.658088,0.370167,0.176999],[190.673752,-5.266874,1.702718,2.013676,-0.752941,0.658088,0.385668,0.226998],[190.673752,-5.266874,2.524744,2.013676,-0.752941,0.658088,0.385668,0.537022],[190.673752,-5.266874,3.296769,2.013676,-0.752941,0.658088,0.385668,0.176999],[60.264336,-0.319379,2.40072,0.024493,-0.161884,0.98681,0.108667,0.556836],[60.509884,-0.279097,2.40072,0.024493,-0.161884,0.98681,0.098167,0.556838],[60.755436,-0.238815,2.40072,0.024493,-0.161884,0.98681,0.108666,0.556846],[143.237396,22.480402,24.05859,2.013676,0.881102,-0.472926,0.371997,0.733929],[152.233978,26.787216,13.4208,0.220434,-0.464345,-0.885655,0.552003,0.697116],[152.233978,26.787216,16.993521,0.220434,-0.464345,-0.885655,0.552003,0.697116],[152.233978,26.787216,20.56624,0.220434,-0.464345,-0.885655,0.552003,0.697116],[152.233978,26.787216,24.13896,0.220434,-0.464345,-0.885655,0.552003,0.697116],[148.983627,28.49136,15.48392,0.220434,-0.464345,-0.885655,0.552003,0.344878],[148.983627,28.49136,19.056641,0.220434,-0.464345,-0.885655,0.552003,0.344878],[148.983627,28.49136,23.18288,0.220434,-0.464345,-0.885655,0.552003,0.344878],[155.767517,24.853865,13.853074,2.013676,-0.471879,-0.881663,0.328503,0.234026],[155.080704,25.221458,13.853074,2.013676,-0.471879,-0.881663,0.328503,0.234026],[155.793945,24.903236,12.9161,2.013676,-0.471879,-0.881663,0.267496,0.561955],[155.107132,25.27083,12.9161,2.013676,-0.471879,-0.881663,0.267503,0.561939],[155.767517,24.853865,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234026],[155.080704,25.221458,17.42487,2.013676,-0.471879,-0.881663,0.328503,0.234026],[155.793945,24.903236,16.487894,2.013676,-0.471879,-0.881663,0.267496,0.561955],[155.107132,25.27083,16.487894,2.013676,-0.471879,-0.881663,0.267503,0.561939],[155.767517,24.853865,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[155.080704,25.221458,20.996664,2.013676,-0.471879,-0.881663,0.328503,0.234026],[155.793945,24.903236,20.059689,2.013676,-0.471879,-0.881663,0.267496,0.561955],[155.107132,25.27083,20.059689,2.013676,-0.471879,-0.881663,0.267503,0.561939],[140.850098,-5.797503,3.3505,1.342451,-0.424538,0.90541,0.662997,0.272501],[140.543396,-5.91922,2.4145,2.013676,-0.424538,0.90541,0.262642,0.476497],[141.137756,-5.713429,2.4145,1.566193,-0.424538,0.90541,0.295858,0.476503],[198.705948,21.34059,3.545225,0.146956,-0.879637,0.475645,0.792998,0.209185],[198.499802,21.001379,2.539225,0.146956,-0.879637,0.475645,0.350557,0.63482],[198.917206,21.634554,2.539225,0.146956,-0.879637,0.475645,0.387941,0.634813],[200.033005,23.794775,3.545225,0.220434,-0.879637,0.475645,0.793002,0.209184],[199.826859,23.455564,2.539225,0.220434,-0.879637,0.475645,0.350562,0.634811],[200.244263,24.088739,2.539225,0.220434,-0.879637,0.475645,0.387942,0.634811],[201.940323,27.322126,3.545225,0.220434,-0.879637,0.475645,0.793002,0.209184],[201.734177,26.982916,2.539225,0.220434,-0.879637,0.475645,0.350557,0.63482],[202.151581,27.616091,2.539225,0.220434,-0.879637,0.475645,0.387941,0.634813],[203.757278,30.682348,3.545225,0.220434,-0.879637,0.475645,0.793002,0.209184],[203.551132,30.343138,2.539225,0.220434,-0.879637,0.475645,0.350558,0.634818],[203.968536,30.976313,2.539225,0.220434,-0.879637,0.475645,0.387941,0.634813],[195.80986,37.301697,3.545225,0.171449,-0.473174,-0.880969,0.792995,0.209186],[196.149643,37.096493,2.539225,0.171449,-0.473174,-0.880969,0.350552,0.63483],[195.515305,37.512119,2.539225,0.171449,-0.473174,-0.880969,0.387943,0.63481],[199.756775,35.203369,3.503205,1.566193,-0.473174,-0.880969,0.588,0.246205],[194.321045,6.364204,3.545225,0.220434,-0.883365,0.468685,0.717999,0.209185],[194.135712,6.057563,2.539225,0.220434,-0.883365,0.468685,0.314259,0.634818],[194.512955,6.62776,2.539225,0.220434,-0.883365,0.468685,0.349241,0.634813],[196.087997,9.694481,3.545225,0.220434,-0.883365,0.468685,0.718002,0.209184],[195.902664,9.38784,2.539225,0.220434,-0.883365,0.468685,0.314259,0.634818],[196.279907,9.958036,2.539225,0.220434,-0.883365,0.468685,0.349241,0.634813],[197.859604,13.033607,3.545225,0.220434,-0.883365,0.468685,0.717999,0.209185],[197.674271,12.726967,2.539225,0.220434,-0.883365,0.468685,0.314259,0.634818],[198.051514,13.297163,2.539225,0.220434,-0.883365,0.468685,0.349241,0.634813],[199.612503,16.337379,3.545225,0.220434,-0.883365,0.468685,0.717999,0.209185],[199.42717,16.030737,2.539225,0.220434,-0.883365,0.468685,0.314259,0.634817],[199.804413,16.600935,2.539225,0.220434,-0.883365,0.468685,0.349242,0.634812],[194.164612,6.045896,6.276154,2.013676,-0.883365,0.468685,0.296497,0.706391],[194.496902,6.672202,6.276154,2.013676,-0.883365,0.468685,0.296497,0.706391],[195.931564,9.376173,6.276154,2.013676,-0.883365,0.468685,0.296502,0.706381],[196.263855,10.002479,6.276154,2.013676,-0.883365,0.468685,0.296501,0.706382],[197.703171,12.7153,6.276154,2.013676,-0.883365,0.468685,0.296498,0.70639],[198.035461,13.341605,6.276154,2.013676,-0.883365,0.468685,0.296498,0.70639],[199.45607,16.01907,6.276154,2.013676,-0.883365,0.468685,0.296497,0.706391],[199.788361,16.645376,6.276154,2.013676,-0.883365,0.468685,0.296501,0.706383],[194.164612,6.045896,9.541795,2.013676,-0.883365,0.468685,0.296497,0.706391],[194.496902,6.672202,9.541795,2.013676,-0.883365,0.468685,0.296497,0.706391],[195.931564,9.376173,9.541795,2.013676,-0.883365,0.468685,0.296502,0.706381],[196.263855,10.002479,9.541795,2.013676,-0.883365,0.468685,0.296501,0.706382],[197.703171,12.7153,9.541795,2.013676,-0.883365,0.468685,0.296498,0.70639],[198.035461,13.341605,9.541795,2.013676,-0.883365,0.468685,0.296498,0.70639],[199.45607,16.01907,9.541795,2.013676,-0.883365,0.468685,0.296497,0.706391],[199.788361,16.645376,9.541795,2.013676,-0.883365,0.468685,0.296501,0.706383],[194.164612,6.045896,12.807436,2.013676,-0.883365,0.468685,0.296497,0.706391],[194.496902,6.672202,12.807436,2.013676,-0.883365,0.468685,0.296497,0.706391],[195.931564,9.376173,12.807436,2.013676,-0.883365,0.468685,0.296502,0.706381],[196.263855,10.002479,12.807436,2.013676,-0.883365,0.468685,0.296501,0.706382],[197.703171,12.7153,12.807436,2.013676,-0.883365,0.468685,0.296498,0.70639],[198.035461,13.341605,12.807436,2.013676,-0.883365,0.468685,0.296498,0.70639],[199.45607,16.01907,12.807436,2.013676,-0.883365,0.468685,0.296497,0.706391],[199.788361,16.645376,12.807436,2.013676,-0.883365,0.468685,0.296501,0.706383],[194.164612,6.045896,16.073076,2.013676,-0.883365,0.468685,0.296497,0.706391],[194.496902,6.672202,16.073076,2.013676,-0.883365,0.468685,0.296497,0.706391],[195.931564,9.376173,16.073076,2.013676,-0.883365,0.468685,0.296502,0.706381],[196.263855,10.002479,16.073076,2.013676,-0.883365,0.468685,0.296501,0.706382],[197.703171,12.7153,16.073076,2.013676,-0.883365,0.468685,0.296498,0.70639],[198.035461,13.341605,16.073076,2.013676,-0.883365,0.468685,0.296498,0.70639],[199.45607,16.01907,16.073076,2.013676,-0.883365,0.468685,0.296497,0.706391],[199.788361,16.645376,16.073076,2.013676,-0.883365,0.468685,0.296501,0.706383],[192.506729,22.128336,12.807436,2.013676,-0.474333,-0.880345,0.516994,0.657392],[186.309814,23.420328,12.807436,1.566193,0.883468,-0.468492,0.296501,0.706382],[185.977661,22.793949,12.807436,1.566193,0.883468,-0.468492,0.296497,0.706391],[184.576401,20.151484,12.807436,1.566193,0.883468,-0.468492,0.296497,0.706391],[184.244247,19.525105,12.807436,1.566193,0.883468,-0.468492,0.296497,0.706391],[182.833618,16.864992,12.807436,1.342451,0.883468,-0.468492,0.296501,0.706382],[182.501465,16.238613,12.807436,1.342451,0.883468,-0.468492,0.296502,0.706381],[181.109543,13.613825,12.807436,1.342451,0.883468,-0.468492,0.296498,0.70639],[180.77739,12.987446,12.807436,1.342451,0.883468,-0.468492,0.296502,0.706381],[192.506729,22.128336,16.073076,2.013676,-0.474333,-0.880345,0.516994,0.657392],[186.309814,23.420328,16.073076,1.789935,0.883468,-0.468492,0.296501,0.706382],[185.977661,22.793949,16.073076,1.789935,0.883468,-0.468492,0.296497,0.706391],[184.576401,20.151484,16.073076,1.566193,0.883468,-0.468492,0.296497,0.706391],[184.244247,19.525105,16.073076,1.566193,0.883468,-0.468492,0.296497,0.706391],[182.833618,16.864992,16.073076,1.566193,0.883468,-0.468492,0.296501,0.706382],[182.501465,16.238613,16.073076,1.566193,0.883468,-0.468492,0.296502,0.706381],[181.109543,13.613825,16.073076,1.342451,0.883468,-0.468492,0.296498,0.70639],[180.77739,12.987446,16.073076,1.342451,0.883468,-0.468492,0.296502,0.706381],[148.947861,2.035,1.493,0.263414,-0.120209,0.992749,0.275496,0.409006],[170.541779,-3.028613,1.4275,0.263414,0.471301,0.881972,0.728006,0.474496],[179.366592,-4.739769,1.4275,0.263414,-0.634478,0.772941,0.523653,0.474499],[127.594933,-2.546446,2.074,0.447484,0.47132,0.881962,0.316338,0.955986],[128.304611,-2.925701,2.074,0.894967,0.47132,0.881962,0.31633,0.956009],[129.425583,-3.524749,3.5165,0.447484,0.47132,0.881962,0.806667,0.2905],[128.917801,-2.85698,2.074,0.223742,-0.856087,0.516832,0.316331,0.956006],[130.262924,-3.575816,2.074,0.223742,0.905421,-0.424516,0.316331,0.956008],[130.54657,-4.123796,2.074,0.894967,0.47132,0.881962,0.316334,0.955997],[131.256256,-4.503051,2.074,0.447484,0.47132,0.881962,0.316338,0.955986],[61.813335,-13.333272,2.897854,0.671225,-0.98681,-0.161884,0.115001,0.504143],[61.804672,-13.249572,6.256,0.671225,-0.98681,-0.161884,0.306,0.47],[61.680992,-12.495649,6.256,0.671225,-0.98681,-0.161884,0.306,0.47],[-110.637688,-91.156693,1.77,1.34515,-0.884092,0.467313,0.417,1.0],[-109.378746,-88.774948,1.77,1.34515,-0.884092,0.467313,0.417002,0.999996],[-110.696144,-90.495148,1.196,0.672575,-0.548439,-0.836191,0.352001,0.381999],[-110.696144,-90.495148,2.228,0.448383,-0.548439,-0.836191,0.352001,0.445998],[-110.628807,-91.139893,3.3475,0.896767,-0.884092,0.467313,0.425999,0.509502],[-110.008217,-89.96582,3.3475,0.896767,-0.884092,0.467313,0.826002,0.509499],[-109.387627,-88.791748,3.3475,0.896767,-0.884092,0.467313,0.426004,0.509495],[-119.021179,-84.943649,1.850205,1.455683,0.884092,-0.467313,0.171745,0.587853],[-119.370857,-85.690788,1.850205,1.455683,0.884092,-0.467313,0.604197,0.587851],[-118.974136,-84.940239,2.838205,1.663637,0.884092,-0.467313,0.194746,0.261156],[-119.382538,-85.712891,2.838205,1.663637,0.884092,-0.467313,0.627199,0.261155],[-160.163757,-114.229904,3.573,1.566193,-0.467312,-0.884092,0.872005,0.219999],[-172.141342,-120.182594,5.759501,2.053912,0.467313,0.884092,0.578505,0.391496],[-172.141342,-120.182594,10.2995,2.310651,0.467313,0.884092,0.578505,0.391496],[-172.141342,-120.182594,14.839499,2.310651,0.467313,0.884092,0.578505,0.391496],[-160.389374,-117.031059,2.322,0.223742,-0.273287,-0.961932,0.130001,0.415997],[-120.622063,-146.97348,6.984,0.223742,-0.467313,-0.884092,0.305,0.131],[-114.530663,-150.193253,6.984,0.223742,-0.467313,-0.884092,0.304996,0.131001],[-112.400009,-151.319489,6.984,0.223742,-0.467313,-0.884092,0.305,0.131],[-106.308617,-154.539261,6.984,0.223742,-0.467313,-0.884092,0.304996,0.131001],[-105.366997,-95.199333,11.085846,1.871592,-0.467312,-0.884092,0.171747,0.587847],[-106.114136,-94.849655,11.085846,1.871592,-0.467312,-0.884092,0.604197,0.587851],[-105.363586,-95.246376,12.073846,1.871592,-0.467312,-0.884092,0.194748,0.261153],[-106.136238,-94.837975,12.073846,1.871592,-0.467312,-0.884092,0.627195,0.261156],[-108.840569,-93.363274,11.085846,1.871592,-0.467312,-0.884092,0.171751,0.587834],[-109.587708,-93.013596,11.085846,1.871592,-0.467312,-0.884092,0.6042,0.587847],[-108.837158,-93.410316,12.073846,1.871592,-0.467312,-0.884092,0.19475,0.261151],[-109.60981,-93.001915,12.073846,1.871592,-0.467312,-0.884092,0.627199,0.261155],[-112.314156,-91.527214,11.085846,1.871592,-0.467312,-0.884092,0.171745,0.587853],[-113.061295,-91.177536,11.085846,1.871592,-0.467312,-0.884092,0.6042,0.587847],[-112.310745,-91.574257,12.073846,1.871592,-0.467312,-0.884092,0.19475,0.261151],[-113.083397,-91.165855,12.073846,1.871592,-0.467312,-0.884092,0.627199,0.261155],[-120.717995,-88.153809,11.085846,1.871592,0.884092,-0.467313,0.171749,0.58784],[-121.067673,-88.900948,11.085846,1.871592,0.884092,-0.467313,0.6042,0.587847],[-120.670952,-88.150398,12.073846,1.871592,0.884092,-0.467313,0.19475,0.261151],[-121.079353,-88.92305,12.073846,1.871592,0.884092,-0.467313,0.627199,0.261155],[-120.717995,-88.153809,6.493538,1.871592,0.884092,-0.467313,0.171749,0.58784],[-121.067673,-88.900948,6.493538,1.871592,0.884092,-0.467313,0.6042,0.587847],[-120.670952,-88.150398,7.481538,1.871592,0.884092,-0.467313,0.19475,0.261151],[-121.079353,-88.92305,7.481538,1.871592,0.884092,-0.467313,0.627199,0.261155],[-120.717995,-88.153809,1.850205,1.455683,0.884092,-0.467313,0.171749,0.58784],[-121.067673,-88.900948,1.850205,1.455683,0.884092,-0.467313,0.6042,0.587847],[-120.670952,-88.150398,2.838205,1.663637,0.884092,-0.467313,0.19475,0.261151],[-121.079353,-88.92305,2.838205,1.663637,0.884092,-0.467313,0.627199,0.261155],[-122.267929,-91.086052,11.085846,1.663637,0.884092,-0.467313,0.171745,0.587853],[-122.617607,-91.833191,11.085846,1.663637,0.884092,-0.467313,0.604197,0.587851],[-122.220886,-91.082642,12.073846,1.663637,0.884092,-0.467313,0.194746,0.261156],[-122.629288,-91.855293,12.073846,1.663637,0.884092,-0.467313,0.627199,0.261155],[-122.267929,-91.086052,6.493538,1.455683,0.884092,-0.467313,0.171745,0.587853],[-122.617607,-91.833191,6.493538,1.455683,0.884092,-0.467313,0.604197,0.587851],[-122.220886,-91.082642,7.481538,1.455683,0.884092,-0.467313,0.194746,0.261156],[-122.629288,-91.855293,7.481538,1.455683,0.884092,-0.467313,0.627199,0.261155],[-122.267929,-91.086052,1.850205,1.039773,0.884092,-0.467313,0.171745,0.587853],[-122.617607,-91.833191,1.850205,1.039773,0.884092,-0.467313,0.604197,0.587851],[-122.220886,-91.082642,2.838205,1.039773,0.884092,-0.467313,0.194746,0.261156],[-122.629288,-91.855293,2.838205,1.039773,0.884092,-0.467313,0.627199,0.261155],[-118.819878,-127.636322,1.952257,0.415909,0.467313,0.884092,0.171747,0.587847],[-118.072739,-127.986,1.952257,0.415909,0.467313,0.884092,0.604197,0.587851],[-118.823288,-127.589279,2.940257,0.415909,0.467313,0.884092,0.194748,0.261153],[-118.050636,-127.997688,2.940257,0.415909,0.467313,0.884092,0.627199,0.261155],[-105.366997,-95.199333,2.003282,1.039773,-0.467312,-0.884092,0.171747,0.587847],[-106.114136,-94.849655,2.003282,1.039773,-0.467312,-0.884092,0.604197,0.587851],[-105.363586,-95.246376,2.991282,1.039773,-0.467312,-0.884092,0.194748,0.261153],[-106.136238,-94.837975,2.991282,1.039773,-0.467312,-0.884092,0.627195,0.261156],[-108.840569,-93.363274,2.003282,0.831819,-0.467312,-0.884092,0.171751,0.587834],[-109.587708,-93.013596,2.003282,0.831819,-0.467312,-0.884092,0.6042,0.587847],[-108.837158,-93.410316,2.991282,1.039773,-0.467312,-0.884092,0.19475,0.261151],[-109.60981,-93.001915,2.991282,0.831819,-0.467312,-0.884092,0.627199,0.261155],[-105.366997,-95.199333,6.748667,1.455683,-0.467312,-0.884092,0.171747,0.587847],[-106.114136,-94.849655,6.748667,1.455683,-0.467312,-0.884092,0.604197,0.587851],[-105.363586,-95.246376,7.736667,1.455683,-0.467312,-0.884092,0.194748,0.261153],[-106.136238,-94.837975,7.736667,1.455683,-0.467312,-0.884092,0.627195,0.261156],[-108.840569,-93.363274,6.748667,1.455683,-0.467312,-0.884092,0.171751,0.587834],[-109.587708,-93.013596,6.748667,1.455683,-0.467312,-0.884092,0.6042,0.587847],[-108.837158,-93.410316,7.736667,1.455683,-0.467312,-0.884092,0.19475,0.261151],[-109.60981,-93.001915,7.736667,1.455683,-0.467312,-0.884092,0.627199,0.261155],[-112.314156,-91.527214,6.748667,1.455683,-0.467312,-0.884092,0.171745,0.587853],[-113.061295,-91.177536,6.748667,1.455683,-0.467312,-0.884092,0.6042,0.587847],[-112.310745,-91.574257,7.736667,1.455683,-0.467312,-0.884092,0.19475,0.261151],[-113.083397,-91.165855,7.736667,1.455683,-0.467312,-0.884092,0.627199,0.261155],[-134.223816,-113.704956,2.003282,0.831819,0.884092,-0.467313,0.171745,0.587853],[-134.573486,-114.452095,2.003282,0.623864,0.884092,-0.467313,0.604197,0.587851],[-134.176758,-113.701546,2.991282,0.831819,0.884092,-0.467313,0.194748,0.261153],[-134.585175,-114.474197,2.991282,1.455683,0.884092,-0.467313,0.627199,0.261155],[-134.223816,-113.704956,6.59559,1.039773,0.884092,-0.467313,0.171745,0.587853],[-134.573486,-114.452095,6.59559,1.039773,0.884092,-0.467313,0.604197,0.587851],[-134.176758,-113.701546,7.58359,1.039773,0.884092,-0.467313,0.194748,0.261153],[-134.585175,-114.474197,7.58359,1.455683,0.884092,-0.467313,0.627199,0.261155],[-134.223816,-113.704956,11.136872,1.455683,0.884092,-0.467313,0.171745,0.587853],[-134.573486,-114.452095,11.136872,1.247728,0.884092,-0.467313,0.604197,0.587851],[-134.176758,-113.701546,12.124872,1.455683,0.884092,-0.467313,0.194748,0.261153],[-134.585175,-114.474197,12.124872,1.663637,0.884092,-0.467313,0.627199,0.261155],[-134.223816,-113.704956,15.627128,1.663637,0.884092,-0.467313,0.171745,0.587853],[-134.573486,-114.452095,15.627128,1.663637,0.884092,-0.467313,0.604197,0.587851],[-134.176758,-113.701546,16.615128,1.871592,0.884092,-0.467313,0.194748,0.261153],[-134.585175,-114.474197,16.615128,1.663637,0.884092,-0.467313,0.627199,0.261155],[-135.65451,-116.411644,2.003282,1.247728,0.884092,-0.467313,0.171747,0.587847],[-136.004181,-117.158783,2.003282,1.247728,0.884092,-0.467313,0.6042,0.587847],[-135.607452,-116.408234,2.991282,1.247728,0.884092,-0.467313,0.194754,0.261146],[-136.015869,-117.180885,2.991282,1.247728,0.884092,-0.467313,0.627199,0.261155],[-135.65451,-116.411644,6.59559,1.455683,0.884092,-0.467313,0.171747,0.587847],[-136.004181,-117.158783,6.59559,1.247728,0.884092,-0.467313,0.6042,0.587847],[-135.607452,-116.408234,7.58359,1.455683,0.884092,-0.467313,0.194754,0.261146],[-136.015869,-117.180885,7.58359,1.455683,0.884092,-0.467313,0.627199,0.261155],[-135.65451,-116.411644,11.136872,1.455683,0.884092,-0.467313,0.171747,0.587847],[-136.004181,-117.158783,11.136872,1.455683,0.884092,-0.467313,0.6042,0.587847],[-135.607452,-116.408234,12.124872,1.455683,0.884092,-0.467313,0.194754,0.261146],[-136.015869,-117.180885,12.124872,1.455683,0.884092,-0.467313,0.627199,0.261155],[-135.65451,-116.411644,15.627128,1.663637,0.884092,-0.467313,0.171747,0.587847],[-136.004181,-117.158783,15.627128,1.663637,0.884092,-0.467313,0.6042,0.587847],[-135.607452,-116.408234,16.615128,1.663637,0.884092,-0.467313,0.194754,0.261146],[-136.015869,-117.180885,16.615128,1.663637,0.884092,-0.467313,0.627199,0.261155],[-137.085205,-119.118324,2.003282,1.247728,0.884092,-0.467313,0.171745,0.587853],[-137.434875,-119.865463,2.003282,1.247728,0.884092,-0.467313,0.604198,0.587849],[-137.038147,-119.114914,2.991282,1.247728,0.884092,-0.467313,0.194748,0.261153],[-137.446564,-119.887566,2.991282,1.247728,0.884092,-0.467313,0.627197,0.261156],[-137.085205,-119.118324,6.59559,1.247728,0.884092,-0.467313,0.171745,0.587853],[-137.434875,-119.865463,6.59559,1.247728,0.884092,-0.467313,0.604198,0.587849],[-137.038147,-119.114914,7.58359,1.247728,0.884092,-0.467313,0.194748,0.261153],[-137.446564,-119.887566,7.58359,1.247728,0.884092,-0.467313,0.627197,0.261156],[-137.085205,-119.118324,11.136872,1.455683,0.884092,-0.467313,0.171745,0.587853],[-137.434875,-119.865463,11.136872,1.247728,0.884092,-0.467313,0.604198,0.587849],[-137.038147,-119.114914,12.124872,1.455683,0.884092,-0.467313,0.194748,0.261153],[-137.446564,-119.887566,12.124872,1.455683,0.884092,-0.467313,0.627197,0.261156],[-137.085205,-119.118324,15.627128,1.663637,0.884092,-0.467313,0.171745,0.587853],[-137.434875,-119.865463,15.627128,1.455683,0.884092,-0.467313,0.604198,0.587849],[-137.038147,-119.114914,16.615128,1.663637,0.884092,-0.467313,0.194748,0.261153],[-137.446564,-119.887566,16.615128,1.663637,0.884092,-0.467313,0.627197,0.261156],[-138.5159,-121.825005,2.003282,1.247728,0.884092,-0.467313,0.171745,0.587853],[-138.86557,-122.572144,2.003282,1.247728,0.884092,-0.467313,0.604198,0.587849],[-138.468842,-121.821594,2.991282,1.247728,0.884092,-0.467313,0.194752,0.261148],[-138.877258,-122.594246,2.991282,1.247728,0.884092,-0.467313,0.627197,0.261156],[-138.5159,-121.825005,6.59559,1.247728,0.884092,-0.467313,0.171745,0.587853],[-138.86557,-122.572144,6.59559,1.247728,0.884092,-0.467313,0.604198,0.587849],[-138.468842,-121.821594,7.58359,1.247728,0.884092,-0.467313,0.194752,0.261148],[-138.877258,-122.594246,7.58359,1.247728,0.884092,-0.467313,0.627197,0.261156],[-138.5159,-121.825005,11.136872,1.247728,0.884092,-0.467313,0.171745,0.587853],[-138.86557,-122.572144,11.136872,1.247728,0.884092,-0.467313,0.604198,0.587849],[-138.468842,-121.821594,12.124872,1.247728,0.884092,-0.467313,0.194752,0.261148],[-138.877258,-122.594246,12.124872,1.247728,0.884092,-0.467313,0.627197,0.261156],[-138.5159,-121.825005,15.627128,1.455683,0.884092,-0.467313,0.171745,0.587853],[-138.86557,-122.572144,15.627128,1.247728,0.884092,-0.467313,0.604198,0.587849],[-138.468842,-121.821594,16.615128,1.455683,0.884092,-0.467313,0.194752,0.261148],[-138.877258,-122.594246,16.615128,1.455683,0.884092,-0.467313,0.627197,0.261156],[-125.46888,-110.982651,16.416025,1.247728,0.884092,-0.467313,1.152132,1.279688],[-122.834015,-105.997841,16.416025,1.871592,0.884092,-0.467313,3.52482,1.279693],[-120.127617,-100.877701,16.416025,1.247728,0.884092,-0.467313,1.152128,1.279693],[-130.347473,-134.588104,16.567501,1.455683,-0.884092,0.467313,2.827002,1.0495],[-126.795898,-127.869003,16.567501,1.663637,-0.884092,0.467313,2.826996,1.049502],[-122.667191,-120.058044,16.567501,1.871592,-0.884092,0.467313,3.982,1.0495],[-146.318512,-121.554993,7.94577,1.039773,-0.467312,-0.884092,3.881994,1.279694],[-146.318512,-121.554993,12.691154,1.455683,-0.467312,-0.884092,3.881994,1.279694],[-146.318512,-121.554993,17.436539,1.455683,-0.467312,-0.884092,3.881994,1.279694],[-154.258118,-117.358292,7.94577,1.663637,-0.467312,-0.884092,3.882004,1.279691],[-154.258118,-117.358292,12.691154,1.663637,-0.467312,-0.884092,3.882004,1.279691],[-154.258118,-117.358292,17.436539,1.871592,-0.467312,-0.884092,3.882004,1.279691],[-163.543427,-124.833595,7.94577,1.871592,0.467313,0.884092,4.213673,1.279691],[-163.543427,-124.833595,12.691154,1.871592,0.467313,0.884092,4.213673,1.27969],[-163.543427,-124.833595,17.436539,1.871592,0.467313,0.884092,4.213665,1.279692],[-155.220383,-129.232986,7.94577,1.871592,0.467313,0.884092,3.984056,1.279691],[-155.220383,-129.232986,12.691154,1.871592,0.467313,0.884092,3.984056,1.279691],[-155.220383,-129.232986,17.436539,1.871592,0.467313,0.884092,3.984056,1.27969],[-145.363556,-134.4431,7.94577,1.247728,0.467313,0.884092,4.468798,1.279692],[-145.363556,-134.4431,12.691154,1.455683,0.467313,0.884092,4.468798,1.279691],[-145.363556,-134.4431,17.436539,1.663637,0.467313,0.884092,4.468798,1.279691],[-164.712357,-111.968132,7.945769,1.663637,-0.467312,-0.884092,1.101101,1.075591],[-164.712357,-111.968132,12.436026,1.663637,-0.467312,-0.884092,1.101101,1.075591],[-164.712357,-111.968132,16.82423,1.663637,-0.467312,-0.884092,1.101101,1.075591],[-174.229172,-116.943489,10.068999,1.455683,0.884092,-0.467313,1.924,9.273006],[-105.096138,-151.921432,2.766667,1.455683,-0.467312,-0.884092,1.152126,1.101104],[-109.111069,-149.799225,2.766667,1.455683,-0.467312,-0.884092,1.152122,1.101108],[-113.125961,-147.677032,2.766667,1.455683,-0.467312,-0.884092,1.15213,1.101101],[-117.140884,-145.55484,2.766667,1.455683,-0.467312,-0.884092,1.152126,1.101104],[-121.155792,-143.432632,2.766667,0.831819,-0.467312,-0.884092,1.152126,1.101104],[-125.170708,-141.31044,2.766667,0.831819,-0.467312,-0.884092,1.15213,1.101101],[-100.880898,-154.071487,3.573,1.789935,-0.467312,-0.884092,0.872002,0.22],[-127.04155,-137.678665,2.766667,1.247728,-0.884092,0.467313,1.152128,1.101103],[-125.563164,-134.88176,2.766667,1.247728,-0.884092,0.467313,1.152128,1.101103],[-123.488655,-130.957077,2.766667,0.623864,-0.884092,0.467313,1.152128,1.101103],[-122.105652,-128.340607,2.766667,0.831819,-0.884092,0.467313,1.152128,1.101103],[-126.270493,-136.354767,7.461026,1.247728,-0.884092,0.467313,2.887005,1.254177],[-126.270493,-136.354767,12.002308,1.247728,-0.884092,0.467313,2.887005,1.254177],[-122.956055,-130.08429,7.461026,0.831819,-0.884092,0.467313,3.040077,1.254179],[-122.956055,-130.08429,12.002308,1.039773,-0.884092,0.467313,3.040077,1.254179],[-141.725571,-144.800705,7.486538,1.871592,0.467313,0.884092,0.922508,1.075595],[-141.725571,-144.800705,12.027821,1.871592,0.467313,0.884092,0.922508,1.075595],[-141.725571,-144.800705,16.569103,1.871592,0.467313,0.884092,0.922508,1.075595],[-96.493629,-156.353165,9.2865,2.013676,-0.467312,-0.884092,1.796993,8.490528],[-102.075836,-160.8452,14.84,0.256739,0.884092,-0.467312,0.245001,0.394999],[-102.866722,-157.146957,1.625357,0.513478,-0.955588,-0.294706,0.410809,0.395001],[-100.046867,-162.833862,3.49,0.256739,0.467313,0.884092,0.481621,0.395004],[-102.583389,-157.957062,6.651786,0.256739,0.955587,0.294709,0.41081,0.394999],[-99.649986,-155.244904,14.84,0.256739,0.884092,-0.467312,0.263197,0.395009],[-103.452187,-154.666901,2.2295,0.447484,-0.467313,-0.884092,0.115002,0.409494],[-132.853012,-108.508392,1.487583,0.292444,0.467313,0.884092,0.7565,0.919583],[-132.853012,-108.508392,3.54125,0.292444,0.467313,0.884092,0.7565,1.048083],[-132.853012,-108.508392,5.905416,0.292444,0.467313,0.884092,0.7565,1.048083],[-132.853012,-108.508392,8.087584,0.292444,0.467313,0.884092,0.7565,1.048083],[-132.853012,-108.508392,10.45175,0.584889,0.467313,0.884092,0.7565,1.048083],[-132.853012,-108.508392,12.644417,0.584889,0.467313,0.884092,0.7565,1.058583],[-134.270203,-107.759293,1.487583,0.292444,0.467313,0.884092,0.760506,0.919577],[-134.270203,-107.759293,3.54125,0.292444,0.467313,0.884092,0.760504,1.048078],[-134.270203,-107.759293,5.905416,0.292444,0.467313,0.884092,0.760504,1.048078],[-134.270203,-107.759293,8.087584,0.292444,0.467313,0.884092,0.760504,1.048078],[-134.270203,-107.759293,10.45175,0.584889,0.467313,0.884092,0.760504,1.048078],[-134.270203,-107.759293,12.644417,0.584889,0.467313,0.884092,0.760504,1.058578],[-135.797043,-106.95224,1.487583,0.292444,0.467313,0.884092,0.760506,0.919574],[-135.797043,-106.95224,3.54125,0.292444,0.467313,0.884092,0.760506,1.048073],[-135.797043,-106.95224,5.905416,0.292444,0.467313,0.884092,0.760506,1.048073],[-135.797043,-106.95224,8.087584,0.292444,0.467313,0.884092,0.760506,1.048073],[-135.797043,-106.95224,10.45175,0.584889,0.467313,0.884092,0.760506,1.048073],[-135.797043,-106.95224,12.644417,0.584889,0.467313,0.884092,0.760504,1.058575],[-137.214233,-106.20314,1.487583,0.292444,0.467313,0.884092,0.7565,0.919583],[-137.214233,-106.20314,3.54125,0.292444,0.467313,0.884092,0.7565,1.048083],[-137.214233,-106.20314,5.905416,0.292444,0.467313,0.884092,0.7565,1.048083],[-137.214233,-106.20314,8.087584,0.292444,0.467313,0.884092,0.7565,1.048083],[-137.214233,-106.20314,10.45175,0.438667,0.467313,0.884092,0.7565,1.048083],[-137.214233,-106.20314,12.644417,0.731111,0.467313,0.884092,0.7565,1.058583],[-137.542068,-104.988396,1.487583,1.023556,0.884092,-0.467312,0.819752,0.919581],[-137.542068,-104.988396,3.54125,1.023556,0.884092,-0.467312,0.819752,1.048081],[-137.542068,-104.988396,5.905416,1.023556,0.884092,-0.467312,0.819752,1.048081],[-137.542068,-104.988396,8.087584,1.023556,0.884092,-0.467312,0.819752,1.048081],[-137.542068,-104.988396,10.45175,1.169778,0.884092,-0.467312,0.819752,1.048081],[-137.542068,-104.988396,12.644417,1.169778,0.884092,-0.467312,0.819752,1.058581],[-136.733856,-103.459358,1.487583,1.169778,0.884092,-0.467312,0.823746,0.919588],[-136.733856,-103.459358,3.54125,1.169778,0.884092,-0.467312,0.823751,1.048082],[-136.733856,-103.459358,5.905416,1.316,0.884092,-0.467312,0.823751,1.048082],[-136.733856,-103.459358,8.087584,1.316,0.884092,-0.467312,0.823751,1.048082],[-136.733856,-103.459358,10.45175,1.316,0.884092,-0.467312,0.823751,1.048082],[-136.733856,-103.459358,12.644417,1.316,0.884092,-0.467312,0.823751,1.058581],[-135.867691,-101.820694,1.487583,1.023556,0.884092,-0.467312,0.823751,0.919582],[-135.867691,-101.820694,3.54125,1.169778,0.884092,-0.467312,0.823751,1.048081],[-135.867691,-101.820694,5.905416,1.316,0.884092,-0.467312,0.823751,1.048081],[-135.867691,-101.820694,8.087584,1.316,0.884092,-0.467312,0.823751,1.048081],[-135.867691,-101.820694,10.45175,1.316,0.884092,-0.467312,0.823751,1.048081],[-135.867691,-101.820694,12.644417,1.316,0.884092,-0.467312,0.823751,1.058581],[-135.057602,-100.288124,1.487583,1.023556,0.884092,-0.467312,0.823751,0.919582],[-135.057602,-100.288124,3.54125,1.169778,0.884092,-0.467312,0.823751,1.048081],[-135.057602,-100.288124,5.905416,1.169778,0.884092,-0.467312,0.823751,1.048081],[-135.057602,-100.288124,8.087584,1.316,0.884092,-0.467312,0.823751,1.048081],[-135.057602,-100.288124,10.45175,1.316,0.884092,-0.467312,0.823751,1.048081],[-135.057602,-100.288124,12.644417,1.316,0.884092,-0.467312,0.823751,1.058581],[-134.191437,-98.64946,1.487583,1.023556,0.884092,-0.467312,0.823748,0.919586],[-134.191437,-98.64946,3.54125,1.169778,0.884092,-0.467312,0.823748,1.048086],[-134.191437,-98.64946,5.905416,1.169778,0.884092,-0.467312,0.823748,1.048086],[-134.191437,-98.64946,8.087584,1.316,0.884092,-0.467312,0.823748,1.048086],[-134.191437,-98.64946,10.45175,1.316,0.884092,-0.467312,0.823748,1.048086],[-134.191437,-98.64946,12.644417,1.316,0.884092,-0.467312,0.823748,1.058586],[-133.381348,-97.116882,1.487583,1.023556,0.884092,-0.467312,0.823751,0.919582],[-133.381348,-97.116882,3.54125,1.169778,0.884092,-0.467312,0.823751,1.048081],[-133.381348,-97.116882,5.905416,1.169778,0.884092,-0.467312,0.823751,1.048081],[-133.381348,-97.116882,8.087584,1.316,0.884092,-0.467312,0.823751,1.048081],[-133.381348,-97.116882,10.45175,1.316,0.884092,-0.467312,0.823751,1.048081],[-133.381348,-97.116882,12.644417,1.316,0.884092,-0.467312,0.823751,1.058581],[-132.515182,-95.478218,1.487583,1.023556,0.884092,-0.467312,0.823751,0.919582],[-132.515182,-95.478218,3.54125,1.023556,0.884092,-0.467312,0.823751,1.048081],[-132.515182,-95.478218,5.905416,1.316,0.884092,-0.467312,0.823751,1.048081],[-132.515182,-95.478218,8.087584,1.316,0.884092,-0.467312,0.823751,1.048081],[-132.515182,-95.478218,10.45175,1.316,0.884092,-0.467312,0.823751,1.048081],[-132.515182,-95.478218,12.644417,1.316,0.884092,-0.467312,0.823751,1.058581],[-131.70697,-93.949181,1.487583,1.023556,0.884091,-0.467314,0.81975,0.919583],[-131.70697,-93.949181,3.54125,1.023556,0.884091,-0.467314,0.81975,1.048083],[-131.70697,-93.949181,5.905416,1.316,0.884091,-0.467314,0.81975,1.048083],[-131.70697,-93.949181,8.087584,1.316,0.884091,-0.467314,0.81975,1.048083],[-131.70697,-93.949181,10.45175,1.316,0.884091,-0.467314,0.81975,1.048083],[-131.70697,-93.949181,12.644417,1.316,0.884091,-0.467314,0.81975,1.058583],[-130.51857,-93.535873,1.487583,0.731111,-0.467312,-0.884092,0.756498,0.919585],[-130.51857,-93.535873,3.54125,0.731111,-0.467312,-0.884092,0.756498,1.048086],[-130.51857,-93.535873,5.905416,0.877333,-0.467312,-0.884092,0.756498,1.048086],[-130.51857,-93.535873,8.087584,1.023556,-0.467312,-0.884092,0.756498,1.048086],[-130.51857,-93.535873,10.45175,1.023556,-0.467312,-0.884092,0.756498,1.048086],[-130.51857,-93.535873,12.644417,1.169778,-0.467312,-0.884092,0.756498,1.058586],[-129.101379,-94.284973,1.487583,0.584889,-0.467312,-0.884092,0.760504,0.919576],[-129.101379,-94.284973,3.54125,0.584889,-0.467312,-0.884092,0.760504,1.048075],[-129.101379,-94.284973,5.905416,0.877333,-0.467312,-0.884092,0.760504,1.048075],[-129.101379,-94.284973,8.087584,0.877333,-0.467312,-0.884092,0.760504,1.048075],[-129.101379,-94.284973,10.45175,0.877333,-0.467312,-0.884092,0.760504,1.048075],[-129.101379,-94.284973,12.644417,0.877333,-0.467312,-0.884092,0.760506,1.058573],[-127.574554,-95.092018,1.487583,0.584889,-0.467313,-0.884092,0.760502,0.919581],[-127.574554,-95.092018,3.54125,0.584889,-0.467313,-0.884092,0.760504,1.048078],[-127.574554,-95.092018,5.905416,0.877333,-0.467313,-0.884092,0.760504,1.048078],[-127.574554,-95.092018,8.087584,0.877333,-0.467313,-0.884092,0.760504,1.048078],[-127.574554,-95.092018,10.45175,0.877333,-0.467313,-0.884092,0.760504,1.048078],[-127.574554,-95.092018,12.644417,0.877333,-0.467313,-0.884092,0.760504,1.058578],[-126.157356,-95.841125,1.487583,0.584889,-0.467312,-0.884092,0.756498,0.919585],[-126.157356,-95.841125,3.54125,0.584889,-0.467312,-0.884092,0.756498,1.048086],[-126.157356,-95.841125,5.905416,0.877333,-0.467312,-0.884092,0.756498,1.048086],[-126.157356,-95.841125,8.087584,0.877333,-0.467312,-0.884092,0.756498,1.048086],[-126.157356,-95.841125,10.45175,0.877333,-0.467312,-0.884092,0.756498,1.048086],[-126.157356,-95.841125,12.644417,0.877333,-0.467312,-0.884092,0.756498,1.058586],[-133.138489,-110.926239,1.3055,0.584889,0.884092,-0.467312,0.694,1.034499],[-133.138489,-110.926239,4.1505,0.584889,0.884092,-0.467312,0.694,0.332499],[-133.138489,-110.926239,6.088,0.584889,0.884092,-0.467312,0.694,0.789999],[-133.138489,-110.926239,8.6905,0.584889,0.884092,-0.467312,0.694,0.3325],[-133.138489,-110.926239,10.628,0.877333,0.884092,-0.467312,0.694,0.789999],[-133.138489,-110.926239,13.230499,1.023556,0.884092,-0.467312,0.694,0.3325],[-132.453873,-109.631042,1.3055,0.584889,0.884092,-0.467312,0.685001,1.034498],[-132.453873,-109.631042,4.1505,0.584889,0.884092,-0.467312,0.685001,0.332499],[-132.453873,-109.631042,6.088,0.584889,0.884092,-0.467312,0.685001,0.789998],[-132.453873,-109.631042,8.6905,0.584889,0.884092,-0.467312,0.685001,0.332499],[-132.453873,-109.631042,10.628,0.731111,0.884092,-0.467312,0.685001,0.789998],[-132.453873,-109.631042,13.230499,0.877333,0.884092,-0.467312,0.685001,0.332499],[-125.008408,-95.545242,1.3055,0.731111,0.884092,-0.467312,0.677498,1.034504],[-125.008408,-95.545242,4.1505,0.731111,0.884092,-0.467312,0.677502,0.332499],[-125.008408,-95.545242,6.088,0.877333,0.884092,-0.467312,0.677498,0.790003],[-125.008408,-95.545242,8.6905,0.877333,0.884092,-0.467312,0.677498,0.332501],[-125.008408,-95.545242,10.628,0.877333,0.884092,-0.467312,0.677498,0.790003],[-125.008408,-95.545242,13.230499,1.023556,0.884092,-0.467312,0.677498,0.332501],[-124.330803,-94.263313,1.3055,0.731111,0.884092,-0.467314,0.686502,1.034496],[-124.330803,-94.263313,4.1505,0.731111,0.884092,-0.467314,0.686502,0.332499],[-124.330803,-94.263313,6.088,0.731111,0.884092,-0.467314,0.686502,0.789997],[-124.330803,-94.263313,8.6905,0.877333,0.884092,-0.467314,0.686502,0.332499],[-124.330803,-94.263313,10.628,0.877333,0.884092,-0.467314,0.686502,0.789997],[-124.330803,-94.263313,13.230499,1.316,0.884092,-0.467314,0.686502,0.332499],[-119.692131,-97.760918,22.192501,1.169778,0.467312,0.884092,0.7295,0.5785],[-119.692131,-97.760918,23.408501,1.316,0.467312,0.884092,0.7295,0.5595],[-119.692131,-97.760918,24.7915,1.316,0.467312,0.884092,0.7295,0.5595],[-119.692131,-97.760918,26.0075,1.316,0.467312,0.884092,0.7295,0.5785],[-121.039932,-97.0485,22.192501,1.169778,0.467313,0.884092,0.716997,0.578502],[-121.039932,-97.0485,23.408501,1.316,0.467313,0.884092,0.716997,0.559502],[-121.039932,-97.0485,24.7915,1.316,0.467313,0.884092,0.716997,0.559502],[-121.039932,-97.0485,26.0075,1.316,0.467313,0.884092,0.716997,0.578502],[-123.864159,-95.555664,22.192501,1.169778,0.467313,0.884092,0.729504,0.578498],[-123.864159,-95.555664,23.408501,1.316,0.467313,0.884092,0.729504,0.559498],[-123.864159,-95.555664,24.7915,1.316,0.467313,0.884092,0.729504,0.559498],[-123.864159,-95.555664,26.0075,1.316,0.467313,0.884092,0.729504,0.578498],[-124.282822,-94.609055,22.192501,1.316,0.884092,-0.467312,0.55825,0.578499],[-124.282822,-94.609055,23.408501,1.316,0.884092,-0.467312,0.55825,0.559499],[-124.282822,-94.609055,24.7915,1.316,0.884092,-0.467312,0.55825,0.559499],[-124.282822,-94.609055,26.0075,1.316,0.884092,-0.467312,0.55825,0.578499],[-123.730461,-93.564056,22.192501,1.316,0.884091,-0.467314,0.545752,0.578498],[-123.730461,-93.564056,23.408501,1.316,0.884091,-0.467314,0.545752,0.559498],[-123.730461,-93.564056,24.7915,1.316,0.884091,-0.467314,0.545752,0.559498],[-123.730461,-93.564056,26.0075,1.316,0.884091,-0.467314,0.545752,0.578498],[-123.1101,-92.390427,22.192501,1.316,0.884092,-0.467312,0.545752,0.578499],[-123.1101,-92.390427,23.408501,1.316,0.884092,-0.467312,0.545752,0.559499],[-123.1101,-92.390427,24.7915,1.316,0.884092,-0.467312,0.545752,0.559499],[-123.1101,-92.390427,26.0075,1.316,0.884092,-0.467312,0.545752,0.578499],[-122.557739,-91.345428,22.192501,1.316,0.884092,-0.467312,0.558252,0.578497],[-122.557739,-91.345428,23.408501,1.316,0.884092,-0.467312,0.558249,0.559501],[-122.557739,-91.345428,24.7915,1.316,0.884092,-0.467312,0.558249,0.559501],[-122.557739,-91.345428,26.0075,1.316,0.884092,-0.467312,0.558252,0.578497],[-121.539757,-91.158195,22.192501,1.316,-0.467313,-0.884092,0.729504,0.578498],[-121.539757,-91.158195,23.408501,1.316,-0.467313,-0.884092,0.729504,0.559498],[-121.539757,-91.158195,24.7915,1.316,-0.467313,-0.884092,0.729504,0.559498],[-121.539757,-91.158195,26.0075,1.316,-0.467313,-0.884092,0.729504,0.578498],[-120.191956,-91.870613,22.192501,1.316,-0.467312,-0.884092,0.717001,0.578499],[-120.191956,-91.870613,23.408501,1.316,-0.467312,-0.884092,0.717005,0.559496],[-120.191956,-91.870613,24.7915,1.316,-0.467312,-0.884092,0.717005,0.559496],[-120.191956,-91.870613,26.0075,1.316,-0.467312,-0.884092,0.717001,0.578499],[-118.715523,-92.651024,22.192501,1.316,-0.467313,-0.884092,0.717001,0.578499],[-118.715523,-92.651024,23.408501,1.316,-0.467313,-0.884092,0.717001,0.559499],[-118.715523,-92.651024,24.7915,1.316,-0.467313,-0.884092,0.717001,0.559499],[-117.367722,-93.363441,22.192501,1.316,-0.467312,-0.884092,0.729504,0.578497],[-117.367722,-93.363441,23.408501,1.316,-0.467312,-0.884092,0.729504,0.559497],[-117.367722,-93.363441,24.7915,1.316,-0.467312,-0.884092,0.729504,0.559497],[-117.367722,-93.363441,26.0075,1.316,-0.467312,-0.884092,0.729504,0.578497],[-116.949059,-94.310051,22.192501,1.316,-0.884092,0.467312,0.558247,0.578503],[-116.949059,-94.310051,23.408501,1.316,-0.884092,0.467312,0.558247,0.559503],[-116.949059,-94.310051,24.7915,1.316,-0.884092,0.467312,0.558247,0.559503],[-116.949059,-94.310051,26.0075,1.316,-0.884092,0.467312,0.558247,0.578503],[-117.501427,-95.355049,22.192501,1.316,-0.884092,0.467312,0.545752,0.578499],[-117.501427,-95.355049,23.408501,1.316,-0.884092,0.467312,0.545752,0.559499],[-117.501427,-95.355049,24.7915,1.316,-0.884092,0.467312,0.545752,0.559499],[-117.501427,-95.355049,26.0075,1.316,-0.884092,0.467312,0.545752,0.578499],[-118.12178,-96.528687,22.192501,1.316,-0.884092,0.467314,0.545752,0.578498],[-118.12178,-96.528687,23.408501,1.316,-0.884092,0.467314,0.545752,0.559498],[-118.12178,-96.528687,24.7915,1.316,-0.884092,0.467314,0.545752,0.559498],[-118.12178,-96.528687,26.0075,1.316,-0.884092,0.467314,0.545752,0.578498],[-118.674149,-97.573677,22.192501,1.316,-0.884092,0.467312,0.558247,0.578503],[-118.674149,-97.573677,23.408501,1.316,-0.884092,0.467312,0.558247,0.559503],[-118.674149,-97.573677,24.7915,1.316,-0.884092,0.467312,0.558247,0.559503],[-118.674149,-97.573677,26.0075,1.316,-0.884092,0.467312,0.558247,0.578503],[-129.715988,-116.724693,22.192501,1.316,0.467312,0.884092,0.7295,0.5785],[-129.715988,-116.724693,23.408501,1.316,0.467312,0.884092,0.7295,0.5595],[-129.715988,-116.724693,24.7915,1.316,0.467312,0.884092,0.7295,0.5595],[-129.715988,-116.724693,26.0075,1.316,0.467312,0.884092,0.7295,0.5785],[-131.063782,-116.012276,22.192501,1.316,0.467313,0.884092,0.717001,0.578499],[-131.063782,-116.012276,23.408501,1.316,0.467313,0.884092,0.717001,0.559499],[-131.063782,-116.012276,24.7915,1.316,0.467313,0.884092,0.717001,0.559499],[-131.063782,-116.012276,26.0075,1.316,0.467313,0.884092,0.717001,0.578499],[-133.888016,-114.519447,22.192501,1.316,0.467313,0.884092,0.729498,0.578502],[-133.888016,-114.519447,23.408501,1.316,0.467313,0.884092,0.729498,0.559502],[-133.888016,-114.519447,24.7915,1.316,0.467313,0.884092,0.729498,0.559502],[-133.888016,-114.519447,26.0075,1.316,0.467313,0.884092,0.729498,0.578502],[-134.304932,-113.569519,22.192501,1.316,0.884092,-0.467312,0.562002,0.578498],[-134.304932,-113.569519,23.408501,1.316,0.884092,-0.467312,0.562002,0.559498],[-134.304932,-113.569519,24.7915,1.316,0.884092,-0.467312,0.562002,0.559498],[-134.304932,-113.569519,26.0075,1.316,0.884092,-0.467312,0.562002,0.578498],[-133.749054,-112.517891,22.192501,1.316,0.884091,-0.467314,0.549498,0.578502],[-133.749054,-112.517891,23.408501,1.316,0.884091,-0.467314,0.549498,0.559502],[-133.749054,-112.517891,24.7915,1.316,0.884091,-0.467314,0.549498,0.559502],[-133.749054,-112.517891,26.0075,1.316,0.884091,-0.467314,0.549498,0.578502],[-133.125198,-111.337624,22.192501,1.316,0.884092,-0.467312,0.549501,0.578498],[-133.125198,-111.337624,23.408501,1.316,0.884092,-0.467312,0.549501,0.559498],[-133.125198,-111.337624,24.7915,1.316,0.884092,-0.467312,0.549501,0.559498],[-133.125198,-111.337624,26.0075,1.316,0.884092,-0.467312,0.549501,0.578498],[-132.569336,-110.286003,22.192501,1.316,0.884092,-0.467312,0.561998,0.578501],[-132.569336,-110.286003,23.408501,1.316,0.884092,-0.467312,0.561998,0.559501],[-132.569336,-110.286003,24.7915,1.316,0.884092,-0.467312,0.561998,0.559501],[-132.569336,-110.286003,26.0075,1.316,0.884092,-0.467312,0.561998,0.578501],[-131.549576,-110.095451,22.192501,1.169778,-0.467312,-0.884092,0.7295,0.578501],[-131.549576,-110.095451,23.408501,1.316,-0.467312,-0.884092,0.7295,0.559501],[-131.549576,-110.095451,24.7915,1.316,-0.467312,-0.884092,0.7295,0.5595],[-131.549576,-110.095451,26.0075,1.316,-0.467312,-0.884092,0.7295,0.578501],[-130.201782,-110.807869,22.192501,1.169778,-0.467313,-0.884092,0.717003,0.578497],[-130.201782,-110.807869,23.408501,1.316,-0.467312,-0.884092,0.717001,0.559499],[-130.201782,-110.807869,24.7915,1.316,-0.467312,-0.884092,0.717001,0.559499],[-130.201782,-110.807869,26.0075,1.316,-0.467313,-0.884092,0.717003,0.578498],[-128.725342,-111.58828,22.192501,1.169778,-0.467313,-0.884092,0.717001,0.578499],[-128.725342,-111.58828,23.408501,1.316,-0.467312,-0.884092,0.717001,0.559499],[-128.725342,-111.58828,24.7915,1.316,-0.467312,-0.884092,0.717001,0.559499],[-127.377556,-112.300697,22.192501,1.169778,-0.467312,-0.884092,0.729496,0.578503],[-127.377556,-112.300697,23.408501,1.316,-0.467312,-0.884092,0.729496,0.559503],[-127.377556,-112.300697,24.7915,1.316,-0.467312,-0.884092,0.729496,0.559503],[-127.377556,-112.300697,26.0075,1.316,-0.467312,-0.884092,0.729496,0.578503],[-126.960648,-113.250626,22.192501,1.316,-0.884092,0.467312,0.562004,0.578496],[-126.960648,-113.250626,23.408501,1.316,-0.884092,0.467312,0.562,0.5595],[-126.960648,-113.250626,24.7915,1.316,-0.884092,0.467312,0.562,0.5595],[-126.960648,-113.250626,26.0075,1.316,-0.884092,0.467312,0.562004,0.578496],[-127.51651,-114.302254,22.192501,1.316,-0.884092,0.467312,0.5495,0.5785],[-127.51651,-114.302254,23.408501,1.316,-0.884092,0.467312,0.5495,0.5595],[-127.51651,-114.302254,24.7915,1.316,-0.884092,0.467312,0.5495,0.5595],[-127.51651,-114.302254,26.0075,1.316,-0.884092,0.467312,0.5495,0.5785],[-128.140366,-115.482513,22.192501,1.316,-0.884092,0.467314,0.549503,0.578496],[-128.140366,-115.482513,23.408501,1.316,-0.884092,0.467314,0.549503,0.559496],[-128.140366,-115.482513,24.7915,1.316,-0.884092,0.467314,0.549503,0.559496],[-128.140366,-115.482513,26.0075,1.316,-0.884092,0.467314,0.549503,0.578496],[-128.696243,-116.534142,22.192501,1.316,-0.884092,0.467312,0.561998,0.578502],[-128.696243,-116.534142,23.408501,1.316,-0.884092,0.467312,0.561998,0.559502],[-128.696243,-116.534142,24.7915,1.316,-0.884092,0.467312,0.561998,0.559502],[-128.696243,-116.534142,26.0075,1.316,-0.884092,0.467312,0.561998,0.578502],[-121.101311,-98.260262,2.203667,0.256739,0.467313,0.884092,0.438999,0.395001],[-119.458801,-113.526001,5.92,0.256739,0.884092,-0.467312,0.573751,0.394999],[-123.740707,-107.246689,10.729,0.256739,0.884092,-0.467312,0.573751,0.663998],[-122.08152,-104.107719,10.729,0.256739,0.884092,-0.467313,0.57375,0.664001],[-102.408539,-61.711887,3.373692,1.566193,0.152145,-0.988358,0.304898,0.558336],[-103.048759,-61.86161,3.373692,1.566193,0.183961,-0.982934,0.304301,0.558335],[-106.1241,-62.648792,3.373692,1.566193,0.334689,-0.942329,0.304898,0.558337],[-106.724915,-62.915855,3.373692,1.789935,0.364922,-0.931038,0.304297,0.558338],[-110.287094,-64.687477,3.373692,1.789935,0.539213,-0.842169,0.304901,0.558335],[-110.811905,-65.083549,3.373692,1.789935,0.566107,-0.824332,0.304302,0.558333],[-118.626839,-114.496529,16.700001,1.871592,-0.884092,0.467313,1.157001,1.181999],[-113.402283,-104.612381,16.700001,1.871592,-0.884092,0.467313,1.206999,1.182001],[-111.675407,-114.201691,1.246,0.224192,-0.884092,0.467313,0.392168,0.491998],[-111.255608,-113.407478,1.246,0.224192,-0.884092,0.467313,0.392162,0.492005],[-109.996193,-111.024849,1.246,0.224192,-0.884092,0.467313,0.392168,0.491998],[-108.100037,-116.885208,1.81,1.34515,-0.884092,0.467313,0.186502,1.039987],[-105.34523,-111.673485,1.81,1.34515,-0.884092,0.467313,0.186504,1.039976],[-108.280571,-116.41803,1.224,0.448383,-0.548439,-0.836191,0.369165,0.410001],[-108.280571,-116.41803,2.296,0.224192,-0.548439,-0.836191,0.369165,0.458002],[-107.522713,-114.989418,1.224,0.448383,0.317305,0.948324,0.369164,0.410003],[-107.522713,-114.989418,2.296,0.224192,0.317304,0.948324,0.369165,0.458001],[-106.932533,-114.676453,1.224,1.34515,-0.884092,0.467313,0.369171,0.409995],[-106.932533,-114.676453,2.296,0.672575,-0.884092,0.467313,0.369171,0.457994],[-106.512733,-113.88224,1.224,1.34515,-0.884092,0.467313,0.369165,0.410001],[-106.512733,-113.88224,2.296,0.672575,-0.884092,0.467313,0.369165,0.458001],[-106.092934,-113.088036,1.224,1.34515,-0.884092,0.467313,0.369162,0.410006],[-106.092934,-113.088036,2.296,0.672575,-0.884092,0.467313,0.369162,0.458006],[-105.673126,-112.293823,1.224,1.34515,-0.884092,0.467313,0.369165,0.410001],[-105.673126,-112.293823,2.296,0.672575,-0.884092,0.467313,0.369165,0.458001],[-111.700233,-118.86869,1.77,0.448383,-0.884092,0.467313,0.170502,0.99999],[-110.671677,-116.922806,1.77,0.224192,-0.884092,0.467313,0.170498,1.000012],[-106.762611,-109.527374,1.77,0.224192,-0.884092,0.467313,0.1705,1.000001],[-105.734055,-107.58149,1.77,0.448383,-0.884092,0.467313,0.1705,1.000001],[-116.747017,-113.198944,15.8655,1.566193,0.039053,0.999237,0.171553,0.369497],[-116.747017,-113.198944,16.700001,1.789935,0.039053,0.999237,0.171553,0.388995],[-116.747017,-113.198944,17.5345,1.789935,0.039053,0.999237,0.171553,0.369495],[-116.384056,-113.195305,15.8655,1.789935,-0.053687,0.998558,0.192736,0.369503],[-116.384056,-113.195305,16.700001,1.789935,-0.053687,0.998558,0.192736,0.389003],[-116.384056,-113.195305,17.5345,2.013676,-0.053687,0.998558,0.192736,0.369502],[-116.022804,-113.160011,15.8655,2.013676,-0.145964,0.98929,0.171547,0.369509],[-116.022804,-113.160011,16.700001,2.013676,-0.145964,0.98929,0.171547,0.38901],[-116.022804,-113.160011,17.5345,2.013676,-0.145964,0.98929,0.171547,0.369508],[-115.605049,-113.074905,15.8655,2.013676,-0.252691,0.967547,0.171553,0.369497],[-115.605049,-113.074905,16.700001,2.013676,-0.252691,0.967547,0.171553,0.388996],[-115.605049,-113.074905,17.5345,2.013676,-0.252691,0.967547,0.171554,0.369494],[-115.258781,-112.966064,15.8655,2.013676,-0.341242,0.939975,0.192739,0.369497],[-115.258781,-112.966064,16.700001,2.013676,-0.341242,0.939976,0.192736,0.389004],[-115.258781,-112.966064,17.5345,2.013676,-0.341242,0.939975,0.192739,0.369496],[-114.923332,-112.827423,15.8655,2.013676,-0.426855,0.90432,0.171551,0.369501],[-114.923332,-112.827423,16.700001,2.013676,-0.426855,0.90432,0.171551,0.389001],[-114.923332,-112.827423,17.5345,2.013676,-0.426855,0.90432,0.171549,0.369504],[-114.548264,-112.62471,15.8655,2.013676,-0.522675,0.852532,0.171551,0.3695],[-114.548264,-112.62471,16.700001,2.013676,-0.522675,0.852532,0.171551,0.389],[-114.548264,-112.62471,17.5345,2.013676,-0.522675,0.852532,0.171551,0.3695],[-114.248512,-112.420036,15.8655,2.013676,-0.599408,0.800444,0.192738,0.369501],[-114.248512,-112.420036,16.700001,2.013676,-0.599408,0.800444,0.192738,0.389],[-114.248512,-112.420036,17.5345,2.013676,-0.599408,0.800444,0.192738,0.3695],[-113.952782,-112.175041,15.8655,2.013676,-0.674979,0.737837,0.192734,0.369508],[-113.952782,-112.175041,16.700001,2.013676,-0.674979,0.737837,0.19273,0.389016],[-113.952782,-112.175041,17.5345,2.013676,-0.674979,0.737837,0.19273,0.369514],[-113.695915,-111.918579,15.8655,2.013676,-0.740432,0.672131,0.171551,0.3695],[-113.695915,-111.918579,16.700001,2.013676,-0.740432,0.672131,0.171551,0.389],[-113.695915,-111.918579,17.5345,2.013676,-0.740432,0.672131,0.171551,0.3695],[-112.787865,-110.200653,15.8655,2.013676,-0.972418,0.233246,0.171554,0.369494],[-112.787865,-110.200653,16.700001,2.013676,-0.972418,0.233245,0.17155,0.389003],[-112.787865,-110.200653,17.5345,2.013676,-0.972418,0.233245,0.171554,0.369493],[-112.720619,-109.843971,15.8655,2.013676,-0.989845,0.142153,0.192738,0.369501],[-112.720619,-109.843971,16.700001,2.013676,-0.989845,0.142154,0.192738,0.389],[-112.720619,-109.843971,17.5345,2.013676,-0.989845,0.142153,0.192738,0.3695],[-112.684746,-109.461617,15.8655,2.013676,-0.999012,0.044447,0.192737,0.369502],[-112.684746,-109.461617,16.700001,2.013676,-0.999012,0.044447,0.192737,0.389002],[-112.684746,-109.461617,17.5345,2.013676,-0.999012,0.044448,0.192737,0.369501],[-112.684464,-109.098648,15.8655,2.013676,-0.998833,-0.048294,0.17155,0.369502],[-112.684464,-109.098648,16.700001,2.013676,-0.998833,-0.048294,0.17155,0.389001],[-112.684464,-109.098648,17.5345,2.013676,-0.998833,-0.048294,0.17155,0.369501],[-112.728226,-108.674553,15.8655,2.013676,-0.987656,-0.156639,0.171549,0.369505],[-112.728226,-108.674553,16.700001,2.013676,-0.987656,-0.156639,0.171549,0.389005],[-112.728226,-108.674553,17.5345,2.013676,-0.987656,-0.15664,0.171553,0.369495],[-112.802597,-108.31929,15.8655,2.013676,-0.968897,-0.247464,0.192735,0.369506],[-112.802597,-108.31929,16.700001,2.013676,-0.968897,-0.247464,0.192735,0.389006],[-112.802597,-108.31929,17.5345,2.013676,-0.968897,-0.247464,0.192735,0.369505],[-112.907684,-107.97187,15.8655,2.013676,-0.941804,-0.336162,0.171551,0.369501],[-112.907684,-107.97187,16.700001,2.013676,-0.941804,-0.336162,0.171551,0.389001],[-112.907684,-107.97187,17.5345,2.013676,-0.941804,-0.336162,0.171551,0.3695],[-113.072662,-107.578735,15.8655,2.013676,-0.899657,-0.436597,0.171547,0.369509],[-113.072662,-107.578735,16.700001,2.013676,-0.899657,-0.436597,0.171547,0.389009],[-113.072662,-107.578735,17.5345,2.013676,-0.899657,-0.436597,0.171547,0.369508],[-113.246971,-107.260361,15.8655,2.013676,-0.855342,-0.518064,0.192736,0.369504],[-113.246971,-107.260361,16.700001,2.013676,-0.855342,-0.518064,0.192736,0.389004],[-113.246971,-107.260361,17.5345,2.013676,-0.855342,-0.518064,0.192738,0.369499],[-113.448387,-106.958405,15.8655,1.566193,-0.803669,-0.595077,0.171551,0.369501],[-113.448387,-106.958405,16.700001,1.566193,-0.803669,-0.595077,0.171551,0.389001],[-113.448387,-106.958405,17.5345,1.566193,-0.803669,-0.595077,0.171551,0.3695],[-104.312714,-108.414795,2.028,0.224192,0.467313,0.884092,0.704,0.781999],[-84.943924,-199.003601,2.65,0.894215,-0.885799,0.464069,0.4275,0.266],[-84.597031,-198.341461,2.65,0.894215,-0.885799,0.464069,0.251993,0.266007],[-85.020264,-199.149307,1.818,1.341323,-0.885799,0.464069,0.263,0.494999],[-84.82814,-198.782593,0.96,1.78843,-0.885799,0.464069,0.068998,0.39501],[-84.81308,-198.790482,0.96,1.78843,-0.885799,0.464069,0.068996,0.39502],[-84.622322,-198.38974,0.96,1.78843,-0.885799,0.464069,0.306499,0.395001],[-84.82814,-198.782593,1.8785,1.341323,-0.885799,0.464069,0.068998,0.43451],[-84.81308,-198.790482,1.8785,1.341323,-0.885799,0.464069,0.068998,0.43451],[-84.622322,-198.38974,1.8785,1.564877,-0.885799,0.464069,0.306499,0.434501],[-86.747963,-196.352097,2.313,1.564877,-0.464069,-0.885799,1.265499,0.910001],[-90.461678,-194.406494,2.313,1.564877,-0.464069,-0.885799,1.083,0.91],[-65.098846,-212.682343,1.289,2.011984,-0.440104,-0.897947,0.492001,1.053999],[-65.098846,-212.682343,2.5775,1.341323,-0.440104,-0.897947,0.492001,0.1715],[-85.544144,-207.161362,1.837,1.341323,-0.897947,0.440104,0.127493,0.36402],[-85.544144,-207.161362,2.67,1.341323,-0.897947,0.440104,0.127493,0.391022],[-85.358635,-206.782867,1.837,1.341323,-0.897947,0.440104,0.216002,0.363997],[-85.358635,-206.782867,2.67,1.341323,-0.897947,0.440104,0.216002,0.390997],[-85.168953,-206.395859,1.837,0.670661,-0.897947,0.440104,0.137001,0.363997],[-85.264626,-206.310532,2.67,1.117769,-0.51068,0.859771,0.118721,0.373004],[-84.973763,-205.99762,1.837,1.341323,-0.897947,0.440104,0.228508,0.363987],[-84.973763,-205.99762,2.67,1.341323,-0.897947,0.440104,0.228508,0.390986],[-87.773811,-208.03804,2.0425,1.82,0.440104,0.897947,0.366119,0.611501],[-87.773811,-208.03804,3.03,1.82,0.440104,0.897947,0.366119,0.284001],[-87.773811,-208.03804,3.957,1.82,0.440104,0.897947,0.366119,0.551002],[-71.932976,-214.103104,2.267,1.208018,0.897947,-0.440105,0.376498,0.786004],[-71.552284,-213.326385,2.267,1.208018,0.897947,-0.440105,0.394505,0.785991],[-71.403862,-216.696106,2.0425,1.82,0.440104,0.897947,0.366123,0.611495],[-71.403862,-216.696106,3.03,1.82,0.440104,0.897947,0.366121,0.283999],[-71.403862,-216.696106,3.957,1.82,0.440104,0.897947,0.366123,0.550996],[148.70285,-106.568459,2.0935,2.013676,-0.876727,0.480989,0.243004,0.676489],[148.695938,-104.398071,2.0965,1.342451,-0.876727,0.480989,0.231499,0.657503],[148.953262,-103.929024,2.0965,2.013676,-0.876727,0.480989,0.231499,0.657503],[146.38176,-106.725372,2.1055,1.342451,0.480989,0.876727,0.2805,0.694499],[145.826782,-106.420906,2.1055,1.342451,0.480989,0.876727,0.2805,0.694499],[144.12233,-104.104523,2.8095,1.566193,0.876727,-0.480989,0.528004,0.136499],[144.325256,-104.803268,1.8505,0.671225,-0.480989,-0.876727,0.452005,0.690492],[143.755402,-115.586464,2.0935,2.013676,-0.876727,0.480989,0.243008,0.676479],[141.663879,-117.21582,2.0965,2.013676,-0.876727,0.480989,0.231503,0.657493],[141.921204,-116.746773,2.0965,1.342451,-0.876727,0.480989,0.231495,0.657514],[142.640625,-113.544548,2.1055,1.789935,-0.480989,-0.876727,0.280499,0.694503],[142.085663,-113.240082,2.1055,1.789935,-0.480989,-0.876727,0.280504,0.69449],[138.153259,-114.984703,2.8095,0.894967,0.876727,-0.480989,0.528008,0.136498],[138.356186,-115.683449,1.8505,0.671225,-0.480989,-0.876727,0.452002,0.690498],[221.540894,28.935827,1.9435,2.013676,-0.876727,0.480989,0.662498,0.411501],[221.520233,29.737038,1.9435,1.789935,-0.480989,-0.876727,0.373496,0.411504],[221.37532,28.634014,1.305,2.013676,-0.876727,0.480989,0.318247,0.160002],[221.706482,29.23764,1.305,2.013676,-0.876727,0.480989,0.318247,0.160002],[221.695358,29.640961,1.305,1.789935,-0.480989,-0.876727,0.17375,0.16],[221.345108,29.833115,1.305,1.789935,-0.480989,-0.876727,0.17375,0.16],[218.689484,29.852871,1.5095,0.223742,-0.480989,-0.876727,0.407003,0.690495],[86.477989,160.338181,2.8365,0.223742,-0.882534,0.470248,0.191994,0.248508],[86.966103,161.254257,2.8365,0.223742,-0.882534,0.470248,0.780998,0.248501],[87.454224,162.170334,2.8365,0.223742,-0.882534,0.470248,0.192001,0.248498],[87.454224,162.170334,1.49359,0.894967,-0.882534,0.470248,0.192001,1.029403],[86.930984,160.434494,0.921679,0.671225,-0.470248,-0.882534,0.320503,0.419496],[87.617546,161.722992,0.921679,1.342451,-0.470248,-0.882534,0.320499,0.419501],[87.617546,161.722992,1.99809,0.894967,-0.470248,-0.882534,0.320499,0.440911],[215.108978,192.000061,1.24,1.342451,0.880535,-0.473981,0.477497,1.180007],[207.746033,178.481918,2.389,2.013676,0.880535,-0.473981,4.025143,0.541001],[224.916626,210.380493,2.389,2.013676,0.880535,-0.473981,4.025154,0.540999],[197.317184,158.953751,1.515,1.342451,0.880535,-0.473981,0.614998,0.580002],[199.225021,162.498032,1.515,1.342451,0.880535,-0.473981,0.615009,0.579991],[201.132858,166.042313,1.515,1.342451,0.880535,-0.473981,0.615005,0.579995],[203.04071,169.586594,1.515,1.342451,0.880535,-0.473981,0.615002,0.579998],[204.948547,173.13089,1.515,1.342451,0.880535,-0.473981,0.615002,0.579998],[210.672073,183.763748,1.515,1.342451,0.880535,-0.473981,0.615002,0.579998],[212.579926,187.308029,1.515,1.342451,0.880535,-0.473981,0.614994,0.580006],[216.395599,194.396606,1.515,1.342451,0.880535,-0.473981,0.615002,0.579998],[218.303452,197.940887,1.515,1.342451,0.880535,-0.473981,0.615002,0.579998],[220.211288,201.485184,1.515,1.342451,0.880535,-0.473981,0.615002,0.579998],[222.119141,205.029465,1.515,1.342451,0.880535,-0.473981,0.615009,0.579991],[227.842667,215.662323,1.515,1.342451,0.880535,-0.473981,0.615005,0.579995],[229.750504,219.206619,1.515,1.342451,0.880535,-0.473981,0.61499,0.580009],[231.658356,222.7509,1.515,1.342451,0.880535,-0.473981,0.614994,0.580005],[233.566193,226.295181,1.515,1.566193,0.880535,-0.473981,0.61499,0.580009],[208.105316,150.87236,0.775,1.342451,0.473981,0.880535,13.252747,0.465],[208.105316,150.87236,2.085,1.342451,0.473981,0.880535,13.252747,0.845],[208.034866,150.910278,3.69,1.566193,0.473981,0.880535,13.332752,0.76],[230.458145,138.840134,0.775,1.566193,0.473981,0.880535,10.342743,0.465],[230.52858,138.802216,2.085,1.566193,0.473981,0.880535,10.422745,0.845],[230.52858,138.802216,3.69,2.013676,0.473981,0.880535,10.422743,0.76],[256.218384,216.376083,2.085,2.013676,-0.473981,-0.880535,24.570503,0.845],[220.562912,144.166611,3.6525,1.566193,0.473981,0.880535,0.895,0.7975],[218.486038,142.729294,1.4575,1.566193,0.473981,0.880535,0.322506,1.207478],[220.506866,141.64151,1.4575,1.566193,0.473981,0.880535,0.322498,1.207507],[198.103714,156.256088,4.746666,1.789935,0.473981,0.880535,2.054214,0.222499],[236.251083,227.124207,4.746666,2.013676,-0.473981,-0.880535,2.054207,0.2225],[239.868698,225.17691,4.746666,2.013676,-0.473981,-0.880535,2.054214,0.222499],[243.486298,223.229599,4.746666,2.013676,-0.473981,-0.880535,2.054207,0.2225],[247.103912,221.282288,4.746666,2.013676,-0.473981,-0.880535,2.054207,0.2225],[250.721512,219.334976,4.746666,2.013676,-0.473981,-0.880535,2.054214,0.222499],[254.339111,217.387665,4.746666,2.013676,-0.473981,-0.880535,2.054211,0.2225],[257.956726,215.440353,4.746666,2.013676,-0.473981,-0.880535,2.054195,0.222501],[261.574341,213.493042,4.746666,2.013676,-0.473981,-0.880535,2.054214,0.222499],[265.191956,211.545731,4.746666,2.013676,-0.473981,-0.880535,2.054207,0.2225],[268.80957,209.598419,4.746666,2.013676,-0.473981,-0.880535,2.054199,0.222501],[272.427155,207.651108,4.746666,2.013676,-0.473981,-0.880535,2.054214,0.222499],[237.897385,134.835693,4.746666,2.013676,0.473981,0.880535,2.054197,0.222501],[276.044769,205.703812,4.746666,2.013676,-0.473981,-0.880535,2.054214,0.222499],[214.649155,188.46846,1.3535,0.447484,-0.473981,-0.880535,0.377346,1.026491],[216.566498,192.030365,1.3535,0.447484,0.473981,0.880535,0.377342,1.026502],[219.500229,142.192444,2.4825,1.566193,0.473981,0.880535,0.781002,0.1145],[257.904907,167.480713,4.895,0.223742,0.880535,-0.473981,2.130577,0.445],[259.656006,162.066895,3.406,1.118709,0.876727,-0.480989,0.724003,0.533998],[267.246002,150.639786,6.401,2.013676,0.607102,0.794624,0.27739,0.764981],[267.743622,150.295792,6.401,2.013676,0.528856,0.848712,0.277382,0.765003],[268.271667,150.000656,6.401,2.013676,0.445826,0.89512,0.277378,0.765013],[268.825409,149.757019,6.401,2.013676,0.358762,0.933429,0.27738,0.765008],[269.39975,149.567078,6.401,2.013676,0.268452,0.963293,0.277374,0.765024],[269.989532,149.432587,6.401,2.013676,0.175713,0.984441,0.277363,0.765055],[270.589447,149.354736,6.401,2.013676,0.081384,0.996683,0.27738,0.765007],[271.194061,149.334229,6.401,2.013676,-0.013681,0.999906,0.27738,0.765007],[271.797821,149.371262,6.401,2.013676,-0.108623,0.994083,0.277381,0.765006],[272.395386,149.4655,6.401,1.789935,-0.20258,0.979266,0.277374,0.765024],[275.935089,159.831635,6.401,2.013676,-0.759266,-0.650781,0.295383,0.765006],[275.494232,160.296417,6.401,2.013676,-0.689933,-0.723873,0.295383,0.765005],[275.00882,160.714493,6.401,2.013676,-0.613597,-0.789619,0.295387,0.764995],[274.483795,161.081589,6.401,2.013676,-0.531034,-0.847351,0.29538,0.765015],[273.92453,161.393997,6.401,2.013676,-0.44308,-0.896482,0.29538,0.765015],[273.336639,161.64856,6.401,2.013676,-0.350631,-0.936514,0.295401,0.764961],[272.726135,161.842682,6.401,2.013676,-0.25462,-0.967041,0.29538,0.765013],[272.099182,161.974396,6.401,2.013676,-0.156028,-0.987753,0.295384,0.765003],[271.462189,162.042343,6.401,2.013676,-0.055851,-0.998439,0.295386,0.764999],[270.821564,162.045853,6.401,2.013676,0.044892,-0.998992,0.295395,0.764974],[270.183838,161.984909,6.401,2.013676,0.145181,-0.989405,0.295381,0.765013],[269.555481,161.860077,6.401,2.013676,0.243997,-0.969776,0.295387,0.764995],[268.942902,161.672668,6.401,2.013676,0.340334,-0.940304,0.29537,0.765039],[268.352234,161.424576,6.401,2.013676,0.433219,-0.901289,0.295372,0.765034],[267.789581,161.118317,6.401,2.013676,0.521705,-0.853126,0.29538,0.765016],[267.260559,160.756989,6.401,2.013676,0.604899,-0.796302,0.295387,0.764995],[266.770569,160.344269,6.401,2.013676,0.681949,-0.7314,0.295383,0.765005],[266.324615,159.884354,6.401,2.013676,0.75208,-0.659072,0.295391,0.764985],[277.301117,152.295212,3.161,0.447484,-0.876727,0.480989,0.781006,0.256998],[273.130402,149.674301,4.126,0.894967,-0.318638,0.947876,0.438009,3.04002],[274.172058,150.15567,4.126,1.118709,-0.484257,0.874926,0.666039,3.039999],[275.17041,150.818817,4.126,1.342451,-0.640301,0.768124,0.490047,3.03998],[276.078369,151.803925,5.851,1.342451,-0.787591,0.616198,0.809772,1.315027],[276.891541,153.139404,5.851,1.342451,-0.914801,0.403905,0.720081,1.315021],[277.393555,154.764755,4.126,1.342451,-0.989265,0.146133,0.368744,3.040098],[277.435852,155.83403,4.126,1.342451,-0.999753,-0.022216,0.656498,3.039983],[277.285522,157.105667,4.126,1.118709,-0.974857,-0.222831,0.583267,3.04002],[276.911255,158.241806,4.126,1.118709,-0.915632,-0.402016,0.570522,3.040033],[276.408051,159.187088,4.126,0.894967,-0.83497,-0.550295,0.455734,3.040046],[265.139252,157.798965,4.126,0.671225,0.943025,-0.332723,0.675583,3.039992],[264.823608,156.445877,4.126,1.566193,0.992905,-0.118908,0.675584,3.039988],[264.810852,155.056519,4.126,1.789935,0.994923,0.10064,0.675581,3.039999],[265.101593,153.697861,4.126,2.013676,0.94898,0.315336,0.675583,3.039994],[265.681824,152.435379,4.126,2.013676,0.857292,0.514831,0.675575,3.040028],[266.52356,151.329971,4.126,1.566193,0.724277,0.689509,0.675579,3.04001],[278.372375,162.194229,1.686,0.447484,0.480989,0.876727,0.687119,0.524996],[278.372375,162.194229,2.688,0.671225,0.480989,0.876727,0.687119,0.476996],[278.372375,162.194229,3.788,0.447484,0.480989,0.876727,0.687119,0.622995],[279.397797,161.631668,1.686,0.447484,0.480989,0.876727,0.482502,0.524998],[279.397797,161.631668,2.688,0.447484,0.480989,0.876727,0.482502,0.476998],[279.397797,161.631668,3.788,0.447484,0.480989,0.876727,0.482502,0.622997],[280.125916,161.232208,1.686,0.223742,0.480989,0.876727,0.348003,0.524995],[280.125916,161.232208,3.788,0.447484,0.480989,0.876727,0.348003,0.622994],[281.210876,160.636978,1.686,0.447484,0.480989,0.876727,0.889492,0.525005],[281.210876,160.636978,2.688,0.447484,0.480989,0.876727,0.889492,0.477004],[281.210876,160.636978,3.788,0.671225,0.480989,0.876727,0.889492,0.623006],[282.753479,161.690918,2.786,0.447484,-0.876727,0.480989,1.709999,1.625001],[283.982208,163.151443,1.6865,0.223742,0.296462,0.955045,0.290501,1.033498],[284.633423,164.330139,1.6865,0.447484,0.646187,0.763179,0.290501,1.033498]]}`),bake:`全量`},nc=e=>e[2]+e[3],rc=X.probes.filter(e=>e.surface!==void 0).map(({eye:e,lighting:t})=>[e,nc(t)/nc(X.sky)]),Z=128,ic=320,ac=6,oc=4084,Q=e=>Math.floor(e/8+Z/2);function sc(e,[t,n],r,i,a){let o=Math.min(127,Q(t+r)),s=Math.min(127,Q(n+i));for(let c=Math.max(0,Q(n-i));c<=s;c++)for(let n=Math.max(0,Q(t-r));n<=o;n++)e[c*Z+n].push(a)}function cc({color:e,panes:t}){let n=Array.from({length:Z**2},()=>[]);for(let e of t){let[,,,,t,r,i]=e,a=2*(Math.abs(t)+Math.abs(r));sc(n,e,Math.abs(r)*i+a,Math.abs(t)*i+a,e)}let r=n.reduce((e,t)=>e+t.length,0),i=new Float32Array(4+n.length+r*8);i.set(e);let a=new Uint32Array(i.buffer,12,n.length+1),o=0;for(let[e,t]of n.entries()){for(let e of t)i.set(e,4+n.length+8*o++);a[e+1]=o}return i}function lc({probes:e,sky:t}){let n=Array.from({length:Z**2},()=>[]),r=[];for(let[t,i]of e.entries()){let{eye:a,center:o=a,radius:s=0,axis:c=[1,0],lighting:l,surface:u}=i;if(u!==void 0){let[i,o,c]=a,d=e[t+1],f=d?.surface===void 0,[p,m]=f?a:d.eye,h=p-i,g=m-o,_=[(i+p)/2,(o+m)/2,u],v=f?0:-1/(h*h+g*g),y=e[t-1]?.surface===void 0||e[t+2]?.surface===void 0?s+Math.hypot(h,g)/2:s;r.push(...a,h,..._,g,y,y,c-u,v,...l),f||sc(n,_,y+Math.abs(h)/2,y+Math.abs(g)/2,t);continue}let[d,f,p]=i.extent??[s,s,s],[m,h]=c,g=Math.abs(m)*d+Math.abs(h)*f,_=Math.abs(h)*d+Math.abs(m)*f,v=s?2/(s*s):0;r.push(...a,m,...o,h,d,f,p,v,...l),sc(n,o,g,_,t)}let i=new Uint32Array(n.length+1),a=[];for(let[t,r]of n.entries()){for(let t of r)e[t].radius||a.push(t);for(let t of r)e[t].surface!==void 0&&a.push(t);for(let t of r)e[t].radius&&e[t].surface===void 0&&a.push(t);i[t+1]=a.length}let o=new Float32Array(oc+i.length+a.length);o.set(t),o.set(r,4);let s=new Uint32Array(o.buffer,oc*4);return s.set(i),s.set(a,i.length),o}async function uc(e,t,n,r,i){let a=await li(new URL(new URL(`reflections-CiQrCZZ3.zst`,import.meta.url).href,``+import.meta.url),t),o=1+X.probes.length,s=+!!r,c=de(e,`校园 · 八面体反射`,a.subarray(s*o*ic*ic*4),ic>>s,o,ac-s,await n),l=e.createTexture({label:`矩形窗光 · LTC`,size:[64,64],format:`rgba16float`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}),u=a.byteLength-32768;e.queue.writeTexture({texture:l},a,{offset:u,bytesPerRow:512},[64,64]);let d=L(e,cc(X.windows),GPUBufferUsage.STORAGE),f=L(e,lc(X),GPUBufferUsage.STORAGE);return i.push(c,l,d,f),{ltc:l.createView(),reflections:c.createView({dimension:`2d-array`}),windows:d,reflectionTable:f}}function dc(e,t,n,r){let i=z(e,I+t+ec+ds+`const WAVE_SIZE = 256u;
`+ls+tc+us+os,`水面与水下`),a=t=>e.createComputePipelineAsync({label:t,layout:`auto`,compute:{module:i,entryPoint:t}});return{ballistic:a(`ballistic`),spray:function(e,t,n,r){let i={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}};return e.createRenderPipelineAsync({label:`水花与滴水`,layout:`auto`,vertex:{module:t,entryPoint:`sprayVertex`},fragment:{module:t,entryPoint:`sprayColor`,targets:n.map((e,t)=>t?{format:e,writeMask:0}:{format:e,blend:i})},depthStencil:{format:r,depthCompare:`greater-equal`,depthWriteEnabled:!1}})}(e,i,n,r),fftRows:a(`fftRows`),fftColumns:a(`fftColumns`),fftAverage:a(`fftAverage`),smooth:a(`smoothWave`),focus:function(e,t){let n={srcFactor:`one`,dstFactor:`one`};return e.createRenderPipelineAsync({label:`焦散投影`,layout:`auto`,vertex:{module:t,entryPoint:`projectLight`},fragment:{module:t,entryPoint:`focusLight`,targets:[{format:`r16float`,blend:{color:n,alpha:n}}]}})}(e,i),wave:a(`advanceWave`),disturb:a(`disturbWave`),refraction:B(e,i,`behindWater`,`rgba16float`),water:e.createRenderPipelineAsync({label:`水面与水下`,layout:`auto`,vertex:{module:i,entryPoint:`quad`},fragment:{module:i,entryPoint:`liquid`,targets:n.map(e=>({format:e}))},depthStencil:{format:r,depthCompare:`always`,depthWriteEnabled:!0}})}}var el=class{data=new Float32Array(312);impacts=new Float32Array(960);previous=new Map;ahead=new n;phase=0;clock=0;time=0;constructor(e,t,n,r,i,a,o){let{gpu:s,pipes:c,maps:l,world:u,graphics:d}=e,f=d.quality>=2,p=f?1/60:1/30,{origin:m,size:h,depth:g,ior:_,axis:v,flow:y,channel:b,slope:x,lanes:S,outline:C}=t,w=(f?.1:.2)*(C?.5:1),T=C?.7:3.1;this.wind=i;let{roughness:E,specular:D,dirSpecNormalScaler:O,causticOpacity:k,causticStartDepth:A}=i.config;this.data.set([2*i.periods[1],a.n,...i.periods.slice(0,2)],36),this.data.set([E,D,O,k],44),this.data[15]=C?.3*g:A,b&&(this.data[19]=i.periods[2]),this.dt=p,this.basin=t,this.data.set([...m,w,...h,g,_,...v,y,x??0]);let j=e.scene.texturePages,M=j.findIndex(({keys:e})=>e.includes(`dampSoil`));b&&(this.data[28]=j[M].keys.indexOf(`dampSoil`)),t.tiles&&(this.data.set(t.tiles,28),this.data.set(t.offset,32)),C&&(this.data.set(t.bed,28),this.data.set(t.wall,32)),S&&this.data.set([S[0],S[1]-S[0],S.length,.15],20),this.data.set([p,(T*p/w)**2,Math.exp(-1.28*p)],24);let N=b?[b.width,b.length]:h,P=N.map(e=>Math.round(e/w)),F=Math.ceil(P[1]/(s.limits.maxTextureDimension2D-2)),I=Math.ceil(P[1]/F),R=[P[0]*F,I+2];this.data.set([...N,b?.count??0,b?b.openings.length/8:Number(!!C),...P,I],48),this.stride=b?Math.round(8/w):P[1],this.activeUntil=new Float32Array(Math.ceil(P[1]/this.stride)),this.grid=[Math.ceil(P[0]/8),Math.ceil(this.stride/8),0];let z=GPUBufferUsage.COPY_DST;this.params=L(s,this.data,GPUBufferUsage.UNIFORM|z),this.sources=L(s,this.impacts,GPUBufferUsage.STORAGE|z),this.banks=L(s,b?.table(t,rc)??C?.table(h,P)??new Float32Array(4),GPUBufferUsage.STORAGE),this.spray=new as(e,this.params,P,n,this.banks);let B=[0,1].map(e=>r(`局部波高`+e,R,`rgba16float`,1,!0).createView());this.slopes=s.createTexture({label:`平滑波高与导数`,size:R,format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC});let V=this.slopes.createView();this.height=s.createBuffer({size:512,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),this.groups=B.map((e,t)=>{let n={21:this.params,22:this.banks,23:this.sources,24:e,25:B[1-t],40:this.spray.impacts};return{advance:H(s,c.wave,n),disturb:H(s,c.disturb,n),smooth:H(s,c.smooth,{21:this.params,22:this.banks,24:e,26:V})}});let ee={0:e.view.uniform,1:e.bilinear,21:this.params,...i.bindings,35:V};this.light=cs(e,a,{...ee,22:this.banks}),this.surface=H(s,c.water,{...ee,2:n,6:u.irradiance,12:l.reflections,13:e.compare,14:e.near.view,15:e.farDepth,18:o,19:e.probeSampler,22:this.banks,27:l.reflectionTable,28:u.regions,29:u.floors,36:this.light.view,41:l.water.foam,42:l.water.bubbles,46:l[W[M]],47:l.lawn})}collect(e){let{basin:t,previous:n,impacts:r,spray:i,clock:a}=this,o=0,s=new Map,c=(e,c,l,u=!1)=>{let d=t.level-c.z,[f,p]=t.local(c),m=n.get(e),h=t.depthAt(c)>0,g=h&&d>=0,_=f-(m?.x??f),v=p-(m?.y??p),y=Math.hypot(_,v);if(!u&&!g){if(m&&y<1&&a-m.wet<1.1){let t={...m,x:f,y:p,depth:d};a>=m.drip&&(i.emit(f,p,.61-d,a,3,_*9,v*9,.58),t.drip=a+.22),s.set(e,t)}else h&&d>-.8&&s.set(e,{x:f,y:p,depth:d,wet:-2});return}if(u&&(Math.abs(d)>.52||!h))return;let b=Math.abs(d-(m?.depth??0)),x=!u&&(!m||m.depth<0),S=u&&m&&m.depth<0!=d<0,C={x:f,y:p,depth:d,wet:a,drip:a};if(s.set(e,C),y>1||d>(u?.22:l?.58:1.65))return;if(x&&d<.34){let e=Math.min(1,Math.max(.26,b/this.dt*.19));C.impact={time:a,force:e,x:f,y:p},i.emit(f,p,0,a,1,_*9,v*9,e)}else m?.impact&&a-m.impact.time<.14&&(C.impact=m.impact);if(!C.impact&&m&&y<.001&&b<.002||u&&!S&&d<0)return;S&&i.emit(f,p,0,a,2,_*4,v*4,.29);let w=u?.21:x?.28:l?.41:.32,T=x?.02:S?.013:Math.min(.015,b*.14);if(r.set([f,p,f-_,p-v,w,T,u?.011:.017,S?.79:0],o++*8),C.impact){let{time:e,force:t,x:n,y:i}=C.impact,s=(a-e)/.14;r.set([n,i,n,i,(.15+.46*s)*t,.008*t*(1-s),0,.94*t*Math.min(1,s*1.8)],o++*8)}},l=(e,t,n,r)=>{if(c(e,n,r),r&&t?.motion.stroke)for(let{arm:e,palm:n,leg:r,heel:i}of t.motion.stroke.sides)c(e,n,!0,!0),c(r,i,!0,!0)},u=e.swimmer;u&&!u.flight&&l(u,e.actor,u.position,u.swimming);for(let t of e.friends)t.visible&&l(t,t,t.feet,t.motion.mode===`swim`);if(this.previous=s,t.inlet){let[e,n]=t.inlet;for(let[t,i,s]of[[0,0,14],[.17,.09,17.3],[-.12,.2,20.6]]){let c=e+t,l=n+i,u=.0016*Math.sin(a*s)*(1+.6*Math.sin(a*1.7+s));r.set([c,l,c,l,.16,u,0,0],o++*8)}}if(t.channel)for(let e=0;e<o*8;e+=8)for(let n of[e,e+2]){let e=t.channel.locate(r[n],r[n+1]);r[n]=e.x,r[n+1]=e.y}return o}sampleHeight(e,t){let{basin:n,data:r,height:i}=this;if(!t?.swimming||!n.contains(t.position)){n.rise=0;return}if(i.mapState!==`unmapped`)return;let[a,o]=n.local(t.position),{x:s,y:c}=n.channel?n.channel.locate(a,o):{x:a,y:o},l=s*r[52]/r[48]-.5,u=c*r[53]/r[49]-.5,d=Math.floor(u/r[54]),f=[Math.floor(l)+d*r[52],Math.floor(u)%r[54]+1];e.copyTextureToBuffer({texture:this.slopes,origin:f},{buffer:i,bytesPerRow:256},[2,2]),queueMicrotask(async()=>{if(await i.mapAsync(GPUMapMode.READ),!this.height)return i.destroy();let e=new Float16Array(i.getMappedRange()),t=l-Math.floor(l),r=u-Math.floor(u),a=n=>e[n]*(1-t)+e[n+4]*t;n.rise=a(0)*(1-r)+a(128)*r,i.unmap()})}step(e,t){let{gpu:n,pipes:r,history:i}=e,{basin:a,data:o,dt:s}=this,c=-Math.log(.02)/a.visibility,l=!!a.channel,u=l?[.46,.49,.305]:[.05,.47,.68],d=l?[c*.95,c,c*1.28]:a.absorption.map(e=>e+c);o.set(d,12),o.set(u,16),this.time+=Math.min(.1,i.delta);let f=Math.floor(this.time/s);this.clock+=f*s;let p=f?this.collect(e):0;o[27]=p;let m=o[36]/o[37],h=o[36]/2;e.camera.getWorldDirection(this.ahead),this.ahead.multiplyScalar(h/2).add(e.camera.position);let[g,_]=a.local(this.ahead),v=h+a.depth/Math.sqrt(a.ior**2-1);if(this.projectsLight=Math.max(-g,g-a.size[0],-_,_-a.size[1])<v&&(!a.channel||a.channel.locate(g,_).edge>-v),o.set([Math.round(g/m)*m-h,Math.round(_/m)*m-h,this.clock,f*s],40),this.time-=f*s,p){n.queue.writeBuffer(this.sources,0,this.impacts,0,p*8);let e=(3.1+Math.abs(a.flow))*10,t=o[53]/(this.stride*o[49]);for(let n=0;n<p;n++){let r=this.impacts[8*n+1],i=Math.max(0,Math.floor((r-e)*t)),a=Math.min(this.activeUntil.length,1+Math.floor((r+e)*t));this.activeUntil.fill(this.clock+10,i,a)}}let y=0;for(let e=0;e<this.activeUntil.length;e++)this.activeUntil[e]>this.clock&&(o[56+y++]=e*this.stride);if(this.grid[2]=y,o[55]=y,n.queue.writeBuffer(this.params,0,o,0,56+y),!f||(this.spray.step(e,t,this.clock),!y))return;let b=t.beginComputePass({label:`交互波纹`});for(let e=0;e<f;e++){let t=this.groups[this.phase],n=p&&e===f-1;b.setPipeline(n?r.disturb:r.wave),b.setBindGroup(0,n?t.disturb:t.advance),b.dispatchWorkgroups(...this.grid),this.phase=1-this.phase}b.setPipeline(r.smooth),b.setBindGroup(0,this.groups[this.phase].smooth),b.dispatchWorkgroups(...this.grid),b.end(),this.sampleHeight(t,e.swimmer)}destroy(){this.spray.destroy(),this.slopes.destroy(),this.basin.rise=0,this.height.mapState===`unmapped`&&this.height.destroy(),this.height=null,this.params.destroy(),this.sources.destroy(),this.banks.destroy()}};function tl(e,t,r,i,a){let{gpu:o,pipes:s,world:c}=e,l=r(`水后场景色与深度`,t).createView(),[u,,d]=i.colorAttachments,f=H(o,s.refraction,{2:u.view,3:a,16:d.view}),p=o.createSampler({addressModeU:`repeat`,addressModeV:`repeat`}),m={...i,label:`水体合成`,colorAttachments:i.colorAttachments.map(e=>({...e,loadOp:`load`}))},h=ss(e,r),g=new Map,_=c.basins.map(t=>{let n=`${!!t.channel}/${!!t.outline}/${t.flow}`;return g.has(n)||g.set(n,ns(e,t)),new el(e,t,l,r,g.get(n),h,p)}),v=new n;function y(t){let n=e.camera.position;return t.contains(n)?!0:e.frustum.intersectsBox(t.bounds)?t.channel?t.channel.strips.some(({box:t,sight:r})=>e.frustum.intersectsBox(t)?t.distanceToPoint(n)<35||r.some(t=>e.frustum.containsPoint(t)&&c.body.clearSight(n,t)):!1):t.bounds.distanceToPoint(n)>12?(t.bounds.getCenter(v),c.body.clearSight(n,v)?!0:t.sight.some(t=>e.frustum.containsPoint(t)&&c.body.clearSight(n,t))):!0:!1}return{draw(t){let n=_.filter(e=>y(e.basin));if(!n.length)return;for(let e of new Set(n.map(e=>e.wind)))e.update(t);for(let r of n)r.step(e,t),e.graphics.quality>0&&r.projectsLight&&(!r.basin.channel||e.camera.position.z<r.basin.level+.4)&&r.light.draw(t);V(t,s.refraction,f,l);let r=t.beginRenderPass(m);r.setPipeline(s.water);for(let e of n)r.setBindGroup(0,e.surface),r.draw(3);r.setPipeline(s.spray);for(let e of n)e.spray.active&&e.spray.draw(r);r.end()},destroy(){h.destroy();for(let e of g.values())e.destroy();for(let e of _)e.destroy()}}}var nl=`fn fbm2(v:vec2f)->f32{
  let a=floor(v);
  let b=fract(v);
  let t=b*b*(3.-2.*b);
  return mix(mix(noise21(a),noise21(a+vec2f(1.,0.)),t.x),
    mix(noise21(a+vec2f(0.,1.)),noise21(a+1.),t.x),t.y);
}

// 水边的长草和泥滩一片高一片低。
fn reedPatch(uv:vec2f)->f32 {
  return smoothstep(.38,.62,fbm2(uv*.23+9.)*.7+fbm2(uv.yx*.61+4.)*.3);
}


// 水线到湿土上缘 18 cm（paving.outskirts）。岸坡上的滩痕与浸水坡脚在水线连续。
fn shoreCover(uv:vec2f,height:f32)->vec2f {
  let patchiness=fbm2(uv*.2);
  let bank=patchiness+fbm2(uv*.79)-1.;
  let rooted=reedPatch(uv);
  let relief=.18*(bank+rooted-.5);
  let cover=smoothstep(-.09,.09,height+relief);
  let mud=smoothstep(-.77,-.18,height+relief);
  return vec2f(cover,mud);
}
`,rl=`// 涂层用两端底色，玻璃用透射与反射色。末行共用密度、起伏斜率与粗糙度范围。
struct Facade {
  base: vec4f,
  coat: vec4f,
  finish: vec4f,
}

struct SurfaceFinishes {
  // 实体表面的粗糙度、金属度和正入射反射率，底色由材质或面角色给出。
  solid: array<array<vec3f, 128>, 2>,
  facade: array<Facade>,
}

@group(0) @binding(32) var<storage, read> finishes: SurfaceFinishes;

// Gustavson / McEwan 的二维单纯形噪声。径向核同时给出高度和斜率，
// 不会像方格插值那样在每条横竖网格线上把一个方向的斜率强制归零。
fn grainCorner(p: vec2f, cell: vec2f) -> vec3f {
  let d = p - vec2f(cell.x - .5 * cell.y, cell.y);
  let angle = noise21(cell) * 6.283185;
  let axis = vec2f(cos(angle), sin(angle));
  let h = dot(d, axis);
  let r = max(.8 - dot(d, d), 0.);
  let r3 = r * r * r;
  return r3 * vec3f(r * axis - 8. * d * h, r * h);
}

fn coating(p: vec2f) -> vec3f {
  let skew = vec2f(p.x + .5 * p.y, p.y);
  let cell = floor(skew);
  let f = fract(skew);
  let side = select(vec2f(0., 1.), vec2f(1., 0.), f.x > f.y);
  let sum = grainCorner(p, cell) + grainCorner(p, cell + side) + grainCorner(p, cell + 1.);
  return sum * (10.9 * .5) + vec3f(0., 0., .5);
}

fn facadeSlope(face: vec3f, grad: vec2f) -> vec3f {
  let vertical = select(vec3f(0., grad), vec3f(grad.x, 0., grad.y), abs(face.y) > abs(face.x));
  let g = select(vertical, vec3f(grad, 0.), abs(face.z) > .72);
  return g - face * dot(g, face);
}

// 与 fbm2 相同的插值，同时求高度梯度，法线和粗糙度不必分别采样。
fn glassGrain(p: vec3f, face: vec3f, slope: f32) -> vec4f {
  let q = wallPlane(p, face);
  let cell = floor(q);
  let f = fract(q);
  let t = f * f * (3. - 2. * f);
  let a = noise21(cell);
  let b = noise21(cell + vec2f(1., 0.));
  let c = noise21(cell + vec2f(0., 1.));
  let d = noise21(cell + 1.);
  let x = mix(a, b, t.x);
  let y = mix(c, d, t.x);
  let grad = vec2f(mix(b - a, d - c, t.y), y - x) * (6. * f * (1. - f) * slope);
  return vec4f(facadeSlope(face, grad), mix(x, y, t.y));
}

fn facadeMetal(i: Pixel, n: vec3f, scanX: vec3f, scanY: vec3f) -> Material {
  let m = finishes.facade[u32(-1 - i.variant)];
  let field = wallPlane(i.band.xyz, normalize(cross(scanX, scanY)));
  let color = mix(m.base.rgb, m.coat.rgb, fbm2(field * m.coat.w));
  let f = m.finish;
  let size = max(length(scanX), length(scanY)) * f.x;
  var grain = vec4f(0., 0., 0., .5);
  if (size < 1.) {
    let sample = coating(wallPlane(i.world * f.x, n));
    let near = vec4f(facadeSlope(n, sample.xy * f.y), sample.z);
    grain = mix(near, grain, smoothstep(.35, 1., size));
  }
  return pbr(color, normalize(n - grain.xyz), mix(f.z, f.w, grain.w), m.base.w, 1.);
}

fn facadeGlass(i: Pixel, face: vec3f, v: vec3f, ambient: vec3f, openness: f32) -> Pane {
  let m = finishes.facade[u32(-1 - i.variant)];
  let f = m.finish;
  var n = face;
  var rough = f.z;
  var diffuse = vec3f(0.);
  if (f.x > 0.) {
    let wave = glassGrain(i.world * f.x, face, f.y);
    n = normalize(face - sign(dot(face, i.normal)) * wave.xyz);
    rough = mix(f.z, f.w, sat((wave.w - .26) / .52));
  } else {
    // 夹胶和雨篷中只有 Principled 的非透射部分参与漫反射。
    diffuse = i.base * f.y;
  }
  let reflectance = sat(m.base.w + m.coat.w * fifth(1. - sat(dot(face, v))));
  let weight = reflectance * m.coat.rgb;
  let through = (1. - reflectance) * m.base.rgb;
  let scattered = diffuse * (1. - reflectance) * ambient;
  let sun = scene.sun.xyz;
  let h = normalize(sun + v);
  let nv = sat(dot(n, v));
  let lobe = ggx(sat(dot(n, h)), nv, sat(dot(n, sun)), rough) * smoothstep(0., .08, nv);
  let direct = weight * scene.daylight.rgb * (openness * lobe);
  return transparent(through, scattered + direct, n, rough, weight, ambient);
}
`,il=`// 以局部米制坐标算胶毯接缝。像素比缝宽时按覆盖率衰减。
fn matJoint(xy: vec2f, span: f32, line: vec4f, profile: vec2f) -> f32 {
  let d = abs(xy - line.xy);
  let radius = max(profile.x, span);
  let fade = sat((line.w - d.x) / (line.w - line.z));
  return profile.y * fade * sat(1. - d.y / radius) * profile.x / radius;
}

// 池岸的顶点 UV 采样模型湿度，砖缝、胶毯接缝都按局部米制坐标定位。
fn deckMaterial(i: Pixel, n: vec3f, g: Gradients) -> Material {
  let data = floors.materials[u32(i.variant - 1)];
  let uv = clamp(i.uv, vec2f(.0005), vec2f(.9995));
  let wet = page(linearWrap, p_trimPool, uv, g.dx, g.dy);
  let dx = g.scanX.xy;
  let dy = g.scanY.xy;
  let span = abs(dx) + abs(dy);

  if (data.tile.x < 0.) {
    let scale = data.first.a;
    let fade = 1. - smoothstep(.25, 1., g.footprint * scale);
    var grain = .5;
    var normal = n;
    if (fade > 0.) {
      let p = i.band.xy * scale;
      let h = fbm2(p);
      let slope = 2. * (h - vec2f(fbm2(p + vec2f(.5, 0.)), fbm2(p + vec2f(0., .5))));
      normal = relief(n, g.px, g.py, dx, dy, slope * scale * data.second.a * fade);
      grain += (h - .5) * fade;
    }
    let rubber = mix(data.first.rgb, data.second.rgb, grain);
    let color = mix(rubber * wet.g, data.grout.rgb, wet.a);
    let lines = floors.materials[u32(-data.tile.x) - 1u];
    let seam = max(
      matJoint(i.band.xy, span.y, lines.first, data.paint.xy),
      matJoint(i.band.xy, span.y, lines.second, data.paint.zw)
    );
    return dielectric(color * mix(vec3f(1.), data.tile.yzw, seam), normal, wet.b);
  }

  // 沿用地砖的缝隙覆盖率、砖色和凹缝法线。清漆与底层按粗糙度平方合成。
  let xy = i.band.xy - data.paint.xy;
  var tile = i;
  tile.variant = -i.variant;
  tile.uv = xy / data.tile.xy;
  var grad = g;
  grad.dx = dx / data.tile.xy;
  grad.dy = dy / data.tile.xy;
  var surface = floorMaterial(tile, n, grad);
  surface.roughness = sqrt(mix(data.first.a * data.first.a, data.second.a * data.second.a, wet.r * wet.r));
  surface.f0 = data.grout.a;

  // swim_surface.tiled 的正弦防滑槽。低于两像素一周期时收敛到整周期平均色。
  let axis = select(vec2f(0., 1.), vec2f(1., 0.), data.paint.z > 0.);
  let frequency = abs(data.paint.z);
  let fade = 1. - smoothstep(.15, .5, dot(span, axis) * frequency);
  var shade = .945599;
  if (fade > 0.) {
    let phase = dot(xy, axis) * frequency * 6.2831853;
    let mask = (.5 - .5 * cos(phase)) / .375;
    shade = mix(shade, mix(.56, 1.089, sat(mask)), fade);
    let slope = -3.14159265 * frequency * sin(phase) * data.paint.w / .375;
    surface.normal = relief(surface.normal, g.px, g.py, dx, dy, axis * slope * fade * (1. - step(1., mask)));
  }
  surface.color *= shade * wet.g;
  return surface;
}
`,al=`// 错缝墙砖与板砖共享 Floor 表。paint.z 为两道嵌带之间的皮数，w 区分墙、柱、旧砖和压顶。
fn bondSurface(i: Pixel, N0: vec3f, g: Gradients) -> Material {
  let data = floors.materials[u32(-1 - i.variant)];
  let rows = data.paint.z;
  let kind = data.paint.w;
  let pier = kind == 1.;
  let plinth = kind == 0. && i.base.r < i.base.g;
  // 窗套横面和门额底面有些只展开了横向，整面共用一个标高。此时按水平面铺砖。
  let flat = abs(N0.z) > .8 && abs(g.dx.x * g.dy.y - g.dx.y * g.dy.x) < .001 * length(cross(g.px, g.py));
  let uv = select(i.uv, i.world.xy, flat);
  let dx = select(g.dx, g.px.xy, flat);
  let dy = select(g.dy, g.py.xy, flat);
  let pitch = select(data.tile.xy, vec2f(.75, .42), plinth);
  let gap = select(data.tile.z, .0032 * .6, plinth);
  let area = max(abs(dx) + abs(dy), vec2f(.00025));
  let span = area / pitch;
  var q = uv / pitch;
  if (!plinth && (i32(floor(q.y)) & 1) == 0) { q.x += .5; }

  // 先缩到单位格再积分，保留远离原点的毫米缝。侧视跨过多行时竖缝收敛到平均宽度。
  let width = 2. * gap / pitch;
  let axis = fract(q + .5 * width);
  let cover = (lineIntegral(axis + .5 * span, width) - lineIntegral(axis - .5 * span, width)) / span;
  let vertical = mix(cover.x, width.x, smoothstep(.3, 1., span.y));
  let seam = sat(1. - (1. - vertical) * (1. - cover.y));
  let tint = mix(.5, noise21(floor(q)), 1. - smoothstep(.25, 1., max(span.x, span.y)));
  var brick = mix(data.first.rgb, data.second.rgb, tint);
  var mortar = data.grout.rgb;
  var exposure = 1.;
  if (plinth) {
    brick = mix(vec3f(.233, .237, .242), vec3f(.18, .184, .192), tint);
    mortar = vec3f(.078, .074, .073);
  } else if (rows > 0. && !flat) {
    // 模型将第一道嵌带的下沿写在 V=0。负 V 的山墙下部和弧梁都沿同一砖网延伸。
    let phase = vec2f(fract(q.y / rows));
    let radius = vec2f(.5 * span.y / rows);
    let stripe = vec2f(1. / rows);
    let band = sat((lineIntegral(phase + radius, stripe).x - lineIntegral(phase - radius, stripe).x) * rows / span.y);
    if (pier) {
      let core = abs(i.base.r - .5 * i.base.b) <= .345 * i.base.b;
      exposure = select(band, 1., core);
    } else {
      brick = mix(brick, vec3f(.325, .083 + .011 * tint, .042), band);
    }
  }

  let fine = 1. - smoothstep(.002, .016, max(area.x, area.y));
  var color = mix(brick, mortar, seam);
  var roughness = data.first.w;
  if (pier && exposure < 1.) {
    let grain = mix(.5, fbm2(uv * 65.), fine);
    let sand = mix(vec3f(.505, .427, .329), vec3f(.751, .677, .598), grain);
    color = mix(sand, color, exposure);
  } else if (kind == 2.) {
    // 旧陶砖的返潮与挂雨距离取自斜跑和门额的原始 UV，随各自坡度变化。
    let foot = 3. * (i.base.r - i.base.g);
    let top = 3. * i.base.b;
    let dirt = fbm2(uv * 3.1);
    let rim = sat((.253 - foot) / .238) * mix(.38, .83, sat((dirt - .29) / .36));
    let rain = runoff(uv * vec2f(15.7, 1.38), top - .01, .395, vec4f(.387, .653, .095, .58));
    let wet = max(rim, rain);
    let fade = .713 * sat((brightness(color) - .255) / .251);
    color = mix(vec3f(max(color.r, max(color.g, color.b))), color, .65) * .76;
    color = mix(color, vec3f(.17, .151, .124), fade);
    color *= mix(.71, 1.075, sat((dirt - .29) / .39)) * mix(vec3f(1.), vec3f(.314, .332, .31), wet);
    roughness = mix(.76, .52, sat((wet - .12) / .72));
  } else if (kind == 3.) {
    let dirt = fbm2(uv * 6.3);
    color *= mix(.61, 1.051, sat((dirt - .31) / .38));
    roughness = mix(.47, .76, sat((dirt - .3) / .36));
  }

  var N = N0;
  if (fine > 0.) {
    let edge = (fract(q + .5) - .5) * pitch;
    let ramp = max(area, vec2f(gap));
    let profile = 1. - smoothstep(vec2f(0.), ramp, abs(abs(edge) - gap));
    let slope = -sign(edge) * profile * data.tile.w * min(vec2f(1.), gap / ramp) / ramp;
    N = relief(N, g.px, g.py, dx, dy, slope * exposure * fine);
  }
  return pbr(color, N, roughness, 0., 1.);
}
`,ol=`// 同一份 Blender 板砖表供木板、漆线、抛光砖和拼石读取。所有宽度按米记录。
struct Floor {
  first: vec4f,  // 底色和最小粗糙度
  second: vec4f, // 底色和最大粗糙度
  grout: vec4f,  // 缝色和清漆合并后的 F0
  tile: vec4f,   // 长、宽、半缝宽、起伏
  paint: vec4f,  // 漆覆盖率、磨耗
}

struct FloorTable {
  forecourt: array<u32, 10440>, // 广场 360 行，每行 29 个字
  materials: array<Floor>,
}
@group(0) @binding(29) var<storage, read> floors: FloorTable;

// 周期方波的积分。斜视时一个像素可覆盖多条板缝，直接算出它在两轴的覆盖比例。
fn lineIntegral(p: vec2f, width: vec2f) -> vec2f {
  return floor(p) * width + min(fract(p), width);
}
`,sl=`// 磨石原色由细粒和拼缝相乘，再让共享斑点石扫描决定粗糙度与法线。
fn terrazzo(i: Pixel, n: vec3f, g: Gradients, data: Floor, tint: vec3f) -> Material {
  let scale = -data.tile.w;
  let span = g.footprint * scale;
  var tone = .5;
  if (span < 1.) {
    let face = cross(g.scanX, g.scanY);
    var q = wallPlane(i.band.xyz, normalize(face)) * scale;
    var weight = 1.;
    var total = 0.;
    var grain = 0.;
    // 各倍频分别按像素足迹衰减。0.62 将值噪声的标准差对齐模型归一化 Perlin。
    for (var j = 0; j <= i32(ceil(data.paint.z)); j++) {
      let amplitude = weight * sat(data.paint.z + 1. - f32(j));
      let footprint = span * exp2(f32(j));
      if (footprint < 1.) {
        grain += amplitude * (fbm2(q) - .5) * (1. - smoothstep(.25, 1., footprint));
      }
      total += amplitude;
      weight *= data.grout.a;
      q = q * 2. + vec2f(19., 71.);
    }
    tone += .62 * grain / total;
  }
  let level = sat((tone - data.paint.x) / (data.paint.y - data.paint.x));
  var stone = i;
  stone.band.w = data.paint.w / 127.;
  stone.base *= tint * mix(data.first.a, data.second.a, level);
  return scanSurface(stone, g.px, g.py, g.dx, g.dy, n, g.scanX, g.scanY);
}

fn floorMaterial(i: Pixel, n: vec3f, g: Gradients) -> Material {
  let data = floors.materials[u32(-1 - i.variant)];
  let pitch = data.tile.xy;
  let span = max(abs(g.dx) + abs(g.dy), vec2f(.00025));
  let xy = i.uv * pitch;
  let area = span * pitch;
  let fine = 1. - smoothstep(.002, .016, max(area.x, area.y));

  let maple = i.tag == 38u;
  var uv = i.uv;
  if (maple) {
    // 木板端缝沿行错开，彩漆和木地板共享局部坐标。
    uv.x += noise21(vec2f(floor(uv.y), 18.)) / pitch.x;
  }
  let gap = data.tile.z;
  let width = 2. * gap / pitch;
  let axis = uv + .5 * width;
  let along = (lineIntegral(axis + .5 * span, width) - lineIntegral(axis - .5 * span, width)) / span;
  let seam = sat(1. - (1. - along.x) * (1. - along.y));
  let tint = mix(.5, noise21(floor(uv)), 1. - smoothstep(.4, 1.3, max(span.x, span.y)));
  var color = mix(data.first.rgb, data.second.rgb, tint);
  if (data.tile.w < 0.) {
    return terrazzo(i, n, g, data, mix(color, data.grout.rgb, seam));
  }
  let distanceToJoint = (fract(uv + .5) - .5) * pitch;
  let ramp = max(area, vec2f(gap));
  let profile = 1. - smoothstep(vec2f(0.), ramp, abs(abs(distanceToJoint) - gap));
  var slope = -sign(distanceToJoint) * profile * data.tile.w * min(vec2f(1.), gap / ramp) / ramp;
  if (i.tag == 50u) {
    let p = .5 * i.uv;
    let radius = .25 * span;
    let white = 2. * (lineIntegral(p + radius, vec2f(.5)) - lineIntegral(p - radius, vec2f(.5))) / span;
    let parity = .5 + 2. * (white.x - .5) * (white.y - .5);
    let flecks = .87 + .37 * (fbm2(xy * 273.) - .5) * fine;
    // 新疆部圆厅以厅心为棋盘交点，同相格为灰石，缝色按原料的乘色叠加。
    let tile = mix(data.first.rgb, data.second.rgb, sat(parity));
    color = tile * flecks * mix(vec3f(1.), data.grout.rgb, seam);
    let normal = relief(n, g.px, g.py, g.dx, g.dy, slope);
    return Material(color, normal, data.first.a, 0., 1., data.grout.a);
  }

  var gloss = fbm2(xy * 1.92);
  if (maple) {
    let grain = .5 + (fbm2(xy * vec2f(5.2, 139.)) - .5) * fine;
    let satin = fbm2(xy * vec2f(.98, 13.));
    let pigment = data.paint.x;
    let grainContrast = mix(.61, .09, pigment);
    // 实际漆线的缺口只在细看时分辨。长纤维、细粒相互独立，抑制远处的方块状破漆。
    let scuff = .5 + (fbm2(xy * vec2f(6.3, 8.6)) - .5) * .42;
    let scratches = .13 * (fbm2(xy * vec2f(26., 87.)) - .5);
    let wear = sat((scuff + scratches + .29 * grain - .814) / .098);
    let intact = mix(1., pow(1. - wear, data.paint.y), 1. - smoothstep(.012, .08, g.footprint));
    color = mix(color, i.base, pigment * intact);
    color += 2. * min(color, 1. - color) * (grain - .5) * grainContrast;
    gloss = sat((satin + .25 * grain - .31) / .63);
    // 纵向细纹对倒影的影响大于对漫反射的影响。
    let crossGrain = (satin - .5) * 13. + (grain - .5) * 8.34;
    slope = .27 * slope + vec2f(0., crossGrain * data.tile.w);
  }
  let normal = relief(n, g.px, g.py, g.dx, g.dy, slope);
  let rough = mix(data.first.a, data.second.a, gloss);
  let grout = select(seam, seam * .55, maple);
  return Material(mix(color, data.grout.rgb, seam), normal,
    mix(rough, .55, grout), 0., 1., mix(data.grout.a, .04, grout));
}
`,cl=`// 从高模按裁片烘入的物体空间法线。桌面印花在局部米制坐标正读，不随四款展开图缩小。
fn deskCover(i:Pixel,N:vec3f,g:Gradients)->Material{
  let p=i.band.xyz;
  let axis=vec2f(cos(i.band.w),sin(i.band.w));
  let map=original(p_deskCloth,i.uv,g.dx,g.dy)*2.-1.;
  let folded=vec3f(mat2x2f(axis,vec2f(-axis.y,axis.x))*map.xy,map.z);
  // 在薄裙背面也朝观察侧取光，用透过褶面的散射保留柔和的暗部。
  let facing=select(-folded,folded,dot(N,folded)>0.);
  let normal=normalize(mix(N,facing,.82*(1.-smoothstep(.008,.035,g.footprint))));
  var color=i.base;
  let span=vec2f(.060,-.030);
  let uv=(p.yx-vec2f(-.240,-.153))/span+.5;
  if(all(uv>=vec2f(0.)) && all(uv<vec2f(1.)) && p.z>.75){
    let ink=original(p_deskPrint,uv,g.scanX.yx/span,g.scanY.yx/span);
    color=mix(mix(color,vec3f(.59,.057,.084),ink.r),vec3f(.11,.13,.16),ink.g);
  }
  let sheen=1.-abs(dot(normal,normalize(scene.eye.xyz-i.world)));
  color*=1.+.14*sheen*sheen;
  return Material(color,normal,.84,0.,1.,.018);
}

// 同一把椅的背板和座板一起泛黄。不同桌、椅按各自的实例原点取样。
fn deskWood(i:Pixel,N:vec3f,g:Gradients)->Material{
  let p=i.band.xyz;
  let seat=i.variant==-1;
  let back=seat && p.z>.5;
  let xy=select(p.xy,p.yz-vec2f(0.,.66),back);
  var halfSize=select(vec2f(.2045,.3),vec2f(.228,.31),i.variant==-3);
  var radius=select(.014,.016,i.variant==-3);
  if(seat){
    halfSize=select(vec2f(.178,.1885),vec2f(.195,.091),back);
    radius=select(.045,.039,back);
  }
  let corner=abs(xy)-halfSize+radius;
  let edge=radius-length(max(corner,vec2f(0.)))-min(0.,max(corner.x,corner.y));
  let hue=noise21(i.uv);
  let bleach=noise21(i.uv.yx);
  let grain=xy.yx*vec2f(1.,4.)+i.uv;
  let dx=select(g.scanX.yx,g.scanX.zy,back)*vec2f(1.,4.);
  let dy=select(g.scanY.yx,g.scanY.zy,back)*vec2f(1.,4.);
  let grainValue=brightness(atlas(wood,grain,dx,dy));
  let scuff=fbm2(xy*45.+i.uv);
  let wear=(1.-smoothstep(0.,.002+.012*scuff,edge))*scuff;
  // dp171d 的蜜黄、暗黄和浅黄。浅色底木在常碰到的圆角显露。
  let amber=mix(vec3f(191.,136.,48.),vec3f(230.,179.,62.),hue);
  let tint=mix(amber,vec3f(237.,192.,94.),sat(bleach*bleach+.28*(grainValue-.5)));
  let color=mix(tint,vec3f(243.,211.,151.),wear);
  return dielectric(linearize(color/255.),N,.42+.12*bleach+.18*wear);
}
`,ll=`struct Gradients {
  dx:vec2f, dy:vec2f,
  px:vec3f, py:vec3f,
  scanX:vec3f, scanY:vec3f,
  footprint:f32,
}

fn wallPlane(p:vec3f,N:vec3f)->vec2f{
  return select(select(p.yz,p.xz,abs(N.y)>abs(N.x)),p.xy,abs(N.z)>.72);
}

// 四格覆盖图共用一个纹理页。上、下以模型的 UV 原点为准。
fn sportsMap(tile:vec2f,uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  return original(p_sports,(tile+clamp(uv,vec2f(.005),vec2f(.995)))*.5,dx*.5,dy*.5);
}

fn sportsHash(cell:vec2f)->vec3f{
  var p=fract(cell.xyx*vec3f(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}

// 取最近的散粒和同一颗粒的切面。坡度只改变真实太阳的反光方向。
fn chip(q:vec2f)->vec4f{
  let base=floor(q-.5);
  var id=base;
  var d=4.;
  for(var j=0u;j<4u;j++){
    let cell=base+vec2f(f32(j&1u),f32(j>>1u));
    let delta=q-cell-.5-.78*(sportsHash(cell).xy-.5);
    let metric=dot(delta,delta);
    if(metric<d){id=cell;d=metric;}
  }
  return vec4f(sportsHash(id+83.37),sqrt(d));
}

fn wallTiles(i:Pixel,N0:vec3f,g:Gradients)->Material{
  if (i.tag == 8u && i.variant < 0) { return bondSurface(i, N0, g); }
  var N=N0;
  var color=i.base;
  let k=i.tag;
  let uv=i.uv;
  let plane=wallPlane(i.world,N);
  // 换色只在完整砖缝处发生，连续墙面沿用同一行距，墙脚和角部读取模型实测校准值。
  let pitch=scene.effects.x;
  let metric=dot(abs(g.dx)+abs(g.dy),vec2f(1.))>.00001;
  var tx=select(plane,uv,metric);
  let du=select(wallPlane(g.px,N),g.dx,metric);
  let dv=select(wallPlane(g.py,N),g.dy,metric);
  var dark=k==31u;
  var pale=k==33u || k==8u || k==89u || k==120u;
  var plinth=false;
  if(k==34u || k==35u){
    let band=i.band.xy+i.band.zw*(.5-fract(tx.y/pitch));
    let phase=abs(fract(.5*max(-1.,band.y)+.5)*2.-1.);
    plinth=band.x<0.;
    dark=phase>=.064 && phase<.14;
    pale=plinth || phase<.064 || (k==35u && band.y>0.);
  }else if(k==30u || k==119u){
    // 只在有实拍校准的墙面上跨前两道白腰带调两皮，普通红墙保持四皮点距。
    let row=tx.y/pitch;
    plinth=row< -19.;
    pale=plinth;
    if(k==30u && i.band.x>.5){
      tx.y-=2.*pitch*(step(5.,row)+step(83.,row));
    }
  }
  let scale=1./(select(24.,12.,dark || pale)*pitch);
  let coord=tx*scale;
  let gx=du*.83*scale;
  let gy=dv*.83*scale;
  if(dark || pale){
    let tile=original(select(p_white,p_dark,dark),coord,gx,gy);
    let glazed=linearize(tile);
    color=select(glazed,glazed*color/vec3f(.74,.73,.66),k==8u);
    if(k==120u){color*=vec3f(.52,.384,.319);}
    if(plinth && !dark){color*=vec3f(.205,.204,.215);}
  }else{
    var tile=original(p_brick,coord,gx,gy);
    if(k==119u){tile=max(tile,.91*vec3f(.778,.502,.417));}
    color=linearize(tile)*vec3f(1.03,.95,.94);
  }
  // 与釉色共用行位和微分。RGB 分别是高度、粗糙度、遮蔽，均为线性数据。
  let layer=select(select(p_brickRelief,p_whiteRelief,pale),p_darkRelief,dark);
  let detail=original(layer,coord,gx,gy);
  let ao=detail.b;
  let near=1.-smoothstep(.009,.026,g.footprint);
  if(near>0.){
    // 源图每皮 48 像素。以米制差分计算斜率，减小斜视和远处的采样闪烁。
    let h=max(pitch/48.,.5*g.footprint);
    let stepUV=vec2f(h*scale,0.);
    let slope=vec2f(
      original(layer,coord+stepUV,gx,gy).r-original(layer,coord-stepUV,gx,gy).r,
      original(layer,coord+stepUV.yx,gx,gy).r-original(layer,coord-stepUV.yx,gx,gy).r);
    let depth=select(.81*.0042,.69*.0036,k==34u || k==35u);
    let strength=select(depth,.86*.0041,k==88u || k==89u);
    N=relief(N,g.px,g.py,du,dv,slope*(-near*strength/(2.*h)));
  }
  if(k==88u || k==89u){
    let dirt=runoff(plane*vec2f(13.,2.2),i.band.x,.482,vec4f(.39,.65,.01,.31));
    let tone=select(select(vec3f(.91,.87,.78),vec3f(.369,.317,.299),i.base.r<.46),vec3f(.82,.78,.75),k==88u);
    color=mix(color*tone,vec3f(.192,.141,.11),dirt);
  }
  return pbr(color,N,detail.g,0.,ao);
}

fn seatPaint(i:Pixel,N:vec3f,g:Gradients)->Material{
  let k=i.tag;
  let uv=i.uv;
  let flatness=abs(N.z);
  let plane=wallPlane(i.world,N);
  let near=1.-smoothstep(.005,.027,g.footprint);
  let powder=.42*fbm2(plane*38.)+.58*fbm2(plane*95.);
  let age=sat(i.band.x+clamp((powder-.49)*.20,-.095,.095)*near);
  let blue=mix(vec3f(.021,.32,.66),vec3f(.421,.613,.706),age);
  let yellow=mix(vec3f(.98,.49,.024),vec3f(.787,.597,.241),age);
  let dust=runoff(plane*47.,i.band.y,.11,vec4f(.392,.642,.03,.44));
  let ring=abs(length(i.band.zw-vec2f(0.,.086))-.0374);
  let groove=(1.-smoothstep(.0005,.0023+g.footprint,ring))*.0019/(.0019+g.footprint);
  let scuff=smoothstep(.65,.9,fbm2(plane*vec2f(52.,395.)))*near*flatness;
  var color=mix(select(blue,yellow,k==83u),vec3f(.124,.108,.086),dust);
  if(k==82u && i.band.x>.9 && near>0.){
    let scratch=original(p_standWear,clamp(uv,vec2f(.003),vec2f(.997)),g.dx,g.dy).r;
    let t=select(.90,.97,uv.x<.5);
    color=mix(color,vec3f(.105,.077,.063),near*scratch*sat((i.band.x-t)/(1.-t)));
  }
  color=color*(1.-.76*groove)+.046*scuff;
  let wear=select(0.,near*(powder-.5)*.28+scuff*.21,k==82u);
  return dielectric(color,N,sat(mix(.44,.75,age)+.18*dust+.12*wear));
}

fn roofMembrane(i:Pixel,N:vec3f,g:Gradients)->Material{
  let p=i.world;
  let uv=i.uv;
  let field=page(linearWrap,p_roof,uv,g.dx,g.dy);
  let speckle=fbm2(p.xy*81.);
  let chip=.13*smoothstep(.37,.67,fbm2(p.xy*24.));
  let tone=field.r-field.a*chip;
  let mid=vec3f(.214,.201,.189);
  let worn=mix(vec3f(.079,.068,.064),mid,sat((tone-.18)/.23));
  var color=mix(worn,vec3f(.568,.558,.49),sat((tone-.41)/.47));
  color*=mix(vec3f(1.),vec3f(.162,.134,.131),field.g);
  let folds=i.band.xy;
  let run=folds.x+floor(folds.y)*3.17;
  let side=fract(folds.y);
  let end=fract(run/9.55)*9.55;
  let edge=min(min(side,1.-side),min(end,9.55-end));
  let spread=max(g.footprint*1.5,.005);
  let joint=1.-smoothstep(.002,.014+spread,edge);
  let narrow=1.-smoothstep(.01,.1,spread);
  color*=1.-.15*joint*narrow;
  color*=mix(1.,.8+.32*speckle,1.-smoothstep(.002,.024,g.footprint));
  color*=1.-.12*(field.b-.35);
  return dielectric(color,N,mix(.71,.55,field.g));
}

// 用两个相邻像素的滤后高度差还原世界空间坡度，斜视时一并计入投影缩短。
fn pavingNormal(N:vec3f,g:Gradients,delta:vec2f,depth:f32)->vec3f{
  let u=cross(g.py,N);
  let v=cross(N,g.px);
  let det=dot(g.px,u);
  let slope=u*delta.x+v*delta.y;
  return normalize(N-sign(det)*slope*(depth/max(abs(det),1e-10)));
}

fn redBrick(cell:vec2i)->f32{
  let index=vec2u(clamp(cell,vec2i(0),vec2i(919,359)));
  let bits=floors.forecourt[index.y*29u+index.x/32u];
  return f32((bits>>(index.x%32u))&1u);
}

// 低档整页只有 256 像素，不能用它区分横向 920 块砖。近处按像素与砖格
// 在两轴的交叠长度合成四格，覆盖超过一整砖后逐渐交给原图的 mip。
fn redCoverage(uv:vec2f,g:Gradients,far:f32)->f32{
  let pos=uv/.109+vec2f(320.,70.);
  let width=(abs(g.dx)+abs(g.dy))/.109;
  let span=max(width.x,width.y);
  if(span>=2.){return far;}
  let cell=vec2i(floor(pos-.5));
  let w=clamp((fract(pos-.5)-.5)/max(width,vec2f(.0001))+.5,vec2f(0.),vec2f(1.));
  let a=mix(redBrick(cell),redBrick(cell+vec2i(1,0)),w.x);
  let b=mix(redBrick(cell+vec2i(0,1)),redBrick(cell+vec2i(1,1)),w.x);
  return mix(mix(a,b,w.y),far,smoothstep(1.,2.,span));
}

fn forecourtBrick(i:Pixel,N:vec3f,g:Gradients)->Material{
  let uv=i.uv;
  let size=vec2f(.109)*vec2f(920.,360.);
  let origin=vec2f(320.,70.);
  let parquet=original(p_forecourt,uv/size+origin/vec2f(920.,360.),g.dx/size,g.dy/size);
  let detail=.872;
  let stone=original(p_wear,uv/detail,g.dx/detail*.81,g.dy/detail*.81);
  // G 已含广场 A 的逐砖实拍明暗，并以 .84 压入可存范围。
  var center=parquet;
  if(g.footprint<.084){
    let cell=(floor(uv/.109)+.5+origin)/vec2f(920.,360.);
    center=original(p_forecourt,cell,vec2f(0.),vec2f(0.));
  }
  let mask=redCoverage(uv,g,parquet.r);
  let blend=smoothstep(.01,.063,g.footprint);
  let color=mix(i.base,vec3f(.386,.142,.101),mask)*(mix(center.g,parquet.g,blend)/.84)*stone.r*1.46;
  // 广场原图已包含凹缝。沿用模型的两层粗糙度和 5 mm 高度图。
  let rough=mix(center.b,parquet.b,blend)*stone.b;
  var normal=N;
  if(g.footprint<.031){
    let sx=g.dx/detail*.81;
    let sy=g.dy/detail*.81;
    let height=vec2f(original(p_wear,uv/detail+sx,sx,sy).g,original(p_wear,uv/detail+sy,sx,sy).g);
    normal=pavingNormal(N,g,(height-stone.g)/.81,.005*.84);
  }
  return dielectric(color,normal,rough);
}

// 正门平台「实尺度矿物与凿面」的线性颜色渐变。输入为斑点石的线性灰度。
fn landingMineral(x:f32)->vec3f{
  let a=vec3f(.11,.091,.076);
  let b=vec3f(.26,.236,.202);
  let c=vec3f(.62,.594,.56);
  let d=vec3f(.912,.901,.865);
  let e=vec3f(1.04,1.034,1.024);
  let f=vec3f(1.23,1.24,1.26);
  let g=vec3f(1.79,1.81,1.85);
  let h=vec3f(2.09,2.13,2.15);
  if(x<.047){return mix(a,b,x/.047);}
  if(x<.088){return mix(b,c,(x-.047)/.041);}
  if(x<.141){return mix(c,d,(x-.088)/.053);}
  if(x<.237){return mix(d,e,(x-.141)/.096);}
  if(x<.48){return mix(e,f,(x-.237)/.243);}
  if(x<.66){return mix(f,g,(x-.48)/.18);}
  return mix(g,h,sat((x-.66)/.2));
}

fn landingPits(height:f32)->f32{
  return sat((.795-height)/.115);
}

fn landingStone(i:Pixel,N0:vec3f,g:Gradients)->Material{
  var N=N0;
  var color=i.base;
  let p=i.world;
  let uv=i.uv;
  let axis=mat2x2f(scene.landingU.xy,scene.landingV.xy);
  let env=clamp(p.xy*axis+vec2f(scene.landingU.z,scene.landingV.z),vec2f(.00033),vec2f(.99967));
  let weather=page(linearWrap,p_landingField,env,g.px.xy*axis,g.py.xy*axis);
  let stone=original(p_landingStone,uv,g.dx,g.dy);
  let sand=mix(.74,1.21,weather.a);
  let relief=mix(.925,1.5125,weather.a);
  let mineral=linearize(vec3f(stone.r)).r;
  let pits=landingPits(stone.b)*relief;
  color*=mix(vec3f(1.),landingMineral(mineral),sand);
  color*=mix(vec3f(1.),vec3f(.41,.37,.32),pits);
  let dust=weather.r*.7344*(1.+.07*sat((weather.r-.485)/.455));
  color*=mix(vec3f(1.),vec3f(.315,.271,.213),dust);
  color=mix(color,vec3f(.493,.444,.376),weather.b*.14256);
  let grain=sat(.285+.8*stone.g+.14*pits-.11*mineral);
  let rough=sat(grain+dust*.17-weather.g*.06336);
  if(g.footprint<.025){
    let heights=vec2f(original(p_landingStone,uv+g.dx,g.dx,g.dy).b,original(p_landingStone,uv+g.dy,g.dx,g.dy).b);
    let holes=vec2f(landingPits(heights.x),landingPits(heights.y))-landingPits(stone.b);
    N=pavingNormal(N,g,heights-stone.b-.12*holes,.0026*.7*relief);
  }
  return dielectric(color,N,rough);
}

fn asphalt(i:Pixel,N0:vec3f,g:Gradients)->Material{
  var N=N0;
  var color=i.base;
  let k=i.tag;
  let uv=i.uv;
  // 校道的明暗和凹凸只取自扫描图、路肩和实测修补层。
  let s=roadSurface(i,color,N,g.px,g.py,g.scanX.xy,g.scanY.xy);
  color=s.color;
  N=s.normal;
  var ao=s.ao;
  if(k>=67u && all(uv>=vec2f(0.)) && all(uv<=vec2f(1.))){
    let channel=k-67u;
    let mask=original(p_cracks,uv,g.dx,g.dy)[channel];
    color=mix(color,vec3f(.006,.005,.004),.73*mask);
    ao*=1.-.42*mask;
    if(mask>.01){
      N=detailNormal(N,g.px,g.py,p_cracks,channel,uv,g.dx,g.dy,mask,-.0038*.74);
    }
  }
  return pbr(color,N,s.roughness,0.,ao);
}

fn trackRubber(i:Pixel,N0:vec3f,g:Gradients)->Material{
  var N=N0;
  var color=i.base;
  let uv=i.uv;
  // 翻新跑道 H。四色标线延续相邻红胶的颗粒。旧道的横脊不参与。
  let pt=i.band.xy;
  let worn=sportsMap(vec2f(0.),uv,g.dx,g.dy);
  let paint=i.variant==1;
  let red=mix(select(color,vec3f(.222,.043,.032),paint),vec3f(.15,.044,.02),.53*worn.r)*(.88+.28*worn.b);
  color=mix(red,color,select(0.,1.-.77*worn.g,paint));
  // 用实际投影面积代替固定的每像素张角，斜看和改变 FOV 时保持同一米制步距。
  let cells=sqrt(abs(g.px.x*g.py.y-g.px.y*g.py.x))/.00333;
  let near=1.-smoothstep(.34,1.62,cells);
  let mid=(1.-near)*(1.-smoothstep(2.16,6.32,cells));
  var tilt=vec2f(0.);
  var rough=.741;
  if(near>0.){
    let q=pt/.00333;
    let fine=fbm2(q*1.36);
    let c=chip(q+.45*vec2f(fine,fbm2(q*1.31+17.)));
    let crown=1.-smoothstep(.075,.69,c.w);
    let bead=.68*crown+.32*fine;
    let strength=1.30*(1.-.29*worn.r);
    let pigment=.18*crown*(c.r-.5)+.075*bead-.035;
    color*=1.+near*3.86*strength*pigment;
    let gloss=near*smoothstep(.167,.313,c.r)*smoothstep(.02,.41,crown);
    let bump=.00151/.00333*(.48-.186*worn.r)*near;
    tilt=.88*gloss*(c.gb-.5)+bump*vec2f(fine-.5,bead-.5);
    rough=mix(rough,.176,gloss);
  }
  if(mid>0.){
    let c=chip(pt*(.301/.00333));
    let pack=mid*smoothstep(.167,.313,c.r)*(1.-smoothstep(.29,.67,c.w));
    tilt+=.865*pack*(c.gb-.5);
    rough=mix(rough,.176*.73+.115,pack);
  }
  if(cells<6.32){
    let scuff=sportsMap(vec2f(1.),fract(pt*.68+.215*fbm2(pt*.72)),g.px.xy*.68,g.py.xy*.68).r;
    color*=1.-.51*scuff*sat(1.74*worn.r+.14)*(near+mid);
    let axis=i.band.zw;
    N=normalize(N+vec3f(mat2x2f(axis,vec2f(-axis.y,axis.x))*tilt,0.));
  }
  return dielectric(color,N,rough);
}

fn fieldTurf(i:Pixel,N0:vec3f,g:Gradients)->Material{
  var N=N0;
  var color=i.base;
  let uv=i.uv;
  let dist=distance(scene.eye.xyz,i.world);
  // 主场局部坐标与条带同向。新疆部没有倒伏 UV，保留均匀底毯。
  let pt=i.band.xy;
  let mainField=i.variant>0;
  let size=vec2f(112.,76.);
  let worn=select(vec3f(0.,0.,.49),sportsMap(vec2f(1.,0.),pt/size+.5,g.scanX.xy/size,g.scanY.xy/size),mainField);
  let white=color.r>.6;
  var paint=select(0.,1.,white);
  var shade=smoothstep(.035,.21,brightness(color));
  let tow=pt*vec2f(.91,1.16);
  let fibres=clamp(dot(atlas(lawn,tow,g.px.xy,g.py.xy),vec3f(.32,1.02,.24)),.22,.97);
  let join=abs(fract(pt.x/3.7+.5)-.5);
  let fade=1.-smoothstep(.02,.18,g.footprint);
  let comb=1.-.12*fade*(1.-smoothstep(.001,.004+.23*g.footprint,join));
  let close=.5*(1.-smoothstep(.72,8.,dist))*(1.-smoothstep(.002,.011,g.footprint));
  let border=min(uv.x,uv.y);
  // 四米一卷，首尾两卷延至草毯边缘。只有靠近白线或草卷交界的像素才采样丝端。
  let stripe=abs(pt.x-clamp(4.*round((pt.x-2.)*.25)+2.,-50.,50.));
  let gap=min(border,stripe);
  if(mainField && close>0. && gap<.016){
    let theta=f32(i.variant-1)*.02473695;
    let axis=select(vec2f(1.,0.),vec2f(cos(theta),sin(theta)),border<stripe);
    let V=normalize(scene.eye.xyz-i.world);
    let eye=mat2x2f(i.band.z,-i.band.w,i.band.w,i.band.z)*V.xy;
    let facing=1.-abs(V.z);
    let q=dot(axis,eye);
    let roots=pt-eye*(gap*q/(q*q+.012))*smoothstep(.47,.9,facing);
    let tips=mix(fbm2(roots*515.),fbm2(roots*vec2f(390.,70.)),.2)-.5;
    let spread=tips*mix(.046,.058,smoothstep(.3,.96,facing))*close;
    let light=fract((pt.x+2.)/8.)<.5;
    let shift=select(-spread,spread,light);
    let edge=max(.0005,.32*g.footprint);
    let amount=1.-smoothstep(-edge,edge,stripe-shift);
    shade=mix(select(shade,select(0.,1.,light),white),select(1.,0.,light),amount);
    paint=mix(paint,1.-paint,1.-smoothstep(-edge,edge,border-select(spread,-spread,white)));
  }
  let baseGreen=mix(vec3f(.032,.123,.055),vec3f(.07,.219,.054),shade);
  let grass=mix(baseGreen,vec3f(.026,.049,.013),.58*worn.r)*(.80+.41*worn.b);
  let line=select(vec3f(.8,.8,.735),color,white);
  color=mix(grass*comb*vec3f(1.016,1.052,1.011),line,paint*(1.-.77*worn.g));
  color*=.56+.83*fibres;
  N=normalize(N+.36*fade*vec3f(normalAtlas(tow,g.px.xy,g.py.xy).xy-.5,0.));
  if(close>0. && mainField){
    let q=mat2x2f(.990216,.139543,-.139543,.990216)*pt*vec2f(390.,70.)+17.;
    let strand=fbm2(q);
    let scuff=sportsMap(vec2f(1.),fract(pt*.94+.215*fbm2(pt*.72)),g.px.xy*.94,g.py.xy*.94).g;
    color*=mix(1.,clamp(.557+.797*strand,.70,1.21),close)*(1.-close*scuff*sat(1.74*worn.r+.14));
    let relief=close*(1.-.76*smoothstep(.04,.85,worn.r));
    N=normalize(N+vec3f(strand-.5,.26*(fbm2(q+13.)-.5),0.)*relief);
  }
  return sportsFinish(i,color,N,g.px,g.py,g.scanX.xy,g.scanY.xy);
}


// 所有微分在片元入口求值，材质分支内只做显式梯度采样。
fn sampleMaterial(i:Pixel,N:vec3f,g:Gradients)->Material{
  let p=i.world;
  let k=i.tag;
  let uv=i.uv;
  let dx=g.dx;
  let dy=g.dy;
  let px=g.px;
  let py=g.py;
  let scanX=g.scanX;
  let scanY=g.scanY;
  let footprint=g.footprint;
  let flatness=abs(N.z);
  let plane=wallPlane(p,N);
  var color=i.base;
  if(i.variant<0 && k==116u){return deskCover(i,N,g);}
  if(i.variant<0 && k==117u){return deskWood(i,N,g);}
  if(hasExtra(i)){return extraSurface(i,px,py,dx,dy,N,scanX,scanY);}
  if(isLitter(k)){
    let tint=litterColor(k,uv,p,color,dx,dy);
    var n=N;
    if(scene.ground.x>2.5 && distance(scene.eye.xyz,p)<7.){
      n=relief(N,px,py,dx,dy,vec2f(tint.w,0.));
    }
    return dielectric(tint.rgb,n,.55);
  }
  switch k {
    case 82u,83u: {return seatPaint(i,N,g);}
    case 84u: {
      let streaks=plane*select(vec2f(22.,3.3),vec2f(22.),flatness>.72);
      let flow=.46+.54*fbm2(plane*vec2f(1.72,.69));
      let dirt=runoff(streaks,i.band.w*1.27,.45,vec4f(.37,.698,.12,.81))*flow;
      color=mix(color,vec3f(.16,.115,.079),dirt);
      if(all(uv>=vec2f(0.)) && all(uv<=vec2f(1.))){
        let scars=original(p_standWear,uv,dx,dy);
        color=mix(color,vec3f(.068,.046,.033),max(scars.g,scars.b));
      }
      // 阶座保留完整局部坐标投影混凝土，第四个扫描槽见 scan_maps.prepare。
      var tread=i;
      tread.band.w=3./127.;
      return scanCoat(tread,color,px,py,dx,dy,N,scanX,scanY);
    }
    case 6u: {
      let sample=lawnSample(uv,dx,dy,i.band.x*(127./84.),p.z);
      let n=relief(N,px,py,dx,dy,sample.slope);
      return Material(sample.color,n,sample.rough,0.,1.,sample.f0);
    }
    case 126u: {
      let sample=turfSample(p.xy,uv,dx,dy);
      let n=relief(N,px,py,dx,dy,sample.slope);
      return Material(sample.color,n,sample.rough,0.,1.,sample.f0);
    }
    case 123u,124u,125u: {return curbSurface(i,px,py,dx,dy,N,scanX,scanY);}
    case 127u: {return trimSurface(i,px,py,dx,dy,N,scanX,scanY);}
    case 22u,26u: {
      let coords=pavingAxis(uv);
      let scale=scene.plazaTile.xy;
      let basis=mat2x2f(coords[1]*scale,coords[2]*scale);
      let du=basis*dx;
      let dv=basis*dy;
      let sample=plazaSample(k,uv,dx,dy,coords[0]*scale,du,dv,footprint,color);
      color=sample.color;
      let n=relief(N,px,py,du,dv,sample.slope);
      return dielectric(color,n,sample.rough);
    }
    case 23u,24u,25u: {
      let bricks=select(p_blocks,p_herring,i.variant==1);
      let id=select(select(p_tiles,bricks,k==24u),p_score,k==23u);
      let t=original(id,uv,dx*.83,dy*.83);
      color*=t.r*1.59;
      return dielectric(color,N,.71);
    }
    case 19u: {return forecourtBrick(i,N,g);}
    case 54u,55u: {
      let scale=scene.gateUV.xy;
      color=linearize(atlas(gate,uv*scale,dx*scale,dy*scale));
      return dielectric(color,N,select(.78,.5,k==54u));
    }
    case 56u: {
      color=linearize(original(p_notice,uv,dx,dy));
      return dielectric(color,N,.68);
    }
    case 58u: {
      let runoff=original(p_dormTrim,uv,dx,dy);
      color*=runoff;
      return dielectric(color,N,.68);
    }
    case 63u: {return roofMembrane(i,N,g);}
    case 64u: {return landingStone(i,N,g);}
    case 98u: {return stepSurface(i,px,py,dx,dy,N);}
    case 99u,100u,101u,102u: {
      let fine=select(p_fineWalk,p_foldWalk,i.variant==1);
      let layer=array<i32,4>(p_redWalk,p_ridges,p_inlayWalk,fine)[k-99u];
      let field=original(layer,uv,dx,dy);
      color*=field.r*1.59;
      let n=detailNormal(N,px,py,layer,1u,uv,dx,dy,field.g,.51*select(.0075,.0034,k==102u));
      return dielectric(color,n,field.b);
    }
    case 103u,104u,105u,106u: {
      var sampleUV=uv;
      var du=dx;
      var dv=dy;
      if(k>=105u){
        let axis=abs(cross(scanX,scanY));
        sampleUV=stepPlane(i.band.xyz,axis);
        du=stepPlane(scanX,axis);
        dv=stepPlane(scanY,axis);
      }
      let layer=select(p_rock,p_pigment,k==104u);
      let stone=original(layer,clamp(sampleUV,vec2f(.001),vec2f(.999)),du,dv);
      color=linearize(stone);
      if(k==103u){color*=.68+.32*fbm2(plane*269.);}
      if(k==105u){color=color*vec3f(2.69,2.18,1.54)+vec3f(.32,.231,.117);}
      if(k==106u){color=mix(color*vec3f(1.2492,.733,.4037),i.base,.64);}
      var n=N;
      if(k!=104u){
        n=detailNormal(N,px,py,layer,0u,sampleUV,du,dv,stone.r,select(.0046,.0129,k==105u));
      }
      return dielectric(color,n,.8);
    }
    case 107u,108u,109u,110u,111u,112u,113u,114u,115u,116u,117u,118u: {return scanSurface(i,px,py,dx,dy,N,scanX,scanY);}
    case 72u: {
      // 原图集每行六格，保留白色毛发。边缘预乘后过滤，防止透明像素带黑框。
      let frame=scene.ground.w;
      let offset=vec2f(frame%6.,5.-floor(frame/6.));
      let stamp=page(linearWrap,p_workCat,(uv+offset)/6.,dx/6.,dy/6.);
      let ink=linearize(stamp.rgb/max(stamp.a,.001));
      color=mix(color,ink,stamp.a*(1.-smoothstep(.04,.14,max(length(dx),length(dy)))));
      return dielectric(color,N,.68);
    }
    case 80u: {
      let ink=select(0.,original(p_meet,uv,dx,dy).r,uv.y>1./6.);
      color=mix(color,vec3f(.93,.606,.116),ink);
      return dielectric(color,N,.83);
    }
    case 81u: {
      // 上下包边与左右汉字仍为实体，单独采样中间学年。
      if(uv.x>0. && uv.x<1.){
        let section=vec2f(1.,1./6.);
        let ink=original(p_meet,uv*section,dx*section,dy*section).r;
        color=mix(color,vec3f(.931,.916,.878),ink);
      }
      return dielectric(color,N,.83);
    }
    case 49u: {
      // 小幅门牌沿用原像素尺寸，不占整张 1536² 分层图。
      color=linearize(atlas(signs,uv,dx,dy));
      return dielectric(color,N,.54);
    }
    case 32u,42u,46u,47u,48u: {
      // 泳馆壁画和行管三间教室，按原片裁取的坐标采样。
      let layer=select(select(p_mural,p_tea,k==42u),select(select(p_life,p_art,k==47u),p_lab,k==48u),k>=46u);
      color=linearize(original(layer,uv,dx,dy));
      return dielectric(color,N,.54);
    }
    case 121u,122u: {
      return dielectric(color,N,.48);
    }
    case 8u,30u,31u,33u,34u,35u,88u,89u,119u,120u: {return wallTiles(i,N,g);}
    case 62u: {return trackRubber(i,N,g);}
    case 27u: {return fieldTurf(i,N,g);}
    case 16u: {
      if(i.band.z>.5){
        let worn=sportsMap(vec2f(0.,1.),uv,dx,dy);
        let marks=fract(i.band.xy*.68+.215*fbm2(i.band.xy*.72));
        let chips=sportsMap(vec2f(1.),marks,px.xy*.68,py.xy*.68).b;
        let paint=color.r>.6;
        let under=select(color,vec3f(.148,.268,.193),paint);
        let court=mix(under,vec3f(.482,.164,.139),worn.r);
        let dry=mix(court,vec3f(.528,.445,.345),worn.b);
        color=mix(dry,color,select(0.,.84*(1.-worn.g),paint));
        color*=1.-.36*chips*sat(1.1*worn.g+.14);
      }
      return dielectric(color,N,.78);
    }
    case 60u,61u: {
      // 石材分格色已在顶点，石板实槽参与遮挡，水迹依次是灰黑沉积、泛碱、原石明暗。
      var rough=.72;
      let wear=1.-smoothstep(.003,.025,footprint);
      let fine=fbm2(plane*355.)-.5;
      let mid=fbm2(plane*137.)-.5;
      let pits=max(0.,.32-fbm2(plane*62.));
      if(k==60u){
        let rain=original(p_stone,uv,dx,dy);
        color=mix(color*rain.b,vec3f(.88,.856,.81),rain.g);
        color*=mix(vec3f(1.),vec3f(.076,.082,.088),rain.r);
        rough+=.16*rain.r;
      }else{
        color=vec3f(.506,.462,.415)*(1.+.14*(fbm2(plane*1.75)-.5));
      }
      color*=1.+wear*(.48*fine+.32*mid-.76*pits);
      let n=normalize(N+wear*.16*vec3f(fine,mid,fine-mid));
      return dielectric(color,n,rough);
    }
    case 65u,70u: {
      color=roadLinear(original(p_lidTone,uv,dx,dy));
      var rough=original(p_lidRough,uv,dx,dy).r;
      var n=N;
      if(k==70u){
        // 原网格已有铸印。R 补偿旧遮蔽，B 校正粗糙度，凸起处读取磨亮属性。
        let polish=sat(i.band.x);
        color*=2.*i.base.r*(1.+polish*vec3f(.19,.16,.12));
        rough=sat(rough+i.base.b-.25)*(1.-.46*polish);
      }else{
        n=heightNormal(N,px,py,p_lidHeight,uv,dx,dy,.00598);
      }
      return pbr(color,n,rough,.32,1.);
    }
    case 71u: {return dielectric(color,N,.79);}
    case 9u,59u,66u,67u,68u,69u: {return asphalt(i,N,g);}
    case 10u: {
      let unit=plane/vec2f(.595,.395);
      let joint=abs(fract(unit+.5)-.5)*vec2f(.595,.395);
      let w=min(joint.x,joint.y);
      let line=1.-smoothstep(.0008,.0024+footprint*.55,w);
      color*=1.-line*.5*(1.-smoothstep(.004,.036,footprint));
      return dielectric(color,N,.68);
    }
    case 38u,41u,50u: {
      if (k == 41u && i.variant > 0) { return deckMaterial(i, N, g); }
      if (i.variant < 0) { return floorMaterial(i, N, g); }
      return dielectric(color,N,.46);
    }
    case 51u: {
      let spread=max(.0004,.5*max(length(dx),length(dy)));
      let r=length(uv);
      // 一跨八块浅石。柱脚圆斑接红环，并盖住石板缝。
      let pitch=6.28318530718/13.;
      let arc=atan2(uv.y,uv.x)/pitch;
      let d=length(vec2f(r-8.988,(fract(arc+.5)-.5)*pitch*8.988));
      let foot=1.-smoothstep(.614-spread,.614+spread,d);
      let band=smoothstep(8.93-spread,8.93+spread,r)-smoothstep(9.115-spread,9.115+spread,r);
      let stone=mix(vec3f(1.41,1.15,.847),vec3f(.69,.32,.26),max(foot,band));
      let edge=abs(fract(arc*8.+.5)-.5)*pitch*8.988/8.;
      let joint=(1.-smoothstep(.00155-spread,.00155+spread,edge))*(1.-foot);
      let grout=mix(vec3f(1.),vec3f(.52,.49,.45),joint*(1.-smoothstep(.003,.028,spread)));
      let outside=smoothstep(9.55-spread,9.55+spread,r)*(1.-foot);
      color*=mix(stone*grout,vec3f(1.),outside);
      return dielectric(color,N,.42);
    }
    case 43u,44u: {
      // 食堂梯厅的磨石颗粒由实测材质提供，独立保留接缝。
      let tile=k==43u;
      if(tile){
        let edge=abs(fract(uv+.5)-.5);
        let spread=max(.0003,.5*max(length(dx),length(dy)));
        let seam=1.-smoothstep(.001875-spread,.001875+spread,min(edge.x,edge.y));
        color*=.97+.06*noise21(floor(uv));
        color*=1.-.48*seam*(1.-smoothstep(.003,.028,spread));
      }
      return dielectric(color,N,select(.53,.43,tile));
    }
    case 39u: {
      // 铝箔亮带随视角移动，细皱褶在远景逐渐收敛。
      let crease=fbm2(plane*vec2f(16.,43.))-.5;
      let crinkle=fbm2(plane.yx*vec2f(23.,54.))-.5;
      let bend=vec3f(crease,crinkle,.63*crinkle-.45*crease);
      let n=normalize(N+bend*.48*(1.-smoothstep(.005,.09,footprint)));
      color*=.88+.4*crease+.14*crinkle;
      return pbr(color,n,.43,.78,1.);
    }
    case 11u: {
      if(i.variant>0){
        let sample=barkSurface(i,N,px,py,scanX,scanY);
        return dielectric(sample.color,sample.normal,.91);
      }
      let grain=fbm2(vec2f(plane.x*35.,p.z*3.7));
      color*=.66+.57*grain;
      return dielectric(color,N,.91);
    }
    case 45u: {return pbr(color,N,.29,.94,1.);}
    case 97u: {
      var n=N;
      if(footprint<.009){n=ironNormal(uv,dx,dy,px,py,N);}
      return pbr(color,n,.4,.59,1.);
    }
    case 0u, 7u, 12u, 15u: {
      if (i.variant < 0) { return facadeMetal(i, N, scanX, scanY); }
      let surface = finishes.solid[u32(k == 12u)][u32(i.variant)];
      return Material(color, N, surface.x, surface.y, 1., surface.z);
    }
    case 17u: {
      color*=.81+.32*fbm2(plane*1.17);
      return dielectric(color,N,.68);
    }
    default: { return dielectric(color, N, .68); }
  }
}

fn coatedMaterial(i:Pixel,N:vec3f,g:Gradients)->Material{
  let m=sampleMaterial(i,N,g);
  if ((i.tag == 0u || i.tag == 12u) && i.band.w > 1.) {
    // 远处无法分辨的板肋改由更宽的反射波瓣表示。
    var roof = m;
    roof.roughness = mix(m.roughness, max(m.roughness, .72), i.band.w - 1.);
    return roof;
  }
  if(i.tag==16u){
    return sportsFinish(i,m.color,m.normal,g.px,g.py,g.scanX.xy,g.scanY.xy);
  }
  if(isScanCoat(i.tag) && i.band.w>0.){
    var coat=scanCoat(i,m.color,g.px,g.py,g.dx,g.dy,m.normal,g.scanX,g.scanY);
    coat.ao=m.ao;
    return coat;
  }
  return m;
}
`,ul=`@group(0) @binding(5) var baseColor: texture_2d<f32>;
@group(0) @binding(16) var materialData: texture_2d<u32>;

@group(0) @binding(20) var groundLight: texture_2d<f32>;
// 每件动着的物体从这一帧回到上一帧的变换，每列是矩阵的一行。
@group(0) @binding(23) var<storage,read> movers: array<mat3x4f>;

// 地表图只记录最高一层。A 表示这次查询可用的权重，草尖到一个纹素高时
// 过渡到三维光照场，硬质路面的容差由标高量化步长决定。
fn groundSample(p: vec3f, tag: u32) -> vec4f {
  let field = scene.groundField;
  let uv = p.xy * field.x + .5;
  if (any(uv < vec2f(0.)) || any(uv > vec2f(1.))) { return vec4f(0.); }
  let texel = textureSampleLevel(groundLight, probeSampler, uv, 0.);
  if (texel.a == 0.) { return vec4f(0.); }
  let dz = abs(p.z - (field.y + field.z * texel.a));
  let step = field.z / 255.;
  let reach = select(2. * step, field.w, tag == FOLIAGE_GRASS);
  // 草地边界的空格不能当作标高一起插值。逐点筛出同层光照，缺的权重由三维光照场补足。
  if (tag == 6u && dz > step) {
    let q = uv * vec2f(textureDimensions(groundLight)) - .5;
    let f = fract(q);
    var sum = vec4f(0.);
    for (var i = 0; i < 4; i++) {
      let offset = vec2i(i & 1, i >> 1);
      let sample = textureLoad(groundLight, vec2i(floor(q)) + offset, 0);
      if (sample.a == 0.) { continue; }
      let height = field.y + field.z * sample.a;
      let weight = select(1. - f, f, offset == vec2i(1));
      let same = 1. - smoothstep(step, reach, abs(p.z - height));
      sum += vec4f(sample.rgb, 1.) * (weight.x * weight.y * same);
    }
    if (sum.a > 0.) {
      return vec4f(decodeIrradiance(sum.rgb / sum.a), sum.a);
    }
    return vec4f(0.);
  }
  return vec4f(decodeIrradiance(texel.rgb), 1. - smoothstep(step, reach, dz));
}

fn surfaceBounce(tag: u32, p: vec3f, n: vec3f, face: vec3f) -> vec4f {
  let grass = tag == FOLIAGE_GRASS;
  var baked = vec4f(0.);
  if (grass || groundReceiver(tag)) {
    baked = groundSample(p, tag);
    // 贴图烘在水平面，斜面按可见上半球的余弦权重接光。
    baked = vec4f(baked.rgb * (.5 + .5 * n.z), baked.a);
    if (baked.a == 1.) { return vec4f(baked.rgb, scene.groundField.w); }
  }
  let field = indirectField(p, n, face, tag >= FOLIAGE_GRASS);
  return vec4f(mix(field.rgb, baked.rgb, baked.a), field.w);
}

fn shadeMaterial(s: Surface, world: vec4f, v: vec3f, dist: f32, ao: f32, contactFactor: f32, bounceOn: bool, shadowsOn: bool) -> LitSurface {
  let p = world.xyz;
  let m = s.material;
  let n = m.normal;
  let l = scene.sun.xyz;
  let h = normalize(v + l);
  let nl = sat(dot(n, l));
  let nv = sat(dot(n, v));
  let vh = sat(dot(v, h));
  let f0 = mix(vec3f(m.f0), m.color, m.metal);
  let diffuse = m.color * (1. - m.metal);
  let rough = m.roughness;

  let field = surfaceBounce(s.tag, p, n, s.face);
  let bounce = select(vec3f(0.),field.rgb,bounceOn);
  var ambientAO = vec3f(m.ao);
  var specularAO = m.ao;
  if (scene.effects.z > 0.) {
    // 表面图已有大尺度遮挡，漫射项只补纹素以内的接触。镜面仍用完整视野。
    let radius = horizonRadius(2. * world.w / scene.screen.w, aoMapped(s.tag));
    let detail = select(1., sat(field.w / radius), field.w > 0.);
    ambientAO = diffuseOcclusion(m.color, min(m.ao, mix(1., ao, detail)));
    specularAO = specularOcclusion(nv, rough, min(m.ao, ao));
  }
  // 预烘的光照不含人物。屏幕上已看得见的那部分遮蔽只算一次。
  let body = actorAmbient(p, s.face);
  ambientAO = min(ambientAO, vec3f(body));
  specularAO = min(specularAO, body);
  var transmission = body;
  let envF = envBrdf(f0, rough, nv);
  var result = diffuse * (1. - envF) * bounce * ambientAO;
  var reflection = vec2u(0u);
  // 粗糙电介质逐渐用局部漫射辐照近似宽反射瓣，保留总反射能量。
  let specular = envF * specularAO;
  let probe = select(0., max(m.metal, 1. - smoothstep(.32, .45, rough)), scene.effects.w > 0.);
  result += bounce * specular * (1. - probe);
  if (probe > 0.) {
    reflection = reflectionData(n, rough, specular * probe, bounce);
  }
  let facing = smoothstep(-.04, .025, dot(s.face, l));
  if (nl > 0. && facing > 0.) {
    let visibility = select(1.,lighting(p, s.face, dist, false),shadowsOn);
    let shadow = select(1.,actorVisibility(p, s.face),shadowsOn);
    transmission *= 1. - visibility * contactFactor * (1. - shadow);
    let sun = scene.daylight.rgb * (visibility * facing * contactFactor * shadow);
    let fresnel = mix(f0, vec3f(1.), fifth(1. - vh));
    let spec = fresnel * ggx(sat(dot(n, h)), nv, nl, rough) * smoothstep(0., .08, nv);
    // 粗糙表面入射和出射两侧的掠射回散。
    let scatter = 2. * rough * vh * vh - .5;
    let viewEdge = fifth(1. - nv);
    let lightEdge = fifth(1. - nl);
    let retro = (1. + scatter * lightEdge) * (1. + scatter * viewEdge) / (1. + .66 * (lightEdge + viewEdge));
    let direct = diffuse * (1. - fresnel) * (nl * retro) + spec;
    result += sun * direct;
  }

  // 传递遮蔽强度，交给时序通道比较同一处地面的前后两帧。
  return LitSurface(vec4f(result, select(.5 + .5 * transmission, 0., s.tag == 72u)), reflection);
}

@fragment fn illuminate(i: Quad) -> LitSurface {
  let ip = vec2i(i.clip.xy);
  let z = textureLoad(depth, ip, 0);
  if (z == 0.) {
    let ray = scene.inv * vec4f(i.uv * vec2f(2., -2.) + vec2f(-1., 1.), 0., 1.);
    return lit(sky(normalize(ray.xyz - ray.w * scene.eye.xyz)));
  }
  let base = textureLoad(baseColor, ip, 0);
  let packed = textureLoad(materialData, ip, 0).xy;
  return illuminateSurface(i,z,base,packed,true,true,true);
}

fn illuminateSurface(i:Quad,z:f32,base:vec4f,packed:vec2u,occlusion:bool,bounce:bool,shadows:bool)->LitSurface {
  let ip=vec2i(i.clip.xy);
  if (packed.y == SKIN_SURFACE) { return lit(vec3f(0.)); }
  let s = readSurface(base, packed);
  let k = s.tag;
  let albedo = s.material.color;
  if (k == 13u) { return lit(albedo * (exp2(12. * base.a) - 1.)); }
  if (k == 90u) { return lit(vec3f(.0003, .219, 1.06)); }
  if (k == 91u || k == 93u) { return lit(albedo * .81); }
  if (k == 92u || k == 96u) { return lit(albedo * select(1.65, 1.75, k == 96u)); }

  let world = worldAt(i.uv, z);
  let delta = scene.eye.xyz - world.xyz;
  let dist = length(delta);
  let v = delta / dist;
  var ao = 1.;
  if (occlusion && scene.effects.z > 0. && world.w < 88.) {
    ao = mix(ambientVisibility(ip, world.w), 1., smoothstep(44., 88., world.w));
  }
  if (k >= FOLIAGE_GRASS) {
    let leaf = foliageLight(s, world.xyz, v, dist, ao, base.a,bounce,shadows);
    var result = lit(leaf);
    // 负 A 标记会随风移动的叶片。0 留给动态牌面，正值仍由普通表面和玻璃使用。
    result.color.a = -f32(packed.x >> 24u);
    if (k == FOLIAGE_GRASS && result.color.a == 0.) { result.reflection = mixedSurface; }
    return result;
  }
  var contactFactor = 1.;
  if (shadows && scene.effects.y > 2.5 && world.w < 27. && dot(s.face, scene.sun.xyz) > 0.) {
    let ray = vec3f((i.clip.xy - .5 * scene.screen.xy) * vec2f(1., -1.) / scene.screen.w, -1.);
    contactFactor = contact(ray, world.w, viewNormal(s.face));
  }
  let result = shadeMaterial(s, world, v, dist, ao, contactFactor,bounce,shadows);
  if (k != MOVING) { return result; }
  // 与人物同一种写法，空闲的字传两轴像素位移。
  let last = scene.previous * vec4f(vec4f(world.xyz, 1.) * movers[packed.y & 0xffffu], 1.);
  let motion = (last.xy / last.w * vec2f(.5, -.5) + .5) * scene.screen.xy - i.clip.xy;
  return LitSurface(vec4f(result.color.rgb, 1. / 3.), vec2u(pack2x16float(motion), 0u));
}
`,dl=`// 模型中的卷叶、扇叶和阔叶保留原弯曲。以下横坐标从中脉展开，纵坐标从叶根指向叶尖。
fn isLitter(k:u32)->bool{return k>=76u && k<=79u;}
fn leafMin(a:f32,b:f32,r:f32)->f32{
  let q=max(0.,r-abs(a-b));
  return min(a,b)-q*q*(.25/r);
}
fn leafEdge(k:u32,uv:vec2f,seed:f32,detail:f32)->f32{
  let y=uv.y;
  let x=uv.x-.5;
  let side=sign(x);
  if(k==77u){
    let a=atan2(x,max(.0001,y));
    let arc=length(vec2f(x*1.53,y));
    let notch=.21*exp(-abs(a)*26.);
    let flute=sin(a*66.+seed)*.009+sin(a*34.+seed*4.)*.018+sin(a*16.-seed*7.)*.022;
    let span=y*(.90+.065*sin(y*8.+seed*2.))+.012;
    return min(span-abs(x),.944-arc-notch+flute*detail);
  }
  let long=k==76u;
  let lower=y*select(1.66,1.46,long);
  let upper=(1.-y)*select(1.31,1.36,long);
  let center=select(.572-.306*y,.451-.073*y,long);
  let halfWidth=leafMin(leafMin(lower,center,.25),upper,.27);
  let bend=sin(y*6.283+seed*4.)*.014+sin(y*13.+seed*5.)*.008;
  let tooth=fract(y*select(18.,27.,long)+side*seed*3.+.25*sin(y*11.));
  let serration=detail*(.018*(1.-tooth)+.006*sin(y*64.+seed*9.));
  return halfWidth*(.927+side*bend-serration*1.7)-abs(x);
}

fn litterVisible(k:u32,uv:vec2f,p:vec3f)->bool{
  // 井盘双叶直接使用实拍投影和已裁边的原网格。
  if(k==79u){return true;}
  if(scene.eye.w==0.){
    let dist=distance(p,scene.eye.xyz);
    if(dist>scene.ground.z*1.25){return false;}
    if(dist>scene.ground.z && noise21(floor(p.xy*65.))<smoothstep(scene.ground.z,scene.ground.z*1.25,dist)){return false;}
  }
  return leafEdge(k,uv,fbm2(p.xy*1.6),sat(scene.ground.x-1.))>0.;
}

fn litterColor(k:u32,uv:vec2f,p:vec3f,base:vec3f,dx:vec2f,dy:vec2f)->vec4f{
  if(k==79u){return vec4f(base,0.);}
  let seed=fbm2(p.xy*1.6);
  let x=uv.x-.5;
  let y=uv.y;
  let width=max(length(dx),length(dy));
  let fine=(1.-smoothstep(.013,.072,width))*sat(scene.ground.x-1.);
  let close=(1.-smoothstep(.003,.035,width))*sat(scene.ground.x-2.);
  let edge=leafEdge(k,uv,seed,sat(scene.ground.x-1.));
  let rim=1.-smoothstep(.0,.048,edge);
  let stain=fbm2(uv*vec2f(6.2,9.)+seed*9.+p.xy*4.);
  let dry=smoothstep(.58,.9,stain+.15*rim);
  var color=base*mix(vec3f(1.03,1.,.94),vec3f(.61,.41,.27),dry);
  color*=.82+.27*stain+.105*y;
  if(fine<.001){return vec4f(color,0.);}
  let ginkgo=k==77u;
  let line=x+.007*sin(9.*y+seed*4.)*y;
  let midrib=1.-smoothstep(.003,.004+.016*(1.-y)+width*.48,abs(line));
  let angle=atan2(line,max(.0001,y));
  let rib=(y-abs(line)*(.61-.24*y)-.38*line*line)*9.+.43*sign(line)+seed;
  let radial=angle*19.4+.12*sin(uv.y*9.+seed*5.);
  let veins=select(rib,radial,ginkgo);
  let local=fract(veins+.5)-.5;
  let minor=(1.-smoothstep(.005,.07+width*.37,abs(local)))*smoothstep(.0,.057,edge);
  let height=select(midrib,0.,ginkgo);
  color*=mix(1.,.91+.16*abs(sin(veins*3.14159))+.26*minor+.51*height,fine);
  color+=vec3f(.047,.026,.008)*height*fine;
  var tilt=(.074*sin(6.283*veins)+.11*sign(line)*smoothstep(.0,.38,abs(line)))*fine;
  if(close>0.){
    let cell=fbm2(uv*44.+seed*99.);
    let grain=fbm2(uv*116.+seed*24.);
    let mottled=smoothstep(.697,.87,cell*.7+stain*.3+.06*grain);
    let fleck=smoothstep(.77,.915,grain+.062*stain);
    let aged=vec3f(1.)-vec3f(.41,.64,.47)*max(mottled,fleck*.6);
    let crinkle=fbm2(vec2f(veins*1.7,y*27.)+seed*57.);
    color*=mix(vec3f(1.),aged*(.76+.31*cell+.17*grain)*(1.-.23*rim),close);
    tilt+=close*(.27*(crinkle-.5)+.21*sign(line)*rim+.19*sign(line)*height);
  }
  return vec4f(color,tilt);
}
`,eu=`// 由米制坐标和世界位置的屏幕微分恢复切线。折角、镜像铺装与旋转后的草地共用。
fn relief(N:vec3f,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,slope:vec2f)->vec3f{
  let s=sign(dx.x*dy.y-dx.y*dy.x);
  let u=(px*dy.y-py*dx.y)*s;
  let v=(py*dx.x-px*dy.x)*s;
  let delta=u*(slope.x/max(length(u),1e-10))+v*(slope.y/max(length(v),1e-10));
  return normalize(N+delta);
}

struct GroundSample {
  color:vec3f,
  slope:vec2f,
  rough:f32,
  f0:f32
}

// 草叶互相遮挡，整片草皮比单张叶片暗，也不反光。远处只剩草皮时和近处的草丛一样深浅。
const lawnCanopy=vec3f(.82,.88,.76);
fn lawnGloss(cover:f32)->f32{return mix(.04,.008,cover);}

fn lawnCover(xy: vec2f) -> f32 {
  let retained = 1. - .81 * smoothstep(.747, 1., lawnSeason);
  return textureSampleLevel(grassCover, probeSampler, (xy + vec2f(512., 560.)) / 1024., 0.).r * retained;
}

// 草坪季节全校一致，季中整片一起转黄。秋草按 IMG_2464 压掉一点艳度。
fn lawnTint(rgb: vec3f) -> vec3f {
  let age = .975 * smoothstep(.38, .774, lawnSeason);
  let gray = dot(rgb, vec3f(.2126,.7152,.0722));
  return mix(mix(rgb, vec3f(gray), .16), vec3f(1.62,1.169,.548) * gray, age);
}

// 每两米一铺，按低频噪声换到原图另一处取样，大片草地看不出重复。草根和地面共用同一张分区图。
struct GroundMix {
  tile:vec2f,
  other:vec2f,
  swap:f32,
  cover:f32,
  shade:f32,
  damp:f32,
}

fn groundTile(uv:vec2f,cover:f32,shade:f32,damp:f32)->GroundMix {
  let tile=(uv+.28*vec2f(fbm2(uv*.79),fbm2(uv.yx*.79+12.1)))*.5;
  let level=fbm2(uv*.31+3.)*7.;
  let cell=floor(level);
  return GroundMix(tile+sportsHash(vec2f(cell,3.)).xy,tile+sportsHash(vec2f(cell+1.,3.)).xy,
    smoothstep(.32,.68,level-cell),cover,shade,damp);
}

fn groundMix(uv:vec2f,dx:vec2f,dy:vec2f)->GroundMix {
  // 根盘图只画了校园这一块，四边收成整片草地，图外的河岸和街边取边缘像素。
  let extent=vec2f(400.,504.);
  let field=clamp((uv+vec2f(200.,296.))/extent,vec2f(.001),vec2f(.999));
  let bed=original(p_soil,field,dx/extent,dy/extent);
  let wave=.06*(fbm2(uv*.11)+.5*fbm2(uv.yx*.27+31.)-.75);
  return groundTile(uv,lawnCover(uv)*(1.-bed.r),bed.g+wave,
    .65*(1.-smoothstep(0.,.48,bed.b)));
}

// 返回底色和草量。草由密到稀时先露出叶间的土，按草皮原图的明暗逐叶收边。
fn groundLayer(m:GroundMix,tile:vec2f,dx:vec2f,dy:vec2f)->vec4f {
  let grass=linearize(atlas(lawn,tile,dx,dy));
  let thin=m.cover*(1.-m.cover)*clamp(brightness(grass)*9.-1.2,-.8,.8);
  let green=smoothstep(.15,.85,m.cover+thin);
  if(green==1.){return vec4f(grass,1.);}
  var soil=atlas(loam,tile,dx,dy);
  if(m.damp>0.){soil=mix(soil,original(p_dampSoil,tile,dx,dy),m.damp);}
  return vec4f(mix(linearize(soil),grass,green),green);
}

// 法线占前两位，粗糙度在第三位。
fn groundField(m:GroundMix,tile:vec2f,green:f32,dx:vec2f,dy:vec2f)->vec3f {
  let field=normalAtlas(tile,dx,dy);
  if(green==1.){return field;}
  var soil=original(p_loamField,tile,dx,dy);
  if(m.damp>0.){soil=mix(soil,original(p_dampField,tile,dx,dy),m.damp);}
  return mix(soil,field,green);
}

fn groundAlbedo(m:GroundMix,dx:vec2f,dy:vec2f)->vec4f {
  var color=vec4f(0.);
  if(m.swap<1.){color=groundLayer(m,m.tile,dx,dy);}
  if(m.swap>0.){color=mix(color,groundLayer(m,m.other,dx,dy),m.swap);}
  return vec4f(mix(color.rgb,lawnTint(color.rgb)*lawnCanopy,color.a)*m.shade,color.a);
}

// 草丛根点没有连续的屏幕微分，按根部四厘米的范围取底色，避免逐叶闪烁。
fn grassBase(p:vec3f)->vec3f {
  let uv=mat2x2f(.876727,.480989,-.480989,.876727)*p.xy;
  let d=vec2f(.04,0.);
  if(p.z<-.17){return groundAlbedo(bankMix(uv,p.z),d*.5,d.yx*.5).rgb;}
  return groundAlbedo(groundMix(uv,d,d.yx),d*.5,d.yx*.5).rgb;
}

fn bankMix(uv:vec2f,z:f32)->GroundMix {
  let green=shoreCover(uv,z+.95).x;
  return groundTile(uv,green,mix(.70,.9,green),1.);
}

fn lawnSample(uv:vec2f,dx:vec2f,dy:vec2f,dust:f32,z:f32)->GroundSample {
  let du=dx*.5;
  let dv=dy*.5;
  let bank=dust < -1.5;
  var m:GroundMix;
  if(bank){m=bankMix(uv,z);}
  else{m=groundMix(uv,dx,dy);}
  let color=groundAlbedo(m,du,dv);
  var field=vec3f(0.);
  if(m.swap<1.){field=groundField(m,m.tile,color.a,du,dv);}
  if(m.swap>0.){field=mix(field,groundField(m,m.other,color.a,du,dv),m.swap);}
  return GroundSample(color.rgb+vec3f(.267,.215,.177)*select(dust,0.,bank)*color.a,(field.xy-.5)*2.,field.b,lawnGloss(color.a));
}

// hp005-d、dp24-d 和科高侧步行照片。石纹坐标 1.6 米重复，板号取未取模的 400 毫米格。
fn plazaSample(k:u32,uv:vec2f,dx:vec2f,dy:vec2f,tile:vec2f,du:vec2f,dv:vec2f,foot:f32,base:vec3f)->GroundSample{
  let dark=k==26u;
  // 斜铺区使用主模独立的石粒图，普通方板和路侧导向砖仍取普通石样。
  let layer=select(p_graniteTiles,p_graniteScore,dark);
  let scan=original(layer,tile,du*.85,dv*.85);
  let q=tile*4.;
  let id=floor(q);
  let f=fract(q);
  let rnd=sportsHash(id+vec2f(60.62,-9.66));
  let detail=1.-smoothstep(.07,.29,foot);
  // 石色在缝处换板。板心磨浅的比例与位置从日照下方砖估计，各板独立。
  let grit=fbm2(q*5.+rnd.x*19.);
  let spotSeed=sportsHash(id.yx+vec2f(67.15,41.54));
  let shift=(spotSeed.xy-.5)*.24;
  let axis=vec2f(.79+.65*rnd.y,.75+.76*spotSeed.z);
  let spot=abs((f-.5-shift)*axis);
  let mineral=fbm2(q*9.6+spotSeed.xy*11.);
  let cloudy=.29*(grit-.5)+.14*(mineral-.5);
  let wear=1.-smoothstep(.028,.34+.21*spotSeed.x,mix(length(spot),max(spot.x,spot.y),spotSeed.y)+cloudy);
  let axisCenter=abs(dot(uv-scene.plazaFrame.xy,scene.plazaFrame.wz))<scene.plazaEnds.y;
  let pale=wear*smoothstep(.29,.83,rnd.x)*select(select(.26,.14,axisCenter),.05,dark);
  let edge=min(f,1.-f);
  let seam=min(edge.x,edge.y);
  let width=mix(.024,.137,spotSeed.z)+.054*grit;
  let grime=(1.-smoothstep(.004,width,seam))*(.035+.176*rnd.y);
  let tileGain=1.+(2.*rnd.z-1.)*select(.145,.102,dark);
  let value=mix(1.,tileGain*(1.+pale-grime+.125*(grit-.5)+.073*(mineral-.5)),detail);
  var color=base*(scan.r*value*1.59);
  // 槽带对浅石的亮度比按日照实拍校正，沟槽走向保留主模 G 通道。
  if(dark){color*=vec3f(1.65,1.57,1.46);}
  let mark=uv*scene.wearFrame.xy+scene.wearFrame.zw;
  if(!dark && all(mark>vec2f(0.)) && all(mark<vec2f(1.))){
    color*=original(p_ginkgoWear,mark,dx*scene.wearFrame.xy,dy*scene.wearFrame.xy);
  }
  var slope=vec2f(0.);
  if(foot<.042){
    let offset=max(1./1024.,foot*.48/1.6);
    let x=vec2f(offset,0.);
    let y=x.yx;
    let heights=vec2f(original(layer,tile+x,du,dv).g-original(layer,tile-x,du,dv).g,
                      original(layer,tile+y,du,dv).g-original(layer,tile-y,du,dv).g);
    slope=-heights*(.51*.0075/(2.*1.6*offset))*(1.-smoothstep(.018,.042,foot));
  }
  return GroundSample(color,slope,scan.b,.04);
}
`,tu=`@group(0) @binding(1) var linearClamp:sampler;
@group(0) @binding(2) var rawColor:texture_2d<f32>;
@group(0) @binding(3) var depth:texture_depth_2d;
@group(0) @binding(4) var clouds:texture_2d<f32>;
@group(0) @binding(7) var scattering: texture_3d<f32>;

// 天空和远景以同一层空气衔接。向下看时只剩远雾，避免把全景最下一行拉成长条。
fn sky(d: vec3f) -> vec3f {
  let air = hazeRadiance(d);
  if (d.z <= 0.) { return air; }
  let encoded = textureSampleLevel(clouds, linearClamp, skyUV(d), 0.).rgb;
  let thickness = HAZE_HEIGHT * exp(-max(0., scene.eye.z) / HAZE_HEIGHT);
  let transmission = exp(-HAZE_EXTINCTION * (thickness / d.z));
  let background = mix(air, encoded * encoded * 8., transmission);
  // 日面与日影用同一角直径，按一个输入像素覆盖的视角滤波。
  let radius = .5 * scene.daylight.w;
  let angle = length(d - scene.sun.xyz);
  let pixel = .5 / scene.screen.w;
  let disk = 1. - smoothstep(radius - pixel, radius + pixel, angle);
  let glow = radius * radius / (angle * angle + radius * radius);
  return background + scene.daylight.rgb * (96. * disk + 3.2 * sqrt(glow));
}

fn worldAt(uv: vec2f, z: f32) -> vec4f {
  let q = scene.inv * vec4f(uv * vec2f(2., -2.) + vec2f(-1., 1.), z, 1.);
  return vec4f(q.xyz, 1.) / q.w;
}

// 大尺度空气透视与近地散射分开。低档直接走稀薄大气的解析近似。
fn aerialPerspective(color: vec3f, uv: vec2f, world: vec4f, dir: vec3f, distance: f32) -> vec3f {
  var c = color;
  if (scene.weather.x >= 2.) {
    let layers = f32(textureDimensions(scattering).z);
    let slice = sat(fogSlice(world.w));
    let at = (slice * (layers - 1.) + .5) / layers;
    let medium = textureSampleLevel(scattering, linearClamp, vec3f(uv, at), 0.);
    c = c * medium.a + medium.rgb;
  }
  let column = densityAlong(world.z, HAZE_HEIGHT) * distance;
  if (scene.weather.x == 1.) {
    // 中档用同一密度的解析积分，以半球平均天光近似局部遮挡。
    let end = min(world.w, FOG_REACH) / world.w;
    let height = mix(scene.eye.z, world.z, end);
    let opticalDepth = MIST_EXTINCTION * densityAlong(height, MIST_HEIGHT) * distance * end;
    c = mix(skyMean() * .5, c, exp(-opticalDepth));
  }
  c = mix(hazeRadiance(dir), c, exp(-HAZE_EXTINCTION * column));

  // 地图外围是有限地面，在测绘边界内的最后几十米把地平线接到天球。
  let local = mat2x2f(.876727, .480989, -.480989, .876727) * world.xy;
  let margin = min(vec2f(418., 438.) - local, local + vec2f(430., 535.));
  let edge = min(margin.x, margin.y);
  if (edge < 64.) {
    // 人能沿河走到测绘边缘。只过渡视线终点前的地平线，脚下不应整片变成天色。
    let reach = min(1., distance / 64.);
    c = mix(sky(dir), c, smoothstep(2. * reach, 64. * reach, edge));
  }
  return c;
}

// 屏幕倒影和主画面同样要补上水面、玻璃等最近透光层的光。
fn surfaceLight(ip: vec2i, raw: vec4f) -> vec3f {
  if (raw.a < paneLayer) { return raw.rgb; }
  let packed = textureLoad(materialData, ip, 0);
  return raw.rgb + vec3f(unpack2x16float(packed.x), unpack2x16float(packed.y).x);
}

struct AirResult {
  @location(0) color: vec4f,
  @location(1) temporal: vec2f,
}

// 合成遮罩存不透明度。负值标记混合特效，同时给反应通道 0.9 的上限。
// 牌面只解锁。(1, 2] 存人物遮蔽，3 标记人物本身。
fn airResult(rgb: vec3f, tag: f32, blended: bool) -> AirResult {
  let c = max(rgb, vec3f(0.));
  var mask = select(sat(tag - paneLayer) * f32(scene.fade.z < 2.), 1., tag == 0.);
  if (tag >= .5 && tag < 1.) { mask = 1. + 2. * (1. - tag); }
  if (actorSurface(tag)) { mask = actorMask; }
  return AirResult(vec4f(c, 1.), vec2f(brightness(c), select(mask, -.9, blended)));
}

fn composeAir(i: Quad) -> AirResult {
  let ip = vec2i(i.clip.xy);
  let raw = textureLoad(rawColor, ip, 0);
  let z = textureLoad(depth, ip, 0);
  if (z <= 0.) { return airResult(raw.rgb, raw.a, false); }
  let world = worldAt(i.uv, z);
  let delta = world.xyz - scene.eye.xyz;
  let distance = length(delta);
  let dir = delta / distance;
  var c = surfaceLight(ip, raw);
  if (scene.effects.w > 0.) { c += indirectSpecular(ip, world, dir); }
  let blended = all(textureLoad(specularMap, ip, 0).xy == mixedSurface);
  return airResult(aerialPerspective(c, i.uv, world, dir, distance), raw.a, blended);
}

@fragment fn currentAir(i: Quad) -> AirResult {
  return composeAir(i);
}

@fragment fn nativeAir(i: Quad) -> @location(0) vec4f {
  return composeAir(i).color;
}
`,nu=`// 深度沿视锥按对数分层。历史记录的是局部散射，积分量只用于当前镜头。
const FOG_REACH = 155.;
const FOG_LOG = 5.; // 5 * (2^5 - 1) 米
const FOG_ORIGIN = 5.;

fn fogSlice(z: f32) -> f32 {
  return log2(1. + z / FOG_ORIGIN) / FOG_LOG;
}

fn fogDepth(slice: f32) -> f32 {
  return FOG_ORIGIN * (exp2(slice * FOG_LOG) - 1.);
}

@group(0) @binding(9) var previousFog: texture_3d<f32>;
@group(0) @binding(10) var localFog: texture_storage_3d<rgba16float, write>;
@group(0) @binding(11) var integratedFog: texture_storage_3d<rgba16float, write>;

fn sunVisibility(p: vec3f) -> f32 {
  let local = shadowPosition(scene.closeLight, p);
  if (scene.effects.y > .5 && shadowContains(local, vec2f(textureDimensions(nearMap)), 1.)) {
    return textureSampleCompareLevel(nearMap, compare, local.xy + scene.shadowWindow.xy, local.z);
  }
  let world = shadowPosition(scene.sunLight, p);
  if (!shadowContains(world, vec2f(textureDimensions(farMap)), 1.)) { return 1.; }
  return textureSampleCompareLevel(farMap, compare, world.xy, world.z);
}

// 场景日光以辐照度除 π 存储，相函数在这里乘回 π。
fn miePhase(mu: f32, g: f32) -> f32 {
  let p = 1. + g * g - 2. * g * mu;
  return .25 * (1. - g * g) * inverseSqrt(p) / p;
}

fn skyMean() -> vec3f {
  return vec3f(scene.skyR.w, scene.skyG.w, scene.skyB.w) * 2.;
}

// 视线两端的高度决定指数密度沿路径的均值。近水平时取中点，避开精度损失。
fn densityAlong(z: f32, height: f32) -> f32 {
  let a = max(0., scene.eye.z) / height;
  let b = max(0., z) / height;
  let span = abs(b - a);
  if (span < .04) { return exp(-.5 * (a + b)); }
  return exp(-min(a, b)) * (1. - exp(-span)) / span;
}

// 晴天的整层光学厚度决定天球颜色。分开标定尺度高度，保持近景树下的暗部。
const HAZE_HEIGHT = 600.;
const HAZE_EXTINCTION = vec3f(.045, .053, .067) / HAZE_HEIGHT;
const MIST_HEIGHT = 17.;
const MIST_EXTINCTION = .00032;

fn hazeRadiance(dir: vec3f) -> vec3f {
  let mu = dot(dir, scene.sun.xyz);
  let rayleigh = .1875 * (1. + mu * mu);
  let phase = mix(vec3f(miePhase(mu, .69)), vec3f(rayleigh), vec3f(.22, .37, .56));
  return skyMean() * .71 + scene.daylight.rgb * phase;
}

fn scatterAt(p: vec3f, sun: vec3f) -> vec4f {
  let ground = exp(-max(0., p.z) / MIST_HEIGHT);
  // 环境来自同一套全校天光探针。屋内无须另画排雾体积。
  let grid = vec3f(p.xy / 640. + .5, p.z / 32.);
  let ambient = sampleCampusIrradiance(grid, 0.);
  let openness = mix(ambient.a, 1., smoothstep(26., 32., p.z));
  let sky = skyMean() * (.5 * openness);
  let light = sky + .5 * ambient.rgb + sun * sunVisibility(p);
  let extinction = MIST_EXTINCTION * ground;
  return vec4f(light * .92, extinction);
}

fn reprojectFog(p: vec3f, local: vec4f) -> vec4f {
  if (scene.fade.y > 0.) { return local; }
  let clip = scene.previous * vec4f(p, 1.);
  if (clip.w <= 0. || clip.w >= FOG_REACH) { return local; }
  let uv = clip.xy / clip.w * vec2f(.5, -.5) + .5;
  if (any(uv <= vec2f(0.)) || any(uv >= vec2f(1.))) { return local; }
  let old = textureSampleLevel(previousFog, linearClamp, vec3f(uv, fogSlice(clip.w)), 0.);
  // 只累积同一世界位置的入射光，消光由当前高度决定。
  let change = abs(brightness(local.rgb - old.rgb));
  let trust = 1. - smoothstep(.08, .55, change);
  return vec4f(mix(local.rgb, old.rgb, .82 * trust), local.a);
}

// 一个工作项负责一根视线。相邻层复用透射率，省掉一次完整三维纹理读回。
@compute @workgroup_size(8, 8)
fn scatterSun(@builtin(global_invocation_id) id: vec3u) {
  let dim = textureDimensions(localFog);
  if (any(id.xy >= dim.xy)) { return; }
  let uv = (vec2f(id.xy) + .5) / vec2f(dim.xy);
  let far = scene.inv * vec4f(uv * vec2f(2., -2.) + vec2f(-1., 1.), 0., 1.);
  let ray = far.xyz - far.w * scene.eye.xyz;
  let cosine = dot(normalize(ray), scene.sun.xyz);
  let sun = scene.daylight.rgb * miePhase(cosine, .57);
  let jitter = fract(noise21(vec2f(id.xy)) + .618034 * (scene.fade.w % 64.));
  var sum = vec3f(0.);
  var transmittance = 1.;
  var start = 0.;
  textureStore(integratedFog, vec3u(id.xy, 0), vec4f(0., 0., 0., 1.));
  for (var i = 0u; i < dim.z; i++) {
    let end = fogDepth(f32(i + 1u) / f32(dim.z));
    let p = scene.eye.xyz + mix(start, end, jitter) * ray;
    let local = reprojectFog(p, scatterAt(p, sun));
    let next = transmittance * exp(-local.a * (end - start) * length(ray));
    sum += (transmittance - next) * local.rgb;
    transmittance = next;
    textureStore(localFog, vec3u(id.xy, i), local);
    textureStore(integratedFog, vec3u(id.xy, i + 1u), vec4f(sum, transmittance));
    start = end;
  }
}
`,ru=`// 竖向矩形采光面，法线指向室内。
struct Aperture {
  center: vec3f, radiance: f32,
  normal: vec2f, halfSize: vec2f,
}

struct WindowTable {
  color: vec3f,
  offsets: array<u32, REFLECTION_CELLS + 1>,
  panes: array<Aperture>,
}

@group(0) @binding(34) var<storage, read> windows: WindowTable;
@group(0) @binding(35) var ltc: texture_2d<f32>;

// Heitz 等的 LTC。将矩形变换至局部余弦分布，用球面多边形的边积分算覆盖。
// 逆矩阵沿用 Three.js RectAreaLightTexturesLib 的列序，幅值已在镜面响应里。
fn windowTransform(n: vec3f, v: vec3f, rough: f32) -> mat3x3f {
  let nv = sat(dot(n, v));
  let uv = vec2f(rough, sqrt(1. - nv));
  let t = textureSampleLevel(ltc, probeSampler, (63. * uv + .5) / 64., 0.);
  let inverse = mat3x3f(vec3f(t.x, 0., t.y), vec3f(0., 1., 0.), vec3f(t.z, 0., t.w));
  let axis = select(vec3f(0., 0., 1.), vec3f(1., 0., 0.), abs(n.z) > .99);
  let x = normalize(select(v - n * nv, cross(n, axis), nv > .99999));
  return inverse * transpose(mat3x3f(x, cross(x, n), n));
}

fn integrateEdge(a: vec3f, b: vec3f) -> vec3f {
  let c = cross(a, b);
  let sine = max(length(c), .000001);
  return c * (atan2(sine, dot(a, b)) / sine);
}

fn windowCoverage(matrix: mat3x3f, pane: Aperture, p: vec3f) -> f32 {
  let center = matrix * (pane.center - p);
  let x = matrix * (vec3f(-pane.normal.y, pane.normal.x, 0.) * pane.halfSize.x);
  let y = matrix[2] * pane.halfSize.y;
  let a = normalize(center - x - y);
  let b = normalize(center + x - y);
  let c = normalize(center + x + y);
  let d = normalize(center - x + y);
  let f = (integrateEdge(a, b) + integrateEdge(b, c) + integrateEdge(c, d) + integrateEdge(d, a)) / 6.2831853;
  let radius = length(f);
  return max(0., (dot(f, f) + f.z) / (1. + radius));
}

// 屏幕深度决定窗光能否到达接收面。命中点周围按反射锥足迹取邻窗，
// 直视玻璃仍然显示窗外景物。离屏的同一批光源已烘入反射探针。
fn windowRadiance(p: vec3f, n: vec3f, rough: f32, point: vec3f) -> vec3f {
  let cell = reflectionCell(point);
  if (cell == REFLECTION_CELLS) { return vec3f(0.); }
  let first = windows.offsets[cell];
  let end = windows.offsets[cell + 1];
  if (first == end) { return vec3f(0.); }
  let matrix = windowTransform(n, normalize(scene.eye.xyz - p), rough);
  let reach = clamp(4. * rough * rough * distance(point, p), .08, 2.);
  var light = 0.;
  for (var i = first; i < end; i++) {
    let pane = windows.panes[i];
    let axis = pane.normal;
    if (dot(p.xy - pane.center.xy, axis) <= 0.) { continue; }
    let q = point - pane.center;
    let local = vec2f(dot(q.xy, vec2f(-axis.y, axis.x)), q.z);
    let edge = abs(local) - pane.halfSize;
    let gap = max(abs(dot(q.xy, axis)), max(edge.x, edge.y));
    if (gap >= reach) { continue; }
    light += pane.radiance * windowCoverage(matrix, pane, p) * (1. - smoothstep(.5 * reach, reach, gap));
  }
  return windows.color * light;
}
`,iu=`fn viewNormal(n: vec3f) -> vec3f {
  let clip = scene.vp * vec4f(n, 0.);
  return vec3f(clip.xy * scene.screen.xy * (.5 / scene.screen.w), -clip.w);
}

// 沿光源向前投射不到半米，弥补接触处因阴影深度偏移漏出的亮边。
fn contact(ray:vec3f,d:f32,n:vec3f)->f32{
  let L = viewNormal(scene.sun.xyz);
  let lit=smoothstep(.06,.48,dot(n,L));
  if(lit==0. || d>27.){return 1.;}
  // 靠近地面时从亚毫米级向外找，小叶片的离地高度常常只有几毫米。
  let start=ray*d+n*clamp(d*.00089,.00024,.019);
  let local=smoothstep(.5,3.5,d);
  for(var k=0;k<16;k++){
    let a=f32(k)+.5;
    let t=mix(.00085*a+.000138*a*a,.0023*a+.00148*a*a,local);
    let q=start+L*t;
    let pos=(-q.xy/q.z)*scene.screen.w*vec2f(1.,-1.)+scene.screen.xy*.5;
    if(q.z>-.05 || any(pos<vec2f(1.)) || any(pos>=scene.screen.xy-1.)){break;}
    let z=textureLoad(depth,vec2i(pos),0);
    let gap=-q.z-viewDepth(z);
    let bias=max(.00018,d*.00063);
    let thickness=.0019+.26*t+d*.002;
    if(gap>bias && gap<thickness){
      let strength=smoothstep(bias,bias*2.4,gap)*(1.-smoothstep(.55*thickness,thickness,gap));
      let edge=min(pos,scene.screen.xy-pos);
      return 1.-.49*lit*strength*(1.-smoothstep(14.,27.,d))*smoothstep(0.,22.,min(edge.x,edge.y))*(1.-smoothstep(.21,.38,t));
    }
  }
  return 1.;
}

// SSR 追踪、反射历史与按锥宽选层。对应管线研究第 9 节 S000、012、016、028、032。
// 两档使用同一条光路，反射栅格为输入的一半，低中档不分配屏幕反射。
@group(0) @binding(17) var specularMap: texture_2d<u32>;
@group(0) @binding(38) var rays: texture_2d<f32>;
@group(0) @binding(39) var filterData: texture_2d<f32>;
@group(0) @binding(40) var previousGloss: texture_2d<f32>;
@group(0) @binding(41) var glossy: texture_2d<f32>;
@group(0) @binding(42) var glossSampler: sampler;

fn reflectivity(ip: vec2i, packed: vec2u, d: f32) -> f32 {
  let fine = scene.effects.w > 2.5;
  let reach = select(36., 64., fine);
  let rough = f32(packed.x >> 24u) / 255.;
  if (packed.y == 0u || rough >= .46 || d >= reach) { return 0.; }
  let material = textureLoad(materialData, ip, 0);
  let coating = (material.y >> 24u) == 12u && (material.x >> 24u) > 128u;
  let limit = select(.30, .46, fine && !coating);
  return (1. - smoothstep(.65 * reach, reach, d)) * (1. - smoothstep(.66 * limit, limit, rough));
}

// 反射分辨率的 8×8 瓦片。保留周围一圈，避免第二层二项核跨块取样时截断。
// 分类与间接绘制使用同一份块表，顶点阶段只读。
@group(0) @binding(46) var<storage,read_write> glossArgs: array<atomic<u32>>;
@group(0) @binding(47) var<storage,read_write> activeTiles: array<vec2u>;
@group(0) @binding(48) var<storage,read> glossTiles: array<vec2u>;
var<workgroup> occupied: atomic<u32>;

@compute @workgroup_size(10,10)
fn classifyGloss(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_id) id: vec3u) {
  let size = ceil(scene.screen.xy * .5);
  let p = vec2f(group.xy * 8u + id.xy) - .5;
  let ip = vec2i(p * scene.screen.xy / size);
  let packed = textureLoad(specularMap,ip,0).xy;
  if (packed.y != 0u && f32(packed.x >> 24u) < 255. * select(.30,.46,scene.effects.w>2.5)) {
    if (reflectivity(ip,packed,viewDepth(textureLoad(depth,ip,0))) > 0.) {
      atomicStore(&occupied,1u);
    }
  }
  workgroupBarrier();
  if (all(id.xy == vec2u(0)) && atomicLoad(&occupied) != 0u) {
    activeTiles[atomicAdd(&glossArgs[1],1u)] = group.xy;
  }
}

@vertex fn glossTile(@builtin(vertex_index) k: u32, @builtin(instance_index) i: u32) -> Quad {
  let corner = vec2u(k & 1u, k >> 1u);
  let uv = vec2f((glossTiles[i] + corner) * 8u) / ceil(scene.screen.xy * .5);
  return Quad(vec4f(uv * vec2f(2.,-2.) + vec2f(-1.,1.),0.,1.),uv);
}

// Copyright (C) 2024 Advanced Micro Devices, Inc.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files(the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and /or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions :
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
// THE SOFTWARE.
// FidelityFX SDK 1.1.4, ffx_sssr_intersect.h 与 ffx_denoiser_reflections_reproject.h。
// 反向深度中最大值最近。每组在共享内存里从 16×16 原图一次归约到一个值。
@group(0) @binding(49) var hierarchy: texture_2d<u32>;
@group(0) @binding(50) var level0: texture_storage_2d<r32uint,write>;
@group(0) @binding(51) var level1: texture_storage_2d<r32uint,write>;
@group(0) @binding(52) var level2: texture_storage_2d<r32uint,write>;
@group(0) @binding(53) var level3: texture_storage_2d<r32uint,write>;
@group(0) @binding(54) var previousFilter: texture_2d<f32>;
var<workgroup> nearest: array<f32,64>;

fn reduceDepth(i: u32, step: u32) -> vec4u {
  let j = i + 8u * step;
  let z = max(max(nearest[i],nearest[i+step]), max(nearest[j],nearest[j+step]));
  nearest[i] = z;
  return vec4u(bitcast<u32>(z));
}

@compute @workgroup_size(8,8)
fn buildGlossDepth(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) i: u32) {
  let p = vec2i(id.xy);
  let q = 2 * p;
  let a = max(textureLoad(depth,q,0), textureLoad(depth,q+vec2i(1,0),0));
  let b = max(textureLoad(depth,q+vec2i(0,1),0), textureLoad(depth,q+vec2i(1),0));
  nearest[i] = max(a,b);
  textureStore(level0,p,vec4u(bitcast<u32>(nearest[i])));
  storeGlossLevels(p,i);
}

// 16 像素以上的层级只需再读一遍小图，长光线可一次跨过 128 像素。
@compute @workgroup_size(8,8)
fn extendGlossDepth(@builtin(global_invocation_id) id: vec3u, @builtin(local_invocation_index) i: u32) {
  let p = vec2i(id.xy);
  nearest[i] = bitcast<f32>(textureLoad(hierarchy,p,0).x);
  storeGlossLevels(p,i);
}

fn storeGlossLevels(p: vec2i, i: u32) {
  workgroupBarrier();
  if (all(p % 2 == vec2i(0))) { textureStore(level1,p/2,reduceDepth(i,1u)); }
  workgroupBarrier();
  if (all(p % 4 == vec2i(0))) { textureStore(level2,p/4,reduceDepth(i,2u)); }
  workgroupBarrier();
  if (i == 0u) { textureStore(level3,p/8,reduceDepth(i,4u)); }
}

// 在投影空间沿直线走到下一条块边或最近深度。整块在光线后方才能升层跳过，
// 可能相交就逐层下探，最后用原始像素的深度验证厚度。
fn screenHit(start: vec3f, ray: vec3f) -> vec3f {
  let a = scene.vp * vec4f(start,1.);
  let b = scene.vp * vec4f(ray,0.);
  let scale = vec3f(scene.screen.xy * vec2f(.5,-.5), 1.);
  let ndc = a.xyz / a.w;
  let origin = ndc * scale + vec3f(.5 * scene.screen.xy, 0.);
  let projected = (b.xyz - ndc * b.w) * scale;
  let dir = projected / max(.00001, max(abs(projected.x),abs(projected.y)));
  let side = select(vec3f(-1.),vec3f(1.),dir >= vec3f(0.));
  let inv = side / max(abs(dir), vec3f(1e-10));
  let corner = side.xy * .5 + .5;
  var t = 1.5;
  var level = 0;
  let budget = select(112,160,scene.effects.w > 2.5);
  for (var k = 0; k < budget; k++) {
    let p = origin + dir * t;
    if (any(p.xy < vec2f(0.)) || any(p.xy >= scene.screen.xy) || p.z <= 0. || p.z >= 1.) { break; }
    let cell = vec2i(p.xy) >> vec2u(u32(level));
    var z: f32;
    if (level == 0) {
      z = textureLoad(depth,cell,0);
    } else {
      z = bitcast<f32>(textureLoad(hierarchy,cell,level - 1).x);
    }
    if (p.z > z) {
      let edge = (vec2f(cell) + corner) * f32(1 << u32(level)) + side.xy * .005;
      let xy = (edge - origin.xy) * inv.xy;
      let next = min(xy.x,xy.y);
      let surface = select(1e20, (z - origin.z) * inv.z, dir.z < 0.);
      t = min(next,surface);
      if (next < surface) {
        level = min(7,level+1);
        continue;
      }
    }
    if (level > 0) {
      level--;
      continue;
    }
    let uv = (origin.xy + dir.xy * t) / scene.screen.xy;
    let gap = max(0.,viewDepth(p.z) - viewDepth(z));
    let border = min(uv,1.-uv);
    let thickness = .045 + .002 * a.w + .012 * abs(viewDepth(z)-a.w);
    let weight = (1. - smoothstep(.25 * thickness,thickness,gap)) * smoothstep(.007,.09,min(border.x,border.y));
    return vec3f(uv,weight);
  }
  return vec3f(0.);
}

struct ReflectionHit {
  @location(0) color: vec4f,
  @location(1) control: vec4f,
}

@fragment fn traceGloss(i: Quad) -> ReflectionHit {
  let ip = vec2i(i.uv * scene.screen.xy);
  let z = textureLoad(depth, ip, 0);
  let packed = textureLoad(specularMap, ip, 0).xy;
  if (reflectivity(ip, packed, viewDepth(z)) == 0.) {
    return ReflectionHit(vec4f(0.), vec4f(0.));
  }
  let first = tracePixel(ip, z, packed);
  // 高档默认输入只有六成宽高。近镜面用同一 2×2 内的对角双采样，补齐细灯管。
  // 不跨材质或折角。颜色和覆盖率一起平均，重投影沿覆盖率更高的光线。
  if (scene.effects.w > 2.5 || (packed.x >> 24u) > 31u) { return first; }
  let q = ip ^ vec2i(1);
  if (textureLoad(specularMap,q,0).x != packed.x) { return first; }
  let second = tracePixel(q, textureLoad(depth,q,0), packed);
  let info = select(first.control, second.control, second.color.a > first.color.a);
  return ReflectionHit(.5 * (first.color + second.color), info);
}

fn tracePixel(ip: vec2i, z: f32, packed: vec2u) -> ReflectionHit {
  let uv = (vec2f(ip) + .5) / scene.screen.xy;
  let world = worldAt(uv,z);
  let n = shadingNormal(packed.x);
  let rough = f32(packed.x >> 24u) / 255.;
  let a2 = max(.000001, rough * rough * rough * rough);
  // 方向只取镜面中心，粗糙度通过反射锥选层，不再随机偏转光线。
  let eyeRay = world.xyz - scene.eye.xyz;
  let ray = reflect(normalize(eyeRay),n);
  let origin = world.xyz + n * max(.002,.5 * world.w / scene.screen.w);
  let hit = screenHit(origin,ray);
  let normal = octahedron(n);
  if (hit.z <= 0.) { return ReflectionHit(vec4f(0.),vec4f(-world.w,0.,normal)); }
  let q = vec2i(hit.xy * scene.screen.xy);
  let d = textureLoad(depth, q, 0);
  if (d == 0.) { return ReflectionHit(vec4f(0.),vec4f(-world.w,0.,normal)); }
  let point = worldAt(hit.xy,d);
  // 只插值光照。透光标记必须与材质字取自同一像素，否则会把边上的实体法线解成半精度光强。
  let color = textureSampleLevel(rawColor, linearClamp, hit.xy, 0.).rgb;
  let light = surfaceLight(q, vec4f(color, textureLoad(rawColor, q, 0).a))
            + windowRadiance(world.xyz, n, rough, point.xyz);
  let encoded = light / (1. + max(light.r,max(light.g,light.b)));
  let travel = distance(point.xyz, world.xyz);
  let cosine = pow(.244, a2 / (2. - a2));
  let radius = sqrt(max(0.,1. - cosine*cosine)) * travel * (.5 * scene.screen.w) / (world.w + travel);
  let lod = select(0.,clamp(log2(max(radius,1.)),0.,.65), a2>.0001);
  let weight = hit.z * (1. - smoothstep(19.,44.,travel));
  let virtualDepth = world.w * (1. + travel / length(eyeRay));
  return ReflectionHit(vec4f(encoded * weight,weight),vec4f(virtualDepth,lod,normal));
}

fn glossSpace(c: vec4f) -> vec4f {
  return vec4f(dot(c.rgb,vec3f(.25,.5,.25)), .5*(c.r-c.b), .5*c.g-.25*(c.r+c.b), c.a);
}

// 命中时保存从相机穿过镜面到虚像的视深，未命中时以负号标识反射面自身。
// 同一表面上的命中与落空一起滤波，预乘颜色和探针覆盖率始终使用同一权重。
@fragment fn accumulateGloss(i: Quad) -> @location(0) vec4f {
  let p = vec2i(i.clip.xy);
  let data = textureLoad(filterData,p,0);
  if (data.x == 0.) { return vec4f(0.); }
  let n = expandNormal(data.zw);
  var sum = vec4f(0.);
  var square = vec4f(0.);
  var total = 0.;
  let last = vec2i(textureDimensions(rays)) - 1;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let q = clamp(p + vec2i(x,y),vec2i(0),last);
      let tap = textureLoad(filterData,q,0);
      let w = f32((2-abs(x))*(2-abs(y))) * smoothstep(.9,1.,dot(n,expandNormal(tap.zw)));
      let weight = select(w,0.,tap.x == 0.);
      let sample = textureLoad(rays,q,0);
      let c = glossSpace(sample);
      sum += weight * sample;
      square += weight * c*c;
      total += weight;
    }
  }
  let current = sum / total;
  if (scene.fade.y > 0.) { return current; }

  // 按光程把虚像投回上一帧。遮挡、反射面朝向和虚像深度决定历史权重。
  let uv = (floor(i.uv * scene.screen.xy) + .5) / scene.screen.xy;
  let z = (CLIP_NEAR / abs(data.x) - CLIP_NEAR / CLIP_FAR) / (1. - CLIP_NEAR / CLIP_FAR);
  let clip = scene.previous * vec4f(worldAt(uv,z).xyz,1.);
  let old = i.uv - uv + clip.xy / clip.w * vec2f(.5,-.5) + .5;
  if (clip.w <= 0. || any(old < vec2f(0.)) || any(old >= vec2f(1.))) { return current; }
  let prev = textureLoad(previousFilter,vec2i(old * vec2f(textureDimensions(rays))),0);
  if (prev.x * data.x <= 0.) { return current; }
  let normal = sat(dot(n,expandNormal(prev.zw)));
  let trust = exp(-32. * (1.-normal) - 8. * abs(abs(prev.x) - clip.w) / clip.w);
  let prior = textureSampleLevel(previousGloss,linearClamp,old,0.);
  let avg = glossSpace(current);
  let sigma = sqrt(abs(square / total - avg*avg)) * 1.25;
  let ratio = abs(glossSpace(prior) - avg) / max(sigma,vec4f(.000001));
  let scale = 1. / max(1.,max(max(ratio.x,ratio.y),max(ratio.z,ratio.w)));
  return mix(current,prior,.97 * trust * scale);
}

// [1,3,3,1] 的可分离外积。几何深度来自原始视图，每层同步缩小压缩色和衰减。
@fragment fn reduceGloss(i: Quad) -> @location(0) vec4f {
  let size = vec2i(textureDimensions(glossy));
  let start = vec2i(i.uv * vec2f(size)) - 2;
  let d = viewDepth(textureLoad(depth,vec2i(i.uv * scene.screen.xy),0));
  var sum = vec4f(0.); var weight = 0.;
  const taps = vec4f(1.,3.,3.,1.);
  for (var y=0;y<4;y++) {
    for (var x=0;x<4;x++) {
      let q = clamp(start + vec2i(x,y),vec2i(0),size-1);
      let ip = vec2i((vec2f(q)+.5)*scene.screen.xy/vec2f(size));
      let z = viewDepth(textureLoad(depth,ip,0));
      let w = taps[x]*taps[y]*exp(-.01*abs(d-z));
      sum += w * textureLoad(glossy,q,0);
      weight += w;
    }
  }
  return sum / max(weight,.000001);
}

fn indirectSpecular(ip: vec2i, world: vec4f, dir: vec3f) -> vec3f {
  let packed = textureLoad(specularMap, ip, 0).xy;
  if (packed.y == 0u) { return vec3f(0.); }
  let n = shadingNormal(packed.x);
  let rough = f32(packed.x >> 24u) / 255.;
  let response = unpack4x8unorm(packed.y);
  let weight = response.rgb * response.rgb;
  let probe = localReflection(world.xyz, n, reflect(dir,n), rough, 2. * response.a * response.a);
  if (scene.effects.w < 1.5) { return probe * weight; }
  let strength = reflectivity(ip, packed, world.w);
  if (strength <= 0.) { return probe * weight; }
  let uv = (vec2f(ip)+.5)/scene.screen.xy;
  let radius = textureSampleLevel(filterData,linearClamp,uv,0.).y;
  let value = textureSampleLevel(glossy,glossSampler,uv,select(0.,radius,radius>=.25));
  // 压缩色预乘衰减后再滤波。还原时先除掉覆盖率，再逆色调映射。
  let encoded = value.rgb / max(.0001,value.a);
  let incident = encoded / max(.0001,1.-max(encoded.r,max(encoded.g,encoded.b)));
  return mix(probe,incident,strength*value.a)*weight;
}
`,au={evMin:-8,evMax:4,histogramMin:-4.5,histogramMax:3,percentileLow:.05,percentileHigh:.95,clampMin:0,clampMax:3,compensation:0,lerpUpSpeed:3,lerpDownSpeed:2},ou=`@group(0) @binding(1) var meterSampler: sampler;
@group(0) @binding(2) var radiance: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> exposure: f32;

// env_dung02_rdg002_exposure.asset 的 HGAutoExposureConfig，使用全画面测光。
override evMin: f32;
override evMax: f32;
override histogramMin: f32;
override histogramMax: f32;
override percentileLow: f32;
override percentileHigh: f32;
override clampMin: f32;
override clampMax: f32;
override compensation: f32;
override lerpUpSpeed: f32;
override lerpDownSpeed: f32;

// HGLuminanceHistogramCS，保留网页的 64×64 采样预算，共享内存用定点权重。
var<workgroup> histogram: array<atomic<u32>, 16>;
const WEIGHT = 65536u;
const COUNT = 64u * 64u * WEIGHT;

@compute @workgroup_size(8, 8)
fn meter(@builtin(local_invocation_id) id: vec3u) {
  let span = histogramMax - histogramMin;
  for (var y = id.y; y < 64u; y += 8u) {
    for (var x = id.x; x < 64u; x += 8u) {
      let uv = (vec2f(f32(x), f32(y)) + .5) / 64.;
      let rgb = textureSampleLevel(radiance, meterSampler, uv, 0.).rgb;
      let luminance = dot(rgb, vec3f(.212672904, .715152204, .0721750036));
      let ev = clamp(log2(max(luminance, .01)), histogramMin, histogramMax);
      let bin = (ev - histogramMin) / span * 15.9998398;
      let i = u32(bin);
      let upper = u32(round(fract(bin) * f32(WEIGHT)));
      atomicAdd(&histogram[i], WEIGHT - upper);
      atomicAdd(&histogram[min(i + 1u, 15u)], upper);
    }
  }
  workgroupBarrier();
  if (any(id.xy != vec2u(0))) { return; }

  let low = f32(COUNT) * percentileLow;
  let high = f32(COUNT) * percentileHigh;
  var sum = 0.;
  var start = 0.;
  for (var i = 0u; i < 16u; i++) {
    let end = start + f32(atomicLoad(&histogram[i]));
    let weight = max(0., min(end, high) - max(start, low));
    sum += weight * (histogramMin + f32(i) * span / 16.);
    start = end;
  }
  let average = clamp(sum / (high - low), evMin, evMax);
  // 校园线性 HDR 以 18% 灰为基准，合成阶段读取的是曝光增益的对数。
  let goal = clamp(log2(.18) - average + compensation, clampMin, clampMax);
  // HDRP PhysicalCamera.hlsl 的 ComputeLuminanceAdaptation。亮度上升时增益下降。
  let speed = select(lerpDownSpeed, lerpUpSpeed, goal < exposure);
  let adapted = mix(exposure, goal, 1. - exp2(-scene.weather.y * speed));
  exposure = select(adapted, goal, scene.weather.w != 0.);
}
`,su=`@group(0) @binding(1) var aoLinear: sampler;
@group(0) @binding(2) var aoFullDepth: texture_depth_2d;
@group(0) @binding(3) var aoHistory: texture_2d<f32>;
@group(0) @binding(4) var aoInput: texture_2d<f32>;
@group(0) @binding(5) var aoMips: texture_2d<f32>;
@group(0) @binding(6) var aoEdgeMap: texture_2d<f32>;
@group(0) @binding(16) var aoMaterialData: texture_2d<u32>;

const AO_LIMIT = 88.;
const AO_MIN_STEP = 1.3;
// 半径有屏幕像素上限。用较小的深度补偿，保留近距叶片与扶手间的遮蔽。
const AO_THIN = .5;
const AO_FALLOFF = .8;
const AO_POWER = 2.2;
const AO_MIP_OFFSET = 3.3;
const AO_PI = 3.14159265;
const AO_MOTION_FACTOR = 0.05;
const AO_DENOISE_BETA = 1.2;

// 反向深度取最近面，等深时优先左上，奇数宽高的末行末列也不会选到界外。
struct AoNearest {
  pixel: vec2i,
  depth: f32,
}

fn aoNearest(pixel: vec2i) -> AoNearest {
  let a = 2 * pixel;
  let b = min(a + 1, vec2i(textureDimensions(aoFullDepth)) - 1);
  let z = vec4f(
    textureLoad(aoFullDepth, a, 0), textureLoad(aoFullDepth, vec2i(b.x, a.y), 0),
    textureLoad(aoFullDepth, vec2i(a.x, b.y), 0), textureLoad(aoFullDepth, b, 0),
  );
  let top = max(z.x, z.y);
  let bottom = max(z.z, z.w);
  let x = select(z.y > z.x, z.w > z.z, bottom > top);
  return AoNearest(select(a, b, vec2<bool>(x, bottom > top)), max(top, bottom));
}

@fragment fn aoPrefilter(i: Quad) -> @location(0) f32 {
  let pixel = vec2i(i.clip.xy);
  return viewDepth(aoNearest(pixel).depth);
}

@fragment fn aoReduce(i: Quad) -> @location(0) f32 {
  let last = vec2i(textureDimensions(aoMips, 0)) - 1;
  let a = min(2 * vec2i(i.clip.xy), last);
  let b = min(a + 1, last);
  let z = vec4f(
    textureLoad(aoMips, a, 0).x,
    textureLoad(aoMips, vec2i(b.x, a.y), 0).x,
    textureLoad(aoMips, vec2i(a.x, b.y), 0).x,
    textureLoad(aoMips, b, 0).x,
  );
  let farthest = max(max(z.x, z.y), max(z.z, z.w));
  let r = 0.75 * AO_RADIUS;
  let w = clamp((z - farthest + r) / r, vec4f(0.), vec4f(1.));
  return dot(z, w) / dot(w, vec4f(1.));
}

fn aoPackEdges(e: vec4f) -> f32 {
  let bits = vec4u(round(2.9 * e));
  return f32((bits.x << 6u) | (bits.y << 4u) | (bits.z << 2u) | bits.w) / 255.;
}

fn aoUnpackEdges(packed: f32) -> vec4f {
  let bits = u32(round(packed * 255.));
  return vec4f(vec4u(bits >> 6u, bits >> 4u, bits >> 2u, bits) & vec4u(3u)) / 3.;
}

fn aoEdges(z: f32, difference: vec4f) -> vec4f {
  let slope = 0.5 * (difference.yw - difference.xz);
  let adjusted = difference + vec4f(slope.x, -slope.x, slope.y, -slope.y);
  return clamp(1.25 - min(abs(difference), abs(adjusted)) / (0.011 * z), vec4f(0.), vec4f(1.));
}

fn aoDepthAt(pixel: vec2i, dim: vec2i) -> f32 {
  return textureLoad(aoMips, clamp(pixel, vec2i(0), dim - 1), 0).x;
}

struct AoSurface {
  pixel: vec2i,
  ray: vec3f,
  view: vec3f,
  normal: vec3f,
  depth: f32,
  pixelSize: f32,
  radius: f32,
}

fn aoHorizon(surface: AoSurface, delta: vec2i, level: i32, base: f32) -> f32 {
  let tap = (surface.pixel + delta) >> vec2u(u32(level));
  let dim = vec2i(textureDimensions(aoMips, level));
  if (any(tap < vec2i(0)) || any(tap >= dim)) { return base; }
  let sampleZ = textureLoad(aoMips, tap, level).x;
  // 位置和深度都取自该级纹素中心，斜面上的点不会因步距取整落进遮挡半球。
  let offset = (vec2f(tap) + .5) * f32(1u << u32(level)) - (vec2f(surface.pixel) + .5);
  let xy = offset * vec2f(1., -1.) * surface.pixelSize;
  let dp = (sampleZ - surface.depth) * surface.ray + vec3f(xy * sampleZ, 0.);
  if (dot(dp, surface.normal) <= 0.) { return base; }
  let d = length(vec3f(dp.xy, dp.z * (1. + AO_THIN)));
  return mix(base, dot(normalize(dp), surface.view), sat((1. - d / surface.radius) / AO_FALLOFF));
}

// 展开 cos(2a - n)，用两侧地平线的余弦直接求弧积分。
fn aoArc(horizon: vec2f, cosN: f32, sinN: f32) -> f32 {
  let h = clamp(horizon, vec2f(-1.), vec2f(1.));
  let squared = 1. - h * h;
  let angular = acos(h) - h * sqrt(squared);
  return .5 * (cosN * (squared.x + squared.y) + sinN * (angular.x - angular.y));
}

// 可见度和四向边缘各占一字节，历史只保留可见度和视深。
// 中、高、极高分别为 2×1、2×2、3×3 切片和步数，每步同时查两侧。
struct AoResult {
  @location(0) visibility: f32,
  @location(1) edges: f32,
}

@fragment fn aoMain(i: Quad) -> AoResult {
  let pixel = vec2i(i.clip.xy);
  let dim = vec2i(textureDimensions(aoMips, 0));
  // 中心用反向深度原值，避免半精度中心退让过多使细叶和墙脚变亮。
  let hit = aoNearest(pixel);
  let z = viewDepth(hit.depth);
  if (z >= AO_LIMIT) {
    return AoResult(1., 0.);
  }

  let neighbor = vec4f(
    aoDepthAt(pixel + vec2i(-1, 0), dim), aoDepthAt(pixel + vec2i(1, 0), dim),
    aoDepthAt(pixel + vec2i(0, -1), dim), aoDepthAt(pixel + vec2i(0, 1), dim),
  );
  let edge = aoEdges(z, neighbor - z);
  let focal = max(scene.screen.w, 1.);
  let stride = 2.;
  let halfPixelSize = stride / focal;
  let rayXY = (stride * i.clip.xy - 0.5 * scene.screen.xy) * vec2f(1., -1.) / focal;
  let ray = vec3f(rayXY, 1.);
  // 法线与视深必须来自同一个片元。GTAO 使用朝前为正的 Z 轴。
  let word = textureLoad(aoMaterialData, hit.pixel, 0).xy;
  let clip = scene.vp * vec4f(shadingNormal(word.x), 0.);
  let normal = vec3f(clip.xy * scene.screen.xy * (.5 / focal), clip.w);
  let view = -normalize(ray);
  let center = z * 0.99999;
  let pixelWidth = center * halfPixelSize;
  let radius = horizonRadius(pixelWidth, aoMapped(word.y >> 24u));
  let radiusPx = radius / pixelWidth;
  let surface = AoSurface(pixel, ray, view, normal, center, halfPixelSize, radius);
  let frame = select(0u, u32(scene.fade.w), scene.quality.x >= 2.);
  let noise = spatioTemporalNoise(vec2u(pixel), frame);
  let mipMax = f32(textureNumLevels(aoMips) - 1u);

  let steps = i32(scene.effects.z);
  let slices = max(steps, 2);
  var visibility = 0.;
  var unoccluded = 0.;
  for (var slice = 0; slice < slices; slice++) {
    let phi = (f32(slice) + noise.x) * (AO_PI / f32(slices));
    let direction = vec2f(cos(phi), sin(phi));
    let axis = vec3f(direction * vec2f(1., -1.), 0.);
    let sliceNormal = normalize(cross(axis, view));
    let tangent = cross(view, sliceNormal);
    let projected = vec2f(max(dot(normal, view), 0.), dot(normal, tangent));
    let projectionLength = length(projected);
    let cosN = projected.x / max(projectionLength, 1e-8);
    let sinN = projected.y / max(projectionLength, 1e-8);
    let basePlus = -sinN;
    let baseMinus = sinN;
    var plus = basePlus;
    var minus = baseMinus;
    for (var step = 0; step < steps; step++) {
      let jitter = fract(noise.y + f32(slice + slices * step) * 0.618034);
      let t = (f32(step) + jitter) / f32(steps);
      // 二次分布给近处缝隙更多采样，最远点与总次数不变。
      let distance = AO_MIN_STEP + radiusPx * t * t;
      let delta = vec2i(round(direction * distance));
      let level = i32(round(clamp(log2(distance) - AO_MIP_OFFSET, 0., mipMax)));
      plus = max(plus, aoHorizon(surface, delta, level, basePlus));
      minus = max(minus, aoHorizon(surface, -delta, level, baseMinus));
    }
    // 同一切片用无遮挡切平面的积分归一，少量切片也不会压暗斜墙和远处路面。
    let weight = mix(projectionLength, 1., .05);
    visibility += weight * aoArc(vec2f(plus, minus), cosN, sinN);
    unoccluded += weight * (cosN + abs(sinN) * acos(min(1., cosN)));
  }
  let value = pow(sat(visibility / max(unoccluded, 1e-6)), AO_POWER);
  return AoResult(max(.03, value), aoPackEdges(edge));
}

fn aoInputAt(pixel: vec2i, dim: vec2i) -> vec4f {
  return textureLoad(aoInput, clamp(pixel, vec2i(0), dim - 1), 0);
}

fn aoViewDepth(pixel: vec2i) -> f32 {
  let z = textureLoad(aoMips, pixel, 0).x;
  return select(z, CLIP_FAR, z >= AO_LIMIT);
}

@fragment fn aoTemporal(i: Quad) -> @location(0) vec2f {
  let pixel = vec2i(i.clip.xy);
  let current = vec2f(textureLoad(aoInput, pixel, 0).x, aoViewDepth(pixel));
  let dim = vec2i(textureDimensions(aoInput));
  if (scene.fade.y > 0. || current.y >= AO_LIMIT) { return current; }

  // 用当前视深还原裁剪坐标。这样 previous 投影后的 w 就是同一个点的前帧视深。
  let fullUV = i.clip.xy / vec2f(dim);
  let ndc = fullUV * vec2f(2., -2.) + vec2f(-1., 1.);
  let clipZ = CLIP_NEAR * (CLIP_FAR - current.y) / (CLIP_FAR - CLIP_NEAR);
  let world = scene.inv * vec4f(ndc * current.y, clipZ, current.y);
  let oldClip = scene.previous * world;
  if (oldClip.w < CLIP_NEAR || oldClip.w >= AO_LIMIT) { return current; }
  let uv = oldClip.xy / oldClip.w * vec2f(.5, -.5) + .5;
  if (any(uv < vec2f(0.)) || any(uv >= vec2f(1.))) { return current; }

  // 先剔除不在同一面的历史样本，再按亚像素位置合并。先插值深度会在栏杆边产生假表面。
  let oldPixel = uv * vec2f(dim);
  let oldUV = oldPixel / vec2f(dim);
  let depths = textureGather(1, aoHistory, aoLinear, oldUV);
  let delta = abs(depths - oldClip.w) / max(.04, .015 * oldClip.w);
  let f = fract(oldPixel - .5);
  let bilinear = vec4f(1. - f.x, f.x, f.x, 1. - f.x) * vec4f(f.y, f.y, 1. - f.y, 1. - f.y);
  let weights = bilinear * (1. - smoothstep(vec4f(.1), vec4f(1.), delta));
  let coverage = dot(weights, vec4f(1.));
  let speed = length(oldPixel - i.clip.xy);
  let historyWeight = .97 * coverage * exp(-AO_MOTION_FACTOR * speed);
  if (historyWeight < .005) { return current; }
  let old = dot(textureGather(0, aoHistory, aoLinear, oldUV), weights) / coverage;

  // 四次 gather 覆盖中心周围的 3×3 区域。
  let start = vec2f(pixel) / vec2f(dim);
  let a = textureGather(0, aoInput, aoLinear, start);
  let b = textureGather(0, aoInput, aoLinear, start, vec2i(1, 0));
  let c = textureGather(0, aoInput, aoLinear, start, vec2i(0, 1));
  let d = textureGather(0, aoInput, aoLinear, start, vec2i(1, 1));
  let lo = min(min(a, b), min(c, d));
  let hi = max(max(a, b), max(c, d));
  let clipped = clamp(old, min(min(lo.x, lo.y), min(lo.z, lo.w)), max(max(hi.x, hi.y), max(hi.z, hi.w)));
  return vec2f(mix(current.x, clipped, historyWeight), current.y);
}

fn aoEdgeAt(p: vec2i, dim: vec2i) -> vec4f {
  return aoUnpackEdges(textureLoad(aoEdgeMap, clamp(p, vec2i(0), dim - 1), 0).x);
}

fn aoDenoiseAt(p: vec2i, c: vec2f, centerWeight: f32) -> f32 {
  if (c.y >= AO_LIMIT) { return c.x; }
  let dim = vec2i(textureDimensions(aoInput));
  let l = p + vec2i(-1, 0);
  let r = p + vec2i(1, 0);
  let t = p + vec2i(0, -1);
  let b = p + vec2i(0, 1);
  let edge = aoEdgeAt(p, dim);
  let le = aoEdgeAt(l, dim);
  let re = aoEdgeAt(r, dim);
  let te = aoEdgeAt(t, dim);
  let be = aoEdgeAt(b, dim);
  // 断开的边不补权，避免窄物体从背景借到遮蔽。
  let axial = edge * vec4f(le.y, re.x, te.w, be.z);
  let diagonal = 0.425 * vec4f(
    axial.x * le.z + axial.z * te.x,
    axial.y * re.z + axial.z * te.y,
    axial.x * le.w + axial.w * be.x,
    axial.y * re.w + axial.w * be.y,
  );
  let corner = vec4f(
    aoInputAt(p + vec2i(-1, -1), dim).x, aoInputAt(p + vec2i(1, -1), dim).x,
    aoInputAt(p + vec2i(-1, 1), dim).x, aoInputAt(p + vec2i(1, 1), dim).x,
  );
  let sides = vec4f(
    aoInputAt(l, dim).x, aoInputAt(r, dim).x, aoInputAt(t, dim).x, aoInputAt(b, dim).x,
  );
  let sum = centerWeight * c.x + dot(axial, sides) + dot(diagonal, corner);
  return sum / (centerWeight + dot(axial + diagonal, vec4f(1.)));
}

struct AoHalf {
  @location(0) filtered: f32,
  @location(1) history: vec2f,
}

@fragment fn aoDenoiseHalf(i: Quad) -> AoHalf {
  let p = vec2i(i.clip.xy);
  let c = textureLoad(aoInput, p, 0).xy;
  return AoHalf(aoDenoiseAt(p, c, 0.2 * AO_DENOISE_BETA), c);
}

@fragment fn aoDenoiseHalfFinal(i: Quad) -> @location(0) vec2f {
  let p = vec2i(i.clip.xy);
  let c = vec2f(textureLoad(aoInput, p, 0).x, aoViewDepth(p));
  return vec2f(aoDenoiseAt(p, c, AO_DENOISE_BETA), c.y);
}
`,cu=`@group(0) @binding(1) var temporalSampler: sampler;
@group(0) @binding(2) var currentColor: texture_2d<f32>;
@group(0) @binding(3) var currentDepth: texture_depth_2d;
@group(0) @binding(4) var surfaceColor: texture_2d<f32>;
@group(0) @binding(5) var previousColor: texture_2d<f32>;
@group(0) @binding(6) var response: texture_2d<u32>;
@group(0) @binding(7) var priorDepth: texture_2d<f32>;
@group(0) @binding(8) var priorMotion: texture_2d<f32>;
@group(0) @binding(9) var dilated: texture_2d<f32>;
@group(0) @binding(10) var expanded: texture_2d<f32>;
@group(0) @binding(11) var<uniform> kernel: array<vec4f, 3>;
// 膨胀读取上一帧，扩圈和合成读取本帧。低三位是标记，接下来的两位是类别。
@group(0) @binding(12) var surfaceBits: texture_2d<u32>;

struct Nearest {
  pixel: vec2i,
  depth: f32,
}

// 反向深度取最大值，等深时保留从左上开始遇到的第一个。
fn nearestDepth(p: vec2i) -> Nearest {
  var found = Nearest(p, 0.);
  for (var k = 0; k < 9; k++) {
    let q = clamp(p + vec2i(k % 3, k / 3) - 1, vec2i(0), vec2i(scene.screen.xy) - 1);
    let z = textureLoad(currentDepth, q, 0);
    if (z > found.depth) { found = Nearest(q, z); }
  }
  return found;
}

// 校园蒙皮传的是上一帧减当前帧的像素位移。统一成扣掉两帧投影抖动的当前 UV 减历史 UV。
fn motionAt(hit: Nearest) -> vec4f {
  let flag = textureLoad(surfaceColor, hit.pixel, 0).a;
  let driver = textureLoad(response, hit.pixel, 0).xy;
  // 只在牌面和混合特效上取消细线锁，人物投影在膨胀时逐像素比较。
  // 镜头不动时，透光层和后景没有视差，允许窗框和玻璃一起积累。混合特效仍单独处理。
  let pane = flag >= paneLayer;
  let reactive = flag == 0. || all(driver == mixedSurface) || (pane && scene.fade.z < 2.);
  let jitter = temporalJitter(scene.vp) - temporalJitter(scene.previous);
  if (!reactive && actorSurface(flag)) {
    let kind = fract(flag);
    let velocity = -unpack2x16float(driver.x) / scene.screen.xy - jitter;
    return vec4f(select(velocity, vec2f(0.), isFading(kind)), 1., kind);
  }
  // 原地不动的表面直接用像素中心，避免贴墙时反投影误差污染历史。
  if (scene.fade.z >= 2. && (flag >= 0. || scene.wind.z == scene.wind.w)) {
    return vec4f(0., 0., f32(reactive), f32(reactive));
  }
  let uv = (vec2f(hit.pixel) + .5) / scene.screen.xy;
  var world = scene.inv * vec4f(uv * vec2f(2., -2.) + vec2f(-1., 1.), hit.depth, 1.);
  if (hit.depth == 0.) {
    world = vec4f(world.xyz - scene.eye.xyz * world.w, 0.);
  } else if (flag < 0. && scene.wind.z != scene.wind.w) {
    let distance = (-flag - 128.) / 8192.;
    world += vec4f(scene.wind.xy * (distance * world.w), 0., 0.);
  }
  let clip = scene.previous * world;
  let oldUv = clip.xy / clip.w * vec2f(.5, -.5) + .5;
  return vec4f(uv - oldUv - jitter, f32(reactive), f32(reactive));
}

fn isCharacter(w: f32) -> bool {
  return abs(w - .3) < .1;
}

fn isFading(w: f32) -> bool {
  return abs(w - .6) < .1;
}

fn readMotion(velocity: vec2f, bits: u32) -> vec4f {
  return vec4f(velocity, f32(bits & 7u), f32(bits >> 3u) / 3.);
}

struct Dilation {
  @location(0) depth: f32,
  @location(1) motion: vec2f,
  @location(2) state: vec4u,
}

@fragment fn dilate(i: Quad) -> Dilation {
  let p = vec2i(i.clip.xy);
  let hit = nearestDepth(p);
  let surface = motionAt(hit);
  let size = scene.screen.xy;
  let q = p - vec2i(surface.xy * size);
  let clip = vec4f(vec2f(p) / size * vec2f(2., -2.) + vec2f(-1., 1.), hit.depth, 1.);
  let oldClip = scene.previous * (scene.inv * clip);
  let z = textureLoad(priorDepth, q, 0).x;
  let mismatch = z - oldClip.z / oldClip.w > .0002;
  let prior = textureLoad(surfaceBits, q, 0);
  let old = readMotion(textureLoad(priorMotion, q, 0).xy, prior.x);
  let delta = abs(surface.xy - old.xy);
  let change = smoothstep(.0001, .0005, delta.x + delta.y);
  let transition = (surface.w > .9) != (old.w > .9);
  // HLSL 先截成整数再移位。只有深度和运动都变了，或反应面进出，才置第二位。
  let character = isCharacter(surface.w);
  let different = mismatch || character != isCharacter(old.w);
  // 地面像素借到邻近人物的运动时，两帧膨胀结果可能都还是人物。
  // 保留最近面的速度，只让这一圈背景走遮挡变化的重建，人物本身不扩边。
  let tag = textureLoad(surfaceColor, p, 0).a;
  let fringe = character && tag >= .5 && tag <= 1.;
  // Y 存当前像素的遮蔽与日影，W 的两位分别表示人物和投影变化。
  let actor = actorSurface(tag);
  let shade = select(0., 2. * (1. - tag), tag >= .5 && tag < 1.);
  let changed = !actor && ((prior.w & 1u) != 0u || abs(shade - f32(prior.y) / 255.) > .01);
  let occlusion = select(u32(sat(f32(different) * change + f32(transition))), u32(fringe), character);
  let exposed = u32(surface.z < f32(u32(old.z) & 1u));
  let bits = u32(surface.z) | ((occlusion | u32(changed)) << 1u) | (exposed << 2u);
  let still = scene.fade.z >= 2. && scene.fade.y == 0. && !actor && !character
           && all(surface.xy == vec2f(0.)) && bits == 0u;
  let samples = select(0u, min(255u, prior.z + 1u), still);
  // 直接存半精度 UV，避免平移时沿斜边出现成段的量化误差。
  let category = u32(round(surface.w * 3.));
  let state = vec4u(bits | (category << 3u), u32(round(shade * 255.)), samples, u32(actor) | (u32(changed) << 1u));
  return Dilation(hit.depth, surface.xy, state);
}

// X 形五点只取消锁定，不扩大反应面和遮挡滤波的范围。
@fragment fn expandMask(i: Quad) -> @location(0) f32 {
  let p = vec2i(i.clip.xy);
  let last = vec2i(textureDimensions(surfaceBits)) - 1;
  var flags = textureLoad(surfaceBits, p, 0).x;
  for (var k = 0; k < 4; k++) {
    let q = p + vec2i(k % 2, k / 2) * 2 - 1;
    flags |= textureLoad(surfaceBits, clamp(q, vec2i(0), last), 0).x;
  }
  return f32((flags & 7u) != 0u);
}

// 亮度和色差都放大四倍，方差阈值和混合分母沿用这个尺度。
fn toYCoCg(c: vec3f) -> vec3f {
  return vec3f(c.r + 2. * c.g + c.b, 2. * (c.r - c.b), 2. * c.g - c.r - c.b);
}

fn sampleColor(p: vec2i) -> vec3f {
  let q = clamp(p, vec2i(0), vec2i(scene.screen.xy) - 1);
  return max(vec3f(0.), textureLoad(currentColor, q, 0).rgb);
}

fn historyTap(uv: vec2f) -> vec3f {
  let rgb = textureSampleLevel(previousColor, temporalSampler, uv, 0.).rgb;
  return rgb / (1. + brightness(rgb));
}

// 合并中间两列和两行，十字五点除以权重和，再用双线性结果限制负瓣过冲。
fn historyAt(uv: vec2f, size: vec2f, linear: vec3f) -> vec3f {
  let pixel = uv * size - .5;
  let t = fract(pixel);
  let base = floor(pixel) + .5;
  let a = -.5 * t * (1. - t) * (1. - t);
  let b = -.5 * t * t * (1. - t);
  let middle = 1. - a - b;
  let offset = t * (.5 + t * (2. - 1.5 * t)) / middle;
  let p = (base + offset) / size;
  let center = historyTap(p);
  let west = historyTap(vec2f((base.x - 1.) / size.x, p.y));
  let east = historyTap(vec2f((base.x + 2.) / size.x, p.y));
  let north = historyTap(vec2f(p.x, (base.y - 1.) / size.y));
  let south = historyTap(vec2f(p.x, (base.y + 2.) / size.y));
  let l = a / middle;
  let r = b / middle;
  let sum = center + west * l.x + east * r.x + north * l.y + south * r.y;
  let rgb = sum / (1. + l.x + r.x + l.y + r.y);
  return clamp(rgb / (1. - brightness(rgb)), .2 * linear, 1.8 * linear);
}

fn thinFeature(colors: array<vec3f, 9>) -> bool {
  let y = colors[4].x;
  var similar = 16u;
  var low = 100000.;
  var high = 0.;
  for (var k = 0u; k < 9u; k++) {
    if (k == 4u) { continue; }
    let other = colors[k].x;
    let ratio = max(y, other) / min(y, other);
    if (ratio > 0. && ratio < 1.9) {
      similar |= 1u << k;
    } else {
      low = min(low, other);
      high = max(high, other);
    }
  }
  // 四个包含中心的 2×2 方块中，只要有一块同色就不是细线。
  let blocks = vec4u(27u, 54u, 216u, 432u);
  return (y > high || y < low) && all((vec4u(similar) & blocks) != blocks);
}

fn mixTemporal(now: vec3f, old: vec3f, weight: f32, lock: f32) -> vec4f {
  let c = mix(now / (1. + now.x), old / (1. + old.x), weight);
  let v = .25 * c / max(1. - c.x, .001);
  let rgb = vec3f(v.x + v.y - v.z, v.x + v.z, v.x - v.y - v.z);
  return vec4f(max(rgb, vec3f(0.)), lock);
}

fn outsideHistory(uv: vec2f, size: vec2f) -> bool {
  return any(uv < 1. / size) || any(uv > 1. - 1. / size);
}

// 每帧 UV 位移按高宽比折算纵向分量。历史落在两点之间时降低权重。
fn historyWeight(uv: vec2f, surface: vec4f, marked: bool, depth: f32) -> f32 {
  let size = vec2f(textureDimensions(previousColor));
  let speed = (abs(surface.x) + abs(surface.y) * size.y / size.x) * select(1., 256. * depth, isCharacter(surface.w));
  let base = mix(.95, .85, smoothstep(.00001, .00005, speed));
  let subpixel = abs(.5 - fract(uv * size)) * 2.;
  let weight = mix(base, .82, max(subpixel.x, subpixel.y));
  let invalid = outsideHistory(uv, size) || isFading(surface.w) || scene.fade.y > 0.;
  return select(select(weight, scene.screen.z, marked), scene.weather.z, invalid);
}

fn inputPixel(p: vec2f) -> vec2i {
  return vec2i(clamp(p, vec2f(.5), scene.screen.xy - .5));
}

@fragment fn resolveNative(i: Quad) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(previousColor));
  let uv = i.clip.xy / size;
  let position = (uv + temporalJitter(scene.vp)) * scene.screen.xy;
  let raster = inputPixel(position);
  let state = textureLoad(surfaceBits, raster, 0);
  let surface = readMotion(textureLoad(dilated, raster, 0).xy, state.x);
  // Yang 等 §3.3 的逐像素样本计数。静止时按原像素累积，不反复裁掉当前帧漏采的细线。
  // 原生 8 个相位先走原来的细线锁，走完一轮再按样本数降低当前帧权重。
  if (state.z > 8u) {
    let old = textureLoad(previousColor, raster, 0);
    let now = toYCoCg(sampleColor(raster));
    return mixTemporal(now, toYCoCg(old.rgb), 1. - 1. / (1. + f32(state.z)), old.a);
  }
  let p = select(raster, vec2i(uv * scene.screen.xy), isFading(surface.w));
  let changed = (u32(surface.z) & 2u) != 0u;
  let previous = uv - surface.xy;
  let reactive = surface.w > .9;
  let outside = outsideHistory(previous, size);
  let marked = reactive || changed;
  let fresh = marked || outside || isFading(surface.w) || scene.fade.y > 0.;
  var colors: array<vec3f, 9>;
  var sum = vec3f(0.);
  var squares = vec3f(0.);
  var filtered = vec3f(0.);
  var total = 0.;
  for (var k = 0; k < 9; k++) {
    let rgb = sampleColor(p + vec2i(k % 3, k / 3) - 1);
    let w = kernel[k / 4][k % 4];
    filtered += w * rgb;
    total += w;
    let c = toYCoCg(rgb);
    colors[k] = c;
    sum += c;
    squares += c * c;
  }
  let gaussian = toYCoCg(filtered / total);
  let now = colors[4];
  let mean = sum / 9.;
  let sigma = sqrt(abs(squares / 9. - mean * mean));
  let extent = (1.25 - .7 * smoothstep(vec3f(20.), vec3f(40.), sigma)) * sigma;
  let old = textureSampleLevel(previousColor, temporalSampler, previous, 0.);
  let history = toYCoCg(historyAt(previous, size, old.rgb));
  var lock = 0.;
  let mask = textureSampleLevel(expanded, temporalSampler, uv, 0.).x;
  let travel = abs(surface.x) + abs(surface.y);
  if (mask == 0. && !fresh && travel <= .3) {
    lock = max(f32(thinFeature(colors)), old.a * .9);
  }
  let locked = lock >= .1;
  let clipped = clamp(history, min(mean - extent, now), max(mean + extent, now));
  let weight = select(historyWeight(previous, surface, marked, textureLoad(currentDepth, raster, 0)), .9, locked);
  return mixTemporal(select(now, gaussian, changed), select(clipped, history, locked), select(weight, 0., (state.w & 2u) != 0u), lock);
}
`,lu=`// This file is part of the FidelityFX SDK.
//
// Copyright (C) 2026 Advanced Micro Devices, Inc.
// Arm ASR 25.06, ffxm_fsr2_reproject.h, ffxm_fsr2_upsample.h
// Copyright © 2023 Advanced Micro Devices, Inc.
// Copyright © 2024-2025 Arm Limited.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files(the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and /or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions :
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
// THE SOFTWARE.

@group(0) @binding(1) var temporalSampler: sampler;
@group(0) @binding(2) var currentColor: texture_2d<f32>;
@group(0) @binding(3) var currentDepth: texture_depth_2d;
@group(0) @binding(4) var surfaceColor: texture_2d<f32>;
@group(0) @binding(5) var previousColor: texture_2d<f32>;
@group(0) @binding(6) var response: texture_2d<u32>;
@group(0) @binding(7) var<storage, read_write> previousZ: array<atomic<u32>>;
@group(0) @binding(8) var writeMotion: texture_storage_2d<rgba16float, write>;
@group(0) @binding(10) var motionDepth: texture_2d<f32>;
@group(0) @binding(11) var frameInput: texture_2d<f32>;
@group(0) @binding(12) var lastInput: texture_2d<f32>;
@group(0) @binding(13) var writeHalf: texture_storage_2d<rgba16float, write>;
@group(0) @binding(14) var writeQuarter: texture_storage_2d<rgba16float, write>;
@group(0) @binding(15) var writeEighth: texture_storage_2d<rgba16float, write>;
@group(0) @binding(16) var halfChange: texture_2d<f32>;
@group(0) @binding(17) var quarterChange: texture_2d<f32>;
@group(0) @binding(18) var eighthChange: texture_2d<f32>;
@group(0) @binding(19) var<storage, read> nearestZ: array<u32>;
@group(0) @binding(20) var lastStatus: texture_2d<f32>;
@group(0) @binding(21) var masks: texture_2d<f32>;
@group(0) @binding(22) var lastLuma: texture_2d<f32>;
@group(0) @binding(23) var status: texture_2d<f32>;

const epsilon = .00006103515625;
const taps = array(vec2i(0), vec2i(1, 0), vec2i(0, 1), vec2i(0, -1), vec2i(-1, 0),
                   vec2i(-1, 1), vec2i(1, 1), vec2i(-1), vec2i(1, -1));

fn onScreen(uv: vec2f) -> bool { return all(uv >= vec2f(0.)) && all(uv <= vec2f(1.)); }
fn clampPixel(p: vec2i) -> vec2i { return clamp(p, vec2i(0), vec2i(scene.screen.xy) - 1); }
fn velocity(mv: vec2f) -> f32 { return length(mv * vec2f(3840., 2160.)); }

// 运动统一指向上一帧，单位为去掉抖动的 UV。蒙皮已有逐像素运动，叶片存风偏移。
fn gameMotion(p: vec2i, z: f32) -> vec2f {
  let tag = textureLoad(surfaceColor, p, 0).a;
  let driver = textureLoad(response, p, 0).xy;
  let jitter = temporalJitter(scene.vp) - temporalJitter(scene.previous);
  if (actorSurface(tag) && any(driver != mixedSurface)) {
    return unpack2x16float(driver.x) / scene.screen.xy + jitter;
  }
  // 静止表面没有运动。近墙反投影再投回的浮点误差足以令历史跨过像素中心。
  if (scene.fade.z >= 2. && (tag >= 0. || scene.wind.z == scene.wind.w)) { return vec2f(0.); }
  let uv = (vec2f(p) + .5) / scene.screen.xy;
  var world = scene.inv * vec4f(uv * vec2f(2., -2.) + vec2f(-1., 1.), z, 1.);
  if (z == 0.) {
    world = vec4f(world.xyz - scene.eye.xyz * world.w, 0.);
  } else if (tag < 0. && scene.wind.z != scene.wind.w) {
    world += vec4f(scene.wind.xy * ((-tag - 128.) / 8192. * world.w), 0., 0.);
  }
  let clip = scene.previous * world;
  return clip.xy / clip.w * vec2f(.5, -.5) + .5 - uv + jitter;
}

fn prevPixel(p: vec2i, mv: vec2f, meters: f32) -> vec2f {
  return vec2f(p) + select(vec2f(0.), mv * scene.screen.xy, velocity(mv)>mix(.25, .75, sat(meters / 100.)));
}

fn bilinearTap(k: i32) -> vec2i { return vec2i(k%2, k / 2); }
fn tapWeight(f: vec2f, offset: vec2i) -> f32 {
  let w = select(1. - f, f, offset != vec2i(0));
  return w.x * w.y;
}
fn indexOf(p: vec2i) -> u32 { return u32(p.y) * u32(scene.screen.x) + u32(p.x); }

// FSR 3.1.6 PrepareInputs。WebGPU 用原子缓冲替代可原子写入的 R32_UINT 图。
@compute @workgroup_size(8, 8)
fn prepareInputs(@builtin(global_invocation_id) id: vec3u) {
  let p = vec2i(id.xy);
  if (any(p >= vec2i(scene.screen.xy))) { return; }
  var q = p;
  var near = textureLoad(currentDepth, p, 0);
  var far = near;
  for (var k = 1; k<9; k++) {
    let pos = clampPixel(p + taps[k]);
    let z = textureLoad(currentDepth, pos, 0);
    far = min(far, z);
    if (z>near) { near = z; q = pos; }
  }
  let mv = gameMotion(q, near);
  if (all(mv == vec2f(0.))) {
    atomicMax(&previousZ[indexOf(p)], bitcast<u32>(near));
    textureStore(writeMotion, p, vec4f(mv, viewDepth(near), viewDepth(far)));
    return;
  }
  let old = prevPixel(p, mv, viewDepth(near));
  for (var k = 0; k<4; k++) {
    let d = bilinearTap(k);
    let xy = vec2i(floor(old)) + d;
    if (tapWeight(fract(old), d)>10. * epsilon && all(clampPixel(xy) == xy)) {
      atomicMax(&previousZ[indexOf(xy)], bitcast<u32>(near));
    }
  }
  textureStore(writeMotion, p, vec4f(mv, viewDepth(near), viewDepth(far)));
}

// ShadingChangePyramid。交叉五点排序，找亮度集合之间最小的带符号相对变化。
fn sortedLuma(t: texture_2d<f32>, p: vec2i) -> array<f32, 5> {
  var v: array<f32, 5>;
  for (var k = 0; k<5; k++) { v[k] = max(epsilon, textureLoad(t, clampPixel(p + taps[k]), 0).x); }
  // FSR SortSet 相互独立的两对一起交换，避免每次动态索引局部数组。
  let a = min(vec2f(v[0], v[1]), vec2f(v[3], v[4]));
  let b = max(vec2f(v[0], v[1]), vec2f(v[3], v[4]));
  let c = min(a, vec2f(v[2], b.x));
  let d = max(a, vec2f(v[2], b.x));
  let e = vec2f(max(c.x, c.y), d.y);
  let f = vec2f(min(d.x, b.y), max(d.x, b.y));
  let g = min(e, f);
  let h = max(e, f);
  return array(min(c.x, c.y), g.x, min(h.x, g.y), max(h.x, g.y), h.y);
}

fn signedChange(p: vec2i, mv: vec2f) -> f32 {
  let uv = (vec2f(p) + .5) / scene.screen.xy + mv + temporalJitter(scene.previous);
  if (!onScreen(uv) || scene.fade.y>0.) { return 0.; }
  let a = sortedLuma(frameInput, p);
  let b = sortedLuma(lastInput, vec2i(uv * scene.screen.xy));
  var left = 0; var right = 0; var diff = 1.;
  for (var k = 0; k<5; k++) {
    let x = a[left]; let y = b[right];
    if (abs(x - y) <= epsilon) { return 0.; }
    let d = (x - y) / max(x, y);
    if (abs(d)<abs(diff)) { diff = d; }
    left += i32(x<y); right += i32(x >= y);
  }
  return diff;
}

// 只落盘消费端会读取的前三层。测光沿用场景直方图，远深 mip1 与变化量一起缩小。
var<workgroup> tile: array<vec4f, 64>;
fn reduceQuad(i: u32, s: u32) -> vec4f {
  return .25 * (tile[i] + tile[i + s] + tile[i + 8 * s] + tile[i + 9 * s]);
}
@compute @workgroup_size(8, 8)
fn changePyramid(@builtin(global_invocation_id) id: vec3u,@builtin(local_invocation_index) i: u32) {
  let p = clampPixel(vec2i(id.xy));
  let md = textureLoad(motionDepth, p, 0);
  let d = signedChange(p, md.xy);
  tile[i] = vec4f(d, sign(d), md.w, 0.);
  workgroupBarrier();
  if ((i&9u) == 0u) {
    let v = reduceQuad(i, 1u);
    tile[i] = v; textureStore(writeHalf, id.xy / 2u, v);
  }
  workgroupBarrier();
  if ((i&27u) == 0u) {
    let v = reduceQuad(i, 2u);
    tile[i] = v; textureStore(writeQuarter, id.xy / 4u, v);
  }
  workgroupBarrier();
  if (i == 0u) { textureStore(writeEighth, id.xy / 8u, reduceQuad(0u, 4u)); }
}

// PrepareReactivity。四个落点都在前面才认为背景刚刚露出。
fn disocclusion(p: vec2i, md: vec4f) -> f32 {
  let old = prevPixel(p, md.xy, md.z);
  var sum = 0.; var total = 0.;
  let separation = 1.37e-5 * length(.5 * scene.screen.xy) * md.z;
  if (all(md.xy == vec2f(0.))) {
    let diff = md.z - viewDepth(bitcast<f32>(nearestZ[indexOf(p)]));
    return sat(1. - separation / max(diff, epsilon));
  }
  for (var k = 0; k<4; k++) {
    let d = bilinearTap(k);
    let w = tapWeight(fract(old), d);
    if (w>10. * epsilon) {
      let q = clampPixel(vec2i(floor(old)) + d);
      let diff = md.z - viewDepth(bitcast<f32>(nearestZ[indexOf(q)]));
      if (diff <= 0.) { return 0.; }
      sum += w * sat(separation / diff); total += w;
    }
  }
  return select(0., sat(1. - sum / max(total, epsilon)), total>0.);
}

fn thinFeature(y: array<f32, 9>, lo: f32, hi: f32) -> f32 {
  if (hi <= lo) { return 0.; }
  var bits = 0u;
  var dark = hi; var light = lo;
  for (var i = 0u; i<9u; i++) {
    if (abs(y[i] - y[4]) < .9 * (hi - lo)) { bits |= 1u<<i; }
    else { dark = min(dark, y[i]); light = max(light, y[i]); }
  }
  let blocks = vec4u(27u, 54u, 216u, 432u);
  let ridge = (y[4]<dark || y[4]>light) && all((vec4u(bits)&blocks) != blocks);
  return select(0., 1. - lo / hi, ridge);
}

fn changeLevel(level: texture_2d<f32>, uv: vec2f) -> f32 {
  let v = textureSampleLevel(level, temporalSampler, uv, 0.).xy;
  return abs(v.x * v.y);
}

struct Reactivity {
  @location(0) values: vec4f,
  @location(1) info: vec4f,
  @location(2) luma: vec4f,
}

@fragment fn prepareReactivity(i: Quad) -> Reactivity {
  let p = vec2i(i.clip.xy);
  let md = textureLoad(motionDepth, p, 0);
  let uv = i.clip.xy / scene.screen.xy;
  let old = uv + md.xy;
  let there = textureLoad(motionDepth, clampPixel(vec2i(old * scene.screen.xy)), 0);
  let speed = velocity(md.xy);
  let divergence = (1. - sat(velocity(there.xy) / max(speed, epsilon))) * sat(speed * .1)
                 * min(md.z, there.z) / max(md.z, there.z);
  let exposed = disocclusion(p, md);
  var nearActor = false;
  var y: array<f32, 9>;
  var lo = 65504.; var hi = 0.; var reactive = 0.; var composite = 0.;
  for (var k = 0; k<9; k++) {
    let v = textureLoad(frameInput, clampPixel(p + vec2i(k%3, k / 3) - 1), 0);
    lo = min(lo, v.x); hi = max(hi, v.x); y[k] = v.x;
    reactive = max(reactive, -v.y);
    nearActor = nearActor || v.y == actorMask;
    if (k == 4 && v.y != actorMask) {
      // 重投影到人物背后时，及时丢弃人物颜色。阴影移入和移出都看透光率的差。
      let prior = textureLoad(lastInput, clampPixel(vec2i(old * scene.screen.xy)), 0).y;
      let delta = abs(max(1., prior) - max(1., v.y));
      composite = select(abs(v.y), 0., v.y > 1.);
      if (delta > .01) {
        composite = 1.;
        reactive = 1.;
      }
    }
  }
  let change = sat(max(max(reactive, changeLevel(halfChange, uv)),
                     max(changeLevel(quarterChange, uv), changeLevel(eighthChange, uv))));
  var amount = 0.;
  var samples = 0.;
  if (onScreen(old) && scene.fade.y == 0.) {
    let previous = textureSampleLevel(lastStatus, temporalSampler, old, 0.);
    amount = previous.x * (1. - change);
    amount = mix(amount, -1. / 3., exposed);
    amount *= f32(round(amount * 100.)>1.);
    // Yang 等 §3.3：静止样本按像素计数。换面、蒙皮运动和移动投影都要重新收敛。
    // 亚像素亮度差仍影响滤波核。静止表面只在历史失效或反应遮罩标记变化时重新计数。
    if (!nearActor && scene.fade.z >= 2. && all(md.xy == vec2f(0.))
        && composite == 0. && reactive == 0. && exposed == 0. && amount > 0.) {
      samples = previous.y + 1. / 255.;
    }
  }
  let values = vec4f(max(divergence, composite), exposed, change, sat(amount));
  let flicker = lumaInstability(uv, md.xy, values);
  let info = vec4f(sat(amount + 1. / 3.), samples, thinFeature(y, lo, hi), flicker.unstable);
  return Reactivity(values, info, flicker.history);
}

struct LumaStatus {
  history: vec4f,
  unstable: f32,
}

// 与反应遮罩同一栅格，直接使用本像素的积累量和标记，免去一次整屏读写。
fn lumaInstability(uv: vec2f, mv: vec2f, m: vec4f) -> LumaStatus {
  let now = uv + temporalJitter(scene.vp);
  let old = uv + temporalJitter(scene.previous) + mv;
  if (m.w <= .9 || !onScreen(old)) { return LumaStatus(vec4f(0.), 0.); }
  let y = textureSampleLevel(frameInput, temporalSampler, now, 0.).x;
  let h = textureSampleLevel(lastLuma, temporalSampler, old, 0.);
  let ratio = min(h, vec4f(y)) / max(max(h, vec4f(y)), vec4f(epsilon));
  let same = sign(y - h.yzw) == vec3f(sign(y - h.x));
  let flicker = any(same & (ratio.yzw>vec3f(ratio.x))) && h.z != 0.;
  let weight = (1. - sat(velocity(mv) / 20.)) * (1. - m.x) * (1. - m.y) * (1. - m.z);
  return LumaStatus(vec4f(y, h.xyz), f32(flicker) * weight);
}

fn yc(c: vec3f) -> vec3f {
  return vec3f(dot(c, vec3f(.25, .5, .25)), .5 * (c.r - c.b), dot(c, vec3f(-.25, .5, -.25)));
}
fn rgb(c: vec3f) -> vec3f { return vec3f(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z); }
fn mapped(c: vec3f) -> vec3f { return c / (1. + max(0., max(c.r, max(c.g, c.b)))); }
fn linearColor(c: vec3f) -> vec3f { return max(vec3f(0.), c / max(epsilon, 1. - max(c.r, max(c.g, c.b)))); }

fn lanczos2(d2: vec4f) -> vec4f {
  let x = min(d2, vec4f(4.));
  let a = .4 * x - 1.;
  let b = .25 * x - 1.;
  return (1.5625 * a * a - .5625) * b * b;
}

fn weights(t: f32) -> vec4f {
  let r = vec4f(1. + t, t, 1. - t, 2. - t);
  let w = lanczos2(r * r);
  return w / dot(w, vec4f(1.));
}

// FSR 的可分离 Lanczos2。中间两点都非负，每轴合成一次线性采样。
fn historyAt(uv: vec2f, size: vec2f) -> vec4f {
  let pixel = uv * size - .5;
  let base = floor(pixel) + .5;
  if (scene.quality.x != 1.) {
    // Arm ASR 的十字五点 Catmull-Rom。中间两列和两行由双线性采样合并。
    let t = fract(pixel);
    let a = -.5 * t * (1. - t) * (1. - t);
    let b = -.5 * t * t * (1. - t);
    let middle = 1. - a - b;
    let center = (base + t * (.5 + t * (2. - 1.5 * t)) / middle) / size;
    let left = a / middle;
    let right = b / middle;
    let low = (base - 1.) / size;
    let high = (base + 2.) / size;
    let sum = textureSampleLevel(previousColor, temporalSampler, center, 0.)
        + left.x * textureSampleLevel(previousColor, temporalSampler, vec2f(low.x,center.y), 0.)
        + right.x * textureSampleLevel(previousColor, temporalSampler, vec2f(high.x,center.y), 0.)
        + left.y * textureSampleLevel(previousColor, temporalSampler, vec2f(center.x,low.y), 0.)
        + right.y * textureSampleLevel(previousColor, temporalSampler, vec2f(center.x,high.y), 0.);
    return max(vec4f(0.),sum / (1. + left.x + left.y + right.x + right.y));
  }
  let x = weights(fract(pixel.x));
  let y = weights(fract(pixel.y));
  let middle = vec2f(x.y + x.z, y.y + y.z);
  let tap = (base + vec2f(x.z, y.z) / middle) / size;
  let xs = vec3f((base.x - 1.) / size.x, tap.x,(base.x + 2.) / size.x);
  let ys = vec3f((base.y - 1.) / size.y, tap.y,(base.y + 2.) / size.y);
  let wy = vec3f(y.x, middle.y, y.w);
  var sum = vec4f(0.);
  for (var k = 0; k<3; k++) {
    let west = textureSampleLevel(previousColor, temporalSampler, vec2f(xs.x, ys[k]), 0.);
    let center = textureSampleLevel(previousColor, temporalSampler, vec2f(xs.y, ys[k]), 0.);
    let east = textureSampleLevel(previousColor, temporalSampler, vec2f(xs.z, ys[k]), 0.);
    sum += wy[k] * (west * x.x + center * middle.x + east * x.w);
  }
  let pos = vec2i(base);
  let last = vec2i(size) - 1;
  let a = textureLoad(previousColor, clamp(pos, vec2i(0), last), 0);
  let b = textureLoad(previousColor, clamp(pos + vec2i(1, 0), vec2i(0), last), 0);
  let c = textureLoad(previousColor, clamp(pos + vec2i(0, 1), vec2i(0), last), 0);
  let d = textureLoad(previousColor, clamp(pos + 1, vec2i(0), last), 0);
  return clamp(sum, min(min(a, b), min(c, d)), max(max(a, b), max(c, d)));
}

// Accumulate、Upsample 与 RectifyHistory。A 保留锁寿命，输入格另存积累量。
@fragment fn accumulate(i: Quad) -> @location(0) vec4f {
  let size = vec2f(textureDimensions(previousColor));
  let uv = i.clip.xy / size;
  let jitter = temporalJitter(scene.vp);
  let src = uv * scene.screen.xy;
  let p = vec2i(src);
  let motion = textureLoad(motionDepth, p, 0).xy;
  let speed = velocity(motion);
  let old = uv + motion;
  let m = textureSampleLevel(masks, temporalSampler, uv + jitter, 0.);
  let valid = onScreen(old) && scene.fade.y == 0.;
  let amount = select(0., m.w, valid && round(m.w * 100.)>1.);
  let fresh = amount == 0.;
  var history = vec4f(0.);
  let still = scene.fade.z >= 2. && all(motion == vec2f(0.));
  if (still) { history = textureLoad(previousColor, vec2i(i.clip.xy), 0); }
  else if (valid) { history = historyAt(old, size); }
  let loss = max(m.x, max(m.y, m.z));
  var lock = max(0., select(history.a, 0., fresh) - 2. * loss);
  let keep = sat(lock - 1.);
  let info = textureLoad(status, p, 0);
  let projected = floor(((vec2f(p) + .5) / scene.screen.xy - jitter) * size);
  if (all(projected == floor(i.clip.xy))) {
    let strength = info.z;
    if (strength>.01) { lock = min(2., lock + strength * (1. - m.x)); }
  }
  let ratio = size.x / scene.screen.x;
  let phases = floor(8. * ratio * ratio);
  lock = max(0., lock - .1 / phases * (1. - loss)) * f32(onScreen(uv - motion));

  let previousWeight = min(amount, mix(amount, .15, sat(speed * 2.)));
  let limit = min(1.99, ratio);
  let kernel = mix(max(1.,(1. + limit) * .3), limit, min(min(1. - .5 * m.y, 1. - m.z), sat(previousWeight * 5.)));
  let offset = vec2f(p) + .5 - jitter * scene.screen.xy - src;
  var mass = 0.; var sum = vec3f(0.);
  var total = 0.; var mean = vec3f(0.); var squares = vec3f(0.);
  var lo = vec3f(65504.); var hi = vec3f(-65504.);
  // 除中档外用 ASR 十字核，第一次露出仍覆盖完整九点。
  let count = select(9, 5, (scene.quality.x != 1.) && !fresh);
  for (var k = 0; k < count; k++) {
    let q = p + taps[k];
    let xy = clampPixel(q);
    let color = max(textureLoad(currentColor, xy, 0).rgb, vec3f(0.));
    let v = yc(select(color, mapped(color), fresh));
    let delta = offset + vec2f(taps[k]);
    let d2 = dot(delta, delta);
    let inside = f32(all(xy == q));
    let w = inside * lanczos2(vec4f(d2 * kernel * kernel)).x;
    mass += w; sum += w * v;
    let g = inside * exp(-2.3 * d2);
    total += g; mean += g * v; squares += g * v * v;
    lo = min(lo, v); hi = max(hi, v);
  }
  mean /= total;
  if (fresh) { return vec4f(linearColor(rgb(mean)), lock); }
  let current = clamp(sum / max(mass, epsilon), lo, hi);
  // 反复裁向单帧的亮度范围会抹掉本帧没采到的细线。静止且无遮挡时逐帧平均重建色。
  // 投影变化先清空积累量，恢复有效历史后再开始计数。
  // 和原生解算一样，停下后先走完一轮相位，让邻域裁掉运动时留下的旧边缘。
  let countStill = round(info.y * 255.);
  let stationary = countStill > phases && m.x == 0. && m.y == 0.;
  let sigma = sqrt(abs(squares / total - mean * mean));
  let far = textureSampleLevel(halfChange, temporalSampler, uv + jitter, 0.).z;
  let scale = max(max(sat(speed / 20.), sat(.75 - far / 20.)), max(1. - amount, max(sqrt(m.x), m.z)));
  let box = sigma * vec3f(1.7, 1., 1.) * mix(3., 1., scale);
  let prev = yc(history.rgb);
  let d = (prev - mean) / max(box, vec3f(1.193e-7));
  var clipped = prev;
  if (!stationary && dot(d, d)>1.) {
    let stable = textureSampleLevel(status, temporalSampler, uv, 0.).w;
    clipped = mix(mean + normalize(d) * box, prev, max(stable, keep) * amount * (1. - m.y));
  }
  let weight = select(0., mass * .04625, mass>epsilon);
  // FSR 移动时的 3 个等效样本随历史带入。仍在同一可逆色调映射空间合成。
  let samples = 3. + countStill;
  // 累积计数只限制新样本的最大权重，保留 Lanczos2 对偏离像素中心的样本降权。
  let alpha = min(weight / (previousWeight + weight), select(1., 1. / samples, stationary));
  let result = mix(mapped(rgb(clipped)), mapped(rgb(current)), alpha);
  return vec4f(linearColor(result), lock);
}
`,uu=`// 近景叶片/顶点-37-65，875–916。原材质按树干、枝条、叶片排列。
struct TreeWind {
  trunk: vec4f, // 强度、频率、弯曲起点、持续偏转
  branch: vec4f, // 强度、频率、刚度、持续偏转
  density: f32,
  byLength: f32,
  mode: f32,
  leafIntensity: f32,
  leafFrequency: f32,
  leafStiffness: f32,
  leafLean: f32,
  leafDensity: f32,
  leafScale: f32,
  first: f32,
  enabled: f32,
}
struct BranchPoint { xy: u32, zPhase: u32, masks: u32 }
@group(0) @binding(46) var<storage, read> windMaterials: array<TreeWind>;
@group(0) @binding(47) var<storage, read> branchPoints: array<BranchPoint>;
@group(0) @binding(48) var windNoise: texture_2d<f32>;

fn windAt(uv: vec2f) -> vec2f {
  return textureSampleLevel(windNoise, leafSampler, uv, 0.).rg;
}

fn sway(clock: f32, m: TreeWind, root: vec3f, r: vec3f, joint: vec3f,
        masks: vec4f, scale: f32, flex: f32, phase: f32, branchPhase: f32) -> vec3f {
  let dir = scene.wind.xy;
  let speed = scene.treeWind.x;
  let rate = sat(speed * .2);
  let lean = rate * rate;
  let inverse = 1. - rate;
  let amplitude = 1. - inverse * inverse * inverse;
  let angle = clock * m.trunk.y + phase;
  let bend = sat(masks.a - m.trunk.z);
  let wave = .5 * sin(angle) + .25 * cos(.5 * angle);
  let theta = radians((wave * amplitude + m.trunk.w * lean) * speed * m.trunk.x * bend * bend);
  let axis = vec3f(-dir.y, dir.x, 0.);
  let turn = cross(axis, r) * sin(theta) + (axis * dot(axis, r) - r) * (1. - cos(theta));
  var offset = turn;
  if (any(joint != vec3f(0.)) && masks.b > 0.) {
    let harmonics = sin(vec4f(1., .5, .25, .125) * (branchPhase + clock * m.branch.y));
    let weights = mix(vec4f(.5, .25, .125, .0625), vec4f(.25), m.mode);
    let push = .5 * scale * flex * m.branch.x * (dot(harmonics, weights) * amplitude + lean * m.branch.w);
    let arm = r - joint;
    let moved = arm + vec3f(dir * push, 0.);
    offset += moved * (length(arm) * inverseSqrt(max(1.17549435e-38, dot(moved, moved)))) - arm;
  }
  if (masks.g > 0. && m.leafIntensity > 0.) {
    let p = root + mix(r, joint, m.leafStiffness);
    let noise = windAt(-p.xy * m.leafScale + p.zz * .02 + .1 * clock * m.leafFrequency) - .5;
    let flutter = mix(noise.r, noise.g, sat(.25 * speed - .25)) + m.leafLean;
    offset += vec3f(dir, .2 * noise.g) * (.25 * (speed + 1.) * flutter *
      masks.g * masks.g * m.leafIntensity * scale);
  }
  return offset;
}

fn treeWind(v: Corner, r: vec3f) -> vec4f {
  let root = v.d.xyz;
  if (scene.treeWind.x < .1) { return vec4f(0.); }
  let m = windMaterials[u32(round(-v.normal.w * 127.)) - 1u];
  if (m.enabled == 0.) { return vec4f(0.); }
  let point = branchPoints[u32(m.first) + dot(vec2u(round(v.color.gb * 255.)), vec2u(1u, 256u))];
  let zp = unpack2x16float(point.zPhase);
  let pivot = vec3f(unpack2x16float(point.xy), zp.x);
  let joint = mat3x3f(v.a.xyz, v.b.xyz, v.c.xyz) * pivot;
  let masks = unpack4x8unorm(point.masks);
  let scale = length(v.a.xyz);
  // 枝长取原型局部坐标，树冠单独拉高时不放大横向摆幅。
  let flex = masks.b * mix(masks.b, .5 * length(v.local - pivot), m.byLength);
  // 苗圃从 Unity 导入时 (X,Y,Z) 变成 (-X,-Z,Y)，采风噪声时还原水平轴。
  let phase = (dot(root, vec3f(-.08, -.08, -.03)) - m.mode * zp.y) * 6.2831854820251465;
  let p = mix(v.local, pivot, m.branch.z) + root * .01;
  let branchPhase = windAt(-p.xy * (m.density * m.density) + p.zz * (m.mode * .02)).g * 25.132741928100586;
  let current = sway(scene.treeWind.y, m, root, r, joint, masks, scale, flex, phase, branchPhase);
  let previous = sway(scene.treeWind.z, m, root, r, joint, masks, scale, flex, phase, branchPhase);
  return vec4f(current, dot(previous.xy - current.xy, scene.wind.xy));
}

// 风向以校园平面为准。一次算出今、前两帧的沿风位移，根点和枝相位均用未形变的坐标。
fn breeze(p: vec3f, root: vec3f, grass: bool, tip: f32) -> vec2f {
  if (!grass) { return vec2f(0.); }
  let h = max(0., p.z - root.z);
  // 约 2 厘米的枝摆投影小于 1/4 像素便停止求值，以屏幕焦距自动适配分辨率。
  let eye = p - scene.eye.xyz;
  let range = scene.screen.w * .08;
  let radius2 = dot(eye, eye) / (range * range);
  if (h <= 0. || radius2 >= 1.) { return vec2f(0.); }
  let fade = 1. - smoothstep(.25, 1., radius2);
  let clock = scene.wind.zw * .24;
  let travel = dot(p.xy, scene.wind.xy);
  // 用连续的世界坐标代替滚动噪声贴图，近邻枝叶共享长波，相隔数米后局部相位分开。
  let seed = 1.41 * p.z + dot(p.xy, vec2f(.53, -.91));
  let gust = 7. * clock - .94 * travel + .83 * sin(seed);
  let phase = 2. * gust;
  let ripple = .48 * sin(phase) + .28 * sin(.5 * phase) +
               .16 * sin(.25 * phase) + .08 * sin(.125 * phase);
  return fade * ripple * min(.025, .19 * h) * smoothstep(0., .045, h);
}

@group(0) @binding(44) var tracks: texture_2d<f32>;

// 脚下压低，沿脚印径向倒伏。回弹只改方向，草尖到根的距离按压低后的长度保持。
fn pushGrass(p: vec3f, root: vec3f) -> vec3f {
  let cell = vec2i(floor(p.xy * 8.) - floor(scene.eye.xy * 8.)) + 128;
  if (any(cell < vec2i(0)) || any(cell >= vec2i(256))) { return p; }
  let brush = textureLoad(tracks, cell, 0);
  let foot = brush.b * (255. / 32.) - 2.;
  if (brush.a == 0. || root.z < foot - .2 || root.z > foot + .5) { return p; }
  let direction = (brush.rg * 255. - 128.) / 127.;
  let h = max(0., p.z - foot);
  let down = p - vec3f(0., 0., h * .1 * brush.a * length(direction));
  let push = .3 * cos(8. * (1. - brush.a)) * brush.a * brush.a;
  let bent = down - root + vec3f(direction * (push * h), 0.);
  return root + bent * (distance(down, root) * inverseSqrt(max(1.e-12, dot(bent, bent))));
}
`,du=`@group(0) @binding(1) var bilinear: sampler;
@group(0) @binding(2) var hdr: texture_2d<f32>;
@group(0) @binding(3) var bloom: texture_2d<f32>;
@group(0) @binding(4) var display: texture_3d<f32>;
@group(0) @binding(5) var<storage, read> exposure: f32;

fn readHDR(uv: vec2f) -> vec3f {
  return textureSampleLevel(hdr, bilinear, uv, 0.).rgb;
}

// 先抽高光再降采样。软拐点保护窗格、镀铬件等细小亮面。
@fragment fn lights(i: Quad) -> @location(0) vec4f {
  let step = 2. / vec2f(textureDimensions(hdr));
  let multiplier = exp2(exposure);
  var total = vec3f(0.);
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let c = readHDR(i.uv + vec2f(f32(x), f32(y)) * step) * multiplier;
      let luma = brightness(c);
      let knee = clamp(luma - .6, 0., .8);
      let hot = max(knee * knee / 1.6, luma - 1.);
      total += c * (min(hot, 6.) / max(.001, luma));
    }
  }
  return vec4f(total / 9., 1.);
}

@fragment fn spread(i: Quad) -> @location(0) vec4f {
  let px = 1. / vec2f(textureDimensions(hdr));
  var halo = readHDR(i.uv) * .1;
  var axis = vec2f(1., 0.);
  for (var k = 0; k < 18; k++) {
    let radius = .55 + f32(k * k) * .035;
    halo += readHDR(i.uv + axis * px * radius) * .05;
    axis = mat2x2f(-.73737, .67549, -.67549, -.73737) * axis;
  }
  return vec4f(halo, 1.);
}

// FidelityFX FSR 1 的 FsrSrtm / FsrSrtmInv。三通道共用峰值，保留曝光后的色比。
fn peak(c: vec3f) -> f32 {
  return max(c.r, max(c.g, c.b));
}

fn compressedHDR(uv: vec2f, gain: f32) -> vec3f {
  let c = max(readHDR(uv) * gain, vec3f(0.));
  return c / (1. + peak(c));
}

// AMD FSR 3.1.6 使用的 FSR1 RCAS，许可见 engine/frame/fsr.wgsl。
// 与最终显示共用一次全屏绘制，限幅在曝光后的可逆 HDR 空间内完成。
fn sharpen(uv: vec2f) -> vec3f {
  let gain = exp2(exposure);
  let px = 1. / vec2f(textureDimensions(hdr));
  let x = vec2f(px.x, 0.);
  let y = vec2f(0., px.y);
  let c = compressedHDR(uv, gain);
  let n = compressedHDR(uv - y, gain);
  let s = compressedHDR(uv + y, gain);
  let w = compressedHDR(uv - x, gain);
  let e = compressedHDR(uv + x, gain);
  if (scene.quality.x == 3. && scene.quality.y == 1.) {
    let lo = min(c, min(min(n, s), min(w, e)));
    let hi = max(c, max(max(n, s), max(w, e)));
    // 用峰值映射的局部斜率换算原线性阈值，低对比处保留原来的增益。
    let scale = 1. - peak(c);
    let threshold = .01 * gain * scale * scale;
    let detail = c - .2 * (c + n + s + w + e);
    let result = clamp(c + .3 * sign(detail) * max(abs(detail) - threshold, vec3f(0.)), lo, hi);
    return result / max(1. / 32768., 1. - peak(result));
  }
  let lo = min(min(n, s), min(w, e));
  let hi = max(max(n, s), max(w, e));
  let luma = vec3f(.5,1.,.5);
  let ring = min(min(dot(n,luma),dot(s,luma)),min(dot(w,luma),dot(e,luma)));
  let upper = max(max(dot(n,luma),dot(s,luma)),max(dot(w,luma),dot(e,luma)));
  let center = dot(c,luma);
  let range = max(upper,center)-min(ring,center);
  let noise = sat(abs(dot(.25*(n+s+w+e),luma)-center)/max(1.e-6,range));
  let lower = sat(center/max(1.e-6,ring));
  let hitMin = -lo*lower / max(4.*hi,vec3f(1.e-6));
  let hitMax = (hi-1.) / max(4.*(1.-lo),vec3f(1.e-6));
  let lobe = clamp(peak(max(hitMin,hitMax)),-.1875,0.)*exp2(-1.4)*(1.-.5*noise);
  let result = clamp((c+lobe*(n+s+w+e))/(1.+4.*lobe),min(c,lo),max(c,hi));
  return result / max(1. / 32768., 1. - peak(result));
}

@group(0) @binding(6) var litScene: texture_2d<f32>;

// 卡通材质的显示变换。先把线性 sRGB 转入 AP1，压缩高光后还原显示色域。
fn characterDisplay(c: vec3f) -> vec3f {
  let weights = vec3f(.272229,.674082,.053689);
  let ap1 = max(vec3f(0.),vec3f(
    dot(vec3f(.613192,.339512,.047366),c),
    dot(vec3f(.070206,.916336,.013450),c),
    dot(vec3f(.020619,.109568,.869606),c)));
  let toe = ap1 * mix(.895,1.,smoothstep(0.,.3,dot(weights,ap1)));
  let x = max(vec3f(0.),mix(vec3f(dot(weights,toe)),toe,1.08));
  let curve = min(vec3f(1.),x*(2.785085*x+.107772)/(x*(2.936045*x+.887122)+.806889));
  let chroma = mix(vec3f(dot(weights,curve)),curve,.93);
  let rgb = vec3f(
    dot(vec3f(1.705052,-.621791,-.083259),chroma),
    dot(vec3f(-.130257,1.140803,-.010548),chroma),
    dot(vec3f(-.024003,-.128969,1.152972),chroma));
  let peak = max(.00001,max(rgb.r,max(rgb.g,rgb.b)));
  let high = sat((dot(weights,x)-.5)/1.5);
  let mapped = saturate(mix(rgb,saturate(rgb/peak),high));
  return select(1.055*pow(mapped,vec3f(1./2.4))-.055,12.92*mapped,mapped<=vec3f(.0031308));
}

// 两种材质走同一条 HDR 链。显示变换只选一次，校园和通用模型保持 AgX。
@fragment fn film(i: Quad) -> @location(0) vec4f {
  let light = textureSampleLevel(bloom, bilinear, i.uv, 0.).rgb;
  let edge = 2. * i.uv - 1.;
  let vignette = 1. - scene.detail.w * .105 * smoothstep(.15, 2., dot(edge, edge));
  let color = (sharpen(i.uv) + .052 * light) * vignette;
  // 轮廓像素可以同时覆盖人物和背景。用和时序重建一致的采样位置混合两种显示变换。
  let size = vec2f(textureDimensions(litScene));
  let pos = i.uv + temporalJitter(scene.vp);
  let flags = textureGather(3, litScene, bilinear, pos);
  let mask = select(vec4f(0.), vec4f(1.), (flags > vec4f(1.)) & (flags < vec4f(paneLayer)));
  let f = fract(pos * size - .5);
  let coverage = mix(mix(mask.w, mask.z, f.x), mix(mask.x, mask.y, f.x), f.y);
  var mapped: vec3f;
  if (coverage < 1.) {
    let uv = log2(1. + 255. * max(color, vec3f(0.))) / 14.;
    mapped = textureSampleLevel(display, bilinear, uv * .975 + .0125, 0.).rgb;
  }
  if (coverage > 0.) { mapped = mix(mapped, characterDisplay(color), coverage); }
  let dither = (noise21(i.clip.xy) - .5) / 255.;
  return vec4f(mapped + dither, 1.);
}
`,$=`rgba16float`,ed=`depth32float`,td=`depth16unorm`;function nd(e){return e.features.has(`depth32float-stencil8`)?`depth32float-stencil8`:ed}function rd(e){return e.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:$}var id=[$,`rg32uint`],ad=[`rgba8unorm`,`rg32uint`],od=[...id,ad[1]],sd=[{arrayStride:8,attributes:[{shaderLocation:0,format:`uint32x2`,offset:0}]},{arrayStride:12,stepMode:`instance`,attributes:[{shaderLocation:4,format:`uint32x3`,offset:0}]},{arrayStride:4,attributes:[{shaderLocation:3,format:`uint32`,offset:0}]},{arrayStride:4,attributes:[{shaderLocation:1,format:`uint32`,offset:0}]}],cd=G+ur+dr+ei+ea+aa+`// 每个反射区从拍摄点、影响范围和该点的漫射亮度恢复局部反光。
// invRange 为零时由实测墙面投影，并用同一机位的深度限制室内反光。
// 负值标记水面中线段，axis 是起点到终点的向量，-invRange 为长度平方的倒数。
struct ReflectionProbe {
  eye: vec3f, axisX: f32,
  center: vec3f, axisY: f32,
  extent: vec3f, invRange: f32,
  lighting: vec4f,
}

const REFLECTION_SIDE = 128;
const REFLECTION_CELLS = REFLECTION_SIDE * REFLECTION_SIDE;

struct ReflectionMap {
  sky: vec4f,
  probes: array<ReflectionProbe, 255>,
  offsets: array<u32, REFLECTION_CELLS + 1>,
  slots: array<u32>,
}

@group(0) @binding(12) var environments: texture_2d_array<f32>;
@group(0) @binding(27) var<storage, read> reflections: ReflectionMap;

fn reflectionCell(p: vec3f) -> u32 {
  let cell = vec2i(floor(p.xy * .125)) + REFLECTION_SIDE / 2;
  if (any(cell < vec2i(0)) || any(cell >= vec2i(REFLECTION_SIDE))) { return REFLECTION_CELLS; }
  return u32(cell.y * REFLECTION_SIDE + cell.x);
}

fn radiance(layer: u32, ray: vec3f, mip: f32) -> vec3f {
  let oct = octahedron(ray);
  let skipped = f32(6u - textureNumLevels(environments));
  let s = textureSampleLevel(environments, probeSampler, .5 + .4 * oct, layer, max(0., mip - skipped)).rgb;
  return s * s * 8.;
}

// 探针按拍摄点的照明烘焙。用片元与拍摄点的同向漫射亮度比，抑制背光处的过亮倒影。
fn exposureRatio(sh: vec4f, n: vec3f, local: f32) -> f32 {
  let reference = max(.0001, dot(sh, vec4f(n, 1.)));
  return (2. * sat(local / reference) + local) / (2. + reference);
}

fn boxRay(probe: ReflectionProbe, p: vec3f, ray: vec3f, basis: mat2x2f, q: vec3f) -> vec3f {
  let d = vec3f(basis * ray.xy, ray.z);
  let signD = select(vec3f(-1.), vec3f(1.), d >= vec3f(0.));
  let far = (probe.extent - signD * q) / max(abs(d), vec3f(1.e-6));
  let hit = p + ray * min(min(far.x, far.y), far.z);
  return hit - probe.eye;
}

// 同一束视线会落在近处门楣和远处墙面。逐方向判遮挡，再用二次样条插值
// 可见度。直接插值遮挡距离会在两面之间生成一排锯齿。
fn reflectionVisibility(layer: u32, delta: vec3f) -> f32 {
  let depthMip = textureNumLevels(environments) - 5u;
  let pixel = (.5 + .4 * octahedron(delta)) * vec2f(textureDimensions(environments, depthMip));
  let q = vec2i(floor(pixel));
  let f = fract(pixel);
  let a = .5 * (1. - f) * (1. - f);
  let c = .5 * f * f;
  let b = 1. - a - c;
  let wx = vec3f(a.x, b.x, c.x);
  let wy = vec3f(a.y, b.y, c.y);
  let distance = length(delta);
  var visible = 0.;
  for (var y = 0; y < 3; y++) {
    let row = q + vec2i(0, y - 1);
    let depth = vec3f(
      textureLoad(environments, row - vec2i(1, 0), layer, depthMip).a,
      textureLoad(environments, row, layer, depthMip).a,
      textureLoad(environments, row + vec2i(1, 0), layer, depthMip).a
    );
    let wall = exp2(depth * (255. / 40.)) - 1.;
    let seen = 1. - smoothstep(wall, wall + .24 + wall * .024, vec3f(distance));
    visible += wy[y] * dot(wx, seen);
  }
  return sat(visible);
}

fn localReflection(p: vec3f, n: vec3f, ray: vec3f, rough: f32, brightnessHere: f32) -> vec3f {
  let mip = clamp(5. + 1.2 * log2(max(.05, rough)), 0., 5.);
  let pos = p + n * .12;
  let index = reflectionCell(pos);
  var cursor = 0u;
  var end = 0u;
  if (index < REFLECTION_CELLS) {
    cursor = reflections.offsets[index];
    end = reflections.offsets[index + 1];
  }
  var sum = vec3f(0.);
  var remaining = 1.;
  var nearest = -1.;
  var segment = 0u;
  var along = 0.;
  while (cursor < end && remaining > .01) {
    let slot = reflections.slots[cursor];
    let probe = reflections.probes[slot];
    if (probe.invRange > 0.) { break; }
    cursor++;
    if (probe.invRange < 0.) {
      // 只在水位附近查相邻河段，桥面仍用普通室外反射。
      if (abs(p.z - probe.center.z) > probe.extent.z) { continue; }
      let edge = vec2f(probe.axisX, probe.axisY);
      let delta = p.xy - probe.eye.xy;
      let t = sat(-probe.invRange * dot(delta, edge));
      let offset = delta - t * edge;
      let d = dot(offset, offset);
      if (d < probe.extent.x * probe.extent.x && (nearest < 0. || d < nearest)) {
        nearest = d;
        segment = slot;
        along = t;
      }
      continue;
    }
    let relative = pos - probe.center;
    let basis = mat2x2f(probe.axisX, -probe.axisY, probe.axisY, probe.axisX);
    let q = vec3f(basis * relative.xy, relative.z);
    let margin = probe.extent - abs(q);
    if (any(margin <= vec3f(0.))) { continue; }
    let visible = reflectionVisibility(slot + 1u, pos - probe.eye);
    // 过渡带小于表面法线偏移，保证地面恰在投影底边时仍能完整取到本层反射。
    let fade = visible * smoothstep(0., .1, min(min(margin.x, margin.y), margin.z));
    if (fade <= .001) { continue; }
    let direction = boxRay(probe, pos, ray, basis, q);
    let strength = exposureRatio(probe.lighting, n, brightnessHere);
    let occupied = remaining * fade;
    sum += radiance(slot + 1u, direction, mip) * (occupied * strength);
    remaining -= occupied;
  }
  if (remaining <= .01) { return sum; }
  if (nearest >= 0.) {
    // 桥下全景本身已拍到梁底，不再用屋盖的天光遮蔽减去这部分反射。
    let a = exposureRatio(reflections.probes[segment].lighting, n, brightnessHere);
    let b = exposureRatio(reflections.probes[segment + 1u].lighting, n, brightnessHere);
    let first = radiance(segment + 1u, ray, mip) * a;
    let second = radiance(segment + 2u, ray, mip) * b;
    return sum + remaining * mix(first, second, along);
  }
  // 室内相机被遮挡时，用受光点的实测天光可见度约束室外倒影。
  // 被屋盖挡住的份额用该处漫射光，避免接缝处突然映出一片天空。
  let point = pos + n * .88;
  let grid = vec3f(.5 + point.xy / 640., point.z / 32.);
  let sky = sampleCampusIrradiance(grid, 0.).a;
  let outdoor = max(smoothstep(26., 32., point.z), smoothstep(.015, .26, sky));
  sum += vec3f(brightnessHere * remaining * (1. - outdoor));
  remaining *= outdoor;
  while (cursor < end && remaining > .01) {
    let slot = reflections.slots[cursor];
    cursor++;
    let probe = reflections.probes[slot];
    let relative = pos - probe.center;
    let fade = sat((probe.extent.x * probe.extent.x - dot(relative, relative)) * probe.invRange);
    if (fade == 0.) { continue; }
    let occupied = remaining * fade;
    let strength = exposureRatio(probe.lighting, n, brightnessHere);
    sum += radiance(slot + 1u, ray, mip) * (occupied * strength);
    remaining -= occupied;
  }
  if (remaining > .01) {
    let strength = exposureRatio(reflections.sky, n, brightnessHere);
    sum += radiance(0u, ray, mip) * (remaining * strength);
  }
  return sum;
}
`;function ld({texturePages:e,branches:t,stepMaps:n,lawnSeason:r=0}){return it(e)+function(e){return`const branches = array(${e.map(({scale:e,transmission:t,cutoff:n,shadow:r})=>`Branch(${e}, ${t}, ${n}, ${r})`).join(`, `)});
`}(t)+`const lawnSeason: f32 = ${r.toFixed(6)};
`+cd+dl+nl+eu+uu+oo+so+ol+sl+rl+al+il+cl+ll+da+ua+at(n)+eo+to+ao+no+ro+io}function ud(){return I+cd+oa+ca+sa+la+ul+nu+ru+iu+tu}async function dd(e,t,n,r,i){let a=z(e,`const tuftSlots = ${tn}u;
`+G+sr+or,`实例可见性`),o=z(e,G+sr+cr,`实体簇剔除`),s=z(e,lr,`可见索引压实`),c=(t,n)=>e.createComputePipelineAsync({label:n,layout:`auto`,compute:{module:t,entryPoint:n}}),l=z(e,ld(i),`校园表面`),u=z(e,ud(),`空气与屏幕空间光照`);function d(t,...n){return e.createRenderPipelineAsync({label:t,layout:`auto`,primitive:{topology:`triangle-strip`},vertex:{module:u,entryPoint:`glossTile`},fragment:{module:u,entryPoint:t,targets:n.map(e=>({format:e}))}})}let f=z(e,G+ou,`曝光`),p=z(e,I+G+ur+su,`环境遮蔽`),m=z(e,I+G+cu,`原生抗锯齿`),h=z(e,I+G+lu,`FSR 3.1.6`),g=z(e,I+G+du,`镜头`),_={color:{operation:`add`,srcFactor:`zero`,dstFactor:`src`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`zero`}},v=e.features.has(`depth-clip-control`);function y(t,n,r,i=`greater`,a=!1){let o=i===`less`,s=o?[]:r===`windowPane`?od.map((e,t)=>t===0?{format:e,blend:_}:{format:e}):ad.map(e=>({format:e,writeMask:r===`leafDepth`?0:GPUColorWrite.ALL}));return e.createRenderPipelineAsync({label:t,layout:`auto`,primitive:{unclippedDepth:a&&v},vertex:{module:l,entryPoint:n,buffers:n===`caster`?sd.slice(0,2):sd,constants:a&&!v?{pancakeNear:1}:void 0},fragment:r?{module:l,entryPoint:r,targets:s}:void 0,depthStencil:{format:o?td:nd(e),depthWriteEnabled:i!==`equal`,depthCompare:i,depthBiasSlopeScale:o?1.28:0}})}let b={...dc(e,cd+oa+nl+ol,od,nd(e)),sunStrip:function(e,t){let n=z(e,I+`
    @group(0) @binding(0) var strip: texture_depth_2d;
    @group(0) @binding(1) var<uniform> writeAt: vec4u;
    @fragment fn copyBand(i: Quad) -> @builtin(frag_depth) f32 {
      let size = textureDimensions(strip);
      let p = vec2u(i.clip.xy) + size.x - writeAt.xy;
      let xy = select(p, p - size.x, p >= vec2u(size.x));
      let uv = select(xy, vec2u(xy.y, size.y - 1u - xy.x), writeAt.z != 0u);
      return textureLoad(strip, uv, 0);
    }`,`日影分带写入`);return e.createRenderPipelineAsync({label:`日影分带写入`,layout:`auto`,vertex:{module:n,entryPoint:`quad`},fragment:{module:n,entryPoint:`copyBand`,targets:[]},depthStencil:{format:t,depthWriteEnabled:!0,depthCompare:`always`}})}(e,td),cull:c(a,`cull`),selectRoots:c(a,`selectRoots`),indexClusters:c(o,`indexClusters`),classify:c(o,`classify`),reveal:c(o,`reveal`),batchIndices:c(o,`batchIndices`),advance:c(o,`advance`),compactIndices:c(s,`compactIndices`),main:y(`实体建材`,`building`,`surface`),layered:y(`多层建材`,`layers`,`layered`),cutout:y(`铁艺与镂空件`,`layers`,`cutout`),nearShade:y(`近景镂空投影`,`shadowVertex`,`depthOnly`,`less`,!0),nearSolidDepth:y(`近景实体投影`,`caster`,null,`less`,!0),shade:y(`投影`,`shadowVertex`,`depthOnly`,`less`),solidDepth:y(`实体投影`,`caster`,null,`less`),illuminate:e.createRenderPipelineAsync({label:`校园与人物受光`,layout:`auto`,vertex:{module:u,entryPoint:`quad`},fragment:{module:u,entryPoint:`illuminate`,targets:id.map(e=>({format:e}))},depthStencil:{format:nd(e),depthCompare:`always`,depthWriteEnabled:!1}}),glazing:y(`透光窗`,`paneVertex`,`windowPane`),leafDepth:y(`近叶裁剪`,`depthPlant`,`leafDepth`),covered:y(`近叶着色`,`planted`,`covered`,`equal`),plants:y(`树木与草篱`,`planted`,`foliage`),crowns:y(`远冠`,`crownVertex`,`crown`),...function(e,t){let n=(n,...r)=>B(e,t,n,...r);return{aoPrefilter:n(`aoPrefilter`,`r16float`),aoReduce:n(`aoReduce`,`r16float`),aoMain:n(`aoMain`,`r8unorm`,`r8unorm`),aoTemporal:n(`aoTemporal`,`rg16float`),aoDenoiseHalf:n(`aoDenoiseHalf`,`r8unorm`,`rg16float`),aoDenoiseHalfFinal:n(`aoDenoiseHalfFinal`,`rg16float`)}}(e,p),scatterSun:e.createComputePipelineAsync({layout:`auto`,compute:{module:u,entryPoint:`scatterSun`}}),meter:e.createComputePipelineAsync({layout:`auto`,compute:{module:f,entryPoint:`meter`,constants:au}}),buildGlossDepth:c(u,`buildGlossDepth`),extendGlossDepth:c(u,`extendGlossDepth`),classifyGloss:c(u,`classifyGloss`),traceGloss:d(`traceGloss`,$,$),accumulateGloss:d(`accumulateGloss`,$),reduceGloss:d(`reduceGloss`,$),nativeAir:B(e,u,`nativeAir`,rd(e)),dilate:B(e,m,`dilate`,`r32float`,`rg16float`,`rgba8uint`),expandMask:B(e,m,`expandMask`,`r8unorm`),resolveNative:B(e,m,`resolveNative`,$),currentAir:B(e,u,`currentAir`,rd(e),`rg16float`),prepareInputs:c(h,`prepareInputs`),changePyramid:c(h,`changePyramid`),prepareReactivity:B(e,h,`prepareReactivity`,`rgba8unorm`,`rgba8unorm`,$),accumulate:B(e,h,`accumulate`,$),bloom:B(e,g,`lights`,$),spread:B(e,g,`spread`,$),finish:B(e,g,`film`,t),masks:en(e),mip:e.createComputePipelineAsync({label:`生成贴图缩略层`,layout:`auto`,compute:{module:z(e,`
    @group(0) @binding(0) var s: sampler;
    @group(0) @binding(1) var src: texture_2d_array<f32>;
    @group(0) @binding(2) var dst: texture_storage_2d_array<rgba8unorm,write>;
    @compute @workgroup_size(8,8)
    fn reduce(@builtin(global_invocation_id) id:vec3u) {
      let size=textureDimensions(dst);
      if (any(id.xy>=size)) {return;}
      let uv=(vec2f(id.xy)+.5)/vec2f(size);
      textureStore(dst,id.xy,id.z,textureSampleLevel(src,s,uv,id.z,0.));
    }`,`贴图缩略层`),entryPoint:`reduce`}}),map:function(e,t){let n=e.createShaderModule({code:ut});return e.createRenderPipelineAsync({label:`校园小地图`,layout:`auto`,vertex:{module:n,entryPoint:`plan`,buffers:ct},fragment:{module:n,entryPoint:`ink`,targets:[{format:t}]},depthStencil:{format:`depth24plus`,depthCompare:`less`,depthWriteEnabled:!0}})}(e,t)};n&&(b.flight=st(e,t)),e.features.has(`texture-compression-bc`)&&(b.bc7=ce(e),b.bc7Light=ce(e,`encodeLight`));let x=Object.entries(b),S=0,C=()=>r({stage:`compile`,done:S,count:x.length});C();let w=await Promise.all(x.map(async([e,t])=>{let n=await t;return S++,C(),[e,n]}));return Object.fromEntries(w)}var ef=[-91.260254,-220.865751,.07],tf=[[-287,-257],[-245,-318],[-176,-340],[138,-333],[225,-310],[278,-249],[288,-38],[285,166],[247,296],[200,372],[90,372],[-169,280],[-244,251],[-286,210],[-293,77]],nf=-28.75*Math.PI/180,rf=Math.cos(nf),af=Math.sin(nf),of=tf.map(([e,t],n)=>{let[r,i]=tf[(n+1)%tf.length],a=Math.hypot(r-e,i-t),o=(i-t)/a,s=(e-r)/a;return{x:rf*o-af*s,y:af*o+rf*s,end:o*e+s*t}});function sf(e,t,n,r,i,a=40){if(n>=a)return;let o=Math.min(1,1-n/a),s=o*o*(3-2*o),c=r.x*e+r.y*t,l=1.66*i*s*s,u=Math.max(0,Math.min(0,c)+l)+s*Math.max(0,c);r.x-=u*e,r.y-=u*t}function cf(e,t,n,r){let i=1/0;for(let{x:t,y:n,end:r}of of)i=Math.min(i,r-t*e.x-n*e.y);if(!(i>=40)){if(r){let[a,o]=r.local(e),{edge:s,x:c,half:l}=r.channel.locate(a,o),u=s+40+l,d=Math.min(o,r.size[1]-o);if(Math.min(u,d)>i){let i=c<r.channel.width/2?-1:1,[a,s]=r.flowAxis(e);sf(a*i,s*i,u,t,n);let l=o<r.size[1]/2?-1:1;sf(-r.axis[1]*l,r.axis[0]*l,d,t,n,r.depth*r.slope);return}}for(let{x:r,y:i,end:a}of of)sf(r,i,a-r*e.x-i*e.y,t,n)}}export{D as $,ir as A,ue as B,li as C,ur as D,dr as E,lt as F,B as G,oe as H,nt as I,z as J,V as K,rt as L,rr as M,ct as N,G as O,dt as P,N as Q,W as R,ia as S,ei as T,re as U,de as V,H as W,I as X,R as Y,L as Z,ca as _,s as _t,ed as a,F as at,aa as b,ud as c,l as ct,td as d,d as dt,A as et,ld as f,u as ft,rs as g,g as gt,uc as h,_ as ht,dd as i,E as it,tr as j,ar as k,od as l,c as lt,tl as m,p as mt,cf as n,P as nt,sd as o,j as ot,nd as p,h as pt,ee as q,ad as r,M as rt,id as s,w as st,ef as t,T as tt,rd as u,f as ut,sa as v,oi as w,ea as x,oa as y,le as z};