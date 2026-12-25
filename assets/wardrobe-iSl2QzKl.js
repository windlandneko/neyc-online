const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./fflate.module-B67sDdEb.js","./fflate.module-D0JJw8fZ.js","./mobs-CvbvEDiq.js","./three.core-a5yGSFa0.js","./BufferGeometryUtils-B307qiBS.js","./blocks-CG0efHtd.js","./blocks-Cbv5a5N6.js","./chair-CpQ-UCa3.js","./motion-CmmP9vMo.js","./mob-effects-DTmbOlod.js","./gltf-BG9STqm-.js","./meshopt_decoder-Drew2hq-.js","./voice-B3AAR4jW.js","./preload-helper-R788qrqa.js","./bedrock-u13MqkwW.js","./motion-Chdt9DBL.js"])))=>i.map(i=>d[i]);
import{r as e}from"./zstddec-Z8qnrh-7.js";import{t}from"./preload-helper-R788qrqa.js";import{Et as n,a as r,b as i,j as a,ut as o,yt as s}from"./three.core-a5yGSFa0.js";import{f as c,i as l}from"./chair-CpQ-UCa3.js";import{r as u,t as d}from"./motion-CmmP9vMo.js";import{n as f,t as p}from"./geometry-C7BX3W4b.js";import{t as m}from"./voice-B3AAR4jW.js";import{t as h}from"./blocks-CG0efHtd.js";import{C as g,E as _,J as v,T as y,U as b,W as x,Y as S,Z as C,_ as w,_t as T,a as E,d as ee,g as te,h as ne,q as re,r as ie,s as ae,t as D,v as oe,w as se,y as ce}from"./pipelines-B2JpvZQV.js";async function le(e){let t=await createImageBitmap(e,{premultiplyAlpha:`none`}),{width:n,height:r}=t,i=n/64,a=new OffscreenCanvas(n,r),o=a.getContext(`2d`,{willReadFrequently:!0});o.drawImage(t,0,0);function s(e,t,n,r){let{data:a}=o.getImageData(e*i,t*i,n*i,r*i);return a.every((e,t)=>t%4<3||e>127)}let c=r<n;return c&&s(32,0,32,16)&&o.clearRect(32*i,0,32*i,16*i),{canvas:a,slim:!c&&!s(54,20,1,1)}}async function ue(e){let{canvas:t}=await le(e),n=new OffscreenCanvas(16,16),r=n.getContext(`2d`);r.imageSmoothingEnabled=!1;let i=t.width/64,a=t.height<t.width;for(let[e,n,o,s,c,l]of[[4,0,8,8,8,8],[4,8,8,8,20,20],[0,8,4,8,44,20],[12,8,4,8,...a?[44,20]:[36,52]],[4,0,8,8,40,8],...a?[]:[[4,8,8,8,20,36],[0,8,4,8,44,36],[12,8,4,8,52,52]]])r.drawImage(t,c*i,l*i,o*i,s*i,e,n,o,s);return n.convertToBlob()}function de(e,t,r=0){let i=new Map;e.traverse(e=>{let t=e.name.toLowerCase().replace(/[^a-z]/g,``).replace(/^(mixamorig|bip|jbip)/,``);i.set(t,e)});function a(e,...r){return((e&&t?.getRawBoneNode(e))??r.map(e=>i.get(e)).find(Boolean))?.getWorldPosition(new n)}let o=a(`head`,`head`),s=a(`leftUpperArm`,`leftarm`,`leftupperarm`,`lupperarm`,`upperarml`,`arml`),c=a(`rightUpperArm`,`rightarm`,`rightupperarm`,`rupperarm`,`upperarmr`,`armr`);if(!o||!s||!c)return;let l=a(`leftEye`,`lefteye`,`eyeleft`,`eyel`,`leye`)??o,u=a(null,`headnub`,`headtopend`,`headend`,`headtip`),d=a(`neck`,`neck`),f=a(`leftLowerArm`,`leftforearm`,`leftlowerarm`,`lforearm`,`forearml`,`lowerarml`,`lelbow`),p=s.distanceTo(c),m=u?.y>l.y?u.y:l.y+(d?o.distanceTo(d):p/2);return{width:p+(f?s.distanceTo(f):p)/2,height:m-r,eye:l.y-r}}var O=/\.(zip|mcpack)$/i,et=e=>/\.(json|png|webp|jpe?g|bin|glb|vrm|gltf|zip|mcpack|ysm)$/i.test(e)&&!/(^|\/)(?:\.|__MACOSX)/.test(e);async function k(e,n=()=>!0){let{unzip:r}=await t(async()=>{let{unzip:e}=await import(`./fflate.module-B67sDdEb.js`);return{unzip:e}},__vite__mapDeps([0,1]),import.meta.url),i=e instanceof Uint8Array?e:new Uint8Array(await e.arrayBuffer()),a=0;function o({name:e,originalSize:t}){if(!et(e)||!n(e))return!1;if((a+=t)>402653184)throw RangeError(`模型包展开后超过大小限制`);return!0}let s=await new Promise((e,t)=>{r(i,{filter:o},(n,r)=>n?t(n):e(r))});return new Map(Object.entries(s).map(([e,t])=>[e,new Blob([t])]))}function tt(e){return e.some(e=>/^[^/]+\.(gltf|glb|vrm|ysm|geo\.json)$|^(pack|ysm|mobs)\.json$|^entity\/[^/]+\.entity\.json$/i.test(e))}async function*nt(e){if(!e.size)return;let[t,n]=e.entries().next().value,r=e.size===1&&O.test(t),i=r&&new Uint8Array(await n.arrayBuffer()),a=[];r?await k(i,e=>(a.push(e),!1)):a.push(...[...e.keys()].filter(et));let o=async t=>{let n=e=>e.startsWith(t),a=r?await k(i,n):e,o=new Map;for(let[e,r]of a)n(e)&&et(e)&&o.set(e.slice(t.length),r);return o};if(!a.every(e=>!e.includes(`/`)&&/\.(?:glb|vrm|png|zip|mcpack)$/i.test(e))&&tt(a)){yield{name:r?t.replace(O,``):``,files:await o(``)};return}let s=Map.groupBy(a,e=>e.split(`/`)[0]),c=[];for(let[e,t]of s){if(t[0]===e)continue;let n=t.map(t=>t.slice(e.length+1));if(tt(n)||n.length===1&&/\.png$/i.test(n[0]))yield{name:e,files:await o(e+`/`)};else for(let t of n)!t.includes(`/`)&&O.test(t)&&c.push(e+`/`+t)}for(let e of a)!e.includes(`/`)&&(O.test(e)||/\.(png|glb|vrm)$/i.test(e))&&c.push(e);for(let t of c){let n=r?(await k(i,e=>e===t)).get(t):e.get(t),a=t.split(`/`).at(-1),o=new Map([[a,n]]);O.test(a)?yield*nt(o):yield{name:a.replace(O,``),files:o}}}async function rt(e){if(e.has(`pack.json`)){let t=JSON.parse(await e.get(`pack.json`).text());if(!t.name||!e.has(t.model))throw RangeError(`请检查 pack.json 中的名字和模型路径`);return t}let t=[...e.keys()].find(e=>/\.(gltf|glb|vrm)$/i.test(e));if(t)return{name:t.split(`/`).at(-1).replace(/\.[^.]+$/,``),model:t}}function it(e,t){e.set(`pack.json`,new Blob([JSON.stringify(t,null,2)],{type:`application/json`}))}function A(e,t,a){let{scene:o}=e;o.updateMatrixWorld(!0);let s=new r().setFromObject(o,!0),c=s.getSize(new n);if(!(c.y>0&&Number.isFinite(c.length())))throw RangeError(`模型没有可显示的几何体`);let l=new i,u=e.meta??{};l.add(o);let d={...e,root:l,extent:c,meta:u,name:a?.name??e.name??t};if(!a)return d.height=e.mob?s.max.y:o.userData.avatar?.height??c.y,d;if(e.profile===`gltf`){let e=new i;l.add(e),e.add(o),s.getCenter(e.position).setY(s.min.y).negate()}let{body:f={}}=a,p=f.width&&f.height&&f.eye?null:de(o,e.vrm?.humanoid,e.profile===`gltf`?0:s.min.y),m=f.height??p?.height??c.y,h=f.eye??p?.eye??m*.9,g=f.width??p?.width??Math.min(Math.max(c.x,c.z),m/3),_=c.clone(),v=a.scale??1,y=v*_.y,b=a.scale==null&&(y<.4||y>3)?10**Math.round(Math.log10(1.6/y)):1,x=Math.max(.4/_.y,Math.min(3/_.y,v*b));return d.scaleTo=e=>{d.scale=e,d.height=_.y*e,d.body={width:g*e,height:m*e,eye:h*e},c.copy(_).multiplyScalar(e),l.scale.setScalar(e),l.updateMatrixWorld(!0)},d.scaleTo(x),d}async function j(e,n,r=!1){let i=e.keys().next().value;if(e.has(`mobs.json`)){let[{mobAvatar:r},{mobEffects:a}]=await Promise.all([t(()=>import(`./mobs-CvbvEDiq.js`),__vite__mapDeps([2,3,4,5,6,7,8]),import.meta.url),t(()=>import(`./mob-effects-DTmbOlod.js`),__vite__mapDeps([9,3,4,5,6,7,8]),import.meta.url)]),o=A(await r(e,n),i);return o.effects=a(o),o}let a=[...e.keys()],o=await rt(e),s=o?.model,c=(s??a[0]??i).split(`/`).at(-1).replace(/\.[^.]+$/,``);if(s&&/\.(glb|vrm|gltf)$/i.test(s)){let{readGltf:n}=await t(async()=>{let{readGltf:e}=await import(`./gltf-BG9STqm-.js`);return{readGltf:e}},__vite__mapDeps([10,3,4,11,12,1,13]),import.meta.url),i=A(await n(e,o,r),c,o);return i.lite=r,i}if(a.some(e=>/\.json$/i.test(e))){let{bedrockAvatar:n}=await t(async()=>{let{bedrockAvatar:e}=await import(`./bedrock-u13MqkwW.js`);return{bedrockAvatar:e}},__vite__mapDeps([14,3,8,7]),import.meta.url);return A(await n(e),c,o)}if(a.length&&a.every(e=>/\.png$/i.test(e))){let{canvas:t,slim:n}=await le(e.get(a[0]));return A(h(t,0,n),c)}throw a.some(e=>/\.ysm$/i.test(e))?RangeError(`请使用作者提供的 YSM 工程文件夹或普通 ZIP 包`):RangeError(`请选择 PNG 皮肤、GLB、VRM、模型文件夹或 ZIP 包`)}var at=new URL(`头像-DBJ1O8xD.png`,import.meta.url).href,M={uniforms:[`高中部2018`,`高中部2021`,`高中部2022`,`高中部2023`,`现款绿`,`现款蓝`,`科高旧`,`科高夏装`,`少儿部旧`,`少儿部红`,`少儿部夏装`,`新疆部2022`,`新疆部2024`,`新疆部夏装`],kits:[`红队`,`蓝队`],hairstyles:[`短碎发`,`寸头`,`斜分`,`中分`,`微卷`,`齐耳短发`,`波波头`,`高马尾`,`双马尾`,`长直发`,`半扎发`],ties:[8],defaults:[0,7],colors:[`墨黑`,`深棕`,`栗棕`,`亚麻棕`],accessories:[{name:`眼镜`,path:`M2 9h8v5a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3zM14 9h8v5a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3zM10 11h4M2 9l2-4M22 9l-2-4`}],headCount:88},{uniforms:ot,hairstyles:N,colors:P,defaults:st,accessories:ct,headCount:lt}=M,F=[...ot,...M.kits],ut=M.kits.map(e=>F.indexOf(e)),dt=F.length,en=Object.assign({"../../../../data/校服皮肤/头像.png":at,"../../../../data/校服皮肤/少儿部夏装女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB3klEQVR42u2asU7DMBCG/RIwMcBG1a0DCxISPAJP0AdjZWRgLSNSGBgQGxJ7RxALQjAYGSmVe7J95yRucO7/pV9NYjvNfXHOVmJjGO3vHdqUv++vkjY95f5jPjsJ2pWZ0hobQBvsxfnln1UCCAWvDoAfuA9EzSNAg29zgyoANHiVPcCHoQJAahgcBAAXYGmnxnhpGQcpVfdfAPCzfGjIo8dcO66O5JydALRduwSA9kL9ff/XH/dDdUJtY3CyAdBnu8QjELtLoWdd0iZVJwogFKDT0cHxpsxtOw3RM2IzO0miC9XJzR0mdpfp8eXZYlPWbkva5jiWnCUJvGtiN9wwVtpmbKkHQNU8NNb38+vblrn275/Wpvz0sk465/xFQAIAACgDQAOmXq3utkzLuYDH8iAAaPAhCAAgvKDF/BQ9AAA6mEuaXZNpNQCKzzABAACUA4gFKXX1AL5+rI3ZTX25Y9UDoHN939e3DXus6zAl9WTeM0AQpEc3jx/WObafaiOpWw2E0DYEQVkq/j4AgiAIgnY/TE12OBvy42qVLzgAAACUAeDWD3Au/vFz1wByIPT5rgAAADARAH0nSKNPsPoCqP7LDwAAAAD0Wl9QPQDJmoLU+oPqAUjWFKTWH4wN4Bc9R908H3lITgAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/少儿部夏装男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB7ElEQVR42u2asUoEMRCG8xJaWWinXHeFjSDoI/gEPpitpYXtWQprYSF2gv2Vio2IFpEcrMyOk0xiNu7l8v/wQza7yd18ZJNhE2MUbW/t2pA/by+CNplyvzE7OBTt7pnSmhpAH+zpydnKTQKQgm8OAA2cAmnmFeDB93NDUwB48E2OAAqjCQChZXAUAFqApR0KTrrP67Q+tP7XBgCd6UOzft9GesbXnvcxWEVS/qwb0iUA8HXeFyxPjHxApLzBB8ikBE8BjAXDl9jwIU7r++ek1UB7Rej1r1eATl603mlvZ//nnis7cSBS21gIPKvr67RsT8oHaJ+8zK9N7Gx+fjwXyz6njqBSq1dflupX0gIpbTO1mgfA1d11lvrx+WVgrf3ru7UhPzwtg07tf3SgAAAAjQHgAXMvFjcD8/tawFM7CwAPXoIAAJF/ZD47wggAgD9YmzRzJ9W1B1A80wQAAGgcgC/IWFcP4OPLWp9d6qvVVQ+A5/rUl9edWpe7TGneuO8NEARtvq7u36yz7zrUJubZaiBIZQiCklT8ewAEQRAETbdMbdwyNvbmanUfOAAAABoDoJ0f0Fx88/O/AaRAGGNfAQAAoHIApROp4olWLoDqd34AAAAAIOt8QfUAYs4UhM4fVA8g5kxB6PzB1AC+AetMxwTLLlGNAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/少儿部旧女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACHUlEQVR42u2aO04DMRCGfQCEQCg0UEAHgooiokKCI3ACinQcIRwFCZocIBUFggYJCgpEBYgeOoqIgkdhZKRdOZYf482OPYnnl36xWdsJ83nX9u5YiICWO2vS55+bU6/FhFK/sbXZtVqVCWzlBlAFe7B/+O8iAdiCLw6AHrgOpJhbwAy+GhuKAmAGX+QVoMMoAoBvGmwFQChAbPvmeGhZCJKvLgkA+ihvm/LMc6pdqA7kOxsBqC5tDADVP6p/1v/q876tjq2tC040APPexrgFXL1ku9chbXx1nABsASqtr27UZepYqY0rw7Wygwx0tjqxY4dw9bJ5/mhvpy6rjiFtY+wanCEDeNOBXYSmMWyL3CoegKmFlV2p+/H1Y8xBoN8j6fP88aXXUd+PAZIBMIDCAJgBm57rbI/ZLA8FnMutADCDt0EoHsDn6JqkkwF4eu+TdDIAg5ceSScD0Lvrk3QyAN2Lc5JOBmDp7IqkkwFYPLknaTAAV5BQYwcSWjk2XVHW+vqV0mW19A2dwwaA/phtrvV1D4a3wXNNewjqmXnPwGKxytHD85tUdn32tYHUnRoItmMWi8VisVgsqNDfB7Ay9dDM9mSrydVpfMHBABhAYQBC+wdCRk9/pwYQA0HVLR4Aev6fOgD0/D91AOj5f+oA0PP/1AGg5/+pA0DP/1MHgJ7/zwEgxpM+JWZ/yoTsKfDtP5j69DdkT4Fv/0FuAH+ozQKko1Y8xAAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/少儿部旧男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACK0lEQVR42u2aPU7EMBCFfQCEQAgaKKADQUWxokKCI3ACiu04wnIUJGj2AFQUCBokKCgQFSB66ChWFPwUQV4pyDvYHkfJI7PredKTHCfx7nxJ7ElsYxgtzC8XMX9dHUVtasr+xvpax2u7z6DVNoAy2N2dvaGzBOALPjsAbuAukGweARp82TdkBYAGn+Ud4MLIAkBsGGwEABcg2rHgfPtpHdcG174YAG5PH+v1y3N8x4TOp22MjCJV/qy9pREA6DgfCpYmRiEgvrwhBMhUCd4F0BSMUGJDb3G3vjzONxpwj4i7/ecRcDsvt95qZWn1d58tW1EgvnNTIdCsrqzjsj1fPuC2Sct026T25vvbm95yyFXvINToVZZ99UNxgaBt2lb2AKhmFrcK1/fPbyNmgX4OipinD86jrtx+00AVgALIDAANmHpqfmPEdD8XcNuuBYAG74OQPYD3waVowwE8vPZEGw6g/9QVbTiA7k1PtOEAOmcnog0HMHd8IdpwALOHt6LNAggFmWp0AFzmWDezNB/fRRGyTX25OjQA+Os2zfVd90+v2bq6V4jzxH1vUKlUk6+7x5fCOrQdOyfl2LGB4CurVCqVSqVSpQr+PUDV8hWauCvY+OTquH3gUAAKIDMA3PoBzvDp7/8GUAWCPTZ7APD5f+kA4PP/0gHA5/+lA4DP/0sHAJ//lw4APv8vHQB8/r8NAFWMfpuEv22mrCmIrT8Y++nvlDUFsfUHbQP4AS1jznVAU9HqAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/少儿部红女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB6ElEQVR42u2aMU7EMBBFfQiWAlGAaEB0W1AhJGjpOAHX4CYUtAjRQYmoEBI9NXegRlAEeaWsvJbtGdsZOcn8L31tNrGzmbdjO7FjDKHtxV6X8u/7XdKmUvY3jo9OgrbHjLRaA+iDvTi/WlklgFDw6gC4gbtA1DQBP/i+b1AFwA9eZQa4MFQASA2DgwCgApR2aoznHqMgpcqOAoDby4eGPH+frUeV4ZyzCECf2hIA+gt1v7uf7rgfKhOqG4OTDcBv2xJNIPYvhdo6p06qTBRAKECr/d3D9TG7bTVEZsTu7DgdXahMbt9hYv+yv//6bLk+1m9z6uY41jlzOvDSjt1Qw5i0TWupB+Dr5fWtc/359b3h3Pq+b3dOk6bO75YVAQkAAKAMAHXBD49PG6bKD20KWClIFgA/+BYQZgFg6+ByZQBAEwAAAAAAABgZgFiQXEsDuFksi8wG8PPXdTHbW19qnzQA8cds/17f9f3zB7mvNEW5ns08AwRBemTXDPzOzIo70ZE1jk8BAhU8dZ4SIQ3n1JyQARAEQVolPh8AVUp6PmByQGoXV8VXfwEAAABgUNVOk0++c6xZK7BlawE0f1psDQAZgAxQngEAAAAAMD4AOa593m8+X8B5pyD1/sHkl7857xSk3j9oDeAfaEAEhKIQ1F0AAAAASUVORK5CYII=`,"../../../../data/校服皮肤/少儿部红男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB8UlEQVR42u2asUrFMBSG8xBeB3FQXBS3OziJoKubT+Br+CYOriJuOoqTCO7OvoOz6FBJIXJ6THIS0kPa5v/hhzZNc+/5OE3SpMYI2lztdDF/v95EbQplf+Pw4Mhre81oqzYAF+zZ6UXvJgH4gm8OAA2cAmnmEeDBu76hKQA8+CYzgMJoAkBsGBwFgBSgtmPB+a7zMqkNqf3JAKA9fazXd/f46oTu520MRpGcP2tTWgMAH+dDwfKJUQiIb94QAmRygqcAxoIRmtjwFKflrp5vNJAeEXr+7xGgnRctt9rd3v+7Zo+tOBDfvakQ+KzOlUmzPd98gLbJj/m5Se3NL0/W3uOQczNIa/Ryx77yXlIg2ja11TwArqfnl476/eNz4Nz7ua+3jqOW2uf1RwcKAADQGADpD9/dPwws1R/bErBSoCYn+BoQFgFgY++8NwDgEQAAAAAAAJgYgFCQqdYGcLVaF1kE8PXTdSHbqa9Upg1A/XWbz/Wpbx/fxLLSFJW8uPUGCIKWL7tnwDszq5yFjkVBkIKX2ikR0nEJmYQMgCAIalXq6wFQobTXA2YHpHRzVX33FwAAAABGVeky+ew7yZK9Alu3FED1t8XaAJAByIDGMwAAAAAApgcgx6Xv+9XXC1K+KYh9fzD77e+Ubwpi3x/UBvALW7W0SSYfvMcAAAAASUVORK5CYII=`,"../../../../data/校服皮肤/新疆部2022女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB80lEQVR42u2aMUoFMRCG09sJWlkoNopWFlYi6BE8gScRvIfYeQDPINiJ2An2ltqJaBEZIY8YkpnZ7Ibsc/4fft57m2TfzrfZJJvEOUHra5ue89fdFWs3UvQfe7uHWVOaa63eAEKwpydnvzYJIBe8OQBx4DEQM49AGnxoG0wBSIM3WQNiGCYAcN3gJACkAFub6+O1aRIkLu8sAMStfK7LS49ROSmP5pxVAELVbgEgXGj8O/6M+/1cnlzZEpzBANJnu8UjULpLuWddU4bLUwSQC5C0tbGzSKPvpClqRmlkp2nocnmGth2udJfT4+fHB4u08F1TdohLjbOmAa9t2J3UjbW26y3zAFKtHl372E8vb38slX//8J7zyv4F6yHnbwISAADAGAAK8vH51aeBB6cXmKZLAffyJABKdwkAAAAAVKYL0eblzpHz9uVD1gAAAAAAAIMAUEAEQBqh1cCYAkCt1QA+v70vmYa+0rHWAJq/Zqdj/dg3t/fiMa52aMb+kv/NPAMEQTaU64o03VN1NzZnCKXfEARBEARBNStVk88HQCPVej5g6avsmMXVpZzgAAAAMAZAO01eWntovvjZoxfQAgg9BQAAgGEA3Poety4IAAAAAAAw+7fB2KU9CGPf97vPF2j2FHD7D5Z++Vuzp4Dbf9AbwA99Wc8ec5cDhAAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/新疆部2022男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACBElEQVR42u2aMUoFMRCG09sJWlkoNopWFlYi6BE8gScRvIfYeQDPINiJvE6wt9RORItIHkTmjTOZ5O2G3X35f/hhN7sbdz6zybwkzhna3Nj2KX8/3CTtOir8jYP9Y9HhmqutoQHEYM/PLuZuEoAUfHMAaOAUSDOfAA8+9g1NAeDBN9kCKIwmAKSGwV4AWAHWdio46Tovs+qw6h8NANrTp3r9+Ix0j/Y8r2NhFCl52dCkawDg47wWLE+MNCBS3qABciXBUwB9wdASG97EaXm8TxoNrE+Env/7BGjnRcuDdrb2/q6F4yAORHo2FwLP6mKZle1J+QCtkx/zc5fbm1+eHonHmktbUK3RKx5L5XNZgdS2G1rNA+BaP7n11LPX9wVbz398ep/y2uFV0qX19w4UAACgMQAhyOeXN88Dj+YvyK9bAQ/tTgC0/xIAAAAAZDm8QO69qTo0714/iQYAAAAAAMgGEAIKAKwMbRkYfQDoahPA14/3mkPqa5XVBlD95zbP9anv7h/NslTryMn9La/cfAMEQastaQjKGZaKh68pQNDOIQiCIAiCllmp6n0+AOqo2vMBk2+yXRdXJzfBAQAA0BiA3Glybe2h+uLnEKNALoA4UgAAADQMwFrbs9YGAQAAAAAARvtrkFrbgzD6/QOucH+BtKcgtf9g8svfOXsKUvsPhgbwC+FatrpfboDxAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/新疆部2024女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB5klEQVR42u2avU4EIRSFqbVVqy2009hZbGmiiS9gZ+eD2dqa+Awm9ta+g7XRAoORDRLuDwwsO8M5yYmzA4xzPxiYAYwRdHR4bDl/vTywNhPl/sf52Tppl2ZaqzcAH+z11e2vhwSQCn44AGHgIZBhHoE4eN83DAUgDn7IFhDCGAIANwxWASAF2NrcGK9NkyBxeXcCQNjLp4a8+JwrJ+XRXLMIgG/aLQD4Gw1/h3/DcT+VJ1WWgpMNIH62WzwCVC2lnnVNGS4PCSAVoNPJ6nST5o6darQM6s1O09Gl8uT2HYaq5fj8/eXFJs0fa8rmmOqcNR14acdupGGstU1vDQ8g1v7qzoZ+e//4Z6n8+slaznsHN6xzrt8EJAAAwGAAXJDuYnHg3vENxulSwL1cBQBVS1oALi8A/B1vu7WgBWwLAOecvJy5PooyAAAAAACASr6nlt7QSmDUAFB6X2oAn9/WUnavvtK51gCaf2bH7/qhH59fxXOlNaT1YuYZIAgaQ6mxWDM+F4/juwyB+g1BEARBEKSdr2g6HwB1qqHF1mTNxdVZTnAAAAAMBkA7TU7N7Tdf/OwxCmgBTFk9BgAAWAiA0rVBAAAAAACAWX0NTtmDwH0ldv/K1Owp4PYfzH75W7OngNt/0BvAD3ImsxsnvXCiAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/新疆部2024男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB9UlEQVR42u2asU4EIRCGqbVVqyu009hZXGmiiS9gZ+eD2dqa+Awm9ta+g7XRAsNFzNw4zMAthNvj/5NJWHaXu/mWZWYB5wwdHR57zb5eHlRzExV+4/xsKVo451qrN4Do7PXV7cqGBCA5PxwA6jgFMswrwJ2PY8NQALjzQ/YACmMIAFoYrALAcrC1ac5J53md1YbV/tYAoCO9NurHe6RrUvfzNtaiSMmfDV26BQAe51PO8sQoBUTKG1KAXInzFEAtGKnEhndxWh+vk6KB9YrQ43+vAB28aH3QyeL071woB3Eg0r25EHhWF+usbE/KB2ibvMyPXe5ofn95IZZTVtqDWkWvWJbqV7IcaW2ut4YHwLW/uPPU3t4/1sy6f/nkvWZ7BzeqlbZfHSgAAMBgAIKToSHueDT+B/l5y+HeNglA6inlAgjXAsBvuVdvQQ9oDUCzkms108YoywAAAAAAAFTFkdrK0DaBUQPApv8rN7N0n9/epyykvlZdawDNP7d5rk/t8fnVrJv6hCzbufkGCIJ2W1IMzonLxfF7DhBSxxAEQRAEQTlqPh8AdX5CO/cEay+uzm6CAwAAYDAAudPkqbn95oufPaJALoAaq8cAAAAzBzB1fRAAAAAAAGAWX4NT9iBs9ddmzp4Cbf/B7Je/c/YUaPsPegP4AbRWTodDY/w9AAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/新疆部夏装女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB7klEQVR42u2arU4EMRSFq8ECagU4NjjEShJIeAEcjlfCY7EkPAMJHo1FryYgSkrSTffmtvdOO81Mp+ckJzv0Z2bvt9Mf2hoj6OT41Kb88/aUtCmUe8bFesPa5ZnamhqAD/bm+u7fXQLggu8OQBh4CKSbJkCD931DVwBo8F2+ASGMLgCkhsFRAEgB1nZqjNfmSZBSZWcBIOzluSGPprl6UhnNPbMA+Fe7BgD/RcO/w89w3OfKcHVjcAYDoG27RhOI/UpcW9fUSZWJAuACdDpbne/y3LXTGG9GbGan6ei4MkP7DhP7lWn6w9XlLs9fa+oOcaxz1nTguR27kYax2jZTq3sAVIerexv643O7Z6n+5sXalNePX0kPuX8VkAAAAJ0BcEG6m9HAvQ+ObvdM86WAx3DOc0YBQIPnIABAxSDwBrQIINaX5AKT7hfzYgBUn2HOvQkAAABUBuACcg+KBSu5eQDfv9bG7Ka+UlrzAOhcP/Tz67uYJs3tS72YdQYIgvoRnY9r5ufZc/k5Q+CuIQgqWqQdfT0AgiAIgvJVez2g+XG7ZHO1yQUOAACAzgBI5wfC/YPcrTKu3GwBxCBwALT7CgAAAAsGUPr//uTrBaUAmt/5AQAAAAD1OQIuvXkAmjMFqfMHzQPQnClInT+YGsAfyszXzq/LcqAAAAAASUVORK5CYII=`,"../../../../data/校服皮肤/新疆部夏装男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB/ElEQVR42u2asU4EIRCGqbVVqyu082JncaWJJr6AnZ2vZG9ra+IzmNhb21pfbbTAcAlmdhwYOBZ3Of4/+ROO3WWdLyyMgDGKjg6PbcxfLw9Rm0K5d5wtV6LdNVNbUwPwwV5d3mzcJQAp+O4A0MApkG4+AR68Hxu6AsCD77IHUBhdAIhNg6MA0AKs7Vhw0nVep7WhtT8bAHSkj436/hnpntDzvI3BLJLzx7ouXQMAn+dDwfLEKAREyhtCgExO8BTAWDBCiQ3v4rTe3yfNBtonQn//+QTo4EXrnU4Wp7/XXNmJA5GeTYXAszpfp2V7Uj5A2+Rl/tukjuZ3F+diOeTcHlRr9vJlqX4jLZDaNlOrewBc+4tbS/32vh5Ye371ZG3My/uPqHPbHx0oAABAZwBckK4hHrj33sH1wPy6FvAYLnlPEQAevAQBAP4hCPSAlgCExpJtgWntaW4eQPVMc+6fAAAAQGUALiD3olCwmpsH8Pltbcgu9dXqmgfAc33qx+dXtU7L7Uu9c+sNEATtvngenpKXZ+fwLUCQyhAEFS3Sjr4eAEEQBEHbq/Z6QPPzdunmanMLHAAAAJ0B0M4P0P2Dkq2y0L2zAxCCIAHI2VcAAADYUQCl/+9Pvl5QCqD5nR8AAAAASD5HINU3DyDlTEHs/EHzAFLOFMTOH0wN4Af775kWxmX4LwAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/现款绿女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB2ElEQVR42u2av07DMBDG/QoMMHWADcQAYmBEah+BJ+DBWFmRGJjYisQMM+/QGcEQZKRUV+t8Pju+hsTfJ31qGttp7xf/ix3nEjo6PO4kf7/ei3YD5X/j/OyatU9z1hobQB/sann75yYBcME3B4AGToE00wTC4Pu+oSkAYfBN1gAKowkA0jBYBUAqQGtLY7w2LQVJyvsvANBenhvywnO+XCqP5ppFAPqqbQGg/6P0O/2k4z6Xhysbg5MNIGzbFk0gdpe4tq4pI+WJAuAC9DpZnG7T/LFXjZoRm9lpOjouT27f4WJ3OTx/d3O1TeuPNWVzHOucNR14acfuUsOYtd3Yah5AqJf1e0f98bnZcW750IvlSnTq+jSvCUgAAIDGAKT+8OPzeseaAMNguTStU8BKQaoAhMFrIdDyuQHPFkDJ3UcNAAAAAAAAAABjALEgtbYGcHBxWWQ1gK+frovZT31T56wBmD9mh3N96oent+Q5qRp6AKVVmJvvT3qdAYKgtjRkoSNrHIcgCIIgCJqrzNcDoMpT3trrAZMDMnRz1Xz3FwAAAACqqnTPYG/r/vsGkLtxAgAAAAAAAAAAAADzApDjoc/7o68XaN4pkN4/mPz2t+adAun9g7EB/ALVBtMyVIELdgAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/现款绿男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB4UlEQVR42u2aMU4DMRBFfQUKqFJAB6IAUVAiJUfgBByMlhaJgoouSNRQcwdqBMUiRzKaHcYeO/ZkSfy/9KVd79rJvHjtib3OKTrYPxxS/nq+TdpVyn/G6cmlaH/NWWtqACHYxfx65S4BSMF3B4AGToF08wjw4MPY0BUAHnyXPYDC6AJAahpsAkAL0Nqp4KTrvExrQ2v/3wCgI31q1A91pHti9Xkbo1mk5Mv6Lm0BgM/zsWB5YhQDIuUNMUCuJHgKoBWMWGLDuzgtD/dJs4H2iNDzP48AHbxoudfR7Pj3mj/24kCkurkQeFYXyrRsT8oHaJv8mJ+73NH85upCPI65tAdZzV7hWCpfSQvE2m5qdQ+A62n5OlC/vX+MXFqfezZfJK21z+9vDhQAAKAzANoXvn9cjpwTIA9WupZrDVgtUFcSfC4EWr804J0FsM6vjx4AAAAAAAAAAMYAYkHm2hrA3tl5lVUAn9/DELNPfbUyawDmf7d5rk999/CilqW6nwdQ24V3br0BgqA+VLvQAYIQBEEQBHUv8/UAqHHK23o9YOuA1G6umu/+AgAAAEBTrbtnsLF1/00DKN04AQAAAAAAAAAAAIDdAlDi2v/7k68X5LxTkHr/YOu3v3PeKUi9fzA1gB+0elMSyB9M1QAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/现款蓝女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB9klEQVR42u2av0oEMRDG8wAKNqeCFtr5r7IQbQR9AvEJfDBbH8BnEGzFTrSysRG0E9EiEiFHLiSZ2WTHvXW+Dz7udpPs3fxukuxtYgyh5cmGLfnr5rJo0yj3GbvbB0m7MiOtoQH4YE9Pzn+tEkAqeHUAwsBDIGq6QBy8HxtUAYiDV5kBIQwVAErTYC8AqAClXZrjuWUUpFLduQAQjvKpKS8+59pRdTjXrALgU1sCgP+i4XH4Gs77qTqptjk4nQHEfVuiC+R+pVRf57Qp1ckCSAXotLm+NS1z7536yIzcnR1noEvV6Tp2mNyvHJ+/ON6flvn3nLZdnBucOQN47cBuqGlM2mZoqQcQa2nt0Ia+f3qbMdX+8fnVlryyc1Y0df2wrghIAAAAZQBckHcPLzYO3HthsjfjuJwKuNUUsFqQLABx8CkI1JcHgEYY6jPg/cNWGV0AGYAMAAAA4MgF5ADkgqUsDWBx9ajKbACf39bm7G59qXPSAMT/Zsf3+qGvrm/Jc7UpyvW/ec4AQZAOpeZizvxcPY/PM4TcMQRBEARBEEfizwOgHm99JTw6IK2Lq+KrvwAAAADQq6j9A965tYfRD47UwkkJgKsLANoBiK/+IgOQAcgAAACAPwaQcm4PQuv//cGfF3D2FJT2H4x++Zuzp6C0/2BoAD+wLTECHfYJdAAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/现款蓝男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACBUlEQVR42u2aP0oFMRDGcwAFm6eCFtr5r7IQbQQ9gXgCD2brATyD8FqxE61sbATtRLSI5EFkdpxkdsmO6758H3ywm93kvfkxm2Q3cU7R8mTD5/x5c5m1K1T4jd3tA9HhmrPW0ABisKcn5zNXCUAKvjoANHAKpJpHgAcf+4aqAPDgq8wACqMKALlhsBcAWoDWzgUnXedlWhta+/8GAO3pc71+rCPdk6rP22iMIl3+bEhpCwB8nE8FyydGKSDSvCEFyHUJngLoC0ZqYsNTnJbH+6TRQHtE6PmvR4B2XrQ8aHN96+daOA7iQKS6bSHwWV0s02Z70nyAtsmP+blr25tfHO+Lxyl3zSCr0SseS+UzaYFY2w2t6gFwLa0deuq7x9eGtfoPTy8+55Wds6y19vn9vQMFAACoDEAI8vb+2fPAoxcmew3z61rApdaAlQLNAuDBSxC0Pw8AhTCqz4C3d19kPALIAGQAAABATiGgACAVrGZrAIurR0VWAXx8eZ9ymPpqZdYAzF+3+Vyf+up6qpaVpqjmufveAEHQfEsag9uMy53H7zFASJ1DEARBEAS1kfn3AKjHqa+FRwekdHHVfPUXAAAAAHqVtn8gOrX2MPpOUls4yQEI9wJA7QDMV3+RAcgAZAAAAMAfA5Cc2oNQ+r4/+PeCNnsKcvsPRr/83WZPQW7/wdAAvgHcR8BzBswZ6AAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/科高夏装女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB8ElEQVR42u2asUoEMRCG8wAWh3A2KminaGUhgiDoI/gENr6VrQ9gbSnYip1gb6mdiBaRCDlywySTzW7cy87/w8/tbZK9nW+zSS6JMYI25js25e+Hm6RNT7nfONg/Zu3STG2NDcAHe3F++WeVALjg1QEIAw+BqHkFaPC+bVAFgAavsgaEMFQASHWDgwCQAqztVB+fmyZBSuVdCQBhK891efScKyflyblmEQBftWsA8Dcafg8/w36fy8OVjcHpDIC+2zVegdhT4t71nDKpPFEAXIBOu1t7izR37DREzYiN7HIaOi5P17bDxJ4yPX91drRI88c5Zbs41jjnNOClDbuRurHaNmNLPQCq2eaJDf38+r5kqfzHp7UpP728Jd3l+lVAAgAAKAPggly/vrc0cO+1+eGSaboU8FgeBAANnoMAAJk3NNs+RQ0AgAK7mlPiyQCoPsIEAABQDsAF5ADEgpXcPICvH2tjdkNf6VzzAOhYP/Tt3aN4Thrb9/Vk5hkgCNIjOh7PGZ8Xj+VXGQJ3DEFQUXtSbT4AgiAIgspVez6gvX57wMXVJic4AAAAlAGQ9g94x9Yeqi9+/jeAGAQOQJ91BQAAgIkA6Pt/f/T5gr4Aml/5AQAAAICsfQSxPQjNA8jZU5Daf9A8gJw9Ban9B2MD+AXOob6F/Zr61AAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/科高夏装男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB/UlEQVR42u2asUoEMRCG8wAWh3A2KminaGUhgiDoI/gENr6VrQ9gbSnYip1gb6mdiBaRHERmx0kmu9m45vL/8EM2e5u7+cgmc0mMUbQ237Ixf95dRW0y5b5jb/dQtLtnSmtqAD7Ys9PzhZsEIAXfHAAaOAXSzCvAg/djQ1MAePBN9gAKowkAsWlwFABagKUdC066z+u0NrT2/w0AOtLHRn3/jPSZ0PO8jc4s0ufHui5dAgCf50PB8sQoBETKG0KATJ/gKYCxYIQSG97Fab3/nDQbaK8Ivf71CtDBi9Y7bW/s/NxzZScORHo2FQLP6nydlu1J+QBtk5f5tUkdzS9ODsRyyH17UKnZy5el+oW0QErbTK3mAXDN1o8s9ePza8fa82/v1sb88PQSdd/2RwcKAADQGAAX5OrlreWBe6/M9zvm97WAp3YWAB68BAEAEn/IbPMYPQAABtj1nBxXD6B4pgkAANA4ABeQAxAKVnP1AD6+rA3Zpb5aXfUAeK5PfX1zr9ZpuX2ul269AYKg5RfPw1Py8t45fA0QpDIEQYPGk2LrARAEQRA0XKXXA+qbt0feXK1ugQMAAKAxANr5Ae/Q3kPxzc+/BhCCIAEYY18BAACgcgC5//cnXy/IBVD9zg8AAAAAJJ0jCJ1BqB5AypmC2PmD6gGknCmInT+YGsA3r/+XJUA+JbsAAAAASUVORK5CYII=`,"../../../../data/校服皮肤/科高旧女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACFklEQVR42u2aPUoEMRTHUypYWLg2bqGdslYWogiCHsETCDYeytYDeAbBxsraO2gnokUkQpZseF+ZmbfzkfeHPzs7SWbn/SaTZJM4x2h3tu8p/zw/kHYtFX5jcXQKOqQ5bfUNIAZ7fXXz7yoBQMFXByANPAVSzSuQBx/bhqoA5MFXWQNSGFUAoLrBTgBwAWqb6uOlaRwkKu8gAKStPNTl5edCOS6P5JqNAMSqrQEg3mj6Pf1M+30oD1QWg1MMIH+3NV4B7ClB77qkDJUHBQAFGHQwP1ymheOgLmoGNrKTNHRQntK2w2FPOT9/e3myTIvHkrIlxhpnSQPetGF3XDembde3qgeQa3vvzKd+e/9YMVf+88t7yhs7C9Il11cBaQAMQGUAQpDu/tXngUdvzY5XnKdTwUZxUDTcCYA8eAiCARAACNfPPWkA7u5cvQZszi9Arx1A/GHoKVM1AAsAC2jwAErbgMkBsBpA1ABpsJOtAYMGEAIKN4sFy5m6+S4ANLUYwPev95jD0Jc7pw1A/W92PtZP/fj0wp6jxvVR3Pif8mTmGUwmUx2CuiJJ99S4GxsyBOy7yWQymUwmU+nASmU+wNRS2vMBowPS5eLqKCc4DIABqAwAt38gGlt7UF/9XTcADAIEIOQ1ALUDKFkOS5fFDIABMAAGwAAMFQBkbA9C2//7vc8XSPYUUPsPRr/8LdlTQO0/6BvAH8q0Xpe+gVHSAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/科高旧男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACJUlEQVR42u2aO07EMBCGXYJEQcHSsAV0oKWiQCAkJDgCJ0Ci4VC0HIAzrERDRc0doEMICiOvZDQZ5mEr8ebh+aVfSpzEyXzr2LOxnVO0O9v3kr+XD6JdS4V7LI5OSYdjrrT6BhCDvb66WblKAFTw1QGAgUMg1bwCOPjYN1QFAAdfZQuAMKoAIA2DnQDQAixtKTjqOC7T6tDqHwwA2NNLvX68hjqHux7X0RhFch42NOkSAPA4zwWLEyMOCJU3cIBcTvAQQFcwuMQGN3FYHs+jRgPtFYH7/14B2HnB8qCD+eHfsbAdhIFQ16ZCwFldLNOyPSofgHXibbzvUnvz28sTcptzbgsqNXrFbap8JS2Q0nZ9q3oAWNt7Zx769e29Ye36j0/vJW/sLETn1t85UANgACoDEIJ09y8eBx69NTtuGB+Xgo3SoJR0KwA4eAqCAUgAEOrHnjQAd3e+lhawOb8gvVYA8abUryy1AO7hpWAGDSC3D5gcAGsBQgtIDXayLWDQAEJA4WG5YDVLD98FgLZWAXz9eM85pL5aWWkAxf9u41wf+vHpWS2T8vooLf+XPLnvDSaTadqihqCUYSl7+BoDBG7fZDKZTCaTKTexKvI9wNRSpb8HjA5I15Oro/vAYQAMQGUAtPUD0dzcQ/HZ33UD4CBQAMK5BqB2ALnTYXhqzAAYAANgAAzA0ABQ5tYg9Ll2oBOAKWsKpPUHo5/+TllTIK0/6BvALwoBQdNsr74PAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/红队女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB3klEQVR42u2aPU4DMRCFfQQKiISElNCBoKKgjARH4AQcLC0SLVcAiZ6ahhOkRlA4GiRHjjX2eHdtdr3znvSUjX82mS9e27FtjKDFycqm/PO2SdoMFH3G1eUta8oztTU2ABfs/d3Dn1UC4IJXB8AP3Aei5hEIg3d9gyoAYfAqW4APQwWA1DBYBIAUYG2nxvjcPAlSquwkAPi9PDfkhWlUTyqTc89eAFzTrgHAfVH/vf/qj/tcGa5uDE5nAOGzXeMRiP1K3LOeUydVJgqAC5B0fnaxz6NrUomWEZvZ5XR0XJmufYeJ/cph+uP6Zp/nrnPqdnGsc87pwPt27EYaxmrbjC31AEK9LpbW98fn9sBS/a/VtU35+XiZdJf7VwEJAACgDAAFSQoDd94cnR44zJcCHstFAITBcxAAAACUA5iqZtMCqs8wAQAAlAOggEixYCU3D+D719qYaeorpTUPIJzr+356eRfTpLn9UM9mnQGCID3qMz/vPZefMgTuGoKgIv1JsfUACIIgCOqv2usBzQEpubna5AIHAACAMgDS+QF/D5FLr775+d8AYhA4AEP2FQAAAGYCYOj//dHXC4YCaH7nBwAAAACyzhHEziA0DyDnTEHq/EHzAHLOFKTOH4wNYAcRngXwvohKQgAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/红队男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB6ElEQVR42u2asUoEMRCG8wgWeiAId3aKVhaWgj6CT+CDXSvY+goK9tY2PoG1aLGSg8jsOMlsbhN3c/P/8EM2u8ndfGSTYRPnFC0OVl3KX8/rpN1I+d84O70U7e+52poaQAj25vp2Y5MApODNAaCBUyBmXgEefJgbTAHgwZscARSGCQCpZbAIAC3A2k4FJ93ndVofWv+zAUBn+tSsH9pIz8Ta8z56q0jOn/VDugYAvs7HguWJUQyIlDfEALmc4CmAUjBiiQ0f4rQ+PCetBtorQq//vAJ08qL1XsdHJ7/3fNmLA5HaDoXAs7pQp2V7Uj5A++Rlfu2GzuZ3VxdiOebcEVRr9QplqX4jLZDadlPLPACup8Wyo359++hZa/++Ou9SfthfJp3bf3GgAAAAxgD4IL144MHrvcOe+X0t4Kk9CgAPXoIAAABgHMDc1fwIqJ5pAgAAGAfgA/KKBau5eQCf310Xs099tbrmAfBcn/r+8UWt03L7sd657w0QBO2+tsnLs3P4FiBIZQiCiswnxb4HQBAEQdD2qv09oDkgpTdXm/vAAQAAYAyAdn6A7iFK9dU3P/8bQAyCBKDEvgIAAEDjAGZ/fqA2gOZ3fgAAAABg0DmC2BmE5gEMOVOQOn/QPIAhZwpS5w+mBvADf1nJ6ZEVMf4AAAAASUVORK5CYII=`,"../../../../data/校服皮肤/蓝队女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB4klEQVR42u2aPU4DMRCFfQMkBDSkgA5ER0GJFGipqCg5AEeioKFF4gxIVGmouQOiRFAYDZIjxxp7vLs2u955T3rKxj+bzBev7dg2RtDe7oFN+fvlPmkzUPQZJ8dnrCnP1NbYAFywF8vrP6sEwAWvDoAfuA9EzSMQBu/6BlUAwuBVtgAfhgoAqWGwCAApwNpOjfG5eRKkVNlJAPB7eW7IC9OonlQm5569ALimXQOA+6L+e//VH/e5MlzdGJzOAMJnu8YjEPuVuGc9p06qTBQAFyDpcHG0zqNrUomWEZvZ5XR0XJmufYeJ/cph+u356TrPXefU7eJY55zTgfft2I00jNW2GVvqAYTauVlZ32/vHxuW6u/ffdqUt6+eku5y/yogAQAAlAGgIElh4M5blw8bDvOlgMdyEQBh8BwEAAAA5QCmqtm0gOozTAAAAOUAKCBSLFjJzQP4+rE2Zpr6SmnNAwjn+r4fn1/FNGluP9SzWWeAIEiP+szPe8/lpwyBu4YgqEh/Umw9AIIgCIL6q/Z6QHNASm6uNrnAAQAAoAyAdH7A30Pk0qtvfv43gBgEDsCQfQUAAICZABj6f3/09YKhAJrf+QEAAACArHMEsTMIzQPIOVOQOn/QPICcMwWp8wdjA/gFh9nWnOnWUqQAAAAASUVORK5CYII=`,"../../../../data/校服皮肤/蓝队男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB60lEQVR42u2aMUoFMRCGcwNB1EYL7RQ7C0tBba2sLD2AR7KwsRU8g2BlY+0dxFK0WMmDyOw4yWTfJu7mzf/DD9nsJu/NRzYZNnFO0dbmbpfy19Nt0m6k/G8cHhyL9vdcbU0NIAR7dnq5sEkAUvDmANDAKRAzrwAPPswNpgDw4E2OAArDBIDUMlgEgBZgbaeCk+7zOq0Prf/ZAKAzfWrWD22kZ2LteR+9VWTIn/VDugYAvs7HguWJUQyIlDfEALkhwVMApWDEEhs+xGl9eE5aDbRXhF7/eQXo5EXrvfZ29n/v+bIXByK1zYXAs7pQp2V7Uj5A++Rlfu1yZ/PrkyOxHPPQEVRr9QplqX4hLZDadlPLPACujauXjvr17b1nrf32zUeX8vrFQ9JD+y8OFAAAwBgAH6QXDzx47fyuZ35fC3hqjwLAg5cgAAAAGAcwdzU/AqpnmgAAAMYB+IC8YsFqbh7A53fXxexTX62ueQA816e+f3xW67TcfqxX7nsDBEGrr2Xy8sE5fAsQpDIEQUXmk2LfAyAIgiBoedX+HtAckNKbq8194AAAADAGQDs/QPcQpfrqm5//DSAGQQJQYl8BAACgcQCzPz9QG0DzOz8AAAAAkHWOIHYGoXkAOWcKUucPmgeQc6Ygdf5gagA//5GhrAL2t88AAAAASUVORK5CYII=`,"../../../../data/校服皮肤/高中部2018女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB6ElEQVR42u2avUoEMRSF8wAWi7A2bqGFoGglIlaCPoKllS/im9j6AD6CCLZiJ9hbqpWIFpEIs2RDcu9NZsL83HPgsDP5mZ37zUySycQYRhvzLUv55+GGtGkp9x/7e8dRuzxTW30DaII9P7v4t0oAseDVAfAD94GoeQTC4Ju2QRWAMHiVd4APQwUAqhvsBAAXYG1Tfbw0j4NElR0EAL+Vj3V5YZqrx5WRHLMIQHNr1wDQnKi/7//6/X6sTKxuCk42gPDZrvEIpK5S7FmX1KHKJAHEAnTaXuwu89y2Uxd3RmpkJ2noYmVy2w6Tusph+tXp4TKv2ZbUzXGqcZY04KUNu+G6sdo2fUs9gFCzzRPr+/n1fcVc/aPrT0v56eWNdM7xq4AEAABQBiAMOPTa/GDFYT4XcBf++LLZdToBEAYfg+BOLmV3Ral8iScDYLa+0A1A/R0AAAAAAAAwSACpIKWuDWDn8r7IYgDfv9am7Ia+XFptANVfs8Oxvu/bu0c2jRvbt/Vk5hkgCNKhWF8s6Z+L+/EhQ0jtQxAEQRAESVR9PgBqqdrzAaMD0uXH1VFOcAAAACgDwK0f4Fy6PmCwAHIguLIAAAAAAAAAAAAAMC0AOW77vt/7fIFkTQG1/mD0n78lawqo9Qd9A/gDcBiwXjxHd8EAAAAASUVORK5CYII=`,"../../../../data/校服皮肤/高中部2018男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAB9klEQVR42u2av0oEMRDG8wAWh3A2XqGFoGglIlaCPoKllS/im9j6AD6CCLZiJ9hbqpWIFpEcrMyOk0xiNuyffB98sJts4s3PbDKXizGK1uYbNuSvu6ugTabc39jdORTt6kxp9Q2gCfb05GzpKgFIwVcHgAZOgVTzCvDgm7mhKgA8+CpHAIVRBYDQMtgJAC3A0g4FJ9XzMq0Prf/BAKAzfWjWb9pIz/ja8z5aq0jKh3VDugQAvs77guWJkQ+IlDf4AJmU4CmArmD4Ehs+xGl585y0GmivCL3/8wrQyYuWO20utn/r3LUTByK1jYXAs7qmTMv2pHyA9smv+b2Jnc0vjvfFa59TR1Cp1au5lsqX0gIpbdO3qgfANVs/stSPz68ta+0PLt9tyA9PL0Gn9t85UAAAgMoA8IC5V+Z7LfN6LeAu/PZh/902CwAPXoLgPpzP7j8aqo/xZADMVhd1A6h+BAAAAAAAAAwSgC/IWJcGsHV+m2UVwOe3tT671FcrKw2g+NdtnutTX9/cq2Vabp/rye03QBA0bUlrcMy6nLx+jwGC7x6CIAiCIChGxfcDoEyV3g8YHZCuf1wd3QYHAABAZQC08wOac88IDA5ACgT3LAAAAAAAAAAAAABMC0CKc7/v975fEHOmIHT+YPQ/f8ecKQidP+gbwA81bWMWRO1q7wAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/高中部2021女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACBUlEQVR42u2aP07DMBTGfYAOFVJZ6AALAsHEAExIsLBzAm7BGTgCEgMLB+AMSEhMiA2JjYGREVVlCHqVXLnm2c9u8kgTf5/0Kan/pH2/xn/i2BhB66PNKubp423UpqboO/Z2D1lTntFW2wBssGenFzMXCYALvjgAbuAukGKagB+87RuKAuAHX+Qd4MIoAkBsGGwEgBSgtmNjfGqeBClWdiUAuL08N+T5aVRPKpNyzaUA2FtbA4D9oe5n9+iO+1wZrm4ITjYAv21rNIHQv8S19ZQ6sTJBAFyApK3xzjyPzklN3BmhmV1KR8eVye07TOhf9tMvTw7mefY8pW6OQ51zSge+bMdupGFM26ZtFQ/A13DjuHL9+v61YKn+6Oiuivnl7TPqnOurgAQAACgMgB+w78Fof8F+fixYKwmKhhsB4AfPQZAAtBH8SgIYro37CeB7Mp35/PpjbhJ3dG3rSe4MgJvnvyZx6eTeAeBMSg0UAAAAANoBEAoy1doABttXSzkZwOSnqkKmqa+Upg1A/THbn+u7vn94EtNi83qSNPeX3Jt1BgiCyhH3GEzKWUjpBQTuHIIgCIIgKHm9Qns9AKop7fWAzgFp8uVqJxc4AAAACgMg7R+QrL7u/98AciBQWQAAAAAAAAAAAADoF4As13zeb329IGVPQWz/Qedff6fsKYjtP2gbwC92kytHjDy0rwAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/高中部2021男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACEklEQVR42u2aMU7DMBSGfYAOFVJZ6AALAsHEAExIsLBzAm7BGTgCEgMLB+gZkJCYEBsSGwMjI6rKEPQquXJfn/1sJSZN/P/Sr7pO7PZ9SuwXx8Yo2hxtVyHPnu6DNjVFv3GwfyyajpncahuADfbi/GruIgFIwRcHwA3cBVLMLcCDt2NDUQB48EVeAS6MIgCEpsFGAGgB5nYoOOk4r9P60PpfGwDuSB8a9W0b6Rxfe97H0iyS8mfpks4BgM/zvmB5YuQDIuUNPkAmJXgXQFMwfIkNv8TdenueNBtot4j7feUWcAcvt560M95bHKMyiQOR2sZC4FmdrdOyPSkfcPvkZf7dxI7m12dHYtnn1Cso1+xly1L9XFoguW3aVvEAuIZbp5Xrt4/vJWvtRycPVciv719Bp/bfOFAAAIDCAPCAuQejwyXz46FgrTQoOV0LAA9egqABaDP4tQIw3Bj3E8DPdDb35e3nwiTp07Vtp7kzAO5eVk2S6sm9AyCZFBsoAAAAALQDwBdkrHMDGOze1LIKYPpbVT5T6qvV5QaQ/XGb5/quHyfPal0orydpub/m3q03QBDUf0mPwaSUhY5eQJDKEARBEARBscq+HgDVVO71gM4BafrlaucWOAAAAAoDoO0f0Jx93f+/AaRAoHMBAAAAAAAAAAAAoF8Aklzzeb/19YKYPQWh/Qedf/0ds6cgtP+gbQB/7zq6HJr0wcQAAAAASUVORK5CYII=`,"../../../../data/校服皮肤/高中部2022女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACH0lEQVR42u2av0oEMRDG8wAWh3A2XqGdopWFWAn6CFrZiU/hg1ja+gA+g3Ct2An2ltqJaBHJQpbZMZmZ7G7YP5kPPu5uk9zd/LI7yW5iDKOt5Y6l/PN0T9p0lPuNg/3joF2Zya2hAfhgz88uKhcJIBR8cQBg4BBIMZcADt7nhqIA4OCLPAMgjCIAUMNgLwC4AHObGuOlZRwkqu4oAMAsHxry8DHXjqsj+c5WAPypnQOA/6PwM3yF436oTqhtDE4yAHxt57gEYr0UutYlbag6UQChAJ12V3t1mXvv1MeZEZvZSRJdqE5q7jCxXsbHr0+P6jL/XtI2xbHkLEngbRO74Yax3DZDq3gAWIvtEwv98vbRMNf+88tays+v76TZP3h3ay+vbqrvygJyCgA8hKIBOCuAPgDggLE3locN43Iu4K6GAWPjuj43VOV9AMDBhyBwvd0VgAtKEvy/+mMDsNhc9QZBVH8uZwAMyp/i1KVRl88NgDQ3FAGASoweggJQAJoDZIoFKXVuANzMsfWM0uv719qY3dSXO5YbQPbbbDzXh354XLPH2vaQ1LN5zqBSqQoRHJepY1S7lNvZUUOIfVapVCqVSqUSKPvzANVAPTTbnuxzcXWSDzgUgAIoDAC3f4Bz63WBsQJIgcCtKyiAEgCk7P5oLIspgBkDoCCM7vmiAlAAmgM67S/oepc4+F2mZE8Btf9g8svfkj0F1P6DoQH8AS8VofcUsG3OAAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/高中部2022男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACKUlEQVR42u2av0oEMRDG8wAWh3A2XqGdopWFWAn6CFrZiU/hg1ja+gA+g2ArdoK9pXYiWkRykGN2nMwkZsPuJvPBB7vZTe7mt5s/m8QYQRvzLcv5++GWtcmU+4293UPS7popraEB+GBPT86WbhIAFXxzAGDgEEgzVQAH79uGpgDg4Jt8AyCMJgBw3WAvAKQAS5sLjrqO06QypPJHAwC29Fyr7/NQ94Ty4zI6vUjKn3WvdAkAuJ8PBYsHRiEg1LghBMikBA8B9AUjNLDBrzhM9/dRvYFUReD5nyoAGy+Y7rS92Fldc8dOGAiVNxYCHtX5NGm0R40HYJn4GJ+b2Nb88viAPA459Q0q1Xv5Yyp9KSmQ0jZDq3kAWLPNIwv9/PresZT/49Nazk8vb6zFP3hzbc8vrlbl9Q50CgAghGYBeCuAXAA4YOy1+X7H+LoUcK5xwNhUHl89lvfkAMDBUxCkp50LwAUTGziZbywAZuuL3iAk5Zv6GwCDgd0fVz0699QCIKV9aAJAbOOoABSAtgG8QkHGujQAaeSYPbL8+rE2ZDf0ldJKAyj+uY3H+tB3949iWu4TklzdfINKpapcsE/m0oSJjjoghM5VKpVKpVKpIlR8PkA18BOq7gn2vbg6uQkOBaAAGgMg7R+QnL02MDYAKRCkdQUF0AKA/+z+6CyNKYAKAcRAGM08owJQANoGZO0vKP01WfxrM2ZPAbf/YPLL3zF7Crj9B0MD+AXw0pET/TufIQAAAABJRU5ErkJggg==`,"../../../../data/校服皮肤/高中部2023女.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACLklEQVR42u2av0oEMRDGU1lZHMrZeIV2itpYHFaCPoJWduK7+Ba2Yu0zCLZiJ9hbaieiRWQOsswNyczsn7B7m/ngw7tNsuf8sjvZTeKcoK3pjuf8+3TH2rUU/MbB/jxqKHO51TeAEOz52cXCRQKIBV8cABw4BlLMLUCDD7mhKAA0+CKvAAyjCADcMNgJACnA3ObGeG2ZBImrOwgAOMvHhjx6DNpJdTTnbAQgXNo5AIR/FH/Hf/G4H6sTa5uCUxsAvbdz3AKpXord65o2XJ0kgFiAoN3ZXlUGn0FdXBmpJztNoovVqZs7XKqX6fHr0+OqLHzWtK3jVHLWJPCmid1Jw1huu75VPACqyfaJx359/1yy1P7r23vOL28frKXzP6zN/eXVzeJcWUCuAoAAoWgAYAPQBQAI8nbzyNPAg9enh0um5VLAbY0DpqZ1Q26Ask4A0OBjEKTebgsAgtIET+sPDsBkY9YZBE390VwBOKhwiXO3RigfHQBtbigCAJcYAwQDYAAsB+gEAQGAVLCScwOQnhybPlFW+vnzPmV49JWO5QaQ/TWbPutj3z8+i8ea9pDWo5lnMJlMZQiPydwxrl2t19khQ0h9N5lMJpPJZNIo+3yAqaceGm1Pdrm4upITHAbAABQGQNo/EJxae2g6WzxYACkIMQDSuoIBKAFAnd0feFnMAIwZAAdhcPOLBsAAWA5Q7SNI7UFo+5bY+1umZk8Bt/9g5Ze/NXsKuP0HfQP4B1Y5le/k0mo7AAAAAElFTkSuQmCC`,"../../../../data/校服皮肤/高中部2023男.png":`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAACXBIWXMAAAPoAAAD6AG1e1JrAAACOUlEQVR42u2asUoEMRCGU1lZHMrZeIV2itpYHFaCPoJWduK7+Ba2Yu0zCLZiJ9hbaieiRSQHOWbHyUzWbNjdZH74YTfZ5G6+zSbZbIwRtDHdspy/H25Ym0S539jbnZN2eSa3+gbggz09OVu4SgBU8NUBgIFDINU8Ajh43zdUBQAHX2ULgDCqAMANg50AkALMbS44Kh+nSXVI9Q8GAOzpuV7fl6GuCZXHdTRGkTZ/1jXpHADwOB8KFk+MQkCoeUMIkGkTPATQFYzQxAY3cZjur6NGA+kRged/HgHYecF0p+3ZzjLPHTthIFTZWAh4VufTpNkeNR+AdeJjfG5ie/PL40PyOOS2LSjX6OWPqfSFpEBy2/St6gFgTTaPLPTz63vDUvmPT2s5P728sZbqv1uZ2/OLq2V9nQMdAwAIoVoA3gogFYAL8nr9wOLAvVen+w3jfCngVOOAsaky/vFw+UkAcPAUBOlupwJwwcQGTpUbDIDJ2qwzCG3Kjb4FwGDg8Mc9HvCaYgC06R+qABDbOSoABaB9AC8XkAMQClZybgDSzDF1Zmm+fqwN2U19pbTcALK/buO5PvTt/aOYlnqHJBe33qBSqcoWHI+5NGmhowgIoXOVSqVSqVSqGGVfD1D1fIeKu4Ndf1wd3QKHAlAAlQGQ9g94h749pK4aDw5ACAIFQPquoABqAPCf3R/w05gCKBFADITBrDMqAAWgfUDUPoLQHoTcb5PZ3zZj9hRw+w9G//k7Zk8Bt/+gbwC/6SGEkMMUOAwAAAAASUVORK5CYII=`});function tn(e){let t=new Image;return t.src=en[`../../../../data/校服皮肤/`+e+`.png`],t}var I=tn(`头像`),nn=[`男`,`女`].map(e=>F.map(t=>tn(t+e))),rn=Promise.all([I,...nn.flat()].map(e=>e.decode())),an=N.length*P.length;function on(e){return e%an*32}function sn(e){let t=Math.floor(e/N.length);return{style:e%N.length,color:t%P.length,accessories:Math.floor(t/P.length)}}function cn({style:e,color:t,accessories:n}){return e+N.length*(t+n*P.length)}function ln(e,t,n,r,i=0){let a=on(t);e.drawImage(I,8,a+8,8,8,n,r,8,8),e.drawImage(I,40,a+8,8,8,n,r,8,8),e.drawImage(I,20,a+20,8,6,n,r+8,8,6);for(let t of[-1,8])e.drawImage(I,2,a+2,1,6,n+t,r+2,1,6);let o=a+20+i*8;e.drawImage(I,6-i,o,2,4,n-2,r+8,2,4),e.drawImage(I,44,o,2,4,n+8,r+8,2,4)}function un(e,t){ln(e.getContext(`2d`),t,4,2)}function dn(e,{fit:t,uniform:n,head:r}){let i=e.getContext(`2d`),a=nn[t][n],o=t?3:4;for(let[e,t,n,r]of[[4,8,20,20],[4,8,20,36],[4-o,o,44,20],[4-o,o,44,36],[12,o,36,52],[12,o,52,52]])i.drawImage(a,n,r,t,6,e,10,t,6);ln(i,r,4,2,t)}function er({fit:e,uniform:t,head:n}){let r=document.createElement(`canvas`);r.width=r.height=64;let i=r.getContext(`2d`);i.drawImage(nn[e][t],0,16,64,48,0,16,64,48);let a=on(n);i.drawImage(I,0,a,64,16,0,0,64,16),i.drawImage(I,16,a+16,24,16,16,32,24,16);let o=a+16+e*8;i.drawImage(I,0,o,16,8,40,32,16,8),i.drawImage(I,40,o,16,8,48,48,16,8);let s=sn(n);return A(h(r,e,!!e,{glasses:!!(s.accessories&1),ties:M.ties.includes(s.style)}),F[t])}var L=e=>new n().setFromMatrixPosition(e.matrixWorld),R=e=>e.getWorldQuaternion(new o);function tr(e,t,r,i,a,s){let c=L(e),l=L(t).sub(c),u=L(r).sub(c),d=u.clone().sub(l),f=l.length(),p=d.length();u.normalize();let m=l.clone().addScaledVector(u,-l.dot(u));if(s!==void 0){let e=new n(Math.sin(s),Math.cos(s),0);m.dot(e)<.025&&m.addScaledVector(e,.025-m.dot(e))}u.subVectors(i,c);let h=Math.max(Math.abs(f-p)+1e-4,Math.min(u.length(),f+p-1e-4));u.normalize(),m.addScaledVector(u,-m.dot(u)).normalize();let g=(f*f-p*p+h*h)/(2*h),_=m.multiplyScalar(Math.sqrt(Math.max(0,f*f-g*g))).addScaledVector(u,g),v=new o().setFromUnitVectors(l.normalize(),_.clone().normalize()).multiply(R(e)),y=new o().setFromUnitVectors(d.normalize(),u.multiplyScalar(h).sub(_).normalize()).multiply(R(t));e.quaternion.copy(R(e.parent).invert().multiply(v)),t.quaternion.copy(v.invert().multiply(y)),r.quaternion.copy(y.invert().multiply(a))}function nr(e,{thigh:t,twists:r},i){let a=new Map,o=new n;return e.traverseVisible(e=>{if(!e.isSkinnedMesh)return;let n=e.skeleton.bones.map(e=>e===t||r.includes(e));if(!n.includes(!0))return;let{skinIndex:s,skinWeight:c}=e.geometry.attributes;for(let t=0;t<c.count;t++){let r=0;for(let e=0;e<4;e++)n[s.getComponent(t,e)]&&(r+=c.getComponent(t,e));if(r<=.5)continue;e.getVertexPosition(t,o).applyMatrix4(e.matrixWorld);let l=o.toArray().map(e=>Math.round(e/i)).join(`/`);a.has(l)||a.set(l,{mesh:e,i:t})}}),[...a.values()]}function rr(e,t,{upper:r,forearm:i,hand:a,knuckles:s}){let{thigh:c,calf:u}=t,d=L(s[0]).distanceTo(L(s.at(-1)))/(s.length-1),f=[];for(let e of s)e.traverse(e=>f.push(e));let p=f.map(L),m=L(a),h=L(s[1]);p.push(m.clone().lerp(h,.5));let g=1/0,_=new n;for(let{mesh:n,i:r}of nr(e,t,d)){n.getVertexPosition(r,_).applyMatrix4(n.matrixWorld);for(let e of p)g=Math.min(g,e.distanceToSquared(_));if(g<=d*d)break}return{thigh:c,calf:u,hand:a,forearm:i,upper:r,contact:1-l(d,2*d,Math.sqrt(g)),reach:ar(m,c,u)+d,palmLength:m.distanceTo(h),before:new o}}var ir=new a;function ar(e,t,r){return ir.set(L(t),L(r)),ir.closestPointToPoint(e,!0,new n).distanceTo(e)}var or=class{constructor({scene:e,legs:t,arms:n}){this.arms=t.map((t,r)=>rr(e,t,n[r])),this.original=new Map(this.arms.flatMap(({upper:e,forearm:t,hand:n})=>[e,t,n]).map(e=>[e,new o]))}restore(){if(this.active){for(let[e,t]of this.original)e.quaternion.copy(t);this.active=!1}}capture(e){this.active=!0;for(let[e,t]of this.original)t.copy(e.quaternion);for(let t of this.arms){let{thigh:n,calf:r,hand:i,contact:a,reach:o,palmLength:s}=t;t.before.copy(R(n));let c=ar(L(i),n,r);t.weight=e*a*(1-l(o,o+2*s,c))}}follow(){if(this.active)for(let{hand:e,forearm:t,upper:n,thigh:r,before:i,weight:a}of this.arms){let s=R(r).multiply(i.invert()),c=new o().slerp(s,a);if(c.w>1-1e-7)continue;let l=L(r);tr(n,t,e,L(e).sub(l).applyQuaternion(c).add(l),c.multiply(R(e))),n.updateMatrixWorld()}}},sr=1,z=.014,B=()=>({at:new n,up:new n(0,0,1),hit:void 0});function cr(e,{foot:t,toe:r}){let i=new Map,a=L(t).distanceTo(L(r))/4,o=new n;return e.traverseVisible(e=>{if(!e.isSkinnedMesh)return;let s=e.skeleton.bones.map(e=>e===t||e===r);if(!s.includes(!0))return;let{skinIndex:c,skinWeight:l}=e.geometry.attributes;for(let t=0;t<l.count;t++){let r=0;for(let e=0;e<4;e++)s[c.getComponent(t,e)]&&(r+=l.getComponent(t,e));if(r<=.5)continue;e.getVertexPosition(t,o).applyMatrix4(e.matrixWorld);let u=Math.floor(o.x/a)+`/`+Math.floor(o.z/a);(!i.has(u)||i.get(u).y>o.y)&&i.set(u,{mesh:e,i:t,y:o.y,sample:new n,...B()})}}),[...i.values()]}function lr(e,t,n,r){if(!e.sole.length)return 0;let i=1/0,a=1/0,o=1/0;for(let{mesh:n,i:s,sample:c}of e.sole){n.getVertexPosition(s,t).applyMatrix4(n.matrixWorld),c.copy(t),i=Math.min(i,t.z);let l=t.dot(r);t.z+l<a&&(e.heel.copy(t),a=t.z+l),t.z-l<o&&(e.fore.copy(t),o=t.z-l)}return i-n}function ur({thigh:e,calf:t,foot:n,shift:r,axis:i,pitch:a},s,c){let l=R(n);a&&l.premultiply(new o().setFromAxisAngle(i,a));let u=L(n).add(r);u.z+=s,tr(e,t,n,u,l,c)}var dr=class{constructor({base:e,legs:t,scene:r,grounding:i={}},a){this.profile={pelvisSpeed:3,pelvisDamper:0,maxStep:.55,maxFeetOffset:.35,footRotationSpeed:7,maxFootRotationAngleFore:30,maxFootRotationAngleBack:20,...i},this.axis=new n,this.previous=new n,this.ahead=new n,this.spot=new n,this.body=a,this.base=e,this.legs=t.map(e=>({...e,sole:cr(r,e),probes:[B(),B(),B()],shift:new n,point:new n,heel:new n,fore:new n,axis:new n,normal:new n(0,0,1),pitch:0,lift:0})),this.original=new Map(this.legs.flatMap(({thigh:e,calf:t,foot:n})=>[e,t,n]).map(e=>[e.quaternion,new o])),this.original.set(this.base.position,new n)}restore(){if(this.applied){for(let[e,t]of this.original)e.copy(t);this.applied=!1}}floor(e,t){let{maxStep:n}=this.profile;return this.body.floor(e,this.seated?.25:n,n,t)}probe(e,{x:t,y:n},r){let i=this.spot.set(t,n,this.level);return(e.hit===void 0||e.at.distanceTo(i)>.005)&&(e.at.copy(i),e.hit=this.floor(i,e.up)),r?.copy(e.up),e.hit}readFoot(e,t,n,r,i){let{maxFeetOffset:a,footRotationSpeed:o,maxFootRotationAngleBack:s,maxFootRotationAngleFore:c}=this.profile,{point:u,heel:d,fore:f,axis:p}=e,{z:m}=t.position,{level:h}=this,g=t.support??1,_=L(e.foot),v=L(e.toe),y=v.clone().sub(_).setZ(0).normalize();if(e.clearance=lr(e,u,m,y),e.weight=1-l(.02,.11,e.clearance),this.seated&&!g){e.offset=e.pitch=0;return}let[b,x,S]=e.probes,C=this.probe(b,u.lerpVectors(_,v,.65),e.normal);if(C===void 0||t.air){e.offset=e.pitch=0,e.clearance=C===void 0||!e.sole.length?0:e.clearance+m-C;return}let w=Math.abs(C-h)<z?h:C,T=0;if(e.sole.length&&g>0){p.set(y.y,-y.x,0);let t=e.clearance+m,r=this.probe(x,d)??C,i=this.probe(S,f)??C,o=Math.atan2(-e.normal.dot(y),e.normal.z),l=o<0?s:c,u=Math.abs(C-(i+r)*.5)<.04&&Math.abs(o)<=l*Math.PI/180;if(u&&(T=o*e.weight*g),n||!u||Math.abs(i-r)>z||Math.abs(C-h)>z)for(let n of e.sole){let e=n.sample.z-t;if(e>a)continue;let r=this.probe(n,n.sample);r!==void 0&&r-C<=a&&(w=Math.max(w,r-e))}}e.pitch+=(T-e.pitch)*(i?1:1-Math.exp(-r*o)),Math.abs(e.pitch)<.001&&(e.pitch=0),e.offset=(w-h)*(this.seated?g:1)}staircase(e,t){let{position:n}=e,{maxStep:r,footRadius:i,maxFeetOffset:a}=this.profile,o=this.axis.subVectors(n,this.previous).setZ(0);if(this.previous.copy(n),e.grade=0,!e.speed||e.air||!o.lengthSq())return;o.normalize();let s=this.ahead,c=e=>this.floor(s.copy(n).addScaledVector(o,e).setZ(t)),l=c(r),u=c(-r),d=Number(l!==void 0)+Number(u!==void 0),f=(l??t)-(u??t);if(Math.abs(f)<=z||(e.grade=Math.atan2(f,d*r),!i))return;f<0&&o.negate();let p=[],m=Math.ceil((r+this.profile.maxLegLength)/i),h;for(let e=-m;e<=m;e++){let t=e*i,r=c(t);if(r===void 0)continue;if(h&&r-h.h>z&&r-h.h<=a){s.copy(n).addScaledVector(o,h.d).z=r-z;let e=this.body.surface(s,o,t-h.d);e&&Math.abs(e.normal.z)<.01&&p.push({x:s.subVectors(e.point,n).dot(o),z:r,low:h.h})}let l=p.at(-1);l&&r>l.z&&r-l.z<=z&&(l.z=r),h={d:t,h:r}}if(p.length<2)return;let g=Math.min(...p.slice(1).map((e,t)=>e.x-p[t].x)),_=(e,t=g)=>{let n=p.findIndex(t=>t.x>e);if(n===-1)return p.at(-1).z;let r=p[n];return Math.max(r.low,r.z-(r.x-e)*(r.z-r.low)/t)};return e.grade=Math.sign(f)*Math.atan2(_(r)-_(-r),2*r),{center:_(-i),under:(e,t)=>_((e.x-n.x)*o.x+(e.y-n.y)*o.y,t)}}follow(e,t,n,r,i){let{level:a}=this,{pelvisSpeed:o,pelvisDamper:s,maxFeetOffset:c}=this.profile,[l,u]=this.legs,d=Math.abs(t-a)<z?a:t,f=e.speed&&e.animator?.values.leadFoot,p=Math.min(f>0?0:l.offset*l.weight,f<0?0:u.offset*u.weight,0),m=Math.max(l.offset,u.offset)-c,h=i?i.center:Math.max(a+m,Math.min(d,a+p));if(r||e.air||this.seated)this.height=a;else{let e=o*n,t=h-this.height-(i?0:s*(a-this.lastLevel));this.height+=Math.max(-e,Math.min(e,t))}return this.lastLevel=a,this.height-a}measure(e,t){let{seat:n,mixer:r,clips:i,root:a}=e;if(!n?.original)return;let o=r.clipAction(i.get(n.slots.rest)).play();r.update(0),a.updateMatrixWorld(!0),n.legs=this.legs.map(e=>{let t=L(e.thigh),r=L(e.calf),i=L(e.foot),a=t.distanceTo(r),o=r.distanceTo(i),s=Math.sign(r.x-n.side),c=1/0,l=1/0,u;for(let t of e.sole){let n=t.mesh.getVertexPosition(t.i,e.point).applyMatrix4(t.mesh.matrixWorld);c=Math.min(c,n.y);let r=s*n.x+n.y;r<l&&(l=r,u=t)}let d=a*a+o*o+2*a*o*Math.cos(145*Math.PI/180),f=i.sub(t);return{minSpan:d,horizontal:f.x**2+f.z**2,vertical:f.y,drop:n.support-c,edge:u,knee:r.y-n.support,reach:r.z+n.distance,side:r.x-n.side}});let s=t.arms&&new or(t);return o.stop(),a.updateMatrixWorld(!0),s}footrest({seat:e,weight:t},r,i){let a=new n(Math.sin(e.yaw),Math.cos(e.yaw),0),o=new n(a.y,-a.x,0),s=r.edge.sample,c=s.clone().sub(e);return i.addScaledVector(a,.215-a.dot(c)).addScaledVector(o,-Math.sign(r.side)*.008-o.dot(c)).clampLength(0,this.profile.maxFeetOffset).multiplyScalar(t),e.z-e.footrest-.003-s.z}folded({chair:e,seat:t}){let{front:r}=e.chair;for(let[e,t]of this.original)t.copy(e);this.applied=!0;for(let[i,a]of this.legs.entries()){let{foot:o,toe:s,point:c,shift:u}=a,d=L(o),f=L(s).sub(d).setZ(0).normalize(),p=lr(a,c,r.z,f),m=t.feet[i],h=new n(r.x-m.x*Math.cos(r.yaw)+m.z*Math.sin(r.yaw),r.y+m.x*Math.sin(r.yaw)+m.z*Math.cos(r.yaw),r.z+m.y);a.pitch=0,u.subVectors(h,d).setZ(0);let g=a.sole.length?-p:h.z-d.z,_=L(a.calf),v=Math.max(h.z,_.z-_.distanceTo(d)),y=l(.42,1,e.weight)*l(0,.07,v-h.z);u.lerp(_.sub(d).setZ(0),y),g+=(v-d.z-g)*y,ur(a,g,e.yaw)}this.base.updateMatrixWorld()}update(e,t,r){let{chair:i,seat:a,position:o,support:s=1}=e;if(i?a.procedural:!e.driven){this.free=!0,i&&this.folded(e);return}r||=this.free,this.free=!1,this.seated=!!i;let c=this.level=i?i.chair.front.z:o.z,{maxFeetOffset:l}=this.profile,u=e.air?c:this.floor(this.ahead.copy(o).setZ(c))??c,d=Math.abs(u-c)>z,f=e.grade!==void 0&&this.staircase(e,u);for(let n of this.legs)this.readFoot(n,e,d,t,r);let p=this.follow(e,u,t,r,f);if(e.stairs=Math.abs(e.grade??0)>Math.PI/15||d&&this.legs.some(e=>Math.abs(e.offset)>z),e.slope=d||e.stairs||this.legs.some(e=>e.pitch||Math.abs(e.offset)>z),!i&&!f&&!p&&!this.legs.some(e=>e.lift||e.offset||e.pitch||e.clearance<-1e-4))return;for(let[e,t]of this.original)t.copy(e);if(this.applied=!0,p){let t=new n(0,0,p).applyQuaternion(R(this.base.parent).invert());this.base.position.addScaledVector(t,1/e.root.scale.x)}let m=o.z-c;for(let[n,o]of this.legs.entries()){let c=o.offset-m*s-p,u=!i&&e.speed?Math.max(0,c-o.clearance):Math.max(-l,o.weight*c,c-o.clearance);if(o.shift.setScalar(0),i){o.lift=0;let{weight:e}=i;u=Math.max(u,o.offset-m-p-o.clearance-.011*e),i.seat.footrest&&a.legs[n].drop>=i.seat.footrest&&(u+=(this.footrest(i,a.legs[n],o.shift)-p-u)*e),u=Math.min(l,u)}else{let e=sr*t,n=0;if(f){u=0;for(let{sample:e}of o.sole)n=Math.max(n,f.under(e)-e.z-p),u=Math.max(u,f.under(e,this.profile.footRadius)-e.z-p)}let i=f?u-n:Math.min(l,u*s);o.lift=r?i:o.lift+Math.max(-e,Math.min(e,i-o.lift)),u=f?Math.max(u,n+o.lift):o.lift}(o.pitch||Math.abs(u)>1e-4||o.shift.lengthSq())&&ur(o,u,e.yaw)}this.base.updateMatrixWorld()}},ei=class{bounds=new r;footprint=new r;center=new n;point=new n;data=new Float32Array(88);constructor(e,t,n){this.gpu=e,this.direction=t,this.size=n,this.uniform=e.createBuffer({label:`人物日影范围`,size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=S(e,`人物日影`,`depth32float`,n,n).createView(),this.target=ti(`人物日影`,this.map)}draw(e,t,n){let{bounds:r,footprint:i,center:a,point:o,data:s,direction:c}=this,l=[],u=!n.length&&!s[18];s[18]=n.length;for(let[e,t]of n.entries())s.set(t,56+e*4);r.makeEmpty(),i.makeEmpty();let d=1,f=0;for(let{feet:e,model:n,skin:a}of t){l.push(a.shadow);let{height:t,extent:u}=n;for(let n of[e.z,e.z+t])r.expandByPoint(o.copy(e).setZ(n)),i.expandByPoint(o.addScaledVector(c,-o.dot(c)));d=Math.max(d,t*.6,u.x*.6,u.z*.6),f<8&&(e.toArray(s,24+f*4),s[27+f*4]=t,f++)}if(!l.length){(s[16]||!u)&&(s.fill(0,16,18),s[23]=0,this.gpu.queue.writeBuffer(this.uniform,0,s));return}r.getCenter(a);let p=r.getSize(o).length()*.5,m=Math.ceil(i.getSize(o).length()*.5+d);i.getCenter(o).addScaledVector(c,a.dot(c)),b(c,m,o,this.size).vp.toArray(s),s[16]=m*2,s[17]=f,a.toArray(s,20),s[23]=(p+1.5)**2,this.gpu.queue.writeBuffer(this.uniform,0,s);let h=e.beginRenderPass(this.target);h.executeBundles(l),h.end()}};function ti(e,t){return{label:e,colorAttachments:[],depthStencilAttachment:{view:t,depthLoadOp:`clear`,depthStoreOp:`store`,depthClearValue:1}}}var ni=new n(0,0,1),ri=new n(0,1,0),ii=class{point=new n;data=new Float32Array(20);constructor(e,t,n){let{gpu:r,view:i,world:a}=e;this.gpu=r,this.uniform=n(r.createBuffer({label:`人物朝向和表情`,size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));let o=n(r.createBuffer({label:`人物六向光与主方向`,size:416,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}));if(this.probe=t.probe,this.group=x(r,this.probe,{0:i.uniform,6:a.irradiance,19:e.probeSampler,28:a.regions,41:o,42:e.exposure,43:this.uniform}),this.slots={40:o},t.key){let e=T?256:768,t=n(S(r,`人物天光遮挡`,`depth32float`,e,e)).createView();this.target=ti(`人物天光遮挡`,t),this.slots[39]=t,this.slots[43]=this.uniform}}draw(e,{feet:t,model:n,motion:r,snap:i},a){let{data:o,point:s}=this,{height:c,extent:l,rig:u,root:d}=n;s.copy(t).setZ(t.z+c*.5).toArray(o),o[3]=Math.max(c*1.55,l.x*1.1,l.z*1.1);let{head:f,headUp:p,headFront:m}=u?.headFront?u:{},h=(f||d).matrixWorld;f?s.setFromMatrixPosition(h):s.z=t.z+c*.85,s.toArray(o,4),o[7]=8.9,o[11]=Number(i||this.lastFrame!==a-1),this.lastFrame=a,s.copy(m??ni).transformDirection(h).toArray(o,8),s.copy(p??ri).transformDirection(h).toArray(o,12),r.expression&&o.set(r.expression,16),this.gpu.queue.writeBuffer(this.uniform,0,o);let g=e.beginComputePass({label:`人物环境受光`});if(g.setPipeline(this.probe),g.setBindGroup(0,this.group),g.dispatchWorkgroups(1),g.end(),!this.target)return;let _=e.beginRenderPass(this.target);_.executeBundles([this.shadow]),_.end()}},ai=[`fabric`,`hair`,`skin`,`face`,`iris`,`brow`,`shade`,`standard`,`unlit`],oi=[`detail`,`control`,`lookup`,`blend`,`dual`,`highlight`,`shadowLut`,`hairline`,`emotion`,`ramp`,`normal`,`glow`,`double`,`back`,`fur`,`overlay`],si=[...ai.map((e,t)=>[e.toUpperCase(),t]),...oi.map((e,t)=>[`HAS_`+e.toUpperCase(),1<<t])].map(([e,t])=>`const `+e+` = `+t+`u;`).join(`
`)+`
`;function ci(e,t){let n=t?[t.width,t.height]:[1,1];if(Math.max(...n)>e.limits.maxTextureDimension2D)throw RangeError(`模型贴图超过设备支持的尺寸`);let r=e.createTexture({label:`人物材质`,size:n,format:`rgba8unorm`,viewFormats:[`rgba8unorm-srgb`],usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.STORAGE_BINDING,mipLevelCount:1+Math.floor(Math.log2(Math.max(...n)))});return t?.data?e.queue.writeTexture({texture:r},t.data,{bytesPerRow:4*n[0]},n):t?e.queue.copyExternalImageToTexture({source:t},{texture:r,premultipliedAlpha:!1},n):e.queue.writeTexture({texture:r},new Uint8Array([255,255,255,255]),{},n),r}function li(e,t,n){let r=new Float32Array(72),i=new Uint32Array(r.buffer),a=t?.kind??(e.isMeshBasicMaterial?`unlit`:`standard`),o={...t,normal:t?.normal??e.normalMap,blend:e.transparent,double:e.side===2,back:e.side===1};if(i[0]=n,i[1]=ai.indexOf(a),r[2]=e.alphaTest,i[3]=oi.reduce((e,t,n)=>o[t]?e|1<<n:e,0),r.set(t?.tint??[...e.color.toArray(),e.opacity],4),r.set([e.metalness??0,e.roughness??.8,...e.normalMap?e.normalScale.toArray():[1,1]],8),t?.emission?r.set(t.emission,12):e.emissive&&e.emissive.clone().multiplyScalar(e.emissiveIntensity).toArray(r,12),t?.hair){let{lobes:e,gloss:n,secondary:i,lines:a,lineUV:o}=t.hair;r.set(e,16),r.set(n,20),r.set(i,24),r.set(a,28),r.set(o,32)}return t?.overlay&&(r.set(t.lineUV,32),r[15]=t.mix),t?.eye&&(r.set(t.eye.color,36),r[39]=t.eye.curvature,r.set(t.eye.light,40),r.set(t.eye.reflection,44)),t?.test&&(i[48]=t.test.reference,i[49]=t.test.mask),t?.shadow&&r.set(t.shadow,52),t?.specular&&r.set(t.specular,56),t?.ink&&r.set(t.ink,60),t?.edge&&r.set(t.edge,64),t?.face&&r.set(t.face,68),r}function ui(e,t,n){let{gpu:r}=e,i=new Map,a=[],o=e.actorTextures??=new Map,s=r.createSampler({addressModeU:`repeat`,addressModeV:`repeat`}),c={format:`rgba8unorm-srgb`,usage:GPUTextureUsage.TEXTURE_BINDING};function l(e,s){let c=e?.image;if(i.has(c))return i.get(c).createView(s);let l=t.imageKeys?.get(c),u=o.get(l);if(!u){let e=ci(r,c);a.push(e),u={texture:e,users:0},l&&o.set(l,u)}return l?(u.users++,n({destroy(){--u.users||(o.delete(l),u.texture.destroy())}})):n(u.texture),i.set(c,u.texture),u.texture.createView(s)}return{view:l,part(i,a,o){let u=i.map?.magFilter===1003||t.profile===`bedrock`||t.profile===`ysm`;return{uniform:n(C(r,li(i,a,o),GPUBufferUsage.UNIFORM)),sampler:u?s:e.repeat,clamp:e.bilinear,base:l(i.map),detail:l(a?.detail,a?.kind===`iris`||a?.overlay?c:void 0),normal:l(a?.normal??i.normalMap),ramp:l(a?.ramp??i.roughnessMap??i.metalnessMap),control:l(a?.control??i.emissiveMap),lookup:l(a?.lookup),stroke:l(a?.stroke),highlight:l(a?.highlight??a?.glow),shadowLut:l(a?.shadowLut),hairline:l(a?.hairline),emotion:l(a?.emotion,c)}},finish(){a.length&&re(r,e.pipes.mip,e.bilinear,a);for(let e of i.keys())e?.close?.()}}}function di(e,t,n,r){let i=[{binding:0,resource:{buffer:n.uniform}},{binding:1,resource:n.base},{binding:2,resource:n.sampler}];return[r.surface,r.eyes,r.fringe,r.cast,r.key].includes(t)&&i.push({binding:3,resource:n.detail}),(t===r.lit||t===r.blend)&&(i.push({binding:4,resource:n.ramp},{binding:5,resource:n.control},{binding:13,resource:n.normal}),r.key&&i.push({binding:3,resource:n.detail},{binding:6,resource:n.lookup},{binding:7,resource:n.clamp},{binding:9,resource:n.highlight},{binding:10,resource:n.shadowLut},{binding:11,resource:n.hairline},{binding:12,resource:n.emotion})),t===r.ink&&i.push({binding:4,resource:n.ramp},{binding:5,resource:n.control},{binding:7,resource:n.clamp},{binding:10,resource:n.shadowLut},{binding:12,resource:n.emotion}),(t===r.ink||t===r.stroke)&&i.push({binding:8,resource:n.stroke}),e.createBindGroup({layout:t.getBindGroupLayout(1),entries:i})}function ea(e,t){let n=new Float32Array(72);return new Uint32Array(n.buffer)[0]=t,n.set(e.depth,1),n.set(e.tint,4),n.set(e.trail,8),n.set(e.distortion,12),n.set(e.style,16),n.set(e.edge,20),e.layers.forEach(({st:e,rotation:t,speed:r},i)=>{let a=24+i*12;n.set(e,a),n.set(t,a+4),n.set(r,a+8)}),n}var ta=new WeakMap;function na(e,t){let n=e=>e===1001?`clamp-to-edge`:`repeat`,r=n(t?.wrapS),i=n(t?.wrapT),a=t?.minFilter===1006?0:32,o=[r,i,a].join(`/`);ta.has(e)||ta.set(e,new Map);let s=ta.get(e);return s.has(o)||s.set(o,e.createSampler({addressModeU:r,addressModeV:i,minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,lodMaxClamp:a})),s.get(o)}function ra(e,t,n,r,i){let{images:a,order:o,depthOnly:s,cull:c}=r,{gpu:l}=e,u=[{binding:14,resource:{buffer:n(C(l,ea(r,i),GPUBufferUsage.UNIFORM))}}];return a.forEach(({map:e,srgb:n},r)=>{let i=t.view(e,n?{format:`rgba8unorm-srgb`,usage:GPUTextureUsage.TEXTURE_BINDING}:void 0);u.push({binding:15+r*2,resource:i},{binding:16+r*2,resource:na(l,e)})}),{entries:u,order:o,depthOnly:s,cull:c}}async function ia(e,t,n,r,i,a){function o(o,s){let c=(o?i:r).map(e=>({format:e,writeMask:0}));return o||(c[1].writeMask=GPUColorWrite.ALL,c[0].writeMask=GPUColorWrite.RED|GPUColorWrite.GREEN|GPUColorWrite.BLUE,c[0].blend={color:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`},alpha:{}}),e.createRenderPipelineAsync({label:o?`人物流光深度`:`人物流光`,layout:`auto`,vertex:{module:t,buffers:n,entryPoint:`effectVertex`},fragment:{module:t,targets:c,entryPoint:o?`effectDepth`:`effectLight`},primitive:{cullMode:s},depthStencil:{format:a,depthWriteEnabled:o,depthCompare:`greater-equal`}})}let[s,c,l]=await Promise.all([o(!1,`none`),o(!1,`back`),o(!0,`none`)]);return{both:s,front:c,depth:l,lightTargets:r,paneTargets:i,depthFormat:a}}function aa(e,t,n,r,i,a){let o=!a,s=n.filter(e=>e.depthOnly===o).sort((e,t)=>e.order-t.order);if(!s.length)return;let c=e.createRenderBundleEncoder({colorFormats:o?t.paneTargets:t.lightTargets,depthStencilFormat:t.depthFormat,depthReadOnly:!o,stencilReadOnly:!0}),l;for(let n of s){let s=o?t.depth:n.cull?t.front:t.both;l!==s&&(l=s,c.setPipeline(s),c.setBindGroup(0,x(e,s,{0:r,3:a,38:i.palette}))),c.setBindGroup(1,e.createBindGroup({layout:s.getBindGroupLayout(1),entries:n.entries})),n.attributes.forEach((e,t)=>c.setVertexBuffer(t,e)),c.setIndexBuffer(n.indices,n.format),c.drawIndexed(n.count)}return c.finish()}function oa(e,t,n,r,i,a){return aa(e,t,n,r,i,a)}function sa(e,t,n,r,i){return aa(e,t,n,r,i,null)}var ca=`// 流光图层依次为主纹、遮罩、叠色与扰动。旋转围绕纹理中心，缩放偏移在最后。
struct FlowLayer {
  st: vec4f,
  rotation: vec4f,
  speed: vec4f,
}
struct Effect {
  first: u32,
  offset: f32,
  fade: f32,
  cutoff: f32,
  tint: vec4f,
  trail: vec4f,
  distortion: vec4f,
  style: vec4f,
  edge: vec4f,
  layers: array<FlowLayer,4>,
}
@group(0) @binding(3) var effectSceneDepth: texture_depth_2d;
@group(1) @binding(14) var<uniform> fx: Effect;
@group(1) @binding(15) var fxBase: texture_2d<f32>;
@group(1) @binding(16) var fxBaseSampler: sampler;
@group(1) @binding(17) var fxMask: texture_2d<f32>;
@group(1) @binding(18) var fxMaskSampler: sampler;
@group(1) @binding(19) var fxTrail: texture_2d<f32>;
@group(1) @binding(20) var fxTrailSampler: sampler;
@group(1) @binding(21) var fxWarp: texture_2d<f32>;
@group(1) @binding(22) var fxWarpSampler: sampler;

@vertex fn effectVertex(v: SkinVertex) -> SkinPoint {
  var p = skinnedPoint(v, fx.first);
  p.world += normalize(scene.eye.xyz - p.world) * (.001 + fx.offset);
  p.clip = scene.vp * vec4f(p.world, 1.);
  p.uv.y = 1. - p.uv.y;
  return p;
}

fn flowUV(layer: FlowLayer, uv: vec2f, offset: vec2f) -> vec2f {
  let r = mat2x2f(layer.rotation.xy, layer.rotation.zw);
  let local = r * (uv + layer.speed.xy * scene.sun.w - .5) + .5;
  let p = local * layer.st.xy + layer.st.zw + offset;
  return vec2f(p.x, 1. - p.y);
}

fn flowColor(i: SkinPoint, front: bool) -> vec4f {
  let noise = textureSample(fxWarp,fxWarpSampler,flowUV(fx.layers[3],i.uv,vec2f(0.)));
  let x = mix(noise.r, 2.*noise.r - 1., fx.distortion.x);
  let shift = (2.*vec2f(x*noise.a,noise.g) - 1.) * fx.distortion.y;
  let base = textureSample(fxBase,fxBaseSampler,flowUV(fx.layers[0],i.uv,shift*fx.distortion.z));
  let mask = textureSample(fxMask,fxMaskSampler,flowUV(fx.layers[1],i.uv,vec2f(0.))).r;
  let trail = textureSample(fxTrail,fxTrailSampler,flowUV(fx.layers[2],i.uv,shift*fx.distortion.w));
  let primary = mix(base,vec4f(1.,1.,1.,base.r),fx.style.x)*fx.tint*i.color;
  var a = primary.a*mask;
  var rgb = primary.rgb + trail.rgb*fx.trail.rgb*i.color.rgb*sat(fx.trail.a*i.color.a*(a+trail.a));
  if (fx.style.y > 0.) {
    let n = normalize(i.n)*select(-1.,1.,front);
    let f = pow(sat(dot(n,normalize(scene.eye.xyz-i.world))+fx.style.z),fx.style.y);
    rgb = mix(rgb,fx.edge.rgb,f*fx.edge.a);
    a = sat(a)*f;
  }
  return vec4f(rgb,a);
}

@fragment fn effectLight(i: SkinPoint, @builtin(front_facing) front: bool) -> LitSurface {
  let texel = flowColor(i,front);
  var fade = 1.;
  if (fx.fade > 0.) {
    let depth = textureLoad(effectSceneDepth,vec2i(i.clip.xy),0);
    fade = sat((viewDepth(depth)-1./i.clip.w)/fx.fade);
  }
  let a = sat(texel.a*fade);
  // 预乘色。加法层把混合用的 alpha 置零，保留已经乘进 RGB 的覆盖率。
  if (a == 0.) { discard; }
  return LitSurface(vec4f(texel.rgb*a, a*(1.-fx.style.w)), mixedSurface);
}

// 透光件阶段只回写浓密部分。深度此时可写，交界处的软衰减只参与上面的着色。
@fragment fn effectDepth(i: SkinPoint, @builtin(front_facing) front: bool) {
  if (flowColor(i,front).a < fx.cutoff) {discard;}
}
`,la=`// 在脚边、胸腹、头部各取一组世界六向辐照度。整个头部使用同一光场，
// 避免脸两侧的像素在门洞处各自选中不同区域。材质法线仍逐像素求值。
struct ActorLighting {
  projection: mat4x4f,
  axis: vec4f,
  levels: vec4f,
  forward: vec4f,
  up: vec4f,
  probes: array<vec4f,18>,
}
struct ActorPose {
  center: vec4f, // XYZ 为人物中心，W 为局部投影宽度
  head: vec4f,   // XYZ 为头部位置，W 为投影深度范围
  forward: vec4f,
  up: vec4f,
  emotion: vec4f,
}
@group(0) @binding(40) var<storage,read> lights: ActorLighting;
@group(0) @binding(41) var<storage,read_write> measured: ActorLighting;
@group(0) @binding(42) var<storage,read> exposureEV: f32;
@group(0) @binding(43) var<uniform> actorPose: ActorPose;

var<workgroup> incident: array<f32,18>;

@compute @workgroup_size(32)
fn sampleActorLight(@builtin(local_invocation_index) lane: u32) {
  let center = actorPose.center.xyz;
  let head = actorPose.head.xyz;
  let span = actorPose.center.w;
  let depth = actorPose.head.w;
  let reach = max(.12, head.z - center.z);
  let levels = vec3f(center.z - reach, center.z, head.z);
  // 每个角色独立保留六向光，0.3 秒走完约 95%。瞬移或重新出现时直接用现场光。
  let alpha = select(1. - exp(-10. * scene.weather.y), 1., actorPose.forward.w > 0.);
  if (lane < 18u) {
    let level = lane / 6u;
    var point = vec3f(center.xy,levels[level]);
    if (level == 2u) { point = head; }
    var n = vec3f(0.);
    n[(lane % 6u) / 2u] = select(1., -1., lane % 2u == 1u);
    let incoming = actorBounce(point,n);
    incident[lane] = brightness(incoming);
    measured.probes[lane] = vec4f(mix(measured.probes[lane].rgb,incoming,alpha),0.);
  }
  workgroupBarrier();
  if (lane != 0u) { return; }
  // 漫反射看入射方向，跟拍灯用全身平均照度。只有暗室才收低补光，保留轮廓。
  var energy = 0.;
  for (var i=0u;i<18u;i++) { energy += incident[i]; }
  let gain = mix(measured.forward.w, mix(.125,1.,smoothstep(0.,.003,energy/18.)),alpha);
  let toEye = scene.eye.xy-head.xy;
  let front = toEye/max(length(toEye),.001);
  let side = vec2f(front.y,-front.x);
  // 卡通主光相对相机左偏 12 度、抬高 32 度，投影与明暗分区共用。
  let dir = vec3f(.829516*front+.176319*side,.529919);
  let right = normalize(vec3f(-dir.y,dir.x,0.) + vec3f(1e-6,0.,0.));
  let up = cross(dir,right);
  measured.axis = vec4f(dir,depth);
  measured.levels = vec4f(levels,gain*exp2(-exposureEV));
  measured.forward = vec4f(actorPose.forward.xyz,gain);
  measured.up = actorPose.up;
  let sx = 2. / span;
  let x = right*sx;
  let y = up*sx;
  let z = -dir/depth;
  measured.projection = transpose(mat4x4f(
    vec4f(x,-dot(x,center)),vec4f(y,-dot(y,center)),
    vec4f(z,.5-dot(z,center)),vec4f(0.,0.,0.,1.)));
}

fn probeLobe(first: u32,n: vec3f) -> vec3f {
  let index = first + vec3u(0u,2u,4u) + select(vec3u(0u),vec3u(1u),n < vec3f(0.));
  let x = lights.probes[index.x].rgb;
  let y = lights.probes[index.y].rgb;
  let z = lights.probes[index.z].rgb;
  return mat3x3f(x,y,z)*(n*n);
}

fn characterIrradiance(height: f32, n: vec3f) -> vec3f {
  let h = lights.levels.xyz;
  let upper = height > h.y;
  let first = select(0u,6u,upper);
  let interval = select(h.xy,h.yz,upper);
  let weight = smoothstep(interval.x,interval.y,height);
  return mix(probeLobe(first,n),probeLobe(first+6u,n),weight);
}

// 5×5 三角核按纹素覆盖面积分组，九次双线性深度比较。
struct KeyFilter {
  uv: vec3f,
  weight: vec3f,
}
fn keyFilter(x: f32) -> KeyFilter {
  let center = floor(x + .5);
  let t = x - center;
  let tip = .5 * (t+.5) * (t+.5);
  let left = min(0., t);
  let right = max(0., t);
  let a = vec3f(tip-t, 2.-t-left*left, 1.+t);
  let b = vec3f(1.-t, 2.+t-right*right, tip);
  return KeyFilter(center+vec3f(-2.5,-.5,1.5)+b/(a+b), (a+b)/6.25);
}

fn keyVisibility(p: vec3f, n: vec3f) -> f32 {
  let size = vec2f(textureDimensions(keyDepth));
  let texel = actorPose.center.w / size.x;
  let q = shadowPosition(lights.projection, p + n * texel * .75);
  if (!shadowContains(q,size,3.)) {return 1.;}
  let bias = texel * (.55 + 1.5 * (1.-sat(dot(n,lights.axis.xyz))));
  let z = q.z-bias/actorPose.head.w;
  let x = keyFilter(q.x*size.x);
  let y = keyFilter(q.y*size.y);
  var visible = 0.;
  for (var j=0; j<3; j++) {
    for (var i=0; i<3; i++) {
      let uv = vec2f(x.uv[i],y.uv[j])/size;
      visible += x.weight[i]*y.weight[j]*textureSampleCompareLevel(keyDepth,compare,uv,z);
    }
  }
  return visible;
}
`,ua=`// 切线空间保存的平滑法线与着色法线相互独立。放大外壳后再沿相机轴退让。
@vertex fn outline(v: SkinVertex) -> SkinPoint {
  let uv = v.outlineXY;
  let b = cross(v.normal,v.tangent.xyz)*v.tangent.w;
  var vertex = v;
  vertex.normal = v.tangent.xyz*uv.x+b*uv.y+v.normal*sqrt(sat(1.-dot(uv,uv)));
  var point = skinnedPoint(vertex,part.first);
  let p = point.clip;
  let projected = (scene.vp*vec4f(point.n,0.)).xy;
  let axis = projected*inverseSqrt(max(1e-12,dot(projected,projected)));
  let direction = axis*vec2f(scene.screen.y/scene.screen.x,1.);
  let focal = length(vec3f(scene.vp[0].y,scene.vp[1].y,scene.vp[2].y));
  let halfFov = atan(1./focal);
  let width = .392699/halfFov*part.stroke.x*sat(p.w*halfFov*4.583663)*.005;
  let minimum = clamp(p.w,0.,1.570796/halfFov)/scene.screen.xy;
  let profile = textureSampleLevel(outlineMap,linear,v.uv,0.).rg;
  let delta = sign(direction)*max(abs(direction)*width,minimum)*profile.r;
  let retreat = .1*part.stroke.y*profile.g;
  let moved = max(CLIP_NEAR,p.w+retreat);
  let z = (CLIP_NEAR/moved-CLIP_NEAR/CLIP_FAR)/(1.-CLIP_NEAR/CLIP_FAR);
  point.clip = vec4f(p.xy+delta,z*p.w,p.w);
  point.previous = point.previous + vec4f(delta,0.,0.);
  return point;
}

@fragment fn inkSurface(i: SkinPoint) -> GBuffer {
  let texel = textureSample(fabric,linear,i.uv);
  if (texel.a<part.cutoff) {discard;}
  let n = normalWord(normalize(i.n),0.);
  return GBuffer(texel,vec2u(n,SKIN_SURFACE));
}

@fragment fn ink(i: SkinPoint) -> LitSurface {
  let texel = textureSample(fabric,linear,i.uv);
  let color = linearColor(texel.rgb)*part.tint.rgb;
  var paint = palette(i.uv,saturatedColor(color,part.stroke.z)*part.stroke.w);
  let n = normalize(i.n);
  let open = keyVisibility(i.world,n);
  let ramp = characterRamp(dot(n,lights.axis.xyz)-.1);
  let lit = min(ramp.a,open);
  let skin = part.surface==FACE || part.surface==SKIN;
  var visible = open*smoothstep(.25,1.,dot(n,cameraAxis()));
  if(skin) {
    visible = open;
    var edge = part.edge.w;
    if(part.surface==FACE) {
      let m = textureSample(controlMap,linear,i.uv);
      edge = mix(part.cheek.x,part.edge.w,m.b)*m.r*mix(sat(headDirection(cameraAxis()).y+.5),1.,m.g);
    }
    let v = normalize(scene.eye.xyz-i.world);
    paint.light *= mix(vec3f(1.),part.edge.rgb,sat(.85*(1.-sat(dot(n,v)))*edge));
  }
  let diffuse = rampColor(paint,ramp,lit,visible);
  let vertical = select(sat(n.z+.15)*1.5+.5,.725,skin);
  let light = studioLight(lit,vertical,characterIrradiance(i.world.z,n),skin);
  return litSkin(i,highlightChroma(diffuse*light));
}
`,da=`struct Part {
  first: u32,
  surface: u32,
  cutoff: f32,
  maps: u32,
  tint: vec4f,
  pbr: vec4f,
  emission: vec4f,
  lobes: vec4f,      // 主、次高光轴，次高光宽度，侧偏
  gloss: vec4f,      // 主高光强度、掠射衰减
  secondary: vec4f,
  lines: vec4f,      // 细线轴、范围、强度、饱和度
  lineUV: vec4f,
  irisColor: vec4f,
  irisLight: vec4f,
  reflection: vec4f,
  veilTest: vec4u,
  shade: vec4f,      // 暗部亮度、饱和度、法线强度、高光查表方式
  specular: vec4f,
  stroke: vec4f,     // 宽度、退让、饱和度、明度
  edge: vec4f,
  cheek: vec4f,
}
@group(0) @binding(16) var materialWords: texture_2d<u32>;
@group(0) @binding(38) var<storage, read> bones: array<mat4x4f>;
@group(1) @binding(0) var<uniform> part: Part;
@group(1) @binding(1) var fabric: texture_2d<f32>;
@group(1) @binding(2) var linear: sampler;
@group(1) @binding(8) var outlineMap: texture_2d<f32>;

struct SkinVertex {
  @location(0) position: vec3f,
  @location(1) normal: vec3f,
  @location(2) uv: vec2f,
  @location(3) joints: vec4u,
  @location(4) weights: vec4f,
  @location(5) color: vec4f,
  @location(6) tangent: vec4f,
  @location(7) outlineXY: vec2f,
}

// 方块顶点只随一根骨骼移动。编译时移除多余的矩阵读取和加权。
override rigidBoxes: bool = false;
fn skin(v: SkinVertex, base: u32) -> mat4x4f {
  let i = v.joints + vec4u(base);
  if (rigidBoxes) { return bones[i.x]; }
  return bones[i.x]*v.weights.x + bones[i.y]*v.weights.y +
         bones[i.z]*v.weights.z + bones[i.w]*v.weights.w;
}

struct CastPoint {
  @builtin(position) clip: vec4f,
  @location(0) uv: vec2f,
  @location(1) extraUV: vec2f,
  @location(2) alpha: f32,
}
@vertex fn castSkin(v: SkinVertex) -> CastPoint {
  let point = skin(v, part.first) * vec4f(v.position, 1.);
  return CastPoint(actorSun.vp * point, v.uv, v.outlineXY, v.color.a);
}

@vertex fn castKey(v: SkinVertex) -> CastPoint {
  let point = skin(v, part.first) * vec4f(v.position, 1.);
  return CastPoint(lights.projection * point, v.uv, v.outlineXY, v.color.a);
}

fn solidThreshold() -> f32 {
  return select(part.cutoff,1.,(part.maps&HAS_BLEND)!=0u);
}

@fragment fn skinCutout(i: CastPoint) {
  let cutoff = solidThreshold();
  if (cutoff==0.) {return;}
  var alpha = textureSample(fabric,linear,i.uv).a;
  if((part.maps&HAS_FUR)!=0u){alpha=textureSample(detailMap,linear,i.extraUV).a;}
  if (alpha * part.tint.a * i.alpha < cutoff) { discard; }
}

struct SkinPoint {
  @builtin(position) @invariant clip: vec4f,
  @location(0) world: vec3f,
  @location(1) n: vec3f,
  @location(2) uv: vec2f,
  @location(3) previous: vec4f,
  @location(4) color: vec4f,
  @location(5) tangent: vec4f,
  @location(6) extraUV: vec2f,
}

// 深度与角色光照严格共用顶点变换。前帧骨骼矩阵包含人物位移，独立于相机运动。
fn skinnedPoint(v: SkinVertex, index: u32) -> SkinPoint {
  let transform = skin(v,index);
  let old = skin(v,index+arrayLength(&bones)/2u);
  let p = vec4f(v.position, 1.);
  let world = transform * p;
  // 分件常用非等比缩放。旋转列按长度平方修正，保留镜像变换方向。
  let basis = mat3x3f(transform[0].xyz,transform[1].xyz,transform[2].xyz);
  let squared = vec3f(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
  let normal = basis * (v.normal / max(squared, vec3f(1e-8)));
  let axis = basis * v.tangent.xyz;
  let t = axis - normal * dot(axis,normal) / max(dot(normal,normal),1e-12);
  let tangent = vec4f(t*inverseSqrt(max(1e-12,dot(t,t))),v.tangent.w*sign(determinant(basis)));
  return SkinPoint(scene.vp * world, world.xyz, normal, v.uv, scene.previous * (old * p), v.color, tangent, v.outlineXY);
}

@vertex fn poseSkin(v: SkinVertex) -> SkinPoint {
  return skinnedPoint(v,part.first);
}

fn culled(front: bool) -> bool {
  return (part.maps&HAS_DOUBLE)==0u && front==((part.maps&HAS_BACK)!=0u);
}

fn baseTexel(i: SkinPoint) -> vec4f {
  var texel = textureSample(fabric,linear,i.uv);
  if ((part.maps&HAS_FUR)!=0u) {
    let strands = textureSample(detailMap,linear,i.extraUV);
    texel = vec4f(texel.rgb*mix(part.edge.rgb,vec3f(1.),strands.g),strands.a);
  }
  return texel;
}

@fragment fn skinSurface(i: SkinPoint, @builtin(front_facing) front: bool) -> GBuffer {
  let texel = baseTexel(i);
  if (culled(front) || texel.a * part.tint.a * i.color.a < solidThreshold()) { discard; }
  let base = linearColor(texel.rgb)*part.tint.rgb*i.color.rgb;
  let n = select(-1.,1.,front) * normalize(i.n);
  // 人物不写建筑的反射率，空出来的字节记录薄片与透明层需要检查的部位。
  let eye = part.surface == IRIS || part.surface == BROW;
  let tag = select(select(4u,6u,part.surface==HAIR),20u,eye);
  let normal = normalWord(n,0.) | (tag << 24u);
  return GBuffer(vec4f(sqrt(base*.5),1.),vec2u(normal,SKIN_SURFACE));
}

fn actorTag(p: vec2f) -> u32 {
  let words = textureLoad(materialWords,vec2i(p),0).xy;
  return select(0u,words.x >> 24u,words.y==SKIN_SURFACE);
}

@fragment fn veil(i: SkinPoint) -> @location(0) vec4f {
  let strength = textureSample(fabric,linear,i.uv).r * part.tint.a;
  let tag = actorTag(i.clip.xy);
  if ((tag & part.veilTest.y) != part.veilTest.x) { discard; }
  return vec4f(mix(vec3f(1.),part.tint.rgb,strength),1.);
}
`,eo=`// 虹膜和眼白共用一张图。用原 UV 求球面，微弱曲率负责明暗，完整曲率负责反射。
fn eyeLight(i: SkinPoint, paint: Paint, alpha: f32, normal: vec3f, v: vec3f, env: vec3f) -> vec3f {
  var n = normal;
  var layers = paint;
  var reflection = vec3f(0.);
  if (part.surface == IRIS) {
    let uv = vec2f(i.uv.x,1.-i.uv.y);
    let d = fract(uv)*2.-1.;
    let disk = dot(d,d)<1.;
    // WebGPU 窗口 Y 朝下。偏导数的纵向符号和底图的 V 轴分别处理。
    let x = cross(normal,dpdy(i.world));
    let y = cross(dpdx(i.world),normal);
    let t = x*dpdx(uv.x)+y*dpdy(uv.x);
    let b = x*dpdx(uv.y)+y*dpdy(uv.y);
    let frame = mat3x3f(t*inverseSqrt(max(dot(t,t),1e-20)),
                        b*inverseSqrt(max(dot(b,b),1e-20)),normal);
    let sphere = vec3f(-d*part.irisColor.w,sqrt(sat(1.-dot(d,d))));
    n = select(normal,normalize(frame*vec3f(-.125*sphere.xy,sphere.z)),disk);
    layers.light *= select(part.irisColor.rgb,vec3f(1.),disk)*mix(vec3f(1.),part.irisLight.rgb,alpha);
    let ray = normalize(frame*sphere);
    let right = normalize(vec3f(scene.vp[0].x,scene.vp[1].x,scene.vp[2].x));
    let up = cross(cameraAxis(),right);
    let q = vec2f(dot(ray,right),-dot(ray,up))*.5+.5;
    let cap = textureSample(detailMap,clampLinear,q);
    let mixed = cap.rgb*part.reflection.a+cap.a*part.reflection.rgb;
    reflection = select(vec3f(0.),mixed,disk);
  }
  let axis = lights.up.xyz;
  let key = lights.axis.xyz;
  let flat = key-axis*dot(key,axis);
  let light = flat*inverseSqrt(max(dot(flat,flat),1e-8));
  let ramp = characterRamp(dot(n,light)-.1);
  let visible = characterRamp(dot(n,cameraAxis())).a;
  let diffuse = rampColor(layers,ramp,ramp.a,visible);
  return (diffuse+reflection*specularWeight(ramp.a))*studioLight(ramp.a,.725,env,false);
}
`,to=`struct HairNormals {
  diffuse: vec3f,
  guide: vec3f,
}

// 法线强度只缩放切平面分量。先用原始贴图还原高度，避免强度改变发束坡度时削平峰值。
fn hairDirection(xy: vec2f, strength: f32, frame: mat3x3f) -> vec3f {
  let z = sqrt(sat(1. - dot(xy,xy)));
  let world = frame * vec3f(strength * xy,z);
  return normalize(select(frame[2],world,dot(world,world) > 1e-12));
}

fn hairNormals(normal: vec3f, tangent: vec4f, detail: vec4f, uv: vec2f, front: bool) -> HairNormals {
  let side = tangent.xyz - normal * dot(normal,tangent.xyz);
  let t = side * inverseSqrt(max(dot(side,side),1e-12));
  let frame = mat3x3f(t,cross(normal,t)*tangent.w,normal);
  if ((part.maps & HAS_DUAL) != 0u) {
    let pair = detail * 2. - 1.;
    return HairNormals(hairDirection(pair.rg,part.gloss.z,frame),
                       hairDirection(pair.ba,part.gloss.w,frame));
  }
  var n = normal;
  if ((part.maps & HAS_NORMAL) != 0u) {
    let normalTexel = textureSample(normalMap,linear,uv);
    let xy = vec2f(normalTexel.r * normalTexel.a,normalTexel.g) * 2. - 1.;
    n = hairDirection(xy,part.gloss.z,frame);
  }
  n = select(-n,n,front);
  return HairNormals(n,n);
}

// 三条偏移轴共用同一个发束方向。镜像 UV 的手性和方向混合会改变轴长，偏移后再归一化。
struct HairAxis {
  strandHalf: f32,
  normalHalf: f32,
  lengthSq: f32,
}

fn hairInclination(axis: HairAxis, shift: f32) -> f32 {
  let d = 2. * shift - 1.;
  return (axis.strandHalf + d * axis.normalHalf) * inverseSqrt(max(1e-12,axis.lengthSq + d*d));
}

fn hairBand(cosine: f32, exponent: f32) -> f32 {
  return pow(max(1e-8,1. - cosine*cosine),.5 * exponent);
}

fn hairSheen(uv: vec2f, base: vec3f, diffuse: vec3f, mask: vec4f, lit: f32,
             guide: vec3f, tangent: vec4f, light: vec3f, view: vec3f) -> Sheen {
  let up = lights.up.xyz;
  let side = cross(up,lights.forward.xyz);
  let crown = normalize(up + side * part.lobes.w);
  let across = mix(cross(guide,crown),-tangent.xyz,mask.r);
  let strand = cross(guide,across) * mix(1.,-tangent.w,mask.r);

  // 视线在头部水平面上的分量控制高光宽度。抬头仍使用场景光的世界高度。
  let flatView = view - up * dot(view,up);
  let flatGuide = guide - up * dot(guide,up);
  let norm = max(dot(flatView,flatView),1e-8) * max(dot(flatGuide,flatGuide),1e-8);
  let facing = sat(dot(flatGuide,flatView) * inverseSqrt(norm));
  let edge = pow(facing,part.gloss.y);
  let source = light + 2. * (flatView + up * light.z);
  let bisector = source * inverseSqrt(max(1e-12,dot(source,source))) + view;
  let halfDir = bisector * inverseSqrt(max(1e-12,dot(bisector,bisector)));
  let axis = HairAxis(dot(strand,halfDir),dot(guide,halfDir),dot(strand,strand));

  // 主高光查表，最亮的位置同时压低次高光和细丝的反差。
  let mainCos = hairInclination(axis,part.lobes.x);
  let u = mask.g * hairBand(mainCos,200.);
  let v = select(1.,1. - edge*edge,mainCos > 0.);
  let lookupUV = clamp(vec2f(u,v),vec2f(.002),vec2f(.998));
  let ramp = textureSample(specRamp,clampLinear,lookupUV).rgb;
  let peak = select(vec3f(0.),ramp * u * edge,(part.maps & HAS_LOOKUP) != 0u);
  let remaining = 1. - max(peak.r,max(peak.g,peak.b));
  let main = peak * (.2 * mask.g * part.gloss.x);
  let broad = hairBand(hairInclination(axis,part.lobes.y),part.lobes.z);
  let second = linearColor(part.secondary.rgb) * (broad * mask.a * edge * remaining);
  let specular = (main + second) * mix(.55,1.,lit) * (.5 + .5 * lit);

  var color = diffuse;
  if ((part.maps & HAS_HAIRLINE) != 0u) {
    // 细丝的缩放和平移定义在左下原点的 UV 中。
    let st = vec2f(uv.x,1. - uv.y) * part.lineUV.xy + part.lineUV.zw;
    let stripe = textureSample(hairlineMap,linear,vec2f(st.x,1. - st.y)).r;
    let line = hairBand(hairInclination(axis,part.lines.x),part.lines.y);
    let loss = stripe * part.lines.z * mask.g * line * remaining;
    let saturation = mix(1.,part.lines.w,loss);
    color = mix(vec3f(brightness(color)),color,saturation) * (1. - loss);
  }
  return Sheen(color,specular);
}
`,no=`// 基色、控制图和 LUT 有不同的传递函数。阴影图在编码域插值，最后解码一次。
fn encodedColor(c: vec3f) -> vec3f {
  return select(1.055*pow(max(c,vec3f(0.)),vec3f(1./2.4))-.055,12.92*c,c<=vec3f(.0031308));
}

fn shadowAlbedo(c: vec3f) -> vec3f {
  let size = f32(textureDimensions(shadowLut).y);
  let cell = saturate(encodedColor(c)) * (size-1.);
  let slice = floor(cell.b);
  let xy = vec2f((cell.r+.5)/size,1.-(cell.g+.5)/size);
  let u = (min(vec2f(slice,slice+1.),vec2f(size-1.)) + xy.x) / size;
  let a = textureSampleLevel(shadowLut,clampLinear,vec2f(u.x,xy.y),0.).rgb;
  let b = textureSampleLevel(shadowLut,clampLinear,vec2f(u.y,xy.y),0.).rgb;
  return linearColor(mix(a,b,fract(cell.b)));
}

struct Paint {
  light: vec3f,
  dark: vec3f,
}
struct Sheen {
  diffuse: vec3f,
  specular: vec3f,
}
fn saturatedColor(c: vec3f, amount: f32) -> vec3f {
  return max(vec3f(0.),mix(vec3f(brightness(c)),c,amount));
}
fn palette(uv: vec2f, color: vec3f) -> Paint {
  var base = color;
  let state = actorPose.emotion;
  if ((part.maps&HAS_EMOTION)!=0u && state.z>0.) {
    let overlay = textureSample(emotionMap,clampLinear,.5*(state.xy+uv));
    base = mix(base,overlay.rgb,sat(overlay.a*state.z));
  }
  var dark = saturatedColor(base,part.shade.y)*part.shade.x;
  if ((part.maps&HAS_SHADOWLUT)!=0u) { dark = shadowAlbedo(base); }
  return Paint(base,dark);
}

fn characterRamp(cosine: f32) -> vec4f {
  if((part.maps&HAS_RAMP)==0u){
    return vec4f(1.,1.,1.,smoothstep(.25,1.,cosine));
  }
  let u = clamp(.5+.5*cosine,.002,.998);
  return textureSampleLevel(lightRamp,clampLinear,vec2f(u,.5),0.);
}

// 明暗交界和深阴影分开求。渐变图 RGB 只改色相，A 决定明暗过渡。
fn rampColor(paint: Paint, ramp: vec4f, lit: f32, visible: f32) -> vec3f {
  let dark = paint.dark * (.96*.55);
  let shadow = mix(saturatedColor(.65*dark,1.2),dark,sat(visible+ramp.a));
  let source = mix(shadow,paint.light*.96,lit);
  let chroma = max(ramp.r,max(ramp.g,ramp.b))-min(ramp.r,min(ramp.g,ramp.b));
  let colored = source * mix(vec3f(1.),ramp.rgb,chroma);
  return colored * min(1.5,brightness(source)/max(brightness(colored),.001));
}

fn cameraAxis() -> vec3f {
  return -vec3f(scene.vp[0].w,scene.vp[1].w,scene.vp[2].w);
}
fn headDirection(d: vec3f) -> vec2f {
  let f = lights.forward.xyz;
  let p = vec2f(dot(d,cross(lights.up.xyz,f)),dot(d,f));
  return p/max(length(p),.0001);
}

// 色阶图的阈值以头部正向为零度，光源越过中线时切换左右贴图。
fn faceCosine(uv: vec2f, light: vec3f) -> f32 {
  let d = headDirection(light);
  let q = vec2f(select(uv.x,1.-uv.x,d.x>=0.),uv.y);
  let values = textureSample(detailMap,linear,q).rg;
  let t = clamp(1.-d.y,.002,1.998);
  let coverage = smoothstep(max(0.,t-1.),min(1.,t),dot(values,vec2f(.5)));
  return 2.*coverage-1.+max(d.y,0.);
}

fn specularWeight(lit: f32) -> f32 {
  return mix(.55,1.,lit) * (.5+.5*lit);
}

// 粗糙度从光滑度反推。法线梯度在远处扩大高光足迹，限制高频闪烁。
fn materialSpecular(g: vec4f, base: vec3f, n: vec3f, v: vec3f, light: vec3f) -> vec3f {
  let nv = sat(dot(n,v));
  let c = cameraAxis();
  let h = normalize(light+2.*normalize(vec3f(c.xy,light.z))+3.*v);
  let nh = dot(n,h);
  let rough = 1.-g.a;
  let dx = dpdx(n);
  let dy = dpdy(n);
  let variance = min(.3*(dot(dx,dx)+dot(dy,dy)),.2);
  let a = max(.007812,rough*rough);
  let a2 = min(1.,a*a+variance);
  let divisor = nh*nh*(a2-1.)+1.;
  let d = a2 / (divisor*divisor);
  let shine = clamp(.5*d/(2.*nv+sqrt(a2)+.0001)-.000061,0.,20.);
  var f0 = mix(vec3f(.04*g.g),base,g.r);
  if ((part.maps&HAS_LOOKUP)!=0u) {
    let u = mix(d*(a2+.0001),nv*nv,part.shade.w);
    let uv = vec2f(u,1.-rough*(1.-g.r));
    f0 *= textureSampleLevel(specRamp,clampLinear,uv,0.).rgb;
  }
  return shine*f0;
}

fn studioLight(lit: f32, vertical: f32, environment: vec3f, skin: bool) -> vec3f {
  let tint = select(vec3f(1.05),vec3f(1.05,.93702,.933135),skin);
  let shade = select(select(vec3f(.8783,.9302,1.1217),vec3f(.8491,.8958,1.1509),(part.maps&HAS_RAMP)!=0u),vec3f(1.2604,.7396,.7396),skin);
  let fill = mix(shade,vec3f(1.),lit)*(.2877*vertical)*tint;
  let source = 2.*mix(vec3f(brightness(tint)),tint,lit);
  return source * lights.levels.w + fill * environment;
}

fn highlightChroma(color: vec3f) -> vec3f {
  let y = brightness(color);
  let t = clamp(y-.5,0.,.5);
  return color+(color-y)*(t*t);
}

// 无渐变图的材质按金属度分配漫反射，镜面取天空、地面与主光的解析近似。
fn reflectedToon(n:vec3f,v:vec3f,key:vec3f,g:vec4f,color:vec3f,lit:f32) -> vec3f {
  let ray = reflect(-v,n);
  let rough = 1.-g.a;
  let width = .05+.6*rough*rough;
  let sky = mix(.5,2.,smoothstep(-.5-width,.5+width,ray.z));
  let sun = smoothstep(.85-width,.85+.5*width,dot(ray,key))*6./(1.+6.*rough*rough);
  let f0 = mix(vec3f(.04*g.g),color,g.r);
  let brdf = envBrdf(f0,rough,sat(dot(n,v)));
  return (sky+sun)*brdf*(.5*.85*mix(.55,1.,lit))*vec3f(.8783,.9302,1.1217);
}

fn toonColor(i: SkinPoint, texel: vec4f, front: bool) -> vec3f {
  let role = part.surface;
  var base = linearColor(texel.rgb)*part.tint.rgb*i.color.rgb;
  if((part.maps&HAS_OVERLAY)!=0u){
    let uv=vec2f(i.uv.x,1.-i.uv.y)*part.lineUV.xy+part.lineUV.zw;
    let other=textureSample(detailMap,linear,vec2f(uv.x,1.-uv.y)).rgb;
    base += (1.-base)*other*part.emission.a;
  }
  if (role == STANDARD || role == UNLIT) { return standardColor(i,base,front); }
  let normal = normalize(i.n);
  let delta = scene.eye.xyz-i.world;
  let v = normalize(delta);
  var ao = 1.;
  if (scene.effects.z>0.) {
    ao = ambientVisibility(vec2i(i.clip.xy),1./i.clip.w);
  }
  var paint = palette(i.uv,base);
  if (role==IRIS || role==BROW) {
    let env = characterIrradiance(i.world.z,normal);
    return highlightChroma(eyeLight(i,paint,texel.a,normal,v,env));
  }
  let hair = role==HAIR;
  let face = role==FACE;
  let skin = role==SKIN || face;
  var n = normal;
  var guide = normal;
  if (hair) {
    let detail = textureSample(detailMap,linear,i.uv);
    let pair = hairNormals(normal,i.tangent,detail,i.uv,front);
    n = pair.diffuse;
    guide = pair.guide;
  } else if (!face) {
    n = surfaceNormal(i,normal)*select(-1.,1.,front);
  }
  let light = lights.axis.xyz;
  let open = keyVisibility(i.world,select(-normal,normal,front));
  let control = textureSample(controlMap,linear,i.uv);
  var mask = part.specular;
  if ((part.maps&HAS_CONTROL)!=0u && !face) { mask = control; }
  let physical = (part.maps&HAS_RAMP)==0u && role==FABRIC;
  var cosine = clamp(dot(n,light)+select(-.1,0.,physical),-1.,1.);
  var selfShadow = open;
  var limit = mask.b;
  var viewWeight = characterRamp(dot(n,cameraAxis())).a*limit*open;
  var vertical = sat(n.z+.15)*1.5+.5;
  if (skin) {
    vertical = .725;
    limit = texel.a*part.tint.a;
    var edge = part.edge.w;
    var weight = 1.;
    if (face) {
      cosine = mix(faceCosine(i.uv,light),cosine,control.g);
      let facing = headDirection(cameraAxis()).y;
      // 面向镜头时只让分区图标出的部位接收刘海阴影，侧脸逐渐恢复完整投影。
      let side = 1.-smoothstep(.25,.75,facing);
      selfShadow = mix(1.,open,max(control.b*side,control.g));
      weight = control.g;
      mask.g *= control.g;
      edge = mix(part.cheek.x,part.edge.w,control.b)*control.r*mix(sat(facing+.5),1.,control.g);
    }
    viewWeight = texel.a*mix(1.,selfShadow,weight);
    paint.light *= mix(vec3f(1.),part.edge.rgb,sat(.85*(1.-sat(dot(n,v)))*edge));
  }

  let ramp = characterRamp(cosine);
  let lit = min(limit,min(ramp.a,selfShadow));
  let diffuse = rampColor(paint,ramp,lit,viewWeight)*select(1.,1.-mask.r,physical);
  var response: vec3f;
  if (hair) {
    let sheen = hairSheen(i.uv,base,diffuse,mask,lit,guide,i.tangent,light,v);
    response = sheen.diffuse+sheen.specular;
  } else {
    var shine = materialSpecular(mask,base,n,v,light);
    if ((part.maps&HAS_HIGHLIGHT)!=0u) {
      let side = cross(lights.up.xyz,lights.forward.xyz);
      let uv = i.uv-vec2f(dot(v,side)*part.cheek.y,0.);
      shine += textureSample(highlightMap,linear,uv).rgb;
    }
    response = diffuse+shine*specularWeight(lit);
  }

  // 卡通主光按摄影曝光换算。校园六向间接光和太阳共同照亮相应方向的环境项。
  var ambient = characterIrradiance(i.world.z,n)*ao;
  let nl = sat(dot(n,scene.sun.xyz));
  if (nl>0.) {
    let solar = lighting(i.world,normal,length(delta),false);
    if (solar>0.) { ambient += scene.daylight.rgb*(nl*solar*actorVisibility(i.world,normal)); }
  }
  var color = response*studioLight(lit,vertical,ambient,skin);
  color = highlightChroma(color);
  if ((part.maps&HAS_GLOW)!=0u) {
    color += linearColor(textureSample(highlightMap,linear,i.uv).rgb)*part.emission.rgb*lights.levels.w;
  }
  if(physical) {
    color += reflectedToon(n,v,light,mask,base,lit)*lights.levels.w;
  }
  return color;
}

@fragment fn toonBlend(i: SkinPoint, @builtin(front_facing) front: bool) -> LitSurface {
  let texel = baseTexel(i);
  let alpha = texel.a*part.tint.a*i.color.a;
  let color = toonColor(i,texel,front);
  if (culled(front) || alpha <= 0. || alpha < part.cutoff) { discard; }
  return LitSurface(vec4f(color,alpha), mixedSurface);
}

@fragment fn toonLight(i: SkinPoint, @builtin(front_facing) front: bool) -> LitSurface {
  let texel = baseTexel(i);
  let color = toonColor(i,texel,front);
  if (culled(front) || texel.a*part.tint.a*i.color.a < solidThreshold()) { discard; }
  return litSkin(i,color);
}
`,ro=`@group(1) @binding(3) var detailMap: texture_2d<f32>;
@group(1) @binding(4) var lightRamp: texture_2d<f32>;
@group(1) @binding(5) var controlMap: texture_2d<f32>;
@group(1) @binding(6) var specRamp: texture_2d<f32>;
@group(1) @binding(7) var clampLinear: sampler;
@group(1) @binding(9) var highlightMap: texture_2d<f32>;
@group(1) @binding(10) var shadowLut: texture_2d<f32>;
@group(1) @binding(11) var hairlineMap: texture_2d<f32>;
@group(1) @binding(12) var emotionMap: texture_2d<f32>;
@group(1) @binding(13) var normalMap: texture_2d<f32>;
@group(0) @binding(39) var keyDepth: texture_depth_2d;

fn linearColor(c: vec3f) -> vec3f {
  return select(pow((c+.055)/1.055, vec3f(2.4)), c/12.92, c <= vec3f(.04045));
}

fn surfaceNormal(i: SkinPoint, n: vec3f) -> vec3f {
  if ((part.maps&HAS_NORMAL)==0u) { return n; }
  let texel = textureSample(normalMap,linear,i.uv);
  let xy = vec2f(texel.r*select(texel.a,1.,part.surface==STANDARD),texel.g)*2.-1.;
  let standard = part.surface==STANDARD;
  let strength = select(vec2f(part.shade.z),part.pbr.zw,standard);
  let t = i.tangent.xyz;
  let b = cross(n,t)*i.tangent.w;
  return normalize((t*xy.x*strength.x+b*xy.y*strength.y)+n*sqrt(sat(1.-dot(xy,xy))));
}

fn standardColor(i: SkinPoint, base: vec3f, front: bool) -> vec3f {
  if (part.surface == UNLIT) { return base; }
  let face = normalize(i.n) * select(-1.,1.,front);
  let n = surfaceNormal(i,face);
  let delta = scene.eye.xyz - i.world;
  let v = normalize(delta);
  let orm = textureSample(lightRamp,linear,i.uv);
  let emissive = linearColor(textureSample(controlMap,linear,i.uv).rgb)*part.emission.rgb;
  let metal = part.pbr.x*orm.b;
  let rough = part.pbr.y*orm.g;
  let nl = sat(dot(n,scene.sun.xyz));
  let h = normalize(v+scene.sun.xyz);
  let nv = sat(dot(n,v));
  let color = base*(1.-metal);
  let f0 = mix(vec3f(.04),base,metal);
  let env = envBrdf(f0,rough,nv);
  var ao = 1.;
  if (scene.effects.z>0.) { ao = ambientVisibility(vec2i(i.clip.xy),1./i.clip.w); }
  let indirectLight = color * (1.-env) * diffuseOcclusion(color,ao) + env*specularOcclusion(nv,rough,ao);
  let bounce = max(characterIrradiance(i.world.z,n),vec3f(.00065));
  let fresnel = mix(f0,vec3f(1.),fifth(1.-sat(dot(v,h))));
  let shine = ggx(sat(dot(n,h)),nv,nl,rough)*smoothstep(0.,.08,nv);
  let sun = scene.daylight.rgb * lighting(i.world,face,length(delta),false) * actorVisibility(i.world,face);
  return bounce*indirectLight + sun*(color*(1.-fresnel)*nl+fresnel*shine) + emissive;
}

fn litSkin(i: SkinPoint, color: vec3f) -> LitSurface {
  // 专用材质不再请求屏幕反射。空闲的字传两轴像素位移，A 的小数部分存蒙皮类别。
  let last = i.previous.xy/max(i.previous.w,.001)*vec2f(.5,-.5)+.5;
  let motion = last * scene.screen.xy - i.clip.xy;
  let toon = part.surface!=STANDARD && part.surface!=UNLIT;
  return LitSurface(vec4f(color,1./3.+select(0.,1.,toon)),vec2u(pack2x16float(motion),0u));
}

@fragment fn skinLight(i: SkinPoint, @builtin(front_facing) front: bool) -> LitSurface {
  let texel = textureSample(fabric,linear,i.uv);
  let base = linearColor(texel.rgb)*part.tint.rgb*i.color.rgb;
  let color = standardColor(i,base,front);
  if (culled(front) || texel.a*part.tint.a*i.color.a < solidThreshold()) { discard; }
  return litSkin(i,color);
}

@fragment fn translucent(i: SkinPoint, @builtin(front_facing) front: bool) -> LitSurface {
  let texel = textureSample(fabric,linear,i.uv);
  let base = linearColor(texel.rgb)*part.tint.rgb*i.color.rgb;
  let alpha = texel.a*part.tint.a*i.color.a;
  let color = standardColor(i,base,front);
  if (culled(front) || alpha <= 0. || alpha < part.cutoff) { discard; }
  return LitSurface(vec4f(color,alpha),mixedSurface);
}
`,io=[`float32x3`,`float32x3`,`float32x2`,`uint16x4`,`float32x4`,`float32x4`,`float32x4`,`float32x2`].map((e,t)=>({arrayStride:[12,12,8,8,16,16,16,8][t],attributes:[{shaderLocation:t,format:e,offset:0}]}));function ao(e){return v(e,_+y+se+g+ce+oe+w+ne+te+la+si+da+no+eo+to+ro+ua+ca,`人物蒙皮与材质`)}function oo(e,{rigidBoxes:t=!1,surfaces:n}){let{gpu:r}=e,i=e.actorPipelines??={},a=i.module??=ao(r),o=n?`toon`:t?`blocks`:`models`;return i[o]??=so(r,a,t,!!n)}async function so(e,t,n,r){function i(r,i,a,o,s,c){let l=o.map(e=>({format:e})),u=a===`translucent`||a===`toonBlend`;return(a===`veil`||u)&&(l[0].writeMask=GPUColorWrite.RED|GPUColorWrite.GREEN|GPUColorWrite.BLUE,a===`veil`&&(l[1].writeMask=0)),a===`veil`&&(l[0].blend={color:{srcFactor:`dst`,dstFactor:`zero`},alpha:{}}),u&&(l[0].blend={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{}}),e.createRenderPipelineAsync({label:r,layout:`auto`,primitive:{cullMode:i===`outline`?`front`:n||a===`veil`?`back`:`none`},vertex:{module:t,entryPoint:i,buffers:io,constants:n?{rigidBoxes:1}:{}},fragment:{module:t,entryPoint:a,targets:l},depthStencil:{format:o.length?ee(e):ie,stencilFront:c,stencilBack:c,depthWriteEnabled:o!==E,depthCompare:s}})}let a={probe:e.createComputePipelineAsync({label:`人物环境受光`,layout:`auto`,compute:{module:t,entryPoint:`sampleActorLight`}}),cast:i(`人物投影`,`castSkin`,`skinCutout`,[],`less`),surface:i(`人物表面`,`poseSkin`,`skinSurface`,D,`greater`),lit:i(`人物受光`,`poseSkin`,r?`toonLight`:`skinLight`,E,`equal`)};n||(a.blend=i(`透明材质`,`poseSkin`,r?`toonBlend`:`translucent`,E,`greater`)),r&&(Object.assign(a,{effect:ia(e,t,io,E,ae,ee(e)),key:i(`发下投影`,`castKey`,`skinCutout`,[],`less`),stroke:i(`描边深度`,`outline`,`inkSurface`,D,`greater`,e.features.has(`depth32float-stencil8`)?{compare:`not-equal`}:void 0),ink:i(`人物轮廓`,`outline`,`ink`,E,`equal`),veil:i(`面部叠影`,`poseSkin`,`veil`,E,`greater-equal`)}),e.features.has(`depth32float-stencil8`)&&(a.eyes=i(`眼眉`,`poseSkin`,`skinSurface`,D,`greater`,{passOp:`zero`}),a.fringe=i(`实色发束`,`poseSkin`,`skinSurface`,D,`greater`,{compare:`not-equal`})));let o=await Promise.all(Object.entries(a).map(async([e,t])=>[e,await t]));return Object.fromEntries(o)}function co(e,t,n,r){let{gpu:i}=e,a=[],o=[],s=new Map,c=ui(e,t,r),l=new Set;if(t.root.traverseVisible(e=>{e.isMesh&&!e.material.transparent&&l.add(e.geometry)}),t.root.traverseVisible(u=>{if(!u.isMesh)return;let{geometry:d,material:p}=u,m=t.surfaces?.get(p),{offset:h,joints:g}=n.add(u),_=d.uuid+`/`+(g?.join(`,`)??``);if(!s.has(_)){let{attributes:e,indices:t,format:n,count:a}=f(d,!!(m?.normal??m?.detail??p.normalMap));g&&(e[3]=e[3].map(e=>g[e])),s.set(_,{attributes:e.map(e=>r(C(i,e,GPUBufferUsage.VERTEX))),indices:r(C(i,t,GPUBufferUsage.INDEX)),format:n,count:a})}let v=m?.kind;if(v===`effect`){o.push({...s.get(_),...ra(e,c,r,m,h)});return}let y=v!==`shade`&&!(p.transparent&&l.has(d));a.push({...s.get(_),...c.part(p,m,h),mesh:u,outline:y&&m?.ink?.[0]>0&&d.hasAttribute(`_outline_normal`),order:v===`hair`?+!!m.dual:2,solid:y,layer:v===`iris`||v===`brow`?1:v===`hair`?2:0,cast:y&&v!==`iris`&&v!==`brow`&&(!m||!p.transparent),veil:v===`shade`,blend:p.transparent&&v!==`shade`})}),!a.length)throw RangeError(`模型没有可用的三角网格`);return c.finish(),{parts:a,fx:o}}var lo=class{resources=[];transforms=new p;constructor(e,t,n){let{gpu:r,actorSun:i,view:a}=e,o=e=>(this.resources.push(e),e),{parts:s,fx:c}=co(e,t,this.transforms,o);this.gpu=r,this.data=new Float32Array(this.transforms.length*32),this.palette=o(r.createBuffer({label:`人物骨骼 · 当前帧与前帧`,size:this.data.byteLength,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.STORAGE}));let l=(e,t,i,a=`solid`)=>{let o=r.createRenderBundleEncoder({colorFormats:i,depthStencilFormat:i.length?ee(r):ie,depthReadOnly:i===E,stencilReadOnly:i===E}),c=s.filter(e=>e[a]&&e.mesh.visible);a===`blend`&&c.sort((e,t)=>e.order-t.order);let l=[],u;if(e===n.surface){let t=[e,n.eyes,n.fringe];c.sort((e,t)=>e.layer-t.layer);for(let n of c)l.push([n,t[n.layer]??e]);for(let e of c)e.outline&&l.push([e,n.stroke])}else for(let t of c)l.push([t,e]);for(let[e,i]of l)i!==u&&(u=i,o.setPipeline(u),o.setBindGroup(0,x(r,u,{...t,38:this.palette}))),o.setBindGroup(1,di(r,u,e,n)),e.attributes.forEach((e,t)=>o.setVertexBuffer(t,e)),o.setIndexBuffer(e.indices,e.format),o.drawIndexed(e.count);return o.finish()};this.light=new ii(e,n,o),this.record=()=>{this.shadow=l(n.cast,{36:i.uniform},[],`cast`),this.base=l(n.surface,{0:a.uniform},D),n.key&&(this.light.shadow=l(n.key,{40:this.light.slots[40]},[],`cast`)),this.slots=null},this.record(),c.length&&(this.effectDepth=sa(r,n.effect,c,a.uniform,this)),this.prepare=(e,t,i)=>{if(this.slots===e)return;this.slots=e;let o={0:e[0],8:e[8],13:e[13],14:e[14],15:e[15],18:e[18],36:e[36],37:e[37],...this.light.slots};this.lit=[l(n.lit,o,E)],s.some(e=>e.outline)&&this.lit.push(l(n.ink,{0:a.uniform,13:e[13],...this.light.slots},E,`outline`)),this.blend=[],s.some(e=>e.veil)&&this.blend.push(l(n.veil,{0:a.uniform,16:i},E,`veil`)),s.some(e=>e.blend)&&this.blend.push(l(n.blend,o,E,`blend`)),c.some(e=>!e.depthOnly)&&this.blend.push(oa(r,n.effect,c,a.uniform,this,t))}}update(e,t){this.transforms.write(this.data,t||this.lastFrame!==e-1),this.lastFrame=e,this.gpu.queue.writeBuffer(this.palette,0,this.data)}dispose(){for(let e of this.resources)e.destroy();this.resources.length=0}},uo=class{focus=new n;ray=new n;eye=new n;side=new n;distance=0;lift=0;shoulder=0;back=0;front=!1;constructor(e,t){this.focusHeight=e*.68,this.range=Math.max(e*1.08,t*.9)}update(e,t,n,r,i,a){let{mob:o,seat:s}=e,c=e.person===2;a||=c!==this.front,this.front=c;let u=c?n.yaw+Math.PI:n.yaw,d=c?-n.pitch:n.pitch,f=e.controls===`blocks`,p=f?d:Math.max(-1.23,Math.min(.46,d-.29)),m=f?o?.id===`ghast`?8:4*e.scale:Math.max(1.2,this.range/e.scale)/Math.tan(r*Math.PI/360),h=Math.cos(p);if(this.ray.set(-Math.sin(u)*h,-Math.cos(u)*h,-Math.sin(p)),f)this.focus.copy(e.eye);else{let n=s?e.seatDrop*.68:Math.min(e.eyeDrop,this.focusHeight-.3*e.scale);this.focus.set(t.x,t.y,t.z+this.focusHeight-n)}let g=e.basins.find(e=>e.contains(t)),_=g&&!e.swimming?Math.max(0,g.level+.18-this.focus.z):0;this.lift=a?_:Math.max(_,this.lift-1.6*i),this.focus.z+=this.lift;let v=c?0:e.framing.side;this.shoulder=a?v:this.shoulder+(v-this.shoulder)*(1-Math.exp(-5*i));let y=e.framing.back;if(this.back=a?y:this.back+(y-this.back)*(1-Math.exp(-3*i)),this.shoulder>.001){let t=.75*(1-.6*this.back);this.side.set(Math.cos(u)*t,-Math.sin(u)*t,.66+.4*this.back);let n=e.body.cameraDistance(this.focus,this.side,this.shoulder);this.focus.addScaledVector(this.side,n)}let b=g&&e.swimming?l(.35,1.15,g.level-t.z):0,x=b?m-b*Math.max(0,m-g.visibility/2):m*(1+.6*this.back),S=e.body.cameraDistance(this.focus,this.ray,x),C=a?x:this.distance+(x-this.distance)*(1-Math.exp(-8*i));this.distance=Math.min(C,S);let w=o?this.distance/Math.max(.65,o.width*.8):this.distance,T=e.swimming?l(1.05,1.55,w):l(.52,1.02,w);return this.eye.lerpVectors(e.eye,this.focus,T).addScaledVector(this.ray,this.distance*T),_&&(this.eye.z=Math.max(this.eye.z,this.focus.z)),this.yaw=u,this.pitch=d+(p-d)*T-e.tilt,this.showBody=w>=(e.swimming?1.45:.91),this}},es=class e{feet=new n;origin=new n;visible=!0;snap=!0;constructor(e,t,r){this.model=t,this.bounds=new s(this.feet,Math.max(t.height,t.extent.length())+1),this.driven=!!t.settings,this.motion=new(t.Motion??d)(t),t.voices&&(this.voice=new m(t.voices,this.motion.timing)),t.rig&&(this.support=new dr(t.rig,e.world.body)),this.hands=this.support?.measure(this.motion,t.rig),this.skin=new lo(e,t,r),this.camera=new uo(t.height,t.extent.z),this.head=t.rig?.head??this.motion.head??t.vrm?.humanoid.getRawBoneNode(`head`)??u(t.scene),this.head&&(this.crown=t.height-this.head.getWorldPosition(new n).y)}static async create(t,n){return new e(t,n,await oo(t,n))}dispose(){this.voice?.stop(),this.motion.mixer.stopAllAction(),this.skin.dispose()}greet(e){this.model.effects?.greet(e),this.motion.greet()}showMask(e){let{mask:t}=this.model;if(t?.length&&t[0].visible!==e){for(let n of t)n.visible=e;this.skin.record()}}headTop(e){if(this.head)this.head.getWorldPosition(e),e.z+=this.crown;else{let{height:t,mob:n,figure:r,effects:i}=this.model;e.copy(this.motion.position),e.z+=n?t*r.scale.y+r.position.y+(i?.labelLift??0):t}return e}view(e,t,n,r){let{camera:i,feet:a}=this,o=Math.min(.075,t-(this.time??t));if(this.time=t,this.visible=(e.thirdPerson||e.directed||e.noclip)&&!e.inspecting&&!e.atPiano,this.snap=this.visible&&(!this.active||e.placement!==this.placement),this.placement=e.placement,this.active=this.visible,this.active){if(e.anchor){let{x:t,y:n,z:r}=e.frame??e.sitting??e.anchor;a.set(t,n,r)}else return a.copy(e.eye),a.z-=e.height,i.update(e,a,n,r,o,this.snap),this.support&&!e.seat&&a.lerpVectors(e.previous,e.position,e.remainder/c),this.visible=i.showBody||e.directed||e.bearing!==null,i}}record(e,t){if(!this.active){if(!e.swimming||!this.motion.stroke)return this.voice?.stop();this.feet.copy(e.position)}let n=this.driven?e.movement:void 0;this.update(e.actorPose(),e.paused?0:t,n,e.remainder),this.voice?.update(this.motion.cue,e.paused)}update(e,t,n,r=0){this.model.effects?.update(t),this.seated=e.mode===`sit`,this.origin.copy(this.feet),this.seated&&!this.model.mob&&(this.origin.z-=this.model.sitDrop??0),this.hands?.restore(),this.support?.restore(),this.motion.update(this.origin,e,t,this.snap,n,r),this.model.vrm?.update(t),this.hands&&this.motion.chair?.weight&&this.hands.capture(this.motion.chair.weight),this.support?.update(this.motion,t,this.snap),this.hands?.follow()}},ts=32*1024**2,ns=262144,rs=320,is=/^\d{4}$/;function as(e,t,{pose:n,profile:r}){let i=(t.width+r.width)/2;return Math.abs(e.x-n.x)<i&&Math.abs(e.y-n.y)<i&&e.z<n.z+r.height&&n.z<e.z+t.height}var os={claim:[`pose`],claimed:[`accepted`],chair:[`id`,`pose`],move:[`pose`],stride:[`id`,`time`,`first`,`pose`],snapshot:[`players`],join:[`room`,`version`,`id`,`profile`,`away`,`pose`,`arriving`],locate:[],located:[`pose`],occupied:[`places`],joined:[],enter:[`id`,`profile`,`away`,`pose`,`existing`],leave:[`id`],change:[`id`,`profile`],wave:[`id`],lid:[`piano`,`open`],piano:[`id`,`time`,`piano`,`notes`,`pedals`],props:[`id`,`time`,`pace`,`items`],play:[`id`,`field`,`event`,`slot`,`target`,`push`],squad:[`id`,`time`,`field`,`size`,`phase`,`starter`,`left`,`red`,`blue`,`grips`,`pickups`,`sides`,`squad`],hold:[`id`,`time`,`item`,`ready`],throw:[`id`,`time`,`number`,`item`,`at`,`push`,`seed`],burst:[`id`,`time`,`number`,`at`],hit:[`id`,`time`,`target`,`item`,`push`],slip:[`id`,`time`,`owner`,`number`],perform:[`id`,`action`,`index`],away:[`id`,`away`],teleport:[`id`,`pose`],refresh:[],needPack:[`owner`,`avatar`],packRequest:[`avatar`,`target`],packChunk:[`avatar`,`target`,`offset`,`total`,`data`],packData:[`avatar`,`id`,`offset`,`total`,`data`]},ss=new Set([`index`,`piano`,`pedals`,`field`,`starter`,`red`,`blue`,`number`,`seed`,`slot`,`size`]),cs=new Set([`open`,`accepted`,`away`,`existing`,`arriving`,`ready`]),ls=Object.keys(os),us=[`relax`,`intro`,`expression`],V=[null,`disc`,`snowball`,`peel`,`gust`,`pearl`,`blaze`],ds=[`join`,`leave`,`goal`,`shot`,`dive`,`save`,`grab`,`call`,`topple`,`size`,`pass`,`toss`],ec=[`idle`,`ready`,`kickoff`,`live`,`goal`,`over`],tc=[`idle`,`walk`,`run`,`sprint`,`sneak`,`sneaking`,`jump`,`fall`,`fly`,`climb`,`descend`,`hopWalk`,`hopRun`,`hopSprint`,`hopTurn`,`hopJump`,`sit`,`chair`,`swim`,`dive`,`down`,`slide`],nc=new TextEncoder,rc=new TextDecoder(`utf-8`,{fatal:!0}),H=12,U=14,ic=[`down`,`rest`,`special`,`up`],ac=23,oc=8;function W(e){return e.mode===`sit`?U+(e.chair?ac:0):H+(e.states?1+oc*e.states.length:0)}var sc=37,cc=26,lc=Math.PI/32768,G=Math.PI/256;function K(e,t,n){e.setInt16(t,Math.round(n.x*40)),e.setInt16(t+2,Math.round(n.y*40)),e.setUint16(t+4,Math.round(n.z*100)+1e3),e.setInt16(t+6,Math.round(n.yaw/lc)),e.setInt8(t+8,Math.max(-127,Math.min(127,Math.round(n.pitch/G)))),e.setUint8(t+10,Math.min(255,Math.round(n.speed*8))),e.setInt8(t+11,Math.round((n.head??0)/G));let r=n.chair?`chair`:n.mode;if(e.setUint8(t+9,tc.indexOf(r)|(n.states?128:0)),n.mode===`sit`){if(e.setUint16(t+H,n.seatId),!n.chair)return U;let{phase:r,elapsed:i,duration:a,front:o}=n.chair,s=t+U;e.setUint8(s,ic.indexOf(r)),e.setUint32(s+1,Math.round(i*1e3)),e.setUint16(s+5,Math.round(a*1e3)),s+=7;for(let t of[`x`,`y`,`z`,`yaw`])e.setFloat32(s,o[t]),s+=4;return 37}if(n.states){let r=t+H;e.setUint8(r++,n.states.length);for(let{id:t,phase:i,input:a,weight:o}of n.states)e.setUint8(r,t),e.setUint16(r+1,Math.round(Math.min(1,i)*65535)),e.setUint8(r+3,Math.round(o*255)),e.setInt16(r+4,Math.round((a[0]??0)*128)),e.setInt16(r+6,Math.round((a[1]??0)*128)),r+=oc}return W(n)}function uc(e,t){let n=e.getUint8(t+9),r=e.getInt16(t+6),i={x:e.getInt16(t)/40,y:e.getInt16(t+2)/40,z:(e.getUint16(t+4)-1e3)/100,yaw:r*lc,pitch:e.getInt8(t+8)*G,mode:tc[n&127],speed:e.getUint8(t+10)/8,head:e.getInt8(t+11)*G};if((i.mode===`sit`||i.mode===`chair`)&&(i.seatId=e.getUint16(t+H)),i.mode===`chair`){let n=t+U,r=ic[e.getUint8(n)],a=e.getUint32(n+1)/1e3,o=e.getUint16(n+5)/1e3;n+=7;let s={};for(let t of[`x`,`y`,`z`,`yaw`])s[t]=e.getFloat32(n),n+=4;i.mode=`sit`,i.chair={phase:r,elapsed:a,duration:o,front:s}}if(n&128){let n=t+H,r=e.getUint8(n++);i.states=[];for(let t=0;t<r;t++,n+=oc)i.states.push({id:e.getUint8(n),phase:e.getUint16(n+1)/65535,weight:e.getUint8(n+3)/255,input:[e.getInt16(n+4)/128,e.getInt16(n+6)/128]})}if(!i.mode)throw RangeError(`未知移动方式`);return i}var dc=({rest:e})=>e?25:sc;function el(e,t,n){let{index:r,own:i,take:a,rest:o,position:s,rotation:c,velocity:l,spin:u}=n;e.setUint16(t,r),e.setUint8(t+2,i),e.setUint8(t+3,a),e.setUint8(t+4,Number(o));let d=t+5;for(let t of[`x`,`y`,`z`])e.setFloat32(d,s[t]),d+=4;let f=(t,n)=>{e.setInt16(d,Math.max(-32767,Math.min(32767,Math.round(t*n)))),d+=2};for(let e of[`x`,`y`,`z`,`w`])f(c[e],32767);if(!o){for(let e of[`x`,`y`,`z`])f(l[e],256);for(let e of[`x`,`y`,`z`])f(u[e],128)}return dc(n)}function tl(e,t){let n={index:e.getUint16(t),own:e.getUint8(t+2),take:e.getUint8(t+3),rest:!!e.getUint8(t+4)},r=t=>({x:e.getFloat32(t),y:e.getFloat32(t+4),z:e.getFloat32(t+8)}),i=(t,n)=>({x:e.getInt16(t)/n,y:e.getInt16(t+2)/n,z:e.getInt16(t+4)/n});return n.position=r(t+5),n.rotation={...i(t+17,32767),w:e.getInt16(t+23)/32767},n.rest||(n.velocity=i(t+25,256),n.spin=i(t+31,128)),n}function nl(e,t){let n=e=>(e+128&255)-128;return n(e.own-t.own)||n(e.take-t.take)}function rl(e){let{type:t,players:n,places:r}=e,i=rs;t===`move`?i=2+W(e.pose):t===`stride`?i=9+W(e.first)+W(e.pose):n||r?i=1+(n??r).reduce((e,t)=>e+4+W(t.pose),0):e.data?i+=e.data.length:e.items?i+=e.items.length*sc:e.squad&&(i+=e.squad.length*cc);let a=new Uint8Array(i),o=new DataView(a.buffer),s=0;function c(e){o.setUint32(s,e),s+=4}function l(e){let t=nc.encode(e);a[s++]=t.length,a.set(t,s),s+=t.length}function u({width:e,height:t}){o.setUint16(s,Math.round(e*1e3)),o.setUint16(s+2,Math.round(t*1e3)),s+=4}a[s++]=ls.indexOf(t);for(let n of os[t]){let t=e[n];if(n===`players`||n===`places`)for(let{id:e,pose:r,profile:i}of t)n===`places`?u(i):c(e),s+=K(o,s,r);else if(n===`pose`||n===`first`)s+=K(o,s,t);else if(n===`profile`)u(t),a[s++]=t.uniform,a[s++]=t.head,a[s++]=t.fit|(t.mask?2:0),l(t.avatar),l(t.name);else if(n===`data`)a.set(t,s),s+=t.length;else if(n===`notes`)a[s++]=t.length,a.set(t.flat(),s),s+=t.length*2;else if(n===`items`){a[s++]=t.length;for(let e of t)s+=el(o,s,e)}else if(n===`pace`)o.setFloat32(s,t),s+=4;else if(n===`at`||n===`push`)for(let e of[`x`,`y`,`z`])o.setFloat32(s,t[e]),s+=4;else if(n===`grips`||n===`pickups`){a[s++]=t.length;for(let e of t)a[s++]=n===`grips`?e:V.indexOf(e)}else if(n===`sides`){a[s++]=t.length;for(let[e,n]of t)c(e),a[s++]=n}else if(n===`squad`){a[s++]=t.length;for(let{slot:e,item:n,first:r,pose:i}of t)a[s++]=e,a[s++]=V.indexOf(n),s+=K(o,s,r),s+=K(o,s,i)}else n===`action`?a[s++]=us.indexOf(t):n===`event`?a[s++]=ds.indexOf(t):n===`phase`?a[s++]=ec.indexOf(t):n===`item`?a[s++]=V.indexOf(t):ss.has(n)||cs.has(n)?a[s++]=Number(t):n===`version`||n===`room`||n===`avatar`?l(t):c(t)}return a.subarray(0,s)}function il(e){let t=new DataView(e.buffer,e.byteOffset,e.byteLength),n=0;function r(){let e=t.getUint32(n);return n+=4,e}function i(){let r=t.getUint8(n++);return n+=r,rc.decode(e.subarray(n-r,n))}function a(){let e=uc(t,n);return n+=W(e),e}function o(){let e=t.getUint16(n)/1e3,r=t.getUint16(n+2)/1e3;return n+=4,{width:e,height:r}}let s=ls[t.getUint8(n++)];if(!s)throw RangeError(`未知房间消息`);let c={type:s};for(let l of os[s])if(l===`places`)for(c.places=[];n<e.length;)c.places.push({profile:o(),pose:a()});else if(l===`players`)for(c.players=[];n<e.length;)c.players.push({id:r(),pose:a()});else if(l===`pose`||l===`first`)c[l]=a();else if(l===`profile`){let e=o(),r=t.getUint8(n++),a=t.getUint8(n++),s=t.getUint8(n++),l=i();c.profile={...e,uniform:r,head:a,fit:s&1,mask:!!(s&2),avatar:l,name:i()}}else if(l===`data`)c.data=e.subarray(n),n=e.length;else if(l===`notes`){let e=t.getUint8(n++);c.notes=Array.from({length:e},()=>[t.getUint8(n++),t.getUint8(n++)])}else if(l===`items`){let e=t.getUint8(n++);c.items=Array.from({length:e},()=>{let e=tl(t,n);return n+=dc(e),e})}else if(l===`pace`)c.pace=t.getFloat32(n),n+=4;else if(l===`at`||l===`push`){c[l]={};for(let e of[`x`,`y`,`z`])c[l][e]=t.getFloat32(n),n+=4}else if(l===`grips`||l===`pickups`){let e=t.getUint8(n++),r=Array.from({length:e},()=>t.getUint8(n++));c[l]=l===`grips`?r:r.map(e=>V[e])}else if(l===`sides`){let e=t.getUint8(n++);c.sides=Array.from({length:e},()=>[r(),t.getUint8(n++)])}else if(l===`squad`){let e=t.getUint8(n++);c.squad=Array.from({length:e},()=>({slot:t.getUint8(n++),item:V[t.getUint8(n++)],first:a(),pose:a()}))}else l===`action`?c.action=us[t.getUint8(n++)]:l===`event`?c.event=ds[t.getUint8(n++)]:l===`phase`?c.phase=ec[t.getUint8(n++)]:l===`item`?c.item=V[t.getUint8(n++)]:c[l]=ss.has(l)?t.getUint8(n++):cs.has(l)?!!t.getUint8(n++):l===`version`||l===`room`||l===`avatar`?i():r();if(n!==e.length)throw RangeError(`房间消息长度错误`);return c}function al(e){let t=[...e].map(([e,t])=>[e,t.size]),n=nc.encode(JSON.stringify(t));if(n.length>65536)throw RangeError(`共享文件目录过大`);let r=new DataView(new ArrayBuffer(4));return r.setUint32(0,n.length),new Blob([r,n,...e.values()])}async function*ol({avatar:e,target:t},n){let r=al(n);if(!(r.size>ts))for(let n=0;n<r.size;n+=ns){let i=r.slice(n,n+ns),a=new Uint8Array(await i.arrayBuffer());yield{type:`packChunk`,avatar:e,target:t,offset:n,total:r.size,data:a}}}async function sl(e){let t=new Blob(e),n=new DataView(await t.slice(0,4).arrayBuffer()).getUint32(0),r=4+n;if(n>65536||t.size>ts)throw RangeError(`共享角色包过大`);let i=JSON.parse(await t.slice(4,r).text()),a=new Map;for(let[e,n]of i){if(typeof e!=`string`||!Number.isSafeInteger(n)||n<0||r+n>t.size)throw RangeError(`角色包目录错误`);a.set(e,t.slice(r,r+n)),r+=n}if(r!==t.size)throw RangeError(`角色包长度错误`);return a}function q(e){return new Promise((t,n)=>{e.oncomplete=e.onsuccess=()=>t(e.result),e.onabort=e.onerror=()=>n(e.error)})}function cl(e,t){let n,r=()=>{if(n)return n;let r=indexedDB.open(e);return r.onupgradeneeded=()=>r.result.createObjectStore(t),n=q(r),n.then(e=>{e.onclose=()=>n=void 0},()=>{n=void 0}),n};return(e,n)=>r().then(r=>n(r.transaction(t,e).objectStore(t)))}var ll;function J(){return ll||=cl(`keyval-store`,`keyval`)}function ul(e,t=J()){return t(`readonly`,t=>q(t.get(e)))}function dl(e,t,n=J()){return n(`readwrite`,n=>(n.put(t,e),q(n.transaction)))}function eu(e,t=J()){return t(`readwrite`,t=>(e.forEach(e=>t.put(e[1],e[0])),q(t.transaction)))}function tu(e,t=J()){return t(`readwrite`,t=>(t.delete(e),q(t.transaction)))}async function nu(e,n){let r=n.model;if(!/\.(glb|vrm)$/i.test(r))return;let i=e.get(r),a=20+new DataView(await i.slice(0,20).arrayBuffer()).getUint32(12,!0),o=JSON.parse(await i.slice(20,a).text());if(!o.images?.length&&!o.animations?.length)return;let s=n.lite?.textures??512,c=`../`.repeat(r.split(`/`).length-1),l=new Map,u=i.slice(a+8);if(o.animations?.length>1){let{actionName:n,sharedActions:r}=await t(async()=>{let{actionName:e,sharedActions:t}=await import(`./motion-Chdt9DBL.js`);return{actionName:e,sharedActions:t}},__vite__mapDeps([15,8,3,7]),import.meta.url),i=new Set,a=new Set;for(let e of o.animations){let t=r.has(n(e.name??``));t||(e.extras={...e.extras,detail:!0});for(let{input:n,output:r}of e.samplers)for(let e of[n,r])i.add(e),t&&a.add(e)}let s=new Set(o.accessors.filter((e,t)=>!i.has(t)||a.has(t)).map(e=>e.bufferView)),c=[],d=0;for(let e of i){let t=o.accessors[e].bufferView,n=o.bufferViews[t];if(!n||n.buffer||n.extensions?.EXT_meshopt_compression||s.has(t)||l.has(n))continue;let r=n.byteOffset??0,i=r+Math.ceil(n.byteLength/4)*4;c.push(u.slice(r,i)),l.set(n,[`detail/actions.bin`,d]),d+=i-r}c.length&&e.set(`detail/actions.bin`,new Blob(c))}for(let[t,n]of(o.images??[]).entries()){if(n.bufferView==null)continue;let r=o.bufferViews[n.bufferView],i=r.byteOffset??0,a=u.slice(i,i+r.byteLength,n.mimeType),d=await createImageBitmap(a,{colorSpaceConversion:`none`}),f=2**Math.ceil(Math.log2(Math.max(d.width,d.height)/s));if(f>1){let i=new OffscreenCanvas(Math.max(1,d.width/f),Math.max(1,d.height/f));i.getContext(`2d`).drawImage(d,0,0,i.width,i.height);let o=`textures/`+t+`.png`,s=`detail/`+t+`.`+n.mimeType.split(`/`)[1];e.set(o,await i.convertToBlob()),e.set(s,a),l.set(r,[s,0]),n.uri=c+s,n.extras={...n.extras,lite:c+o},delete n.bufferView,delete n.mimeType}d.close()}if(!l.size)return;let d=[],f=new Map,p=0,m=0;for(let t of o.bufferViews.flatMap(e=>[e,e.extensions?.EXT_meshopt_compression]).filter(e=>e?.buffer===0).sort((e,t)=>(e.byteOffset??0)-(t.byteOffset??0))){let n=t.byteOffset??0;if(l.has(t)){d.push(u.slice(p,n)),p=n+Math.ceil(t.byteLength/4)*4,m+=p-n;let[r,i]=l.get(t);f.has(r)||(f.set(r,o.buffers.length),o.buffers.push({uri:c+r,byteLength:e.get(r).size})),t.buffer=f.get(r),t.byteOffset=i}else t.byteOffset=n-m}d.push(u.slice(p));let h=new Blob(d);o.buffers[0].byteLength=h.size;let g=new TextEncoder().encode(JSON.stringify(o)),_=Math.ceil(g.length/4)*4,v=28+_+h.size;e.set(r,new Blob([new Uint32Array([0x46546c67,2,v,_,0x4e4f534a]),g,` `.repeat(_-g.length),new Uint32Array([h.size,5130562]),h]))}var Y=new Map,ru,X=e=>`neyc:pack:`+e;async function iu(){let t=await(await e(`./assets/characters.zip`)).blob(),[n,r]=await Promise.all([Z(t),k(t)]);ru=r;let i=JSON.parse(await r.get(`mobs.json`).text());for(let{id:e,name:t,width:a}of i.mobs)Y.set(n+`#`+e,{group:`安慕希`,name:t,width:a,mob:e,portrait:r.get(`portraits/`+e+`.png`)})}async function Z(e){let t=await crypto.subtle.digest(`SHA-256`,await e.arrayBuffer());return new Uint8Array(t).toBase64({alphabet:`base64url`,omitPadding:!0})}var Q=`neyc:characters`,$=async()=>await ul(Q)??[],au=e=>ul(X(e));async function ou(e){let t=[...e.keys()].filter(e=>e!==`pack.json`).sort();return Object.fromEntries(await Promise.all(t.map(async t=>[t,await Z(e.get(t))])))}function su(e,t){return new Map([...e].filter(([e])=>cu(e,t)))}function cu(e,t){return e!==t.icon&&!e.startsWith(`detail/`)}async function lu(e,t=!1){let n=e.get(`pack.json`);if(!n&&e.size===1)return Z(e.values().next().value);let r=await ou(e);if(!n)return Z(new Blob([JSON.stringify(r)]));let i=JSON.parse(await n.text()),a=Object.keys(i.files).filter(e=>!t||cu(e,i));if(a.length!==Object.keys(r).length||a.some(e=>r[e]!==i.files[e]))throw RangeError(`角色包文件与清单不符`);return Z(n)}async function uu(e){let t=await au(e.split(`#`)[0]);return t?.has(`pack.json`)?su(t,await rt(t)):t}async function*du(e){for await(let{files:t}of nt(e)){let[e,n]=t.entries().next().value,r=t.size===1&&/\.png$/i.test(e),i=await rt(t),a;if(!i&&!r&&!t.has(`mobs.json`)){let e=[...t.keys()].find(e=>/(^|\/)ysm\.json$|\.(geo|entity)\.json$/i.test(e));e&&(i={name:(await j(t)).name,model:e})}i&&!i.files?(await nu(t,i),i.files=await ou(t),it(t,i),a=await Z(t.get(`pack.json`))):a=await lu(t);let o=i?null:await j(t),s=o?.mob?.id,c=s?a+`#`+s:a;if(Y.has(c))continue;let l=r?await ue(n):t.get(i?.icon);yield{card:{id:c,name:i?.name??o.name,skin:r,portrait:l,series:i?.series,character:i&&(i.id??i.files[i.model])},files:t,pack:i}}}async function ed(e,t){let{pack:n,files:r,card:i}=e;t!==(n.scale??1)&&(n.scale=t,it(r,n),i.id=await Z(r.get(`pack.json`)))}async function td(e,t){let n=await $(),r=n.findIndex(t=>t.id===e.id||e.character&&t.character===e.character),i=n[r];i?n[r]=i.id===e.id?{...i,...e}:e:n.push(e);let a=[[Q,n]];return t&&a.push([X(e.id.split(`#`)[0]),t]),await eu(a),i&&i.id!==e.id&&await tu(X(i.id)),n}async function nd(e){let t=(await $()).filter(t=>t.id!==e);await dl(Q,t);let n=e.split(`#`)[0];return t.some(e=>e.id.split(`#`)[0]===n)||await tu(X(n)),t}async function rd(e,t=!1){let{avatar:n}=e;if(!n)return er(e);let r=Y.get(n);if(r)return j(ru,r.mob);let[i,a]=n.split(`#`),o=await au(i);if(o)return delete e.files,j(o,a,t);if(e.files)return j(e.files,a,!0)}export{st as A,j as B,lo as C,sn as D,ct as E,ut as F,dt as I,rn as L,N as M,lt as N,dn as O,cn as P,er as R,uo as S,ei as T,ol as _,$ as a,is as b,rd as c,uu as d,nl as f,as as g,ts as h,lu as i,un as j,P as k,td as l,rl as m,du as n,su as o,il as p,nd as r,iu as s,Y as t,ed as u,al as v,oo as w,es as x,sl as y,ot as z};