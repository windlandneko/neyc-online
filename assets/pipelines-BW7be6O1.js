import{r as e,t}from"./zstddec-Z8qnrh-7.js";import{Et as n,Ot as r,at as i,it as a,q as o}from"./three.core-a5yGSFa0.js";var s=globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1,c=[`低`,`中`,`高`,`极高`],l=[60,90,120,144,180,0],u={scale:{title:`渲染倍率`,min:.33,max:1,step:.01,unit:`%`},fov:{title:`视野（FOV）`,min:45,max:105,unit:`°`},sensitivity:{title:`转向灵敏度`,min:10,max:250,unit:`%`}};function d(e,t){e.quality=t,e.scale=[.5,.55,.6,1][t];for(let n of[`shadows`,`plants`,`ground`,`occlusion`,`atmosphere`,`reflections`])e[n]=t}function f(e){try{return localStorage.getItem(`neyc:`+e)}catch{return null}}function p(e,t){try{localStorage.setItem(`neyc:`+e,t)}catch{}}var m=[`quality`,`scale`,`cap`,`fov`,`sensitivity`,`vignette`,`wind`];function h(e=s){let t=JSON.parse(f(`display`)),n=globalThis.matchMedia?.(`(prefers-reduced-motion: no-preference)`).matches,r={fresh:!t,cap:e?60:120,fov:68,sensitivity:100,vignette:!0,wind:!e&&!!n};d(r,t?.quality??(e?0:2));for(let e of m)t&&e in t&&(r[e]=t[e]);return r}function g(e){e.fresh=!1,p(`display`,JSON.stringify(e,m))}function _(e,t=innerWidth,n=innerHeight,r=devicePixelRatio){let i=e===0?Math.min(r,1920/t,1080/n):r;return[Math.round(t*i),Math.round(n*i)]}var v,y=0;function b(e,t){let n=v.createGain(),r=v.currentTime;return n.gain.setValueAtTime(e,r),n.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(v.destination),n}function x(e,t,n,r,i){let a=v.currentTime,o=v.createOscillator();o.type=e,o.frequency.setValueAtTime(t,a),o.frequency.exponentialRampToValueAtTime(n,a+r),o.connect(b(i,r)),o.start(a),o.stop(a+r)}function S(e,t,n,r){let i=v.currentTime,a=v.createBuffer(1,Math.ceil(v.sampleRate*n),v.sampleRate),o=a.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;let s=v.createBufferSource();s.buffer=a;let c=v.createBiquadFilter();c.type=`bandpass`,c.Q.value=.8,c.frequency.setValueAtTime(e,i),c.frequency.exponentialRampToValueAtTime(t,i+n),s.connect(c).connect(b(r,n)),s.start(i)}var C={move(){x(`sine`,1900,1300,.024,.03),S(5200,3600,.008,.05)},pick(){x(`triangle`,540,380,.075,.09),S(3200,1800,.014,.08)},back(){x(`triangle`,380,230,.09,.08),S(1900,900,.018,.06)},open(){x(`sine`,120,62,.16,.2),S(420,1700,.17,.07)}};function w(e){if(f(`ui-sound`)===`off`)return;let t=performance.now();e===`move`&&t-y<38||(y=t,v??=new AudioContext,C[e]())}function T(e,t=``,...n){let r=document.createElement(e);return t&&(r.className=t),r.append(...n),r}function E(e){let t=T(`span`);return t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}" /></svg>`,t.firstChild}function D(e,t,n){let r=T(`button`,`arrow`,E(e<0?`m15 5-7 7 7 7`:`m9 5 7 7-7 7`));return r.type=`button`,r.tabIndex=-1,r.ariaLabel=t,r.onclick=()=>n(e),r}var O=()=>document.activeElement?.matches(`input:not([type="range"]), textarea`);function k(e,t=``,n=`div`){let r=T(n,`row`);return r.tabIndex=0,r.dataset.note=t,r.append(e instanceof Node?e:T(`span`,``,e)),r.addEventListener(`pointermove`,e=>{e.pointerType!==`mouse`||r.contains(document.activeElement)||O()||(r.focus({preventScroll:!0}),w(`move`))}),r}function A(e,t,n,r){let i=k(e,r),a=T(`output`),o=0;return i.update=e=>{o=e,a.value=t[e]},i.step=e=>{i.update((o+e+t.length)%t.length),w(`pick`),n(o)},i.append(T(`div`,`pick`,D(-1,e+`，上一项`,i.step),a,D(1,e+`，下一项`,i.step))),i.press=()=>i.step(1),i}function j(e,t,n,r){let i=N(e,function(){i.update(!t),n(t)},{note:r,end:T(`span`,`switch`)});return i.role=`switch`,i.update=e=>{t=!!e,i.ariaChecked=String(t)},i.step=e=>{t!==e>0&&i.click()},i.update(t),i}function M(e,{min:t,max:n,step:r=1,stride:i=r},a,o,s){let c=k(e,s),l=T(`input`);Object.assign(l,{type:`range`,min:t,max:n,step:r,tabIndex:-1,ariaLabel:e});let u=T(`output`);c.update=e=>{l.valueAsNumber=e,u.value=a(l.valueAsNumber),l.style.setProperty(`--amount`,(l.valueAsNumber-t)/(n-t))};let d=e=>{c.update(l.valueAsNumber),o(l.valueAsNumber,e)};return l.oninput=()=>d(!1),l.onchange=()=>d(!0),c.step=e=>{l.valueAsNumber+=e*i,d(!0)},c.append(T(`div`,`gauge`,l,u)),c}function N(e,t,{note:n,end:r}={}){let i=k(e,n,`button`);return i.type=`button`,r&&i.append(...[r].flat()),i.onclick=()=>{w(`pick`),t()},i}function P(e,t,n){let r=k(e,n);return r.append(t),r.press=()=>t.focus(),r.onclick=()=>t.focus(),r}function F(e){let t=T(`div`,`rows`),n=T(`p`,`note`);return e.append(t,n),e.addEventListener(`focusin`,e=>{n.textContent=e.target.closest(`.row`)?.dataset.note??``}),t}var I=`
struct Quad { @builtin(position) clip: vec4f, @location(0) uv: vec2f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Quad {
  let p = vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Quad(vec4f(p*2.-1.,0.,1.),vec2f(p.x,1.-p.y));
}
`;function L(e,t,n){let r=e.createBuffer({size:t.byteLength,usage:n,mappedAtCreation:!0});return new Uint8Array(r.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),r.unmap(),r}function R(e,t,n,r,i,a=0){return e.createTexture({label:t,format:n,size:[r,i],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|a})}function z(e,t,n){let r=e.createShaderModule({label:n,code:t});return r.getCompilationInfo().then(e=>{for(let t of e.messages)console[t.type===`error`?`error`:`warn`](n,t.lineNum,t.linePos,t.message)}),r}function B(e,t,n,...r){return e.createRenderPipelineAsync({label:n,layout:`auto`,vertex:{module:t,entryPoint:`quad`},fragment:{module:t,entryPoint:n,targets:r.map(e=>({format:e}))}})}function V(e,t,n,r,i){let a=e.beginRenderPass({label:t.label,timestampWrites:i,colorAttachments:[{view:r,loadOp:`clear`,storeOp:`store`}]});a.setPipeline(t),a.setBindGroup(0,n),a.draw(3),a.end()}function H(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(n).flatMap(([e,t])=>t?[{binding:Number(e),resource:t instanceof GPUBuffer?{buffer:t}:t}]:[])})}function U(e,t,n,r,i){let a=e.createCommandEncoder(),o=a.beginComputePass({label:`分层贴图`});o.setPipeline(t);for(let a of r){let r=i===void 0?a.depthOrArrayLayers:1,s=e=>a.createView({baseMipLevel:e,mipLevelCount:1,dimension:`2d-array`,baseArrayLayer:i??0,arrayLayerCount:r}),c=s(0);for(let i=1;i<a.mipLevelCount;i++){let l=s(i);o.setBindGroup(0,H(e,t,[n,c,l])),o.dispatchWorkgroups(Math.ceil(Math.max(1,a.width>>i)/8),Math.ceil(Math.max(1,a.height>>i)/8),r),c=l}}o.end(),e.queue.submit([a.finish()])}var W=16,ee=49,te=715;function ne(e,t,n,i,s=.2,c=1470){let l=new a(-t,t,t,-t,s,c);l.coordinateSystem=r,l.position.copy(n).addScaledVector(e,te),l.lookAt(n),l.updateMatrixWorld(),l.updateProjectionMatrix();let u=new o().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);for(let e of[12,13])u.elements[e]=2*Math.round(u.elements[e]*i*.5)/i;return{eye:l.position,vp:u,size:[i,i],pixelsPerMeter:i/(2*t)}}function re(e,t){let n=15*t,r=new o;return e?r.set(0,-1,0,0,W,0,0,-n,0,0,1,0,0,0,0,1):(r.elements[5]=W,r.elements[13]=n,r)}var ie=class{vp=new o;projection=new n;uv=new Float32Array(4);update(e,t,n){let r=this.projection.copy(t).applyMatrix4(this.vp),i=r.x*.5,a=-r.y*.5,o=Math.abs(i)>Math.abs(a),s=(o?i:a)*W,c=this.uv;if(!this.camera||Math.abs(s)>2||r.z<1/3||r.z>2/3)return this.camera=ne(e,ee,t,n,te-160,875),this.vp.copy(this.camera.vp),c.set([0,0,.5,.5]),{camera:this.camera};if(c[2]=.5+i,c[3]=.5+a,Math.abs(s)<.75)return;let l=Math.sign(s),u=+!o,d=l/W;c[u]=(1+c[u]+d)%1,c[u+2]-=d,this.vp.elements[12+u]+=(o?-2:2)*d;let f=[c[0]*n,c[1]*n];return l>0&&(f[u]=(f[u]+n-n/W)%n),{camera:{...this.camera,vp:re(o,l).multiply(this.vp)},column:o,start:f}}},ae=class{window=new ie;constructor(e,t,n,r){this.size=r,this.map=R(e,`近景日影`,n,r,r),this.view=this.map.createView(),r!==1&&(this.band=R(e,`日影增量`,n,r,r/W),this.bandView=this.band.createView(),this.start=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=H(e,t,[this.bandView,this.start]))}draw(e,t,n){let{sun:r,gpu:i,pipes:a,close:o}=e,s=this.window.update(r,n,this.size);if(!s)return;let{camera:c,column:l,start:u}=s;if(e.draw(t,o,c,u?this.bandView:this.view,null,1),!u)return;i.queue.writeBuffer(this.start,0,new Uint32Array([...u,Number(l),0]));let d=t.beginRenderPass({label:`写回近景日影`,colorAttachments:[],depthStencilAttachment:{view:this.view,depthLoadOp:`load`,depthStoreOp:`store`}}),f=this.size;l?d.setScissorRect(u[0],0,f/W,f):d.setScissorRect(0,u[1],f,f/W),d.setPipeline(a.sunStrip),d.setBindGroup(0,this.group),d.draw(3),d.end()}destroy(){this.start?.destroy(),this.band?.destroy(),this.map.destroy()}},oe=`// 每个线程编码 4×4 像素。普通图集用 BC7 模式 6，标高或遮挡深度有变化时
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
`;function se(e,t=`encode`){return e.createComputePipelineAsync({label:`图集 BC7`,layout:`auto`,compute:{module:z(e,oe,`图集 BC7`),entryPoint:t}})}function ce(e,t,n,r){return e.createTexture({label:t,size:n,mipLevelCount:r,format:`bc7-rgba-unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST})}function le(e,t,n,r=t.height,i=1){let{width:a,mipLevelCount:o,label:s}=t,c=e.createTexture({label:s+` 上传`,size:[a,r,i],mipLevelCount:o,format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT}),l=0,u=Array.from({length:o},(e,t)=>{let n=Math.ceil(Math.max(1,a>>t)/4),o=Math.ceil(Math.max(1,r>>t)/4),s=256*Math.ceil(n/16),c=l;return l+=s*o*i,{mipLevel:t,w:n,h:o,offset:c,bytesPerRow:s}}),d=e.createBuffer({label:s+` 压缩块`,size:l,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});return{texture:t,source:c,write(t,r,i=1,a=0){n&&o>1&&U(e,r.mip,n,[c]),this.compress(t,r,i,a)},compress(r,{bc7:a,bc7Light:o},s=1,l=0){let f=n?a:o,p=e.createCommandEncoder(),m=p.beginComputePass({label:`图集 BC7`});m.setPipeline(f);for(let t of u){let{mipLevel:n,w:r,h:a,offset:o,bytesPerRow:l}=t;t.group??=e.createBindGroup({layout:f.getBindGroupLayout(0),entries:[{binding:0,resource:c.createView({dimension:`2d-array`,baseMipLevel:n,mipLevelCount:1})},{binding:1,resource:{buffer:d,offset:o,size:l*a*i}}]}),m.setBindGroup(0,t.group),m.dispatchWorkgroups(Math.ceil(r/8),Math.ceil(a/8),s)}m.end();for(let{mipLevel:e,w:n,h:i,offset:a,bytesPerRow:o}of u)p.copyBufferToTexture({buffer:d,offset:a,bytesPerRow:o,rowsPerImage:i},{texture:t,mipLevel:e,origin:[0,l,r]},[4*n,4*i,s]);e.queue.submit([p.finish()])},dispose(){c.destroy(),d.destroy()}}}function ue(e,t,n,r,i,a,o){let s=[r,r,i],c=o.bc7Light?ce(e,t,s,a):e.createTexture({label:t,size:s,mipLevelCount:a,format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),l=i===1&&o.bc7Light?Math.min(r,512):r,u=o.bc7Light?Math.min(8,i):i,d=o.bc7Light&&le(e,c,null,l,u);for(let t=0;t<i;t+=u){let s=Math.min(u,i-t);for(let u=0;u<r;u+=l){let f=0;for(let o=0;o<a;o++){let a=r>>o,p=f+(t*a+u)*a*4;e.queue.writeTexture({texture:d?.source??c,mipLevel:o},n,{offset:p,bytesPerRow:a*4,rowsPerImage:a},[a,l>>o,s]),f+=i*a*a*4}d?.write(t,o,s,u)}}return d?.dispose(),c}var G=[`smallPages`,`mediumPages`,`pages`,`widePages`,`treePages`,`grassPages`],de=[23,11,16,25,38,41],et=[`workCat`,`meet`,`foldWalk`,`trimGate`];function tt(e,t){for(let[n,r]of de.entries())e[r]=t[G[n]];return e}function nt({texturePages:e,nursery:t}){let n=new Map;for(let[t,{keys:r}]of e.entries())r.forEach((e,r)=>n.set(e,128*t+r));let r=new Float32Array(12),i=new Float32Array(8);return new Float32Array(t.flatMap(e=>[n.get(e.color),n.get(e.normal),e.cutoff,e.strength,...e.tint,e.roughness,e.transmission,e.bend,e.desaturation,e.shadow,e.cross,e.fade,+!!e.card,e.roughnessMin,e.occlusion,e.vertexDiffuse,e.capture,e.distanceFade,e.brightness,e.twoSided,e.offset,e.blend,...i,...e.grass??r,...r]))}function rt(e){if(e?.length!==G.length)throw Error(`模型贴图分层表缺失，请重新导出`);let t=[],n=new Set;for(let[r,{keys:i}]of e.entries()){if(!i.length||i.length>128)throw Error(`贴图分层数量超出范围`);t.push(`@group(0) @binding(${de[r]}) var ${G[r]}: texture_2d_array<f32>;`);for(let[e,a]of i.entries()){if(!/^[a-zA-Z]\w*$/.test(a)||n.has(a))throw Error(`无效的贴图名 `+a);n.add(a),t.push(`const p_${a}:i32 = ${128*r+e};`)}}for(let e of et)n.has(e)||t.push(`const p_${e}:i32 = 0;`);return t.join(`
`)+`
`}var it=`// 在目标平面建投影，宽高、朝向与漫游相机使用相同的米制坐标。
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
`;async function at(e,t){let n=z(e,it,`校园线稿进场`),r={shaderLocation:0,offset:0,format:`float32x3`},i={shaderLocation:1,offset:12,format:`float32x2`},a={format:`depth32float`,depthCompare:`greater-equal`},o={operation:`add`,srcFactor:`one`,dstFactor:`one-minus-src-alpha`},[s,c]=await Promise.all([e.createRenderPipelineAsync({label:`线稿遮挡面`,layout:`auto`,vertex:{module:n,entryPoint:`cover`,buffers:[{arrayStride:20,attributes:[r,i]}]},depthStencil:{...a,depthWriteEnabled:!0,depthBias:-4,depthBiasSlopeScale:-1.5}}),e.createRenderPipelineAsync({label:`线稿轮廓`,layout:`auto`,vertex:{module:n,entryPoint:`edge`,buffers:[{arrayStride:32,stepMode:`instance`,attributes:[r,{shaderLocation:1,offset:12,format:`float32x3`},{...i,shaderLocation:2,offset:24}]}]},fragment:{module:n,entryPoint:`stroke`,targets:[{format:t,blend:{color:o,alpha:o}}]},depthStencil:{...a,depthWriteEnabled:!1}})]);return{walls:s,lines:c,format:t}}var ot=[-91.260254,-220.865751,.07],st=[[-287,-257],[-245,-318],[-176,-340],[138,-333],[225,-310],[278,-249],[288,-38],[285,166],[247,296],[200,372],[90,372],[-169,280],[-244,251],[-286,210],[-293,77]],ct=-28.75*Math.PI/180,lt=Math.cos(ct),ut=Math.sin(ct),dt=st.map(([e,t],n)=>{let[r,i]=st[(n+1)%st.length],a=Math.hypot(r-e,i-t),o=(i-t)/a,s=(e-r)/a;return{x:lt*o-ut*s,y:ut*o+lt*s,end:o*e+s*t}});function en(e,t,n){for(let{x:r,y:i,end:a}of dt){let o=a-r*e.x-i*e.y;if(o>=40)continue;let s=Math.min(1,1-o/40),c=s*s*(3-2*s),l=t.x*r+t.y*i,u=1.66*n*c*c,d=Math.max(0,Math.min(0,l)+u)+c*Math.max(0,l);t.x-=d*r,t.y-=d*i}}var tn=[{arrayStride:8,attributes:[{shaderLocation:0,offset:0,format:`sint16x4`}]}];function nn(e){return`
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
  }`}var rn=`${nn([`6e8277`,`4f715a`,`c6b399`,`d9d6cf`,`cdcac6`,`c0928e`,`bb9790`,`94afa6`,`87a189`,`628da6`,`9fa4aa`,`bbbaba`,`a6a7aa`,`fffef6`,`ddad59`,`fffaf0`,`aba8ad`,`9e9ea5`,`aaa8a4`,`b9aca5`])}
  @fragment fn ink(i:Surface)->@location(0) vec4f{
    let n=normalize(cross(dpdx(i.world),dpdy(i.world)));
    let sun=vec3f(-.67,.54,.5);
    let shade=.86+.12*dot(sun,n)+.12*abs(n.z);
    let detail=mix(1.,shade,i.color.a);
    let c=i.color.rgb*detail;
    let mist=smoothstep(70.,210.,1./max(i.clip.w,.00001));
    return vec4f(mix(c,vec3f(.64,.644,.657),mist*.19),1.);
  }`;function an(e,t,a,s){let c=t.getContext(`webgpu`),l=navigator.gpu.getPreferredCanvasFormat();c.configure({device:e,format:l,alphaMode:`premultiplied`});let u=e.createTexture({size:[t.width,t.height],format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}).createView(),d=e.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),f=H(e,s,[d]),p=new o,m=new i(36,t.width/t.height,.4,1500);m.coordinateSystem=r,m.up.set(0,0,1),m.updateProjectionMatrix();let h=document.querySelector(`#north`),g=document.querySelector(`#origin`),_=document.querySelector(`#readout`),v=new n(...ot),y=new n,b=new n,x=new n,S=1/0,C=1/0,w=1/0,T=-1/0,E,D=new Float32Array(16);function O(n,r){let{x:i,y:o,z:l}=r.eye,{yaw:k}=r;if(Math.abs(i-S)+Math.abs(o-C)+Math.abs(l-w)<.015&&Math.abs(T-k)<55e-5&&E===r.anchor)return;E=r.anchor;let A=E?y.set(E.x,E.y,0):v;S=i,C=o,w=l,T=k;let j=1+Math.max(0,l-5)/62,M=Math.sin(k),N=Math.cos(k),P=.83+Math.min(.67,Math.max(0,l-6)*.009),F=93*j,I=F*Math.tan(18*Math.PI/180)*.607/Math.sin(P),L=F*Math.cos(P);m.position.set(i-M*L,o-N*L,F*Math.sin(P)),x.set(i+M*I,o+N*I,0),m.lookAt(x),m.updateMatrixWorld(),p.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse),e.queue.writeBuffer(d,0,p.toArray(D));let R=n.beginRenderPass({colorAttachments:[{view:c.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`,clearValue:[.44,.51,.47,1]}],depthStencilAttachment:{view:u,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});R.setPipeline(s),R.setBindGroup(0,f),R.setVertexBuffer(0,a),R.draw(a.size/tn[0].arrayStride),R.end();let z=(1-b.set(i,o,0).project(m).y)*.5;t.parentElement.style.setProperty(`--player-y`,z*100+`%`);function B(e,t,n,r){let a=(t*N-n*M)*.5625,s=-(t*M+n*N)*Math.sin(P),c=Math.min(.5/Math.max(1e-6,Math.abs(a)),(s<0?z:1-z)/Math.max(1e-6,Math.abs(s))),l=.5+a*c,u=z+s*c;if(r){let e=b.set(i+t,o+n,0).project(m);e.z<1&&e.z>0&&Math.abs(e.x)<.985&&Math.abs(e.y)<.985&&(l=.5+.5*e.x,u=.5-.5*e.y);let r=Math.hypot(l-.5,(u-z)*.5625);r>1e-6&&r<.056&&(l=.5+(l-.5)*.056/r,u=z+(u-z)*.056/r)}return r&&Math.hypot(l-r.left,(u-r.top)*.5625)<.063&&(Math.abs(u-.5)>.46?l+=l>.5?-.069:.069:u+=u>.5?-.12:.12),e.style.left=100*l+`%`,e.style.top=100*u+`%`,{left:l,top:u}}let V=B(h,0,1);O.mark=(e,t)=>B(e,t.x-i,t.y-o,V);let H=Math.hypot(A.x-i,A.y-o),U=E?3:12;g.hidden=H<U,g.hidden||O.mark(g,A);let W=H>=U?Math.round(H)+` m`:``;_.textContent!==W&&(_.textContent=W)}return O}async function on(e){let t=[0,1,2].map(t=>e.createTexture({label:`实体遮挡 `+t,size:[512>>t*2,288>>t*2],format:`r32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView()),[n,r]=await Promise.all([!0,!1].map(t=>B(e,e.createShaderModule({code:I+`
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
  }`}),`reduce`,`r32float`))),i=e.createSampler(),a=t.slice(1).map((n,i)=>[r,H(e,r,[t[i]]),n]);return{levels:t,setup(r){let o=H(e,n,[r,i]);return e=>{V(e,n,o,t[0]);for(let t of a)V(e,...t)}}}}function sn(e,t,{scene:n,sampler:r,depth:i,materialData:a,size:o,allocate:s}){let c=Math.min(3,1+Math.floor(Math.log2(Math.max(...o)))),l=s(`遮蔽线性视深`,o,`r16float`,c),u=Array.from({length:c},(e,t)=>l.createView({baseMipLevel:t,mipLevelCount:1})),d=[`遮蔽历史 A`,`遮蔽历史 B`].map(e=>s(e,o,`rg16float`).createView()),f=s(`地平线遮蔽`,o,`r8unorm`).createView(),p=s(`遮蔽边缘`,o,`r8unorm`).createView();function m(t,n,...r){let i=H(e,t,n),a=r.map(e=>({view:e,loadOp:`clear`,storeOp:`store`}));return e=>{let n=e.beginRenderPass({label:t.label,colorAttachments:a});n.setPipeline(t),n.setBindGroup(0,i),n.draw(3),n.end()}}let h=[m(t.aoPrefilter,{2:i},u[0])];for(let e=1;e<c;e++)h.push(m(t.aoReduce,{5:u[e-1]},u[e]));h.push(m(t.aoMain,{0:n,2:i,5:l.createView(),16:a},f,p));let[g,_]=d,v=m(t.aoTemporal,{0:n,1:r,3:g,4:f,5:u[0]},_),y=m(t.aoDenoiseHalf,{4:_,6:p},f,g),b=m(t.aoDenoiseHalfFinal,{4:f,5:u[0],6:p},_);return{visibility:_,draw(e){for(let t of h)t(e);v(e),y(e),b(e)}}}var K=`// 光照 A 为 0 时代表动态牌面，.5～1 编码地面人物透光率，负值代表叶片，1 是静态实体，2 加不透明度代表透光件。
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
  fade:vec4f, // 换档进度、切镜标记、遮挡图状态（1 更新、2 沿用）、帧号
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
  wind:vec4f, // 沿地面风向、当前相位、上一帧相位
  shadowWindow:vec4f, // 循环图原点、眼点在局部日影中的位置
  quality:vec2f, // 档位、内部倍率
  nearDepthRange:f32, // 近景日影光向纵深（米）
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

// GTAO 半径同时供采样和漫射光合成使用。极高档按内部全分辨率采样。
const AO_RADIUS = 4.;
const AO_MAX_PIXELS = 48.;
fn horizonRadius(pixelWidth: f32) -> f32 {
  return min(AO_RADIUS, AO_MAX_PIXELS * pixelWidth);
}
`,cn=`struct Draw { count:u32, activeCount:atomic<u32>, first:u32, base:i32, firstInstance:u32, start:u32 }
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

fn writeInstance(batch:u32,source:u32,fade:f32,shrink:u32){
  let offset=atomicAdd(&draws[batch].activeCount,1u);
  let slot=draws[batch].start+offset;
  visible[slot]=Visible(source,fade,slot|(shrink<<22u));
}

fn emit(batch:u32,source:u32,fade:f32){
  writeInstance(batch,source,fade,0u);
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

fn treeCoverage(index:u32,level:Level,fraction:f32,shadow:bool){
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
      if(height>=end){emit(row.x,index,0.);return;}
      start=smoothstep(lower,end,height);
      treePart(row.x,index,0.,start);
      if(i+1u<last){
        treePart(levels[i+1u].x,index,start,1.);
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
    treePart(level.farShadow,index|(pixels<<22u),split,1.);
    treePart(levels[last].x,index,start,split);
  }else{
    treePart(levels[last].x,index,start,1.);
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
    writeInstance(levels[level.batch.x+change.first].x,stem,-change.weight,shrink);
    if(change.weight>0.){writeInstance(levels[level.batch.x+change.second].x,stem,change.weight,shrink);}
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
      treeCoverage(i,level,height/distance(b.xyz,view.xyz),true);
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
  if(level.kind==TREE){
    let height=level.feature.x*length(model[2].xyz);
    treeCoverage(i,level,height*scene.screen.w/(scene.screen.y*distance(b.xyz,scene.eye.xyz)),false);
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
`,ln=`@group(0) @binding(6) var fineMask:texture_2d<f32>;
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
`,un=`// 世界空间静态簇。start 和 count 都以该原型本档的索引数为单位。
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
`,dn=`// 大索引流按显卡单个 storage 绑定限制分成相邻两片，不复制源数据。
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
`,er=`// 漫反射颜色与 AO 占 4 字节。着色法线供高光和反射，几何法线独立用于投影偏移与烘焙图定位。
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
  return Surface(m, expandNormal(faceXY), kind);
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
`,tr=`fn fifth(x: f32) -> f32 {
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
`,nr=`@group(0) @binding(6) var irradiance:texture_2d_array<f32>;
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
`,q=4096,rr=e=>Math.ceil(e/128)*2;function ir(e,t,n,r,i){let a=t*4,o=0;for(let t=0;t<e.length;)if(!(t&63)&&r[t>>6]){let n=Math.min(t+64,e.length);for(;t<n;t+=4)e[t]=e[t+3]=0,e[t+1]=e[t+2]=128}else for(let r=0;r<4;r++,t++){let s=t>=4?e[t-4]:0,c=t>=a?e[t-a]:0,l=t>=a+4?e[t-a-4]:0,u=r===1||r===2,d=n&&!u?Math.max(Math.min(s,c),Math.min(Math.max(s,c),s+c-l)):s+c>>1,f=Math.max(Math.abs(s-l),Math.abs(c-l)),p=32-Math.clz32(u?f+o:f),m=u?s+c&1:d===0||d===128||d===255,h=20*r+p+(m?10:0);e[t]=d+i(h,e[t]-d&255),r===0&&(o=Math.abs(e[t]-d))}}var ar=new Uint32Array(80*q);function or(e,t,n,r){let i=new Uint16Array(e.buffer,e.byteOffset,20480),a=e.subarray(i.byteLength,i.byteLength+rr(t.length)),o=i.byteLength+a.length;if(o+4>e.length||e.length%2)throw Error(`光照分块长度不符`);let s=new Uint16Array(e.buffer,e.byteOffset+o,(e.length-o)/2);for(let e=0;e<80;e++){let t=0;for(let n=0;n<256;n++){let r=i[e*256+n];if(!r)continue;let a=n|r-1<<8|t<<20;ar.fill(a,e*q+t,e*q+t+r),t+=r}if(t===0)ar.fill(0,e*q,(e+1)*q);else if(t!==4096)throw Error(`光照频数表不符`)}let c=s[0]*65536+s[1],l=2;if(ir(t,n,r,a,e=>{let t=c&4095,n=ar[e*q+t],r=(n>>>8&4095)+1;return(c=(c>>>12)*r+t-(n>>>20))<32768&&(c=c<<16|s[l++]),n&255}),c!==32768||l!==s.length)throw Error(`光照码流不完整`);for(let e=0;e<t.length;e+=4){let n=t[e];t[e]=t[e+1]+n-128,t[e+1]=n,t[e+2]+=n-128}}function sr(e,t,n,r,i){or(e,new Uint8Array(t,n,i),r,!1)}function cr(e){let[t,n,r]=new Uint32Array(e.buffer,e.byteOffset,3);if(!t||t%4||t>256*1024**2||!n||r>1)throw Error(`光照图集尺寸不符`);let i=new Uint8Array(t);return or(e.subarray(12),i,n,r),i}var lr;async function ur(n,r){if(!lr){let e=new t;lr=e.init().then(()=>e)}let i=r??await e(n),[a,o]=await Promise.all([lr,i.arrayBuffer()]),s=a.decode(new Uint8Array(o));if(typeof Worker>`u`)return cr(s);let c=new Worker(new URL(new URL(`light-worker-_zlAY0CZ.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{return await new Promise((e,t)=>{c.onmessage=({data:t})=>e(t),c.onerror=e=>t(Error(e.message)),c.postMessage(s,[s.buffer])})}finally{c.terminate()}}var J={source:`校园 · 校舍与室外环境 · 12-24 13:56:39`,pitch:.625,wallReach:1.5,bias:.38,origin:[-239.783125,-232.236875,-2.329375],shape:[222,191,14],blocks:62025,points:2412330,pages:24,coverage:{objects:4711,triangles:0xff097d,edges:238872,contact:106380,sealed:777}},Y=320**2*4,dr=`
  const LIGHT_ORIGIN = vec3f(${J.origin.join(`,`)});
  const LIGHT_PITCH = ${J.pitch};
  const LIGHT_BIAS = ${J.bias};
  const LIGHT_WALL_REACH = ${J.wallReach};
  const LIGHT_SHAPE = vec3u(${J.shape.map(e=>e+`u`).join(`,`)});
`;function ei(e){let t=e-(e>>>1&0x55555555);return((t=(t&858993459)+(t>>>2&858993459))+(t>>>4)&0xf0f0f0f)*16843009>>>24}function ti({shape:e,blocks:t,points:n,pages:r},i,a=0){let[o,s,c]=e;if(e.length!==3||![...e,t,n,r].every(e=>Number.isSafeInteger(e)&&e>0)||t>o*s*c||n>64*t||i.byteLength!==t*12+r*6*Y||r!==Math.ceil(n*4/Y))throw Error(`校舍光场与分块尺寸不符`);let l=new Uint32Array(o*s*c*3+a),u=new Uint32Array(i.buffer,i.byteOffset,t*3),d=1,f=-1;for(let e=0;e<u.length;e+=3){let t=u[e],n=u[e+1],r=u[e+2];if(t<=f||t>=o*s*c||!(n|r))throw Error(`校舍光场分块缺失或重复`);l[t*3]=d,l[t*3+1]=n,l[t*3+2]=r,d+=ei(n)+ei(r),f=t}if(d!==n+1)throw Error(`校舍光场样点数不符`);return l}function ni({points:e,pages:t},n){for(let r=0;r<6;r++){let i=r*t*Y,a=i+e*4;for(let e=i;e<a;e+=4){if(!n[e]||!n[e+1]||!n[e+2]){let t=[`+X`,`-X`,`+Y`,`-Y`,`+Z`,`-Z`][r];throw Error(`校舍光场缺失，点号 `+((e-i)/4+1)+` 朝 `+t)}n[e]--,n[e+1]--,n[e+2]--}}}async function ri(e,t){if(e.byteLength!==64*Y)throw Error(`全校光场层数不符`);let n=await ur(new URL(new URL(`indirect-mjuyJDrs.zst`,import.meta.url).href,``+import.meta.url),t),{points:r,pages:i,blocks:a}=J,o=ti(J,n,r*7),s=o.subarray(-r*7),c=n.subarray(a*12);ni(J,c);let l=new Uint32Array(c.buffer,c.byteOffset,c.byteLength/4),u=i*320**2;for(let e=0;e<r;e++){let t=e*7;s[t]=l[e]>>>24|l[e+2*u]>>>24<<8|l[e+4*u]>>>24<<16;for(let n=0;n<6;n++)s[t+1+n]=l[e+n*u]&0xffffff}return{bytes:e,depth:64,regions:o}}var ii=`struct LightBlock {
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
fn visibleNeighbor(grid: vec3f, point: vec3f, face: vec3f, n: vec3f) -> vec3f {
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
  if (selected == 0u) { return vec3f(0.); }
  return probeLight(selected - 1u, n);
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
    light += (minimum - total) * visibleNeighbor(grid, point, face, n);
  }
  let local = light / max(total, minimum);
  if (coverage > .9999) { return vec4f(local, 0.); }
  return vec4f(mix(campusBounce(p, n, face, plant), local, smoothstep(0., 1., coverage)), 0.);
}
`,ai=`@group(0) @binding(13) var compare: sampler_comparison;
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
`,oi=`@group(0) @binding(8) var ambientMap: texture_2d<f32>;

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
`,si=`struct ActorSun {
  vp: mat4x4f,
  // 正交投影宽度、接触遮蔽人数。
  span: vec4f,
  bounds: vec4f, // 人物中心和接触遮蔽半径的平方
  feet: array<vec4f,8>,
}
@group(0) @binding(36) var<uniform> actorSun: ActorSun;
@group(0) @binding(37) var actorDepth: texture_depth_2d;

// 用竖直胶囊最近截面的投影立体角近似半球遮蔽。贴地时最强，起跳后自然淡出。
fn actorAmbient(p: vec3f, n: vec3f) -> f32 {
  let delta = p - actorSun.bounds.xyz;
  if (dot(delta,delta) >= actorSun.bounds.w) { return 1.; }
  var open = 1.;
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
  if (actorSun.span.x == 0.) { return 1.; }
  let size = vec2f(textureDimensions(actorDepth));
  let q = shadowPosition(actorSun.vp,p);
  if (!shadowContains(q, size, SHADOW_TENT_GUARD)) { return 1.; }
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
  return visible;
}
`,ci=`const leafScatter = .64;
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
`,li=`// 只看本组占用的负编号。墙砖、坐席等材质各自已有 normal.w 的含义。
fn hasExtra(i:Pixel)->bool{
  return (i.tag==25u && i.variant>=-4 && i.variant<=-1)
      || (i.tag==0u && (i.variant==-4 || (i.variant>=-13 && i.variant<=-8)))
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
`,ui=`// 石阶专用 UV 与台阶实体分缝对齐。顺序见 step_maps.LABELS。
// 内院、后楼、国际中心的「平台嵌带」黑白原图由这些不相交的像素矩形构成。
// 用取样范围与矩形的交叠面积抗锯齿，保留原图的半像素边缘。
const stepInlays=array<vec4f,14>(
  vec4f(56.,94.,1403.,105.),
  vec4f(55.,105.,65.,260.),
  vec4f(179.,105.,189.,260.),
  vec4f(352.,105.,362.,260.),
  vec4f(532.,105.,542.,260.),
  vec4f(930.,105.,940.,260.),
  vec4f(1102.,105.,1112.,260.),
  vec4f(1289.,105.,1299.,260.),
  vec4f(55.,182.,172.,189.),
  vec4f(480.,182.,601.,189.),
  vec4f(594.,189.,601.,242.),
  vec4f(160.,105.,707.,114.),
  vec4f(363.,114.,369.,310.),
  vec4f(500.,114.,506.,310.)
);
fn stepInlay(index:i32,uv:vec2f,dx:vec2f,dy:vec2f)->f32{
  let group=select(select(1u,2u,index==4),0u,index==2);
  let size=array(vec2f(1413.,433.),vec2f(798.,928.),vec2f(869.,710.))[group];
  let edges=array(0u,8u,11u,14u);
  let p=uv*size;
  let span=max((abs(dx)+abs(dy))*size,vec2f(1.));
  var area=0.;
  for(var j=edges[group];j<edges[group+1u];j++){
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
  let index=i32(round(i.band.z*127.));
  let layer=array(
    p_step01, p_step02, p_step03, p_step04, p_step05, p_step06, p_step07, p_step08, p_step09,
    p_step10, p_step11, p_step12, p_step13, p_step14, p_step15, p_step16, p_step17, p_step18, p_step19)[index];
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
  if(index==2 || index==4 || index==15){
    color*=mix(vec3f(1.),vec3f(.85,.46,.38),stepInlay(index,i.uv,dx,dy));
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
    if((index==16 || index==11) && N.z<.35){
      // 高中部南门水平凿纹间距6.7毫米，第一餐厅东门约18毫米。
      let pitch=select(.0067,.018,index==11);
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
`,di=`// 只扰动30米磨损层。偏移随垂直方向慢变，导数同走形变，斜看时 mip 仍按实际脚印选择。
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
`,ea=`// 行管中心石材投影。原节点绕 Z 转 0.25 弧度，水平图幅 2.4 米，竖向 1 米。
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
`,ta=`// 高中绿带沿楼轴贴图，分区草量沿校园轴。根盘图已有草土色，只乘 N001 的细纹。
fn turfSample(world:vec2f,uv:vec2f,dx:vec2f,dy:vec2f)->GroundSample{
  let extent=vec2f(100.,28.);
  let root=original(p_turfBed,(uv+vec2f(54.,23.))/extent,dx/extent,dy/extent);
  let noise=vec2f(fbm2(uv*.79),fbm2(uv.yx*.79+12.1));
  let tile=(uv+noise*.27)*.5;
  let grass=linearize(atlas(lawn,tile,dx*.5,dy*.5));
  let field=normalAtlas(tile,dx*.5,dy*.5);
  let color=root*mix(vec3f(1.),grass*vec3f(10.57,6.35,10.39),.92);
  let xy=mat2x2f(.876727,.480989,-.480989,.876727)*world;
  let cover=lawnCover(xy);
  let soil=original(p_loamField,tile,dx*.5,dy*.5);
  let earth=linearize(atlas(loam,tile,dx*.5,dy*.5));
  let detail=mix(soil,field,cover);
  return GroundSample(mix(earth,lawnTint(color,world),cover),(detail.xy*2.-1.)*1.12,detail.b);
}
`,na=`// 扫描表前三项依次是檐口、木蜡油和浅花岗岩，见 scan_maps.prepare。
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
  }else if(k==13u || k==14u){
    let stone=page(linearWrap,select(p_trimClass,p_trimLibrary,k==14u),i.uv,dx,dy);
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
`,ra=`// 原图高度对屏幕两轴的变化量，近看才追加邻点采样。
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
`,ia=`@group(0) @binding(1) var linearWrap:sampler;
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
  return Corner(local,face,color,uv,a,b,c,d);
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
    vec4f(local,a.w),variant,0.);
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

fn fbm2(v:vec2f)->f32{
  let a=floor(v);
  let b=fract(v);
  let t=b*b*(3.-2.*b);
  return mix(mix(noise21(a),noise21(a+vec2f(1.,0.)),t.x),
    mix(noise21(a+vec2f(0.,1.)),noise21(a+1.),t.x),t.y);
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
  let n = normalize(select(-i.normal, i.normal, dot(i.normal, v) >= 0.));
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
  return writeSurface(coatedMaterial(i, n, g), n, k);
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
  let water = i.tag == 86u;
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

  var n = face;
  if (water) {
    let wave = vec2f(fbm2(p.xy * vec2f(3.2, 14.)), fbm2(p.yx * vec2f(4.7, 18.))) - .5;
    n = normalize(face + vec3f(wave * .093, 0.));
  }
  let angle = fifth(1. - sat(dot(n, v)));
  let specular = vec3f(mix(select(.045, .02, water), 1., angle));
  let r = reflect(-v, n);
  let highlight = pow(sat(dot(r, scene.sun.xyz)), 430.) * openness * scene.daylight.rgb;
  if (water) {
    // 科高中庭的几厘米浅水保留原来的卵石和池底。
    let alpha = .33 + .67 * angle;
    let tint = i.base * ambient * (.33 * (1. - angle)) + highlight;
    return transparent(vec3f(1. - alpha), tint, n, .12, specular, ambient);
  }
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
`,aa=`// 材质表中的图层对应本次导出的贴图页。树皮、叶片和草使用同一套叶面参数。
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
  albedo = lawnTint(albedo, root.xy);
  var weight = 1.;
  if (plant.color.w > 0. && i.band.x < plant.color.z + plant.color.w) {
    weight = sat((i.band.x - plant.color.z) / plant.color.w);
    var soil: vec3f;
    if (root.z < -.17) { soil = bankBase(root); }
    else { soil = grassBase(root.xy); }
    albedo = mix(soil, albedo, weight);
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
`,oa={pool:{m_Name:`Config_water_Map01_4`,largeWaveNormalTilling:.05000000074505806,normalTilling:.16300000250339508,largeWaveNormalScale:.15000000596046448,normalScale:.2199999988079071,flowDirectionVector2:[.10068219900131226,.8009074330329895],largeWaveInvDir:1,roughness:.03999999910593033,specular:.25,dirSpecNormalScaler:.5,causticOpacity:.6800000071525574,causticStartDepth:.6100000143051147},river:{m_Name:`Config_water_Map01_5`,largeWaveNormalTilling:.03869999945163727,normalTilling:.1315000057220459,largeWaveNormalScale:.041999999433755875,normalScale:.05000000074505806,flowDirectionVector2:[1,.5],largeWaveInvDir:0,roughness:.03999999910593033,specular:.25,dirSpecNormalScaler:.9750000238418579,causticOpacity:.02800000086426735,causticStartDepth:.4359999895095825}},X=256,sa=2048/X,ca=1+Math.log2(X);async function la(){let e=new URL(new URL(`水面法线频谱-DKuxwTfd.bin`,import.meta.url).href,``+import.meta.url);return new Float16Array(await(await fetch(e)).arrayBuffer())}function ua(e,t,n,r){let[i,a]=t.flowDirectionVector2.map(e=>2*e-1),o=new Float32Array(n.length*X*X*4),s=e=>e<X/2?e:e-X;for(let[c,l]of n.entries()){let n=c===2?X*X:0,u=c?t.normalScale:t.largeWaveNormalScale,d=!c&&t.largeWaveInvDir?-1:1,f=2*Math.PI/l;for(let t=0;t<X;t++)for(let l=0;l<X;l++){let p=s(l),m=s(t),h=Math.hypot(p,m);if(!h||h>=X/2)continue;let g=h*f,_=Math.sign(p*i+m*a),v=Math.sqrt(9.81*g+73e-6*g**3),y=t*X+l,b=4*(c*X*X+y);o[b]=e[2*(n+y)]*u/h,o[b+1]=e[2*(n+y)+1]*u/h,o[b+2]=-d*_*v-m*f*r}}return o}function da({gpu:e,pipes:t,view:n,maps:r},i){let a=i.banks?oa.river:oa.pool,o=[1/a.largeWaveNormalTilling,1/a.normalTilling];i.banks&&o.push(o[1]/sa);let s=ua(r.water.spectrum,a,o,i.flow),c=L(e,s,GPUBufferUsage.STORAGE),l=e.createBuffer({size:s.byteLength,usage:GPUBufferUsage.STORAGE}),u=e.createTexture({label:`风浪与毛细波斜率矩`,size:[X,X,2*o.length],format:`rgba16float`,mipLevelCount:ca,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),d=e=>u.createView({baseMipLevel:e,mipLevelCount:1}),f=H(e,t.fftRows,{0:n.uniform,30:c,31:l}),p=H(e,t.fftColumns,{31:l,32:d(0)}),m=Array.from({length:ca-1},(n,r)=>H(e,t.fftAverage,{32:d(r+1),33:d(r)})),h=e.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`});return{config:a,periods:o,bindings:{33:u.createView(),34:h},update(e){let n=o.length,r=e.beginComputePass({label:`风浪谱`});r.setPipeline(t.fftRows),r.setBindGroup(0,f),r.dispatchWorkgroups(X,n),r.setPipeline(t.fftColumns),r.setBindGroup(0,p),r.dispatchWorkgroups(X,n),r.setPipeline(t.fftAverage);let i=X;for(let e of m){i/=2;let t=Math.ceil(i/8);r.setBindGroup(0,e),r.dispatchWorkgroups(t,t,2*n)}r.end()},destroy(){c.destroy(),l.destroy(),u.destroy()}}}async function eo(e,t,n){let r={foam:new URL(new URL(`泡沫-C72fqEsQ.png`,import.meta.url).href,``+import.meta.url),bubbles:new URL(new URL(`气泡-BiUXEIlM.png`,import.meta.url).href,``+import.meta.url),crest:new URL(new URL(`浪尖-BUlAQHFY.png`,import.meta.url).href,``+import.meta.url),crown:new URL(new URL(`水冠-DDt7-Ok1.png`,import.meta.url).href,``+import.meta.url),splash:new URL(new URL(`飞溅-CO7JomsF.png`,import.meta.url).href,``+import.meta.url)},i=la(),a={};return await Promise.all(Object.entries(r).map(async([r,i])=>{let o=await createImageBitmap(await(await fetch(i)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),s=[o.width,o.height],c=e.createTexture({label:r,size:s,format:`rgba8unorm`,mipLevelCount:1+Math.log2(Math.max(...s)),usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});t.push(c),n.push(c),e.queue.copyExternalImageToTexture({source:o},{texture:c},s),o.close(),a[r]=c.createView()})),a.spectrum=await i,a}var to=64,no=class{events=new Float32Array(512);cursor=0;until=0;constructor({gpu:e,pipes:t,view:n,maps:r,world:i,bilinear:a,probeSampler:o},s,c,l){this.eventsBuffer=L(e,this.events,GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST),this.particles=e.createBuffer({size:65536,usage:GPUBufferUsage.STORAGE}),this.impacts=e.createBuffer({size:c[0]*c[1]*4,usage:GPUBufferUsage.STORAGE}),this.group=H(e,t.ballistic,{21:s,37:this.eventsBuffer,38:this.particles,40:this.impacts}),this.drawGroup=H(e,t.spray,{0:n.uniform,1:a,2:l,6:i.irradiance,19:o,21:s,28:i.regions,39:this.particles,43:r.water.crown,44:r.water.splash,45:r.water.crest})}emit(e,t,n,r,i,a,o,s){this.events.set([e,t,n,r,a,o,s,i],this.cursor*8),this.cursor=(this.cursor+1)%to,this.dirty=!0,this.until=r+1.1}step(e,t,n){if(this.active=n<this.until,!this.active)return;this.dirty&&=(e.gpu.queue.writeBuffer(this.eventsBuffer,0,this.events),!1);let r=t.beginComputePass({label:`水滴模拟`});r.setPipeline(e.pipes.ballistic),r.setBindGroup(0,this.group),r.dispatchWorkgroups(to),r.end()}draw(e){e.setBindGroup(0,this.drawGroup),e.draw(6,2048)}destroy(){this.eventsBuffer.destroy(),this.impacts.destroy(),this.particles.destroy()}},ro=`// 一组水花的起点与出生时刻、水平速度、尺寸和来源（跳入、划水或离水）。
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
  let center=e.origin.xy+t*(e.motion.xy+vec2f(0.,water.basis.z));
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
    if(e.origin.z+vz*last-4.905*last*last>0. && all(p>=vec2f(0.)) && all(p<water.shape.xy)){
      let dim=vec2u(round(water.shape.xy/water.frame.w));
      let cellIndex=vec2u(p/water.shape.xy*vec2f(dim));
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
`;function io({gpu:e,graphics:t},n){let r=t.quality===0?1:t.quality*256,i=new Uint32Array(r*r*6),a=0;for(let e=0;e<r;e++)for(let t=0;t<r;t++){let n=e*(r+1)+t,o=n+r+1;i.set([n,n+1,o,o,n+1,o+1],a),a+=6}let o=L(e,i,GPUBufferUsage.INDEX);return{n:r,index:o,count:a,texture:()=>n(`池底聚光`,[2*r,2*r],`r16float`).createView(),destroy(){o.destroy()}}}function ao(e,t,n){let{gpu:r,pipes:i}=e,a=H(r,i.focus,n),o=t.texture(),s={label:`焦散投影`,colorAttachments:[{view:o,loadOp:`clear`,storeOp:`store`}]};return{view:o,draw(e){let n=e.beginRenderPass(s);n.setPipeline(i.focus),n.setBindGroup(0,a),n.setIndexBuffer(t.index,`uint32`),n.drawIndexed(t.count),n.end()}}}var oo=`// 两个复数并行逆变换。实部、虚部分别给出斜率的 x、y 分量，另一对是其时间导数。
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
fn bandSample(p:vec2f,span:f32,layer:i32)->Waves {
  let period=vec3f(water.patchSize.zw,water.scatter.w)[layer];
  let pixel=span*f32(textureDimensions(ocean,0).x)/period;
  let lod=log2(max(1.,pixel));
  let wave=textureSampleLevel(ocean,wrap,p/period,2*layer,lod);
  let second=textureSampleLevel(ocean,wrap,p/period,2*layer+1,lod).xyz;
  return Waves(wave.xy,wave.zw,(second-wave.xxy*wave.xyy)*min(1.,pixel*pixel));
}

fn windSample(p:vec2f,span:f32)->Waves {
  let a=bandSample(p,span,0);
  let b=bandSample(p,span,1);
  var waves=Waves(a.slope+b.slope,a.velocity+b.velocity,a.covariance+b.covariance);
  if(water.scatter.w>0.){
    let c=bandSample(p,span,2);
    waves.slope+=c.slope;
    waves.velocity+=c.velocity;
    waves.covariance+=c.covariance;
  }
  return waves;
}
`,so=`// Sigg & Hadwiger, GPU Gems 2 §20。四次双线性采样重建三次 B 样条。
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
  let slope=smoothSlope(source,span,0)+smoothSlope(source,span,1);
  let impact=field(source);
  let n=normalize(vec3f(-(axis()*(slope+impact.yz)),1.));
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
`,co=`// Mehrstellen 九点拉普拉斯的二维波动方程。每格存高度、每步高差和破水泡沫。
// 距离米，时间秒。d = c·dt/dx < 1/sqrt(2)，矩形池边的镜像虚点给出零法向导数。
struct Wave {
  frame: vec4f,     // 原点，水位，模拟格距
  shape: vec4f,     // 平面长宽，深度，折射率
  basis: vec4f,     // 长轴，沿短轴流速，岸坡
  extinction: vec4f, // RGB 消光系数、焦散起始水深
  scatter: vec4f,   // 散射色、毛细波周期
  lanes: vec4f,
  step: vec4f,      // dt，d²，衰减，激励数
  tiles: vec4f,     // 底砖、线砖、池壁
  offset: vec4f,    // 砖缝使用模型坐标
  patchSize: vec4f, // 焦散覆盖边长、网格数和两个频带的周期
  patchOrigin: vec4f, // 焦散贴图左下角、模拟时刻、帧间隔
  surface: vec4f,   // 粗糙度、太阳镜面强度、日光法线倍率、焦散权重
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
@group(0) @binding(22) var<storage,read> banks: array<vec2f>;
@group(0) @binding(23) var<storage,read> sources: array<Source>;
@group(0) @binding(24) var waves: texture_2d<f32>;
@group(0) @binding(25) var nextWaves: texture_storage_2d<rgba16float,write>;

@group(0) @binding(40) var<storage,read_write> landings:array<atomic<u32>>;

fn shore(p: vec2f) -> vec2f {
  var edges = vec2f(0.,water.shape.x);
  if (water.basis.w > 0.) {
    let y = clamp(p.y,0.,water.shape.y-.0001);
    edges = mix(banks[u32(y)],banks[u32(y)+1u],fract(y));
  }
  return vec2f(min(p.x-edges.x,edges.y-p.x),min(p.y,water.shape.y-p.y));
}

fn drop(d: vec2f) -> f32 {
  return max(0.,1.-dot(d,d));
}

fn cell(i:vec2i)->vec3f {
  return textureLoad(waves,clamp(i,vec2i(0),vec2i(textureDimensions(waves))-1),0).xyz;
}

fn propagate(id:vec2u, excite:bool) {
  let dim=textureDimensions(waves);
  if (any(id>=dim)) {return;}
  let p=(vec2f(id)+.5)/vec2f(dim)*water.shape.xy;
  let edges=shore(p);
  let i=vec2i(id);
  if (edges.x<0.) {
    textureStore(nextWaves,i,vec4f(0.));
    return;
  }
  let a=textureLoad(waves,i,0).xyz;
  let l=cell(i-vec2i(1,0));
  let r=cell(i+vec2i(1,0));
  let b=cell(i-vec2i(0,1));
  let t=cell(i+vec2i(0,1));
  let diag=cell(i+1)+cell(i-1)+cell(i+vec2i(1,-1))+cell(i-vec2i(1,-1));
  let lap=((l+r+b+t)*4.+diag-20.*a)/6.;
  let dt=water.step.x;
  let advect=-water.basis.z*dt/water.frame.w;
  let prev=mix(a,t,advect);
  // 速度的拉普拉斯给短波更大的衰减，长波能保持到撞壁以后。
  var speed=(prev.y+water.step.y*lap.x+.045*lap.y)*water.step.z;
  speed-=.0028*f32(atomicExchange(&landings[id.y*dim.x+id.x],0u));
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
    let sponge=smoothstep(0.,1.8,min(edges.x,edges.y));
    speed*=sponge;
    h*=sponge;
  }
  textureStore(nextWaves,i,vec4f(h,speed,foam,0.));
}

@compute @workgroup_size(8,8)
fn advanceWave(@builtin(global_invocation_id) id:vec3u) {propagate(id.xy,false);}
@compute @workgroup_size(8,8)
fn disturbWave(@builtin(global_invocation_id) id:vec3u) {propagate(id.xy,true);}


// 在模拟格点预滤波高和导数，等效于三次 B 样条在结点的值与导数。
// 切向 [1 4 1]/6 平滑，沿求导方向 [-1 0 1]/2，显示时再做双线性插值。
@group(0) @binding(26) var smoothOutput:texture_storage_2d<rgba16float,write>;
@compute @workgroup_size(8,8)
fn smoothWave(@builtin(global_invocation_id) id:vec3u) {
  if(any(id.xy>=textureDimensions(waves))){return;}
  let i=vec2i(id.xy);
  let c=cell(i);
  let l=cell(i-vec2i(1,0));
  let r=cell(i+vec2i(1,0));
  let b=cell(i-vec2i(0,1));
  let t=cell(i+vec2i(0,1));
  let lb=cell(i-1);
  let rt=cell(i+1);
  let lt=cell(i+vec2i(-1,1));
  let rb=cell(i+vec2i(1,-1));
  let center=(16.*c+4.*(l+r+b+t)+lb+rt+lt+rb)/36.;
  let slope=(vec2f(4.*(r.x-l.x)+rt.x+rb.x-lt.x-lb.x,4.*(t.x-b.x)+lt.x+rt.x-lb.x-rb.x))/(12.*water.frame.w);
  textureStore(smoothOutput,i,vec4f(center.x,slope,center.z));
}
`,lo=`// Epic Single Layer Water：从水后已照明的场景和深度取折射样本，写回最近透光层和镜面响应。
@group(0) @binding(1) var linearClamp: sampler;
@group(0) @binding(2) var background: texture_2d<f32>;
@group(0) @binding(3) var opaqueDepth: texture_depth_2d;
@group(0) @binding(16) var paneData: texture_2d<u32>;

@group(0) @binding(17) var priorSpecular:texture_2d<u32>;

@fragment fn behindWater(i:Quad)->@location(0) vec4f {
  let ip=vec2i(i.clip.xy);
  let raw=textureLoad(background,ip,0);
  var c=raw.rgb;
  if (raw.a>=paneLayer) {
    let light=textureLoad(paneData,ip,0);
    c+=vec3f(unpack2x16float(light.x),unpack2x16float(light.y).x);
  }
  let depth=viewDepth(textureLoad(opaqueDepth,ip,0));
  // 试验段外的静态河面仍有镜面响应。覆盖材质字之前先把原探针光补回，
  // 让交界处淡出到原场景的完整照明，不能只淡出到漫反射底色。
  if(water.basis.w>0. && scene.effects.w>0.){
    let ray=rayAt(i.uv);
    let p=scene.eye.xyz+ray*depth;
    let y=localXY(p).y;
    if(abs(p.z-water.frame.z)<.008 && (y<0. || y>water.shape.y)){
      let packed=textureLoad(priorSpecular,ip,0).xy;
      let n=shadingNormal(packed.x);
      let rough=f32(packed.x>>24u)/255.;
      let f=unpack4x8unorm(packed.y);
      c+=f.rgb*f.rgb*localReflection(p,n,reflect(normalize(ray),n),rough,2.*f.a*f.a);
    }
  }
  return vec4f(c,depth);
}

fn axis() -> mat2x2f {
  let a=water.basis.xy;
  return mat2x2f(a,vec2f(-a.y,a.x));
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
  return textureSampleLevel(slopes,linearClamp,q/water.shape.xy,0.);
}

@group(0) @binding(41) var lace:texture_2d<f32>;
@group(0) @binding(42) var bubbles:texture_2d<f32>;

// 两层原始泡沫纹理被水流携带，水面切向梯度扭曲网眼。先消掉泡膜，孤立的气泡最后消失。
fn froth(q:vec2f,slope:vec3f,bank:f32,span:f32)->f32{
  let drift=q-vec2f(0.,water.basis.z*scene.sun.w);
  let uv=drift+.23*slope.xy;
  let a=textureSampleLevel(lace,wrap,uv/.56,log2(max(1.,span*128./.56))).r;
  let b=textureSampleLevel(lace,wrap,mat2x2f(.8,.6,-.6,.8)*uv/1.31,log2(max(1.,span*128./1.31))).r;
  let dots=textureSampleLevel(bubbles,wrap,uv/.59,log2(max(1.,span*512./.59))).r;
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
fn masking(w:vec3f,cov:vec3f)->f32 {
  let d=w.xy*axis();
  let variance=dot(cov,vec3f(d.x*d.x,2.*d.x*d.y,d.y*d.y));
  if(variance<=0.){return 0.;}
  let a=w.z*inverseSqrt(2.*variance);
  if(a>=1.6){return 0.;}
  return (1.-1.259*a+.396*a*a)/(3.535*a+2.181*a*a);
}

// Bruneton 等 Real-time Realistic Ocean Lighting §5.1。只把像素内未分辨的斜率
// 和曝光时间内的变化放进协方差，能分辨的波直接决定镜面反射方向。
fn sunGlitter(view:vec3f,slope:vec2f,waves:Waves)->f32 {
  let sun=scene.sun.xyz;
  if(sun.z<=0. || view.z>=0.){return 0.;}
  let h=normalize(sun-view);
  let c=dot(-view,h);
  let scale=water.surface.z;
  let delta=-(h.xy*axis())/h.z-slope*scale;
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
  let visible=1./(1.+masking(-view,cov)+masking(sun,cov));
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

fn enclosure(q:vec2f,d:vec3f)->f32 {
  let local=d.xy*axis();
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

// 离开视锥或被前景挡住时仍在同一条折射光线上取原模型的砖，不切回错位的底图。
fn lining(hit:vec3f,footprint:f32,light:vec3f)->vec3f {
  if(water.basis.w>0.){return light*vec3f(.21,.16,.094);}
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
fn submergedReflection(p:vec3f,d:vec3f,light:vec3f)->vec3f {
  let path=enclosure(localXY(p),d);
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
  let atLens=localXY(near);
  let lensLevel=water.frame.z+field(atLens).x;
  let under=near.z<lensLevel && all(shore(atLens)>=vec2f(0.)) && max(near.z,eye.z)>water.frame.z-water.shape.z;
  // 从平均水位求交点后，在该处读波高。镜头脚下的波动只影响近处。
  let plane=(water.frame.z-eye.z)/ray.z;
  let level=water.frame.z+field(localXY(eye+ray*max(CLIP_NEAR,plane))).x;
  let t=(level-eye.z)/ray.z;
  let p=eye+t*ray;
  let q=localXY(p);
  let edges=shore(q);
  let river=water.basis.w>0.;
  let reach=river && edges.y<0. && edges.y> -20.;
  let crossing=t>=CLIP_NEAR && ((edges.x>=0. && edges.y>=0.) || reach);
  if (!under && (!crossing || ray.z>=0.)){discard;}
  let sample=textureLoad(background,vec2i(i.clip.xy),0);
  let solid=eye+ray*sample.w;
  // 试验段以外只在原河面上过渡，避开水平面前的岸草、人物和桥面。
  let outer=reach && abs(solid.z-water.frame.z)<.008 && edges.x> -6.;
  let surface=crossing && select(t<sample.w,outer,reach) && (under==(ray.z>0.));
  if (!surface && !under){discard;}
  let distance=min(sample.w,select(sample.w,t,surface));
  let depth=(CLIP_NEAR/distance - CLIP_NEAR/CLIP_FAR)/(1.-CLIP_NEAR/CLIP_FAR);
  let up=vec3f(0.,0.,1.);
  let center=select(vec3f(eye.xy,level),p,surface);
  let light=indirect(center+up*.1,up,up,false);
  var response=vec2u(0u);
  var result=sample.rgb;
  if(surface) {
    let span=t/(scene.screen.w*abs(view.z));
    let waves=windSample(q,span);
    let slope=gradient(q,span,waves,abs(view.z));
    let n=normalize(vec3f(-(axis()*slope.xy),1.))*select(1.,-1.,under);
    let eta=select(1./water.shape.w,water.shape.w,under);
    let cosI=sat(dot(n,-view));
    let f=fresnel(cosI,eta);
    let d=refract(view,n,eta);
    if(under){
      let bounce=submergedReflection(p,reflect(view,n),light);
      result=bounce;
      if(f<1.){
        let sky=localReflection(p,up,d,.06,brightness(light));
        let uv=project(p+d*6.);
        let transmitted=textureSampleLevel(background,linearClamp,uv,0.);
        let visible=(1.-smoothstep(.32,.55,length(uv-.5)))*inside(uv)*smoothstep(t,t+.1,transmitted.w);
        result=mix(mix(sky,transmitted.rgb,visible),bounce,f);
      }
    } else {
      let maxPath=enclosure(q,d);
      let bottom=level-water.shape.z;
      // 池底与池壁解析求交。水中人物和浮线按各自深度折射，岸上前景不参与取色。
      let nearBody=solid.z>bottom+.025 && all(shore(localXY(solid))>vec2f(.03));
      let toSolid=max(0.,level-solid.z)/max(.2,-d.z);
      var path=select(maxPath,min(maxPath,toSolid),nearBody);
      if(river){
        path=toSolid;
        if(edges.y<water.shape.z*water.basis.w && solid.z<=level+.004){
          // 约束试验段的浅滩在远景里平滑接回原河道。
          let bed=min(water.shape.z,max(0.,edges.x/water.basis.w));
          path=mix(bed/max(.2,-d.z),path,smoothstep(0.,water.shape.z*water.basis.w,edges.y));
        }
      }
      let targetPoint=p+d*path;
      let uv=project(targetPoint);
      let b=textureSampleLevel(background,linearClamp,uv,0.);
      let hit=eye+rayAt(uv)*b.w;
      let expected=(scene.vp*vec4f(targetPoint,1.)).w;
      let depthMatch=1.-smoothstep(.06,.30,abs(expected-b.w));
      let visibility=inside(uv)*depthMatch*smoothstep(.002,.09,level-hit.z)*smoothstep(t-.005,t+.02,b.w);
      var c=sample.rgb;
      if(!river && !nearBody && visibility<1.){c=lining(targetPoint,span,light);}
      if(river && edges.y<water.shape.z*water.basis.w){
        c=mix(light*vec3f(.21,.16,.094),c,smoothstep(0.,water.shape.z*water.basis.w,edges.y));
      }
      c=mix(c,b.rgb,visibility);
      let through=medium(c*caustic(targetPoint),path,light,d,false);
      var foam=0.;
      if(!reach && (slope.z>.003 || (river && edges.x<.5))){
        foam=froth(q,slope.xyz,edges.x,span);
      }
      let foamLight=light*vec3f(.836,1.,.916)*(.92+.32*sat(dot(n,scene.sun.xyz))+.28*foam);
      result=mix(through*(1.-f),foamLight,foam);
      // 泳道浮标与皮肤在接触线上的反射光程趋零，先接回紧贴水面的实体色。
      let fade=select(smoothstep(.002,.019,level-solid.z),smoothstep(-20.,0.,edges.y),river);
      result=mix(sample.rgb,result,fade);
      let weight=vec3f(f*(1.-foam)*fade);
      if(scene.effects.w>0.){response=reflectionData(n,slope.w,weight,light);}
      else {result+=weight*localReflection(p,n,reflect(view,n),slope.w,brightness(light));}
      if(river){result+=scene.daylight.rgb*(sunGlitter(view,slope.xy,waves)*fade*(1.-foam));}
    }
  } else {
    result*=caustic(solid);
  }
  if(under){result=medium(result,distance*length(ray),light,view,true);}
  return Output(vec4f(result,paneLayer+.65),response,vec2u(0u),depth);
}
`;function uo(e,t,n,r){let i=z(e,I+t+co+`const WAVE_SIZE = 256u;
`+oo+lo+so+ro,`水面与水下`),a=t=>e.createComputePipelineAsync({label:t,layout:`auto`,compute:{module:i,entryPoint:t}});return{ballistic:a(`ballistic`),spray:function(e,t,n,r){let i={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`zero`,dstFactor:`one`}};return e.createRenderPipelineAsync({label:`水花与滴水`,layout:`auto`,vertex:{module:t,entryPoint:`sprayVertex`},fragment:{module:t,entryPoint:`sprayColor`,targets:n.map((e,t)=>t?{format:e,writeMask:0}:{format:e,blend:i})},depthStencil:{format:r,depthCompare:`greater-equal`,depthWriteEnabled:!1}})}(e,i,n,r),fftRows:a(`fftRows`),fftColumns:a(`fftColumns`),fftAverage:a(`fftAverage`),smooth:a(`smoothWave`),focus:function(e,t){let n={srcFactor:`one`,dstFactor:`one`};return e.createRenderPipelineAsync({label:`焦散投影`,layout:`auto`,vertex:{module:t,entryPoint:`projectLight`},fragment:{module:t,entryPoint:`focusLight`,targets:[{format:`r16float`,blend:{color:n,alpha:n}}]}})}(e,i),wave:a(`advanceWave`),disturb:a(`disturbWave`),refraction:B(e,i,`behindWater`,`rgba16float`),water:e.createRenderPipelineAsync({label:`水面与水下`,layout:`auto`,vertex:{module:i,entryPoint:`quad`},fragment:{module:i,entryPoint:`liquid`,targets:n.map(e=>({format:e}))},depthStencil:{format:r,depthCompare:`always`,depthWriteEnabled:!0}})}}var es=class{data=new Float32Array(48);impacts=new Float32Array(960);previous=new Map;ahead=new n;phase=0;clock=0;time=0;remaining=0;constructor(e,t,n,r,i,a,o){let{gpu:s,pipes:c,maps:l,world:u,graphics:d}=e,f=d.quality>=2,p=f?.1:.2,m=f?1/60:1/30,{origin:h,size:g,depth:_,ior:v,axis:y,flow:b,banks:x,slope:S,lanes:C}=t;this.wind=i;let{roughness:w,specular:T,dirSpecNormalScaler:E,causticOpacity:D,causticStartDepth:O}=i.config;this.data.set([2*i.periods[1],a.n,...i.periods.slice(0,2)],36),this.data.set([w,T,E,D],44),this.data[15]=O,x&&(this.data[19]=i.periods[2]),this.dt=m,this.basin=t,this.data.set([...h,p,...g,_,v,...y,b,S??0]),t.tiles&&(this.data.set(t.tiles,28),this.data.set(t.offset,32)),C&&this.data.set([C[0],C[1]-C[0],C.length,.15],20),this.data.set([m,(3.1*m/p)**2,Math.exp(-1.28*m)],24);let k=GPUBufferUsage.COPY_DST;this.params=L(s,this.data,GPUBufferUsage.UNIFORM|k),this.sources=L(s,this.impacts,GPUBufferUsage.STORAGE|k),this.banks=L(s,new Float32Array(x?x.flat():[0,g[0]]),GPUBufferUsage.STORAGE);let A=g.map(e=>Math.round(e/p));this.spray=new no(e,this.params,A,n),this.grid=A.map(e=>Math.ceil(e/8));let j=[0,1].map(e=>r(`局部波高`+e,A,`rgba16float`,1,!0).createView()),M=r(`平滑波高与导数`,A,`rgba16float`,1,!0).createView();this.groups=j.map((e,t)=>{let n={21:this.params,22:this.banks,23:this.sources,24:e,25:j[1-t],40:this.spray.impacts};return{advance:H(s,c.wave,n),disturb:H(s,c.disturb,n),smooth:H(s,c.smooth,{21:this.params,24:e,26:M})}});let N={0:e.view.uniform,1:e.bilinear,21:this.params,...i.bindings,35:M};this.backdrop=H(s,c.refraction,{...o,21:this.params}),this.light=ao(e,a,N),this.surface=H(s,c.water,{...N,2:n,6:u.irradiance,12:l.reflections,19:e.probeSampler,22:this.banks,27:l.reflectionTable,28:u.regions,29:u.floors,36:this.light.view,41:l.water.foam,42:l.water.bubbles})}collect(e){let{basin:t,previous:n,impacts:r,spray:i,clock:a}=this,o=0,s=new Map,c=(e,c,l,u=!1)=>{let d=t.level-c.z,[f,p]=t.local(c),m=n.get(e),h=t.depthAt(c)>0,g=h&&d>=0,_=f-(m?.x??f),v=p-(m?.y??p),y=Math.hypot(_,v);if(!u&&!g){if(m&&y<1&&a-m.wet<1.1){let t={...m,x:f,y:p,depth:d};a>=m.drip&&(i.emit(f,p,.61-d,a,3,_*9,v*9,.58),t.drip=a+.22),s.set(e,t)}else h&&d>-.8&&s.set(e,{x:f,y:p,depth:d,wet:-2});return}if(u&&(Math.abs(d)>.52||!h))return;let b=Math.abs(d-(m?.depth??0)),x=!u&&(!m||m.depth<0),S=u&&m&&m.depth<0!=d<0,C={x:f,y:p,depth:d,wet:a,drip:a};if(s.set(e,C),y>1||d>(u?.22:l?.58:1.65))return;if(x&&d<.34){let e=Math.min(1,Math.max(.26,b/this.dt*.19));C.impact={time:a,force:e,x:f,y:p},i.emit(f,p,0,a,1,_*9,v*9,e)}else m?.impact&&a-m.impact.time<.14&&(C.impact=m.impact);if(!C.impact&&m&&y<.001&&b<.002||u&&!S&&d<0)return;S&&i.emit(f,p,0,a,2,_*4,v*4,.29);let w=u?.21:x?.28:l?.41:.32,T=x?.02:S?.013:Math.min(.015,b*.14);if(r.set([f,p,f-_,p-v,w,T,u?.011:.017,S?.79:0],o++*8),C.impact){let{time:e,force:t,x:n,y:i}=C.impact,s=(a-e)/.14;r.set([n,i,n,i,(.15+.46*s)*t,.008*t*(1-s),0,.94*t*Math.min(1,s*1.8)],o++*8)}},l=(e,t,n,r)=>{if(c(e,n,r),r&&t?.motion.stroke)for(let{arm:e,palm:n,leg:r,heel:i}of t.motion.stroke.sides)c(e,n,!0,!0),c(r,i,!0,!0)},u=e.swimmer;u&&!u.flight&&l(u,e.actor,u.position,u.swimming);for(let t of e.friends)t.visible&&l(t,t,t.feet,t.motion.mode===`swim`);return this.previous=s,o}step(e,t){let{gpu:n,pipes:r,history:i}=e,{basin:a,data:o,dt:s}=this,c=-Math.log(.02)/a.visibility,l=!!a.banks,u=l?[.46,.49,.305]:[.05,.47,.68],d=l?[c*.95,c,c*1.28]:a.absorption.map(e=>e+c);o.set(d,12),o.set(u,16),this.time+=Math.min(.1,i.delta);let f=Math.floor(this.time/s);this.clock+=f*s;let p=f?this.collect(e):0;o[27]=p;let m=o[36]/o[37],h=o[36]/2;e.camera.getWorldDirection(this.ahead),this.ahead.multiplyScalar(h/2).add(e.camera.position);let[g,_]=a.local(this.ahead),v=h+a.depth/Math.sqrt(a.ior**2-1);if(this.projectsLight=Math.max(-g,g-a.size[0],-_,_-a.size[1])<v,o.set([Math.round(g/m)*m-h,Math.round(_/m)*m-h,this.clock,f*s],40),this.time-=f*s,n.queue.writeBuffer(this.params,0,o),p&&(n.queue.writeBuffer(this.sources,0,this.impacts,0,p*8),this.remaining=10),!f||(this.spray.step(e,t,this.clock),this.spray.active&&(this.remaining=10),this.remaining<=0))return;this.remaining-=f*s;let y=t.beginComputePass({label:`交互波纹`});for(let e=0;e<f;e++){let t=this.groups[this.phase],n=p&&e===f-1;y.setPipeline(n?r.disturb:r.wave),y.setBindGroup(0,n?t.disturb:t.advance),y.dispatchWorkgroups(...this.grid),this.phase=1-this.phase}y.setPipeline(r.smooth),y.setBindGroup(0,this.groups[this.phase].smooth),y.dispatchWorkgroups(...this.grid),y.end()}destroy(){this.spray.destroy(),this.params.destroy(),this.sources.destroy(),this.banks.destroy()}};function ts(e,t,r,i,a){let{gpu:o,pipes:s,world:c}=e,l=r(`水后场景色与深度`,t).createView(),[u,d,f]=i.colorAttachments,p={0:e.view.uniform,2:u.view,3:a,6:c.irradiance,12:e.maps.reflections,16:f.view,17:d.view,19:e.probeSampler,27:e.maps.reflectionTable},m={...i,label:`水体合成`,colorAttachments:i.colorAttachments.map(e=>({...e,loadOp:`load`}))},h=io(e,r),g=new Map,_=c.basins.map(t=>{let n=`${!!t.banks}/${t.flow}`;return g.has(n)||g.set(n,da(e,t)),new es(e,t,l,r,g.get(n),h,p)}),v=new n;function y(t){let n=e.camera.position;return t.contains(n)?!0:e.frustum.intersectsBox(t.bounds)?t.bounds.distanceToPoint(n)>(t.banks?35:12)?(t.bounds.getCenter(v),c.body.clearSight(n,v)?!0:t.sight.some(t=>e.frustum.containsPoint(t)&&c.body.clearSight(n,t))):!0:!1}return{draw(t){let n=_.filter(e=>y(e.basin));if(!n.length)return;for(let e of new Set(n.map(e=>e.wind)))e.update(t);for(let r of n)r.step(e,t),e.graphics.quality>0&&r.projectsLight&&(!r.basin.banks||e.camera.position.z<r.basin.level+.4)&&r.light.draw(t);V(t,s.refraction,n[0].backdrop,l);let r=t.beginRenderPass(m);r.setPipeline(s.water);for(let e of n)r.setBindGroup(0,e.surface),r.draw(3);r.setPipeline(s.spray);for(let e of n)e.spray.active&&e.spray.draw(r);r.end()},destroy(){h.destroy();for(let e of g.values())e.destroy();for(let e of _)e.destroy()}}}var ns=`// 涂层用两端底色，玻璃用透射与反射色。末行共用密度、起伏斜率与粗糙度范围。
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
`,rs=`// 以局部米制坐标算胶毯接缝。像素比缝宽时按覆盖率衰减。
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
`,is=`// 错缝墙砖与板砖共享 Floor 表。paint.z 为两道嵌带之间的皮数，w 区分墙、柱、旧砖和压顶。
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
`,as=`// 同一份 Blender 板砖表供木板、漆线、抛光砖和拼石读取。所有宽度按米记录。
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
`,os=`// 磨石原色由细粒和拼缝相乘，再让共享斑点石扫描决定粗糙度与法线。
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
`,ss=`struct Gradients {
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

fn courtyardStone(i:Pixel,N:vec3f,g:Gradients)->Material{
  var color=i.base;
  let k=i.tag;
  let uv=i.uv;
  let front=k==19u;
  let size=select(vec2f(3.34,3.31),vec2f(.109)*vec2f(920.,360.),front);
  let offset=select(vec2f(0.),vec2f(320.,70.)/vec2f(920.,360.),front);
  let parquet=original(select(p_courtyard,p_forecourt,front),uv/size+offset,g.dx/size,g.dy/size);
  let detail=select(vec2f(3.34,3.31)*3./11.,vec2f(.872),front);
  let stone=original(select(p_joints,p_wear,front),uv/detail,g.dx/detail*.81,g.dy/detail*.81);
  if(front){
    // G 已含广场 A 的逐砖实拍明暗，并以 .84 压入可存范围。
    let cell=(floor(uv/.109)+.5+vec2f(320.,70.))/vec2f(920.,360.);
    var center=parquet;
    if(g.footprint<.084){center=original(p_forecourt,cell,vec2f(0.),vec2f(0.));}
    let mask=redCoverage(uv,g,parquet.r);
    let wear=mix(center.g,parquet.g,smoothstep(.01,.063,g.footprint));
    color=mix(color,vec3f(.386,.142,.101),mask)*(wear/.84)*stone.r*1.46;
    // 广场原图已包含凹缝。沿用模型的两层粗糙度和 5 mm 高度图。
    let rough=mix(center.b,parquet.b,smoothstep(.01,.063,g.footprint))*stone.b;
    var normal=N;
    if(g.footprint<.031){
      let sx=g.dx/detail*.81;
      let sy=g.dy/detail*.81;
      let height=vec2f(original(p_wear,uv/detail+sx,sx,sy).g,original(p_wear,uv/detail+sy,sx,sy).g);
      normal=pavingNormal(N,g,(height-stone.g)/.81,.005*.84);
    }
    return dielectric(color,normal,rough);
  }else{
    let age=.88;
    color=mix(color,vec3f(.363,.231,.235),parquet.r)*parquet.g*age*stone.r*1.81;
    color*=.69+.31*smoothstep(.18,.69,stone.g);
  }
  return dielectric(color,N,.81);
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
      color=sample.color;
      let n=relief(N,px,py,dx,dy,sample.slope);
      return dielectric(color,n,sample.rough);
    }
    case 126u: {
      let sample=turfSample(p.xy,uv,dx,dy);
      color=sample.color;
      let n=relief(N,px,py,dx,dy,sample.slope);
      return dielectric(color,n,sample.rough);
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
    case 19u,20u: {return courtyardStone(i,N,g);}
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
`,cs=`@group(0) @binding(5) var baseColor: texture_2d<f32>;
@group(0) @binding(16) var materialData: texture_2d<u32>;

@group(0) @binding(20) var groundLight: texture_2d<f32>;

// 草坪、沥青和广场铺地接收自己的近场图。齐平的井盖、树篦和路缘本身是遮挡物。
fn groundReceiver(k: u32) -> bool {
  return k == 6u || k == 9u || k == 22u || k == 26u || (k >= 67u && k <= 69u);
}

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
    // 地表图含草丛和根际遮蔽。低档按实际保留的草丛比例接入，大片树荫仍由室外光照场提供。
    if (tag == 6u && scene.quality.x == 0.) {
      return vec4f(mix(campusBounce(p, n, face, false), baked.rgb, baked.a * scene.lawn.x), 0.);
    }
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
    let radius = horizonRadius(2. * world.w / scene.screen.w);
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
  return shadeMaterial(s, world, v, dist, ao, contactFactor,bounce,shadows);
}
`,ls=`// 模型中的卷叶、扇叶和阔叶保留原弯曲。以下横坐标从中脉展开，纵坐标从叶根指向叶尖。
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
`,us=`// 由米制坐标和世界位置的屏幕微分恢复切线。折角、镜像铺装与旋转后的草地共用。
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
  rough:f32
}

fn lawnCover(xy: vec2f) -> f32 {
  let retained = 1. - .81 * smoothstep(.747, 1., lawnSeason);
  return textureSampleLevel(grassCover, probeSampler, (xy + vec2f(512., 560.)) / 1024., 0.).r * retained;
}

// 与实体视口使用相同的季节曲线。以世界米制计算局部黄化，换镜头时保持稳定。
fn lawnTint(rgb: vec3f, world: vec2f) -> vec3f {
  let tint = .083 * sin(dot(world, vec2f(1.4, 1.2))) + .06 * cos(dot(world, vec2f(-.83, 2.1)));
  let age = .975 * smoothstep(.38, .774, lawnSeason + tint);
  return mix(rgb, vec3f(1.62,1.169,.548) * dot(rgb, vec3f(.2126,.7152,.0722)), age);
}

// 每两米一铺。草根和地面使用同一张分区图，按固定的校园米制坐标取几米宽的色斑。
struct GroundMix {
  tile:vec2f,
  green:f32,
  shade:f32,
  mottle:f32,
  damp:f32,
}

fn groundMix(uv:vec2f,dx:vec2f,dy:vec2f)->GroundMix {
  let extent=vec2f(400.,504.);
  let field=clamp((uv+vec2f(200.,296.))/extent,vec2f(.001),vec2f(.999));
  let bed=original(p_soil,field,dx/extent,dy/extent);
  let cover=lawnCover(uv)*(1.-smoothstep(.02,.79,bed.r));
  let bend=vec2f(fbm2(uv*.79),fbm2(uv.yx*.79+12.1));
  let tile=(uv+.28*bend+.023*sin(uv.yx*4.6))*.5;
  let patches=fbm2(uv*.2)*(1.-smoothstep(.52,1.,bed.b));
  let edge=cover+cover*(1.-cover)*(bend.x-.5)*1.32;
  let damp=.65*(1.-smoothstep(0.,.48,bed.b));
  return GroundMix(tile,smoothstep(.40,.93,edge),bed.g,patches,damp);
}

fn groundAlbedo(m:GroundMix,world:vec2f,dx:vec2f,dy:vec2f)->vec3f {
  var color=vec3f(0.);
  if(m.green>0.){
    var grass=atlas(lawn,m.tile,dx,dy);
    if(m.mottle<.38){
      grass=mix(original(p_moss,m.tile,dx,dy),grass,smoothstep(.14,.38,m.mottle));
    }else if(m.mottle>.68){
      grass=mix(grass,original(p_deepGrass,m.tile,dx,dy),smoothstep(.68,.90,m.mottle));
    }
    color=lawnTint(linearize(grass),world);
  }
  if(m.green<1.){
    var soil=atlas(loam,m.tile,dx,dy);
    if(m.damp>0.){soil=mix(soil,original(p_dampSoil,m.tile,dx,dy),m.damp);}
    color=mix(linearize(soil),color,m.green);
  }
  return color*m.shade;
}

// 草丛根点没有连续的屏幕微分，按根部四厘米的范围取底色，避免逐叶闪烁。
fn grassBase(xy:vec2f)->vec3f {
  let uv=mat2x2f(.876727,.480989,-.480989,.876727)*xy;
  let d=vec2f(.04,0.);
  let m=groundMix(uv,d,d.yx);
  return groundAlbedo(m,xy,d*.5,d.yx*.5);
}

fn bankMix(uv:vec2f,z:f32)->GroundMix {
  let mottle=fbm2(uv*.2);
  // 白塔堡河水线 -0.95 m，坡顶 -0.18 m。湿土随标高退去，草丛交错地延伸到水边。
  let green=smoothstep(-.95,-.58,z+.13*(mottle-.5));
  return GroundMix(uv*.5,green,mix(.70,1.,green),smoothstep(.25,.75,mottle),1.);
}

fn bankAlbedo(m:GroundMix,world:vec2f,dx:vec2f,dy:vec2f)->vec3f {
  let grass=mix(original(p_moss,m.tile,dx,dy),original(p_bankGrass,m.tile,dx,dy),m.mottle);
  let soil=original(p_dampSoil,m.tile,dx,dy);
  return mix(linearize(soil),lawnTint(linearize(grass),world),m.green)*m.shade;
}

fn bankBase(p:vec3f)->vec3f {
  let uv=mat2x2f(.876727,.480989,-.480989,.876727)*p.xy;
  return bankAlbedo(bankMix(uv,p.z),p.xy,vec2f(.02,0.),vec2f(0.,.02));
}

fn lawnSample(uv:vec2f,dx:vec2f,dy:vec2f,dust:f32,z:f32)->GroundSample {
  let world=mat2x2f(.876727,-.480989,.480989,.876727)*uv;
  let du=dx*.5;
  let dv=dy*.5;
  if(dust < -1.5){
    let m=bankMix(uv,z);
    let field=mix(original(p_dampField,m.tile,du,dv),original(p_mossField,m.tile,du,dv),m.green);
    return GroundSample(bankAlbedo(m,world,du,dv),(field.xy-.5)*2.,field.b);
  }
  let m=groundMix(uv,dx,dy);
  let color=groundAlbedo(m,world,du,dv)+vec3f(.267,.215,.177)*dust*m.green;
  var field=vec3f(0.);
  if(m.green>0.){
    field=normalAtlas(m.tile,du,dv);
    if(m.mottle<.38){
      field=mix(original(p_mossField,m.tile,du,dv),field,smoothstep(.14,.38,m.mottle));
    }else if(m.mottle>.68){
      field=mix(field,original(p_deepField,m.tile,du,dv),smoothstep(.68,.90,m.mottle));
    }
  }
  if(m.green<1.){
    var soil=original(p_loamField,m.tile,du,dv);
    if(m.damp>0.){soil=mix(soil,original(p_dampField,m.tile,du,dv),m.damp);}
    field=mix(soil,field,m.green);
  }
  return GroundSample(color,(field.xy-.5)*2.,field.b);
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
  return GroundSample(color,slope,scan.b);
}
`,ds=`@group(0) @binding(1) var linearClamp:sampler;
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
    c = mix(sky(dir), c, smoothstep(2., 64., edge));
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
  var mask = select(sat(tag - paneLayer) * f32(scene.fade.z != 2.), 1., tag == 0.);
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
`,ec=`// 深度沿视锥按对数分层。历史记录的是局部散射，积分量只用于当前镜头。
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
`,tc=`// 竖向矩形采光面，法线指向室内。
struct Aperture {
  center: vec3f, radiance: f32,
  normal: vec2f, halfSize: vec2f,
}

struct WindowTable {
  color: vec3f,
  offsets: array<u32, 6401>,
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
  if (cell == 6400u) { return vec3f(0.); }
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
`,nc=`fn viewNormal(n: vec3f) -> vec3f {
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
`,rc={evMin:-8,evMax:4,histogramMin:-4.5,histogramMax:3,percentileLow:.05,percentileHigh:.95,clampMin:0,clampMax:3,compensation:0,lerpUpSpeed:3,lerpDownSpeed:2},ic=`@group(0) @binding(1) var meterSampler: sampler;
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
`,ac=`@group(0) @binding(1) var aoLinear: sampler;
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
  let word = textureLoad(aoMaterialData, hit.pixel, 0).x;
  let clip = scene.vp * vec4f(shadingNormal(word), 0.);
  let normal = vec3f(clip.xy * scene.screen.xy * (.5 / focal), clip.w);
  let view = -normalize(ray);
  let center = z * 0.99999;
  let pixelWidth = center * halfPixelSize;
  let radius = horizonRadius(pixelWidth);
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
`,oc=`@group(0) @binding(1) var temporalSampler: sampler;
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
  let reactive = flag == 0. || all(driver == mixedSurface) || (pane && scene.fade.z != 2.);
  let jitter = temporalJitter(scene.vp) - temporalJitter(scene.previous);
  if (!reactive && actorSurface(flag)) {
    let kind = fract(flag);
    let velocity = -unpack2x16float(driver.x) / scene.screen.xy - jitter;
    return vec4f(select(velocity, vec2f(0.), isFading(kind)), 1., kind);
  }
  // 原地不动的表面直接用像素中心，避免贴墙时反投影误差污染历史。
  if (scene.fade.z == 2. && (flag >= 0. || scene.wind.z == scene.wind.w)) {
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
  let still = scene.fade.z == 2. && scene.fade.y == 0. && !actor && !character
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
`,sc=`// This file is part of the FidelityFX SDK.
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
  if (scene.fade.z == 2. && (tag >= 0. || scene.wind.z == scene.wind.w)) { return vec2f(0.); }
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
    if (!nearActor && scene.fade.z == 2. && all(md.xy == vec2f(0.))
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
  let still = scene.fade.z == 2. && all(motion == vec2f(0.));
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
`,cc=`// 近景叶片/顶点-37-65，874–916。原材质按树干、枝条、叶片排列，时间单位为秒。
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

fn sway(t: f32, m: TreeWind, root: vec3f, r: vec3f, joint: vec3f,
        masks: vec4f, scale: f32, phase: f32, branchPhase: f32) -> vec3f {
  let dir = scene.wind.xy;
  // 校园沿既有风向平流原版风场，根点采样使一片枝冠同时迎风。
  let speed = windAt((root.xy - dir * t) * .01).r;
  if (speed < .1) { return vec3f(0.); }
  let rate = sat(speed * .2);
  let lean = rate * rate;
  let inverse = 1. - rate;
  let amplitude = 1. - inverse * inverse * inverse;
  let angle = t * m.trunk.y + phase;
  let bend = sat(masks.a - m.trunk.z);
  let wave = .5 * sin(angle) + .25 * cos(.5 * angle);
  let theta = radians((wave * amplitude + m.trunk.w * lean) * speed * m.trunk.x * bend * bend);
  let axis = vec3f(-dir.y, dir.x, 0.);
  let turn = cross(axis, r) * sin(theta) + (axis * dot(axis, r) - r) * (1. - cos(theta));
  var offset = turn;
  if (any(joint != vec3f(0.)) && masks.b > 0.) {
    let harmonics = sin(vec4f(1., .5, .25, .125) * (branchPhase + t * m.branch.y));
    let weights = mix(vec4f(.5, .25, .125, .0625), vec4f(.25), m.mode);
    let flex = masks.b * mix(masks.b, .5 * length(r - joint) / scale, m.byLength);
    let push = .5 * scale * flex * m.branch.x * (dot(harmonics, weights) * amplitude + lean * m.branch.w);
    let arm = r - joint;
    let moved = arm + vec3f(dir * push, 0.);
    offset += moved * (length(arm) * inverseSqrt(max(1.17549435e-38, dot(moved, moved)))) - arm;
  }
  if (masks.g > 0. && m.leafIntensity > 0.) {
    let p = root + mix(r, joint, m.leafStiffness);
    let noise = windAt(p.xy * m.leafScale + p.zz * .02 + .1 * t * m.leafFrequency) - .5;
    let flutter = mix(noise.r, noise.g, sat(.25 * speed - .25)) + m.leafLean;
    offset += vec3f(dir, .2 * noise.g) * (.25 * (speed + 1.) * flutter *
      masks.g * masks.g * m.leafIntensity * scale);
  }
  return offset;
}

fn treeWind(v: Corner, r: vec3f) -> vec4f {
  let root = v.d.xyz;
  let eye = root - scene.eye.xyz;
  let range = scene.screen.w * .08;
  let radius2 = dot(eye, eye) / (range * range);
  if (radius2 >= 1. || all(scene.wind.xy == vec2f(0.))) { return vec4f(0.); }
  let m = windMaterials[u32(round(-v.normal.w * 127.)) - 1u];
  if (m.enabled == 0.) { return vec4f(0.); }
  let point = branchPoints[u32(m.first) + dot(vec2u(round(v.color.gb * 255.)), vec2u(1u, 256u))];
  let zp = unpack2x16float(point.zPhase);
  let pivot = vec3f(unpack2x16float(point.xy), zp.x);
  let joint = mat3x3f(v.a.xyz, v.b.xyz, v.c.xyz) * pivot;
  let masks = unpack4x8unorm(point.masks);
  let scale = length(v.a.xyz);
  let phase = (dot(root, vec3f(.08, .08, -.03)) - m.mode * zp.y) * 6.2831853;
  let p = mix(v.local, pivot, m.branch.z) + root * .01;
  let branchPhase = windAt(p.xy * (m.density * m.density) + p.zz * (m.mode * .02)).g * 25.132741;
  let current = sway(scene.wind.z, m, root, r, joint, masks, scale, phase, branchPhase);
  let previous = sway(scene.wind.w, m, root, r, joint, masks, scale, phase, branchPhase);
  return vec4f(current, dot(previous.xy - current.xy, scene.wind.xy)) *
    (1. - smoothstep(.25, 1., radius2));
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
`,lc=`@group(0) @binding(1) var bilinear: sampler;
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

// 工作台角色的显示变换。先把线性 sRGB 转入 AP1，压缩高光后还原显示色域。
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
`,Z=`rgba16float`,uc=`depth32float`,dc=`depth16unorm`;function Q(e){return e.features.has(`depth32float-stencil8`)?`depth32float-stencil8`:uc}function el(e){return e.features.has(`rg11b10ufloat-renderable`)?`rg11b10ufloat`:Z}var tl=[Z,`rg32uint`],$=[`rgba8unorm`,`rg32uint`],nl=[...tl,$[1]],rl=[{arrayStride:8,attributes:[{shaderLocation:0,format:`uint32x2`,offset:0}]},{arrayStride:12,stepMode:`instance`,attributes:[{shaderLocation:4,format:`uint32x3`,offset:0}]},{arrayStride:4,attributes:[{shaderLocation:3,format:`uint32`,offset:0}]},{arrayStride:4,attributes:[{shaderLocation:1,format:`uint32`,offset:0}]}],il=K+er+tr+nr+dr+ii+`// 每个反射区从拍摄点、影响范围和该点的漫射亮度恢复局部反光。
// invRange 为零时由实测墙面投影，并用同一机位的深度限制室内反光。
struct ReflectionProbe {
  eye: vec3f, axisX: f32,
  center: vec3f, axisY: f32,
  extent: vec3f, invRange: f32,
  lighting: vec4f,
}

struct ReflectionMap {
  sky: vec4f,
  probes: array<ReflectionProbe, 255>,
  offsets: array<u32, 6401>,
  slots: array<u32>,
}

@group(0) @binding(12) var environments: texture_2d_array<f32>;
@group(0) @binding(27) var<storage, read> reflections: ReflectionMap;

fn reflectionCell(p: vec3f) -> u32 {
  let cell = vec2i(floor(p.xy * .125)) + 40;
  if (any(cell < vec2i(0)) || any(cell >= vec2i(80))) { return 6400u; }
  return u32(cell.y * 80 + cell.x);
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
  if (index < 6400u) {
    cursor = reflections.offsets[index];
    end = reflections.offsets[index + 1];
  }
  var sum = vec3f(0.);
  var remaining = 1.;
  while (cursor < end && remaining > .01) {
    let slot = reflections.slots[cursor];
    let probe = reflections.probes[slot];
    if (probe.invRange > 0.) { break; }
    cursor++;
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
`;function al({texturePages:e,branches:t,lawnSeason:n=0}){return rt(e)+function(e){return`const branches = array(${e.map(({scale:e,transmission:t,cutoff:n,shadow:r})=>`Branch(${e}, ${t}, ${n}, ${r})`).join(`, `)});
`}(t)+`const lawnSeason: f32 = ${n.toFixed(6)};
`+il+ls+us+cc+ia+aa+as+os+ns+is+rs+ss+li+ui+di+ra+ea+ta+na}function ol(){return I+il+ai+si+oi+ci+cs+ec+tc+nc+ds}async function sl(e,t,n,r,i){let a=z(e,K+ln+cn,`实例可见性`),o=z(e,K+ln+un,`实体簇剔除`),s=z(e,dn,`可见索引压实`),c=(t,n)=>e.createComputePipelineAsync({label:n,layout:`auto`,compute:{module:t,entryPoint:n}}),l=z(e,al(i),`校园表面`),u=z(e,ol(),`空气与屏幕空间光照`);function d(t,...n){return e.createRenderPipelineAsync({label:t,layout:`auto`,primitive:{topology:`triangle-strip`},vertex:{module:u,entryPoint:`glossTile`},fragment:{module:u,entryPoint:t,targets:n.map(e=>({format:e}))}})}let f=z(e,K+ic,`曝光`),p=z(e,I+K+er+ac,`环境遮蔽`),m=z(e,I+K+oc,`原生抗锯齿`),h=z(e,I+K+sc,`FSR 3.1.6`),g=z(e,I+K+lc,`镜头`),_={color:{operation:`add`,srcFactor:`zero`,dstFactor:`src`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`zero`}},v=e.features.has(`depth-clip-control`);function y(t,n,r,i=`greater`,a=!1){let o=i===`less`,s=o?[]:r===`windowPane`?nl.map((e,t)=>t===0?{format:e,blend:_}:{format:e}):$.map(e=>({format:e,writeMask:r===`leafDepth`?0:GPUColorWrite.ALL}));return e.createRenderPipelineAsync({label:t,layout:`auto`,primitive:{unclippedDepth:a&&v},vertex:{module:l,entryPoint:n,buffers:n===`caster`?rl.slice(0,2):rl,constants:a&&!v?{pancakeNear:1}:void 0},fragment:r?{module:l,entryPoint:r,targets:s}:void 0,depthStencil:{format:o?dc:Q(e),depthWriteEnabled:i!==`equal`,depthCompare:i,depthBiasSlopeScale:o?1.28:0}})}let b={...uo(e,il+as,nl,Q(e)),sunStrip:function(e,t){let n=z(e,I+`
    @group(0) @binding(0) var strip: texture_depth_2d;
    @group(0) @binding(1) var<uniform> writeAt: vec4u;
    @fragment fn copyBand(i: Quad) -> @builtin(frag_depth) f32 {
      let size = textureDimensions(strip);
      let p = vec2u(i.clip.xy) + size.x - writeAt.xy;
      let xy = select(p, p - size.x, p >= vec2u(size.x));
      let uv = select(xy, vec2u(xy.y, size.y - 1u - xy.x), writeAt.z != 0u);
      return textureLoad(strip, uv, 0);
    }`,`日影分带写入`);return e.createRenderPipelineAsync({label:`日影分带写入`,layout:`auto`,vertex:{module:n,entryPoint:`quad`},fragment:{module:n,entryPoint:`copyBand`,targets:[]},depthStencil:{format:t,depthWriteEnabled:!0,depthCompare:`always`}})}(e,dc),cull:c(a,`cull`),selectRoots:c(a,`selectRoots`),indexClusters:c(o,`indexClusters`),classify:c(o,`classify`),reveal:c(o,`reveal`),batchIndices:c(o,`batchIndices`),advance:c(o,`advance`),compactIndices:c(s,`compactIndices`),main:y(`实体建材`,`building`,`surface`),layered:y(`多层建材`,`layers`,`layered`),cutout:y(`铁艺与镂空件`,`layers`,`cutout`),nearShade:y(`近景镂空投影`,`shadowVertex`,`depthOnly`,`less`,!0),nearSolidDepth:y(`近景实体投影`,`caster`,null,`less`,!0),shade:y(`投影`,`shadowVertex`,`depthOnly`,`less`),solidDepth:y(`实体投影`,`caster`,null,`less`),illuminate:e.createRenderPipelineAsync({label:`校园与人物受光`,layout:`auto`,vertex:{module:u,entryPoint:`quad`},fragment:{module:u,entryPoint:`illuminate`,targets:tl.map(e=>({format:e}))},depthStencil:{format:Q(e),depthCompare:`always`,depthWriteEnabled:!1}}),glazing:y(`透光窗`,`paneVertex`,`windowPane`),leafDepth:y(`近叶裁剪`,`depthPlant`,`leafDepth`),covered:y(`近叶着色`,`planted`,`covered`,`equal`),plants:y(`树木与草篱`,`planted`,`foliage`),crowns:y(`远冠`,`crownVertex`,`crown`),...function(e,t){let n=(n,...r)=>B(e,t,n,...r);return{aoPrefilter:n(`aoPrefilter`,`r16float`),aoReduce:n(`aoReduce`,`r16float`),aoMain:n(`aoMain`,`r8unorm`,`r8unorm`),aoTemporal:n(`aoTemporal`,`rg16float`),aoDenoiseHalf:n(`aoDenoiseHalf`,`r8unorm`,`rg16float`),aoDenoiseHalfFinal:n(`aoDenoiseHalfFinal`,`rg16float`)}}(e,p),scatterSun:e.createComputePipelineAsync({layout:`auto`,compute:{module:u,entryPoint:`scatterSun`}}),meter:e.createComputePipelineAsync({layout:`auto`,compute:{module:f,entryPoint:`meter`,constants:rc}}),buildGlossDepth:c(u,`buildGlossDepth`),extendGlossDepth:c(u,`extendGlossDepth`),classifyGloss:c(u,`classifyGloss`),traceGloss:d(`traceGloss`,Z,Z),accumulateGloss:d(`accumulateGloss`,Z),reduceGloss:d(`reduceGloss`,Z),nativeAir:B(e,u,`nativeAir`,el(e)),dilate:B(e,m,`dilate`,`r32float`,`rg16float`,`rgba8uint`),expandMask:B(e,m,`expandMask`,`r8unorm`),resolveNative:B(e,m,`resolveNative`,Z),currentAir:B(e,u,`currentAir`,el(e),`rg16float`),prepareInputs:c(h,`prepareInputs`),changePyramid:c(h,`changePyramid`),prepareReactivity:B(e,h,`prepareReactivity`,`rgba8unorm`,`rgba8unorm`,Z),accumulate:B(e,h,`accumulate`,Z),bloom:B(e,g,`lights`,Z),spread:B(e,g,`spread`,Z),finish:B(e,g,`film`,t),masks:on(e),mip:e.createComputePipelineAsync({label:`生成贴图缩略层`,layout:`auto`,compute:{module:z(e,`
    @group(0) @binding(0) var s: sampler;
    @group(0) @binding(1) var src: texture_2d_array<f32>;
    @group(0) @binding(2) var dst: texture_storage_2d_array<rgba8unorm,write>;
    @compute @workgroup_size(8,8)
    fn reduce(@builtin(global_invocation_id) id:vec3u) {
      let size=textureDimensions(dst);
      if (any(id.xy>=size)) {return;}
      let uv=(vec2f(id.xy)+.5)/vec2f(size);
      textureStore(dst,id.xy,id.z,textureSampleLevel(src,s,uv,id.z,0.));
    }`,`贴图缩略层`),entryPoint:`reduce`}}),map:function(e,t){let n=e.createShaderModule({code:rn});return e.createRenderPipelineAsync({label:`校园小地图`,layout:`auto`,vertex:{module:n,entryPoint:`plan`,buffers:tn},fragment:{module:n,entryPoint:`ink`,targets:[{format:t}]},depthStencil:{format:`depth24plus`,depthCompare:`less`,depthWriteEnabled:!0}})}(e,t)};n&&(b.flight=at(e,t)),e.features.has(`texture-compression-bc`)&&(b.bc7=se(e),b.bc7Light=se(e,`encodeLight`));let x=Object.entries(b),S=0,C=()=>r({stage:`compile`,done:S,count:x.length});C();let w=await Promise.all(x.map(async([e,t])=>{let n=await t;return S++,C(),[e,n]}));return Object.fromEntries(w)}export{M as $,ot as A,H as B,tr as C,tn as D,sn as E,ce as F,R as G,V as H,le as I,N as J,I as K,ue as L,tt as M,nt as N,an as O,G as P,P as Q,ae as R,nr as S,K as T,U,B as V,z as W,A as X,D as Y,T as Z,ii as _,tl as a,c as at,ur as b,el as c,u as ct,Q as d,_ as dt,E as et,ts as f,g as ft,ai as g,oi as h,rl as i,l as it,en as j,nn as k,dc as l,h as lt,si as m,sl as n,j as nt,ol as o,f as ot,eo as p,s as pt,L as q,uc as r,w as rt,nl as s,d as st,$ as t,F as tt,al as u,p as ut,dr as v,er as w,sr as x,ri as y,ne as z};