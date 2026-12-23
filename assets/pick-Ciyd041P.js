var e=`// 将鼠标下的单个物理像素扩成整个裁剪空间，沿用当帧可见实例与 LOD。
// 读回世界坐标和源物体编号，细栏杆、窗框和不参与碰撞的标牌均可命中。
@group(0) @binding(26) var<uniform> cursor:vec2f;
struct Pick {
  @builtin(position) clip:vec4f,
  @location(0) world:vec3f,
  @location(1) uv:vec2f,
  @location(2) @interpolate(flat) id:f32,
  @location(3) @interpolate(flat) tag:u32,
  @location(4) @interpolate(flat) fade:f32,
  @location(5) @interpolate(flat) variant:i32,
  @location(6) @interpolate(flat) phase:f32,
  @location(7) normal:vec3f,
  @location(8) @interpolate(flat) pixels:u32,
  @location(9) @interpolate(flat) source:u32,
}

@vertex fn pickVertex(encoded:EncodedCorner)->Pick {
  let v=decodeCorner(encoded,true);
  let item=plantCorner(v);
  let q=item.clip;
  let center=(2.*cursor-scene.screen.xy)*vec2f(1.,-1.);
  let xy=q.xy*scene.screen.xy-center*q.w;
  return Pick(vec4f(xy,q.zw),item.world,item.uv,v.d.w,item.tag,item.fade,item.variant,item.phase,item.normal,(encoded.source.x>>22u)&255u,encoded.source.x);
}

@group(0) @binding(49) var<storage,read> transitions:array<vec2u>;
struct Hit {
  @location(0) point:vec4f,
  @location(1) details:vec2u,
}
@fragment fn pickAt(i:Pick)->Hit{
  let dx=dpdx(i.uv)*.8;
  let dy=dpdy(i.uv)*.8;
  plantFade(cursor, i.fade, i.phase, i.tag, i.variant);
  if(i.tag==59u){_ = paintCoverage(i.uv,dx/.8,dy/.8);}
  if(i.tag==97u){_ = ironMask(i.uv,dx,dy);}
  if(netHole(i.tag,i.uv,dx/.8,dy/.8)){discard;}
  if(isLitter(i.tag) && !litterVisible(i.tag,i.uv,i.world)){discard;}
  if(plantCutout(i.tag,i.variant)){
    let facing=dot(normalize(i.normal),normalize(scene.eye.xyz-i.world));
    var plant=plantAt(i.tag,i.variant);
    if(i.tag==1u && i.pixels!=0u){plant=prunedMaterial(plant,f32(i.pixels));}
    else{plant=crownMaterial(plant,i.world);}
    _ = plantColor(leafSampler,plant,facing,i.uv,dx,dy);
  }else if(isLeafCutout(i.tag)){
    _ = crownColor(leafSampler, i.tag, i.variant, i.uv, dx, dy);
  }
  let index=i.source & OBJECT_INDEX;
  let state=transitions[index].y;
  let rank=select(state&15u,(state>>4u)&15u,i.fade<0.);
  return Hit(vec4f(i.world,i.id),vec2u(i.source,i.tag | (rank<<16u)));
}
`;export{e as default};