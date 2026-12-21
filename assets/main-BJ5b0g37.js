import{c as e,d as t,f as n,g as r,h as i,l as a,m as o,n as s,o as c,p as l,r as u,s as d,t as f,u as p}from"./zstddec-O-8Zxqro.js";var m=[`smallPages`,`mediumPages`,`pages`,`widePages`],h=[23,11,16,25],g=[`workCat`,`meet`,`foldWalk`];function _(e,t){for(let[n,r]of h.entries())e[r]=t[m[n]];return e}function v({texturePages:e,nursery:t}){let n=new Map;for(let[t,{keys:r}]of e.entries())r.forEach((e,r)=>n.set(e,128*t+r));return new Float32Array(t.flatMap(e=>[n.get(e.color),n.get(e.normal),e.cutoff,e.strength,...e.tint,e.roughness,e.transmission,+!!e.woodInAlpha,e.desaturation,0]))}function y(e){if(e?.length!==m.length)throw Error(`校模贴图分层表缺失，请重新导出`);let t=[],n=new Set;for(let[r,{keys:i}]of e.entries()){if(!i.length||i.length>128)throw Error(`贴图分层数量超出范围`);t.push(`@group(0) @binding(${h[r]}) var ${m[r]}: texture_2d_array<f32>;`);for(let[e,a]of i.entries()){if(!/^[a-zA-Z]\w*$/.test(a)||n.has(a))throw Error(`无效的贴图名 `+a);n.add(a),t.push(`const p_${a}:i32 = ${128*r+e};`)}}for(let e of g)n.has(e)||t.push(`const p_${e}:i32 = 0;`);return t.join(`
`)+`
`}var b=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),x={0:[295,`M295 -14C446 -14 546 118 546 374C546 628 446 754 295 754C144 754 44 629 44 374C44 118 144 -14 295 -14ZM295 101C231 101 183 165 183 374C183 580 231 641 295 641C359 641 406 580 406 374C406 165 359 101 295 101Z`],1:[304.5,`M82 0H527V120H388V741H279C232 711 182 692 107 679V587H242V120H82Z`],2:[289,`M43 0H539V124H367C333 124 284 120 246 115C385 248 504 388 504 526C504 664 411 754 271 754C172 754 107 712 39 638L117 562C154 603 198 638 252 638C323 638 363 592 363 519C363 406 250 266 43 91Z`],3:[280,`M273 -14C415 -14 534 64 534 200C534 298 470 360 387 383V388C465 419 510 477 510 557C510 684 413 754 270 754C183 754 112 719 48 664L124 573C167 614 210 638 263 638C326 638 362 604 362 546C362 479 318 433 183 433V327C343 327 386 282 386 209C386 143 335 106 260 106C192 106 139 139 95 182L26 89C78 30 157 -14 273 -14Z`],4:[291.5,`M337 0H474V192H562V304H474V741H297L21 292V192H337ZM337 304H164L279 488C300 528 320 569 338 609H343C340 565 337 498 337 455Z`],5:[280.5,`M277 -14C412 -14 535 81 535 246C535 407 432 480 307 480C273 480 247 474 218 460L232 617H501V741H105L85 381L152 338C196 366 220 376 263 376C337 376 388 328 388 242C388 155 334 106 257 106C189 106 136 140 94 181L26 87C82 32 159 -14 277 -14Z`],6:[299,`M316 -14C442 -14 548 82 548 234C548 392 459 466 335 466C288 466 225 438 184 388C191 572 260 636 346 636C388 636 433 611 459 582L537 670C493 716 427 754 336 754C187 754 50 636 50 360C50 100 176 -14 316 -14ZM187 284C224 340 269 362 308 362C372 362 414 322 414 234C414 144 369 97 313 97C251 97 201 149 187 284Z`],7:[296,`M186 0H334C347 289 370 441 542 651V741H50V617H383C242 421 199 257 186 0Z`],8:[295.5,`M295 -14C444 -14 544 72 544 184C544 285 488 345 419 382V387C467 422 514 483 514 556C514 674 430 753 299 753C170 753 76 677 76 557C76 479 117 423 174 382V377C105 341 47 279 47 184C47 68 152 -14 295 -14ZM341 423C264 454 206 488 206 557C206 617 246 650 296 650C358 650 394 607 394 547C394 503 377 460 341 423ZM298 90C229 90 174 133 174 200C174 256 202 305 242 338C338 297 407 266 407 189C407 125 361 90 298 90Z`],9:[289.5,`M255 -14C402 -14 539 107 539 387C539 644 414 754 273 754C146 754 40 659 40 507C40 350 128 274 252 274C302 274 365 304 404 354C397 169 329 106 247 106C203 106 157 129 130 159L52 70C96 25 163 -14 255 -14ZM402 459C366 401 320 379 280 379C216 379 175 420 175 507C175 598 220 643 275 643C338 643 389 593 402 459Z`],"—":[454,`M49 240H859V334H49Z`]},S=[8699.600556,9281.917516,9864.234476,10391.092678,11264.568119,12207.367006,12789.683967,13372.000927,13926.588508],C=[8350,0,5860,994],w=760/957,T=802.350052246604;function E(e,t,[n,r,i,a]=[0,0,21778,994]){let o=function(e){if(!Number.isInteger(e)||e<1e3||e>9998)throw RangeError(`Expected 1000–9998`);return e+`—`+(e+1)}(t),s=e.canvas.width/i,c=e.canvas.height/a;e.save();try{e.fillStyle=`#fff`;for(let t=0;t<o.length;t++){let[i,a]=x[o[t]];e.setTransform(s*w,0,0,-c*w,s*(S[t]-n-i*w),c*(T-r)),e.fill(new Path2D(a),`evenodd`)}}finally{e.restore()}}var D={东:[0x9bdf84,`M916.0674 526.119 835.715 504.0221C810.9396 564.956 766.7458 627.2291 719.2039 665.3966C739.292 677.4494 772.1026 702.8944 787.5035 716.956C835.0454 672.0926 885.2656 598.4362 916.0674 526.119ZM1192.6138 503.3524 1124.9838 536.163C1171.1864 588.3921 1226.7635 660.7093 1250.1997 706.912L1323.8561 668.7446C1297.7415 621.8723 1239.486 552.9031 1192.6138 503.3524ZM1304.4376 194.6651H1009.8119C1020.5256 174.577 1031.2393 154.4889 1040.6137 134.4008L951.5564 102.9294C938.8339 134.4008 924.1027 165.2026 908.7018 194.6651H727.9088V271.6696H865.8471C845.759 305.1497 827.6797 330.5947 817.6357 342.6476C796.2083 370.7709 781.4771 386.8414 762.0586 392.1982C772.7722 415.6344 786.8339 457.1498 791.5211 473.8899C797.5476 467.1938 833.7062 463.1762 869.8648 463.1762H1007.8031V639.9516C1007.8031 649.3261 1004.4551 652.0045 993.0718 652.0045C981.6886 652.6741 945.53 652.0045 910.7106 650.6653C922.7634 673.4318 936.1555 709.5904 940.1731 733.0265C989.0542 733.0265 1027.2216 731.0177 1054.0058 717.6256C1081.4595 704.2336 1089.4948 682.1366 1089.4948 641.2908V463.1762H1272.9662L1273.6358 385.5022H1089.4948V299.7929H1007.8031V385.5022H887.2745C913.389 351.3524 940.1731 312.5154 965.6181 271.6696H1304.4376Z`],北:[19986600,`M1676.5806 571.652 1712.7392 654.6829 1859.3824 592.4097V731.0177H1943.0829V120.3391H1859.3824V268.3215H1700.6863V348.0044H1859.3824V510.7181C1791.0828 534.8238 1722.7833 558.26 1676.5806 571.652ZM2307.3473 291.7577 2249.0918 220.1101C2212.2636 251.5814 2162.7129 289.7489 2111.823 322.5594V120.3391H2028.1226V602.4538C2028.1226 696.8679 2050.2195 725.6609 2127.2239 725.6609C2141.9552 725.6609 2200.8803 725.6609 2216.9508 725.6609C2292.616 725.6609 2312.7042 676.1102 2320.7394 546.8767C2298.6425 542.1895 2263.1535 526.119 2243.735 510.7181C2239.0477 618.5243 2235.0301 646.6476 2208.9156 646.6476C2197.5323 646.6476 2150.66 646.6476 2139.9464 646.6476C2115.171 646.6476 2111.823 640.6212 2111.823 603.1234V406.9295C2178.1138 372.7797 2248.4222 331.9339 2307.3473 291.7577Z`],育:[29757900,`M3192.7416 660.7093V390.859H2760.8472V738.3834H2841.1996V630.5772H3111.05V660.0397C3111.05 671.423 3106.3627 675.4406 3092.301 675.4406C3079.5786 676.1102 3023.3319 676.1102 2981.8164 673.4318C2992.5301 691.5111 3003.9134 718.9649 3007.931 738.3834C3072.8825 738.3834 3119.0852 738.3834 3149.887 729.0089C3180.6887 718.9649 3192.7416 700.8855 3192.7416 660.7093ZM3111.05 455.8106V487.9516H2841.1996V455.8106ZM2841.1996 542.8591H3111.05V575H2841.1996ZM3062.1689 236.8502 3036.0543 252.9207 3072.2129 284.392 2866.6446 293.7665C2891.4199 276.3568 2916.1953 256.9383 2939.6314 236.8502ZM2999.8957 100.251 2918.8737 122.3479 2940.9706 166.5418H2677.8163V236.8502H2818.4331C2795.6666 254.9295 2775.5785 268.9911 2765.5344 275.0176C2748.1247 286.4008 2734.0631 294.4361 2719.3318 297.1145C2728.0366 319.2114 2741.4287 359.3876 2745.4463 376.7973C2775.5785 366.0837 2817.0939 364.7445 3140.5125 345.9956C3156.583 360.7269 3169.9751 374.1189 3180.0191 385.5022L3248.3187 339.9691C3219.5258 312.5154 3169.9751 271.6696 3127.79 236.8502H3273.7637V166.5418H3036.0543C3025.3407 145.1145 3011.279 119.6695 2999.8957 100.251Z`],才:[39529200,`M4107.2637 630.5772V323.8986H4259.2637V241.5374H4107.2637V109.6255H4018.2064V241.5374H3669.3428V323.8986H3935.1755C3865.5367 433.0441 3758.4001 538.8414 3646.5763 594.4186C3669.3428 613.1675 3696.127 643.9692 3710.8583 667.4054C3829.3781 597.097 3944.55 473.8899 4018.2064 349.3436V629.9076C4018.2064 643.2996 4012.8495 647.3173 3999.4575 647.3173C3985.3958 647.9869 3937.8539 647.9869 3895.6689 645.978C3907.0521 670.0838 3920.4442 706.912 3923.7922 731.0177C3990.083 731.6873 4036.2857 729.6785 4066.4178 716.2864C4096.55 702.8944 4107.2637 680.1278 4107.2637 630.5772Z`],学:[49300500,`M5053.5919 337.9603H4750.2614V407.5991H4962.5258C4938.42 422.3304 4911.6359 436.3921 4886.191 446.4361V488.6212H4630.4023V562.2776H4886.191V646.6476C4886.191 655.3525 4882.8429 658.0309 4869.4509 658.7005C4855.3892 659.3701 4805.8385 659.3701 4762.9839 657.3613C4775.0367 678.119 4790.4376 712.2688 4795.7945 735.0353C4852.7108 735.0353 4894.8958 733.6961 4926.3672 722.3129C4958.5082 710.9296 4968.5522 689.5023 4968.5522 648.6565V562.2776H5229.6977V488.6212H4968.5522V476.5683C5025.4685 448.4449 5080.376 411.6167 5121.2219 374.1189L5070.332 333.9427ZM4939.0897 102.9294 4868.1117 129.7136C4884.8517 155.8281 4902.2614 189.3083 4911.6359 215.4228H4798.4729L4823.9178 203.37C4813.2041 177.925 4786.42 141.7664 4762.9839 115.6519L4694.6843 145.7841C4711.4244 166.5418 4729.5037 192.6563 4741.5565 215.4228H4639.1072V363.4053H4714.1028V286.4008H5143.3188V363.4053H5222.332V215.4228H5125.2395C5143.3188 191.9867 5162.7373 165.2026 5180.8166 139.088L5097.7857 113.6431C5084.3937 144.4448 5061.6271 183.9515 5040.1998 215.4228H4952.4817L4991.9883 200.022C4983.2835 172.5682 4961.1866 132.392 4939.0897 102.9294Z`],校:[59071800,`M6022.6866 101.5902 5951.039 128.3744C5967.1095 149.8017 5984.5192 179.9338 5993.8937 202.7004H5842.5632V276.3568H6092.995L6046.7924 315.1938C6077.5942 344.6564 6111.7439 382.8238 6136.5193 416.304L6068.8893 398.8943C6056.1668 441.7489 6038.7571 479.9163 6015.321 514.7357C5989.8761 480.5859 5969.7879 441.7489 5955.0567 399.5639L5915.55 409.6079C5943.6734 378.8062 5971.1272 343.9868 5992.5545 309.837L5921.5765 277.0264C5895.4619 321.2202 5851.2681 375.4581 5809.7527 408.2687C5826.4928 420.3216 5851.9377 443.0881 5865.3298 458.489L5891.4443 434.3833C5911.5324 487.282 5935.6382 534.1542 5965.1007 575.6697C5922.2461 618.5243 5868.6778 652.0045 5804.3958 676.1102C5820.4663 689.5023 5844.5721 720.9737 5854.6161 738.3834C5918.2285 712.2688 5972.4664 678.7886 6016.6602 635.934C6060.1845 678.7886 6113.0831 712.2688 6176.6955 734.3657C6188.0788 711.5992 6212.1845 678.119 6230.2638 661.3789C6167.3211 643.2996 6113.7528 613.8371 6070.2285 575C6101.0303 532.1454 6125.8056 482.5947 6143.2153 426.348C6149.9114 436.3921 6155.9378 445.7665 6159.9554 453.8018L6218.8805 402.2423C6197.4532 365.4141 6150.581 314.5242 6108.3959 276.3568H6214.1933V202.7004H6030.7219L6073.5765 184.6211C6064.2021 161.1849 6043.4444 127.0351 6022.6866 101.5902ZM5758.8628 108.9558H5685.2064V241.5374H5605.5235V315.8634H5671.8143C5655.0742 397.5551 5622.2636 492.6388 5584.0962 545.5375C5596.8187 566.9648 5614.2284 603.1234 5621.594 625.2203C5645.6997 586.3833 5667.1271 528.7974 5685.2064 465.8546V737.7138H5758.8628V441.0793C5773.5941 473.2203 5788.3253 506.7005 5796.3606 529.467L5841.8936 469.8723C5829.8408 449.7841 5775.6029 360.7269 5758.8628 337.2907V315.8634H5825.8231V241.5374H5758.8628Z`],第:[68843100,`M7030.2836 121.6783 6952.6096 103.599C6934.5303 163.1938 6901.0501 222.7885 6860.2043 259.6167C6877.614 267.6519 6907.0765 283.7224 6924.4862 295.7753H6764.4509L6830.7417 271C6826.0545 256.2687 6816.68 236.8502 6805.9664 218.7709H6893.6845V161.1849H6738.3364C6744.3628 148.4625 6749.7196 135.74 6755.0765 123.0175L6682.0897 103.599C6659.3231 164.533 6618.4773 225.4669 6572.9443 263.6343C6589.6844 271 6616.4685 285.7312 6633.8782 296.4449V362.0661H6838.1073V400.2335H6658.6535C6653.2967 457.1498 6643.2527 526.119 6633.8782 572.3216H6777.1734C6724.9443 615.1763 6652.6271 652.0045 6582.9883 672.0926C6599.7284 687.4935 6622.4949 716.2864 6633.8782 735.0353C6706.865 708.2512 6781.191 662.7181 6838.1073 607.8106V738.3834H6917.1206V572.3216H7078.4951C7073.8079 609.1498 7069.1206 627.2291 7062.4246 633.9252C7056.3982 639.282 7049.7021 639.9516 7038.9885 639.9516C7026.9356 639.9516 6998.8122 639.282 6970.6889 637.2732C6983.4114 656.6917 6992.1162 687.4935 6993.4554 710.26C7028.2748 711.5992 7059.7462 710.9296 7078.4951 708.9208C7099.2528 706.912 7115.3233 700.8855 7129.385 685.4847C7146.7947 667.4054 7154.8299 623.8811 7161.5259 534.1542C7162.8652 524.7798 7163.5348 505.3613 7163.5348 505.3613H6917.1206V465.8546H7131.3938V295.7753H7064.4334L7132.733 267.6519C7126.0369 253.5903 7114.6537 236.1806 7101.9312 218.7709H7195.6757V160.5153H7016.2219C7021.5788 147.7929 7026.266 135.0704 7030.2836 121.6783ZM6728.2923 465.8546H6838.1073V505.3613H6722.9355ZM7051.7109 400.2335H6917.1206V362.0661H7051.7109ZM6645.9311 295.7753C6666.0192 275.0176 6686.7769 248.2334 6705.5258 218.7709H6725.6139C6740.3452 244.2158 6754.4069 275.0176 6760.4333 295.7753ZM6933.1911 295.7753C6952.6096 275.0176 6971.3585 248.2334 6987.429 218.7709H7014.8827C7033.6316 244.2158 7053.7197 274.348 7063.0942 295.7753Z`],八:[78614400,`M7799.8365 177.925 7710.7792 170.5594C7700.0655 353.3612 7672.6117 564.956 7540.6998 673.4318C7558.7791 688.1631 7586.9025 719.6345 7599.6249 737.7138C7746.2682 612.4979 7781.7572 382.1542 7799.8365 177.925ZM7990.0039 155.1585 7910.3211 161.1849C7914.3387 206.718 7924.3828 554.2423 8111.2022 734.3657C8127.2727 712.2688 8153.3872 692.8503 8182.1802 676.1102C8000.7176 510.7181 7992.0127 190.6475 7990.0039 155.1585Z`],十:[88385700,`M8880.4202 109.6255H8792.7021V350.6828H8533.5655V434.3833H8792.7021V738.3834H8880.4202V434.3833H9143.5745V350.6828H8880.4202Z`],二:[98156900,`M10059.091 201.3612H9572.9586V289.7489H10059.091ZM10114.6681 590.4009H9516.7119V682.1366H10114.6681Z`],届:[0x66edaec,`M11091.1385 408.2687H10915.7023V342.6476H11081.764V139.7576H10566.8387V337.2907C10566.8387 443.7577 10561.4819 594.4186 10494.5215 696.1983C10514.6096 704.2336 10550.7682 724.9913 10566.1691 737.7138C10635.8079 629.9076 10647.1912 459.1586 10647.8608 342.6476H10837.3586V408.2687H10671.2969V737.7138H10746.9621V716.956H11012.1252V737.7138H11091.1385ZM10647.8608 212.7444H11000.742V269.6607H10647.8608ZM10837.3586 528.1278H10746.9621V478.5771H10837.3586ZM10915.7023 528.1278V478.5771H11012.1252V528.1278ZM10837.3586 592.4097V646.6476H10746.9621V592.4097ZM10915.7023 592.4097H11012.1252V646.6476H10915.7023Z`],田:[0x703f410,`M11569.7485 608.4802V459.1586H11723.7573V608.4802ZM11966.8235 608.4802H11805.449V459.1586H11966.8235ZM12050.524 153.8193H11489.396V731.6873H11569.7485V689.5023H11966.8235V731.6873H12050.524ZM11569.7485 378.8062V231.4933H11723.7573V378.8062ZM11966.8235 378.8062H11805.449V231.4933H11966.8235Z`],径:[0x7990cd0,`M12653.0007 141.0968 12577.3355 110.2951C12548.5425 154.4889 12488.9478 209.3964 12437.3883 241.5374C12448.7715 258.2775 12468.19 291.0881 12476.2253 309.1674C12539.8376 268.3215 12608.1372 202.7004 12653.0007 141.0968ZM12963.0272 142.436H12679.7848V214.7532H12904.1021C12836.4721 287.0704 12726.6571 348.674 12622.1989 380.815C12638.2694 396.8855 12659.6967 427.6872 12670.4104 447.1057C12735.3619 424.3392 12800.9831 392.8678 12859.9082 353.3612C12917.4942 380.815 12985.1241 417.6432 13019.9435 443.0881L13064.1374 378.8062C13031.9964 357.3788 12975.0801 328.5859 12923.5206 305.1497C12968.384 266.3127 13006.5514 222.1189 13034.0052 171.8986L12976.4193 139.088ZM13024.6307 452.4626H12681.124V526.119H12813.7056V648.6565H12644.2958V722.3129H13061.459V648.6565H12896.7364V526.119H13024.6307ZM12663.7143 286.4008 12594.0755 256.9383C12555.2385 322.5594 12488.9478 388.1806 12430.0226 430.3656C12441.4059 449.7841 12462.1636 493.978 12466.8508 511.3877C12485.5997 496.6564 12505.0182 479.9163 12523.7672 461.1674V738.3834H12605.4588V370.7709C12627.5557 342.6476 12646.9742 314.5242 12663.7143 286.4008Z`],运:[0x82e25f4,`M13986.3599 143.1056H13642.8531V218.1013H13986.3599ZM13477.461 134.4008 13424.5623 184.6211C13461.3905 213.414 13515.6284 254.2599 13540.4038 279.0352L13596.6505 221.4493C13569.1967 198.0131 13513.6196 159.8457 13477.461 134.4008ZM13910.025 381.4846 13843.0647 412.2863 13891.9457 497.326 13729.232 510.0485C13759.3642 467.1938 13789.4964 415.6344 13812.9325 366.0837H14029.8841V291.0881H13597.3201V366.0837H13715.1703C13693.0734 421.6608 13664.2805 472.5507 13652.8972 487.9516C13639.5051 507.3701 13628.1219 520.0925 13614.7298 523.4406C13624.7738 545.5375 13638.1659 585.7137 13642.8531 602.4538C13667.6285 592.4097 13703.1175 588.3921 13928.7739 566.2952C13938.1484 584.3745 13946.1836 601.1146 13952.2101 615.1763L14024.5273 578.3481C13999.7519 528.1278 13947.5228 443.7577 13910.025 381.4846ZM13571.2055 597.097V338.6299H13410.5007V412.2863H13492.8619V600.445C13464.0689 614.5067 13432.5976 638.6124 13403.8046 667.4054L13459.3817 745.749C13487.5051 705.5728 13519.6461 663.3877 13540.4038 663.3877C13554.4655 663.3877 13577.232 683.4759 13604.6857 698.8767C13651.558 725.6609 13705.7959 733.6961 13790.166 733.6961C13863.1528 733.6961 13970.2894 729.6785 14020.5097 727.0001C14021.1793 703.564 14035.2409 661.3789 14044.6154 638.6124C13974.307 648.6565 13861.144 654.6829 13792.8444 654.6829C13719.8576 654.6829 13659.5932 651.3349 13615.3994 624.5507C13595.9809 613.8371 13582.5888 603.793 13571.2055 597.097Z`],动:[0x8c33f18,`M14683.9303 161.1849H14420.776V231.4933H14683.9303ZM14655.1373 432.3745 14590.8554 449.7841C14601.569 475.2291 14612.2827 504.0221 14621.6572 532.815L14507.8245 559.5992C14529.2518 507.3701 14550.0096 447.1057 14564.0712 389.5198H14695.9832V316.533H14398.6791V389.5198H14481.71C14466.9787 461.1674 14443.5426 528.7974 14434.8377 548.8855C14424.1241 573.6608 14414.7496 589.0617 14401.3575 593.0793C14410.732 613.1675 14422.7848 649.9957 14426.8025 664.7269C14446.221 652.6741 14475.0139 643.2996 14642.4149 599.1058L14649.7805 631.2468L14714.0625 611.1586C14700.0008 634.5948 14683.2607 656.6917 14663.1726 676.1102C14683.2607 688.8327 14710.0448 717.6256 14722.7673 737.0442C14817.851 642.63 14845.9744 501.3436 14855.3489 331.9339H14924.318C14918.2916 542.1895 14911.5956 623.8811 14896.8643 642.63C14889.4986 651.3349 14883.4722 653.3437 14872.089 653.3437C14857.3577 653.3437 14829.2343 653.3437 14797.7629 650.6653C14810.4854 672.7622 14819.8599 706.2424 14821.1991 729.0089C14856.0185 730.3481 14890.1683 730.3481 14911.5956 727.0001C14935.0317 722.3129 14950.4326 715.6168 14967.1727 692.1807C14989.9392 661.3789 14996.6352 562.9472 15003.3313 291.0881C15003.3313 281.044 15004.0009 254.9295 15004.0009 254.9295H14858.0273L14859.3665 121.0087H14779.6836L14779.014 254.9295H14704.0184V331.9339H14776.3356C14771.6484 438.4009 14757.5867 530.8062 14718.0801 603.793C14706.0272 557.5904 14679.9127 486.6124 14655.1373 432.3745Z`],会:[0x958583c,`M15815.0692 521.4317 15746.1 556.9207C15765.5185 575 15784.937 595.7578 15803.6859 616.5155L15569.9942 629.9076C15607.492 595.7578 15644.3202 557.5904 15675.122 519.4229H15957.6948V441.0793H15401.2541V519.4229H15563.2982C15527.1396 563.6168 15490.3114 599.1058 15474.9105 611.8283C15453.4831 629.9076 15439.4215 641.2908 15421.3422 644.6388C15430.7166 667.4054 15444.1087 708.9208 15448.7959 726.3305C15482.2761 713.608 15528.4788 711.5992 15860.6022 687.4935C15873.9943 705.5728 15884.708 722.9825 15892.7432 737.7138L15965.73 694.1895C15934.9282 643.2996 15873.3247 572.9912 15815.0692 521.4317ZM15566.6462 311.1762C15607.492 283.7224 15644.9898 252.9207 15678.47 220.1101C15711.2806 250.2422 15752.796 281.7136 15796.9899 311.1762ZM15747.4392 140.4272 15674.4524 105.6078C15610.1704 191.9867 15488.3025 273.6784 15360.4082 321.8898C15379.1571 337.9603 15406.6109 373.4493 15417.9941 393.5374C15453.4831 377.4669 15488.3025 360.0572 15521.1131 339.9691V384.8326H15835.1573V334.6123C15869.3071 354.7004 15904.7961 372.7797 15939.6155 386.8414C15952.3379 365.4141 15978.4525 332.6035 15996.5318 316.533C15896.7608 285.0616 15790.9634 224.1277 15725.3423 169.2202Z`],一:[1e7,`M1310.0265 373.4493H689.9735V461.1674H1310.0265Z`],三:[1e7,`M1256.4582 173.2378H745.5506V255.5991H1256.4582ZM1202.8899 388.8502H791.7532V470.5419H1202.8899ZM1291.9472 615.8459H708.0528V697.5375H1291.9472Z`],四:[1e7,`M798.1145 593.749V502.0132C814.8546 517.4141 834.9427 545.5375 842.3083 562.9472C947.4361 506.0309 961.4978 406.2599 964.8458 242.8766H1030.467V420.3216C1030.467 488.6212 1043.859 520.7621 1107.4714 520.7621C1119.5243 520.7621 1153.0045 520.7621 1165.0573 520.7621C1176.4406 520.7621 1188.4935 520.7621 1197.8679 519.4229V593.749ZM1282.9076 165.2026H717.0924V716.2864H798.1145V671.423H1197.8679V710.26H1282.9076ZM798.1145 497.326V242.8766H886.5022C884.4934 378.1365 878.4669 451.793 798.1145 497.326ZM1105.4626 421.6608V242.8766H1197.8679V451.1234C1187.1542 453.8018 1172.423 454.4714 1163.0485 454.4714C1153.6741 454.4714 1128.8987 454.4714 1119.5243 454.4714C1106.8018 454.4714 1105.4626 444.4273 1105.4626 421.6608Z`],五:[1e7,`M1114.1674 364.7445H990.2907L1007.7004 249.5726H1256.1234V170.5594H738.5197V249.5726H918.6431L902.5727 364.7445H775.3479V443.0881H889.8502C879.1365 508.7093 867.7533 571.652 855.7004 626.5595H699.6827V706.2424H1300.3173V626.5595H1170.4142C1179.7886 539.511 1188.4935 444.4273 1192.5111 366.0837L1128.8987 361.3965ZM944.7577 626.5595C955.4714 572.3216 966.8546 509.3789 977.5683 443.0881H1101.445C1097.4273 497.9956 1091.4009 564.956 1084.7049 626.5595Z`],六:[1e7,`M953.4625 448.4449 863.066 418.9824C820.881 511.3877 753.251 615.1763 690.9779 678.119C713.7444 690.8415 753.9206 717.6256 772.6695 732.3569C830.9251 662.0485 903.9119 549.5551 953.4625 448.4449ZM1129.5683 414.2952 1051.8943 451.793C1108.8106 540.1807 1187.1542 658.0309 1221.304 729.0089L1307.0133 682.1366C1267.5067 611.1586 1185.1454 497.326 1129.5683 414.2952ZM1011.0485 110.2951 926.6784 138.4184C948.1057 182.6123 975.5595 241.5374 986.9427 277.696H701.0219V361.3965H1309.0221V277.696H990.9603L1077.3392 245.555C1063.2776 209.3964 1033.1454 152.4801 1011.0485 110.2951Z`],七:[1e7,`M966.8546 585.0441V406.9295L1310.3613 356.0396L1296.9693 273.0088L966.8546 323.229V123.0175H879.1365V336.6211L689.6387 365.4141L703.0307 446.4361L879.1365 420.3216V583.7049C879.1365 687.4935 908.5991 716.956 1011.0485 716.956C1033.1454 716.956 1134.9252 716.956 1158.3613 716.956C1258.8018 716.956 1283.5772 668.7446 1294.2908 535.4934C1271.5243 530.1366 1233.3569 513.3965 1212.5992 497.326C1204.5639 612.4979 1197.8679 636.6036 1152.3348 636.6036C1130.2379 636.6036 1039.1718 636.6036 1017.7445 636.6036C973.5507 636.6036 966.8546 629.9076 966.8546 585.0441Z`],九:[1e7,`M1162.0441 617.8547V273.6784H962.5022C964.511 223.4581 964.511 171.8986 965.1806 118.3303H877.4625C877.4625 172.5682 877.4625 224.7973 876.1233 273.6784H710.7312V354.7004H870.7665C858.044 492.6388 815.1894 602.4538 676.5814 673.4318C697.3391 688.8327 723.4537 717.6256 734.8369 738.3834C892.1938 654.6829 941.0749 518.7533 957.1454 354.7004H1078.3436V617.1851C1078.3436 704.2336 1099.771 728.3393 1166.0617 728.3393C1179.4538 728.3393 1220.2996 728.3393 1234.3613 728.3393C1295.2952 728.3393 1316.053 692.1807 1323.4186 583.0353C1300.6521 577.6785 1266.5023 562.9472 1247.7534 548.2159C1245.075 632.586 1242.3966 650.6653 1225.6565 650.6653C1217.6212 650.6653 1188.1586 650.6653 1180.793 650.6653C1164.0529 650.6653 1162.0441 645.978 1162.0441 617.8547Z`],百:[1e7,`M1235.3657 297.7841H1020.4229L1042.5198 221.4493H1295.63V143.1056H704.37V221.4493H947.4361C944.0881 247.5638 939.4009 274.348 934.7136 297.7841H771.3303V738.3834H853.022V697.5375H1149.6564V738.3834H1235.3657ZM853.022 460.4978V372.1101H1149.6564V460.4978ZM853.022 532.815H1149.6564V623.2115H853.022Z`],零:[1e7,`M937.3921 283.7224H798.1145V327.2467H937.3921ZM938.0617 350.6828H783.3832V396.2159H938.0617ZM1215.2776 350.6828H1058.5903V396.2159H1215.2776ZM1199.2071 283.7224H1058.5903V327.2467H1199.2071ZM1295.63 210.7356H1037.163V188.6387H1247.4186V131.0528H750.5726V188.6387H958.1498V210.7356H704.37V335.9515H776.0176V260.9559H958.1498V362.0661H1037.163V260.9559H1221.304V335.9515H1295.63ZM987.6123 456.4802 940.0705 489.9604C953.4625 501.3436 969.533 516.0749 982.2555 529.467H772.6695V586.3833H1103.4538C1069.9736 604.4626 1031.8062 622.5419 997.6564 635.2644C953.4625 623.2115 907.9295 611.8283 869.7621 603.793L840.2995 653.3437C936.0528 675.4406 1067.2952 717.6256 1132.9163 747.0882L1164.3877 690.1719C1144.2996 682.1366 1118.8547 672.7622 1090.7313 663.3877C1145.6388 634.5948 1205.2335 598.4362 1242.0618 561.608L1191.1719 525.4494L1179.7886 529.467H1026.4493L1049.2159 512.0573C1035.8238 495.9868 1008.37 471.8811 987.6123 456.4802ZM1061.9383 402.9119 1003.0132 365.4141C929.3568 416.304 789.4096 458.489 676.9162 478.5771C693.6563 496.6564 711.066 522.1014 720.4404 539.511C808.1585 519.4229 906.5903 487.282 988.2819 446.4361C1066.6256 483.2643 1186.4846 519.4229 1274.2027 536.163C1284.9164 518.0837 1306.3437 488.6212 1323.0838 472.5507C1233.3569 461.837 1119.5243 437.7313 1049.2159 411.6167Z`]},O={14:[1998.66,2975.79,3952.92,4930.05,5907.18,6884.31,7861.44,8838.57,9815.7,10792.83,11769.96,12747.09,13724.22,14701.34],15:[1510.09,2487.22,3464.35,4441.48,5418.61,6395.74,7372.87,8350,9327.13,10304.26,11281.39,12258.52,13235.65,14212.78,15189.91],16:[1021.53,1998.66,2975.79,3952.92,4930.05,5907.18,6884.31,7861.44,8838.57,9815.69,10792.83,11769.96,12747.08,13724.21,14701.34,15678.47],17:[1021.52,1937.58,2853.64,3769.7,4685.76,5601.82,6517.88,7433.94,8350,9266.06,10182.12,11098.18,12014.24,12930.3,13846.36,14762.42,15678.48],18:[1021.53,1883.7,2745.87,3608.05,4470.22,5332.39,6194.57,7056.74,7918.91,8781.09,9643.26,10505.43,11367.61,12229.78,13091.95,13954.13,14816.3,15678.47]};function ee(e,t){let[n,r]=D[e],i=Math.round(t*1e4)-n,a=``,o=0;return r.replace(/[MLHVCZ]|[\d.]+/g,e=>e[0]>=`A`?(a=e,o=0,e):(o+=1,a===`V`||a!==`H`&&o%2==0?e:String((Math.round(e*1e4)+i)/1e4)))}function k(e){if(!Number.isInteger(e)||e<1||e>999)throw RangeError(`Expected 1–999`);let t=`东北育才学校第`+function(e){let t=`零一二三四五六七八九`,n=Math.floor(e/100),r=Math.floor(e/10)%10,i=e%10,a=n?t[n]+`百`:``;return r?a+=(!n&&r===1?``:t[r])+`十`:n&&i&&(a+=`零`),a+(i?t[i]:``)}(e)+`届田径运动会`,n=O[t.length];return{label:t,path:[...t].map((e,t)=>ee(e,n[t])).join(``)}}function te(e,t){let{path:n}=k(t),r=e.canvas.width/4096,i=e.canvas.height/208,a=new Path2D(n);e.save();try{e.setTransform(r,0,0,i,0,0),e.globalAlpha=1,e.globalCompositeOperation=`source-over`,e.fillStyle=`#000`,e.fillRect(0,0,4096,208),e.translate(0,6.656),e.scale(.2452694611,.2301276596),e.fillStyle=`#fff`,e.fill(a)}finally{e.restore()}}var ne=1e3,re=1001,ie=1002,ae=1006,oe=1008,se=1009,ce=1023,le=2300,ue=2301,de=2302,fe=2303,pe=2400,me=2401,he=2402,ge=`srgb`,_e=`srgb-linear`,et=`linear`,tt=`srgb`,nt=2e3,rt=2001;function it(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function at(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var ot={};function st(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function ct(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function lt(...e){e=st(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function ut(...e){let t=e.join(` `);t in ot||(ot[t]=!0,ct(...e))}var dt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ft=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pt=Math.PI/180,mt=180/Math.PI;function ht(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]+`-`+ft[t&255]+ft[t>>8&255]+`-`+ft[t>>16&15|64]+ft[t>>24&255]+`-`+ft[n&63|128]+ft[n>>8&255]+`-`+ft[n>>16&255]+ft[n>>24&255]+ft[r&255]+ft[r>>8&255]+ft[r>>16&255]+ft[r>>24&255]).toLowerCase()}function A(e,t,n){return Math.max(t,Math.min(n,e))}function gt(e,t){return(e%t+t)%t}function _t(e,t,n){return(1-n)*e+n*t}var en=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(A(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:ct(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(A(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this.z=A(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this.z=A(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nn.copy(this).projectOnVector(e),this.sub(nn)}reflect(e){return this.sub(nn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(A(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nn=new j,rn=new tn,an=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return ut(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(on.makeScale(e,t)),this}rotate(e){return ut(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(on.makeRotation(-e)),this}translate(e,t){return ut(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(on.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},on=new an,sn=new an().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cn=new an().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ln=function(){let e={enabled:!0,workingColorSpace:_e,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=un(e.r),e.g=un(e.g),e.b=un(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=dn(e.r),e.g=dn(e.g),e.b=dn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?et:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[_e]:{primaries:t,whitePoint:r,transfer:et,toXYZ:sn,fromXYZ:cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ge},outputColorSpaceConfig:{drawingBufferColorSpace:ge}},[ge]:{primaries:t,whitePoint:r,transfer:tt,toXYZ:sn,fromXYZ:cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ge}}}),e}();function un(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function dn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fn,pn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fn===void 0&&(fn=at(`canvas`)),fn.width=e.width,fn.height=e.height;let t=fn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=at(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=un(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(un(t[e]/255)*255):t[e]=un(t[e]);return{data:t,width:e.width,height:e.height}}return ct(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},mn=0,hn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mn++}),this.uuid=ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gn(r[t].image)):e.push(gn(r[t]))}else e=gn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?pn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ct(`Texture: Unable to serialize Texture.`),{})}var _n=0,er=new j,tr=class e extends dt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=re,i=re,a=ae,o=oe,s=ce,c=se,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_n++}),this.uuid=ht(),this.name=``,this.source=new hn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new en(0,0),this.repeat=new en(1,1),this.center=new en(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new an,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(er).x}get height(){return this.source.getSize(er).y}get depth(){return this.source.getSize(er).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?ct(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ne:e.x-=Math.floor(e.x);break;case re:e.x=e.x<0?0:1;break;case ie:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ne:e.y-=Math.floor(e.y);break;case re:e.y=e.y<0?0:1;break;case ie:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tr.DEFAULT_IMAGE=null,tr.DEFAULT_MAPPING=300,tr.DEFAULT_ANISOTROPY=1,class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=A(this.x,e.x,t.x),this.y=A(this.y,e.y,t.y),this.z=A(this.z,e.z,t.z),this.w=A(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=A(this.x,e,t),this.y=A(this.y,e,t),this.z=A(this.z,e,t),this.w=A(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(A(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var nr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/rr.setFromMatrixColumn(e,0).length(),i=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ar,e,or)}lookAt(e,t,n){let r=this.elements;return lr.subVectors(e,t),lr.lengthSq()===0&&(lr.z=1),lr.normalize(),sr.crossVectors(n,lr),sr.lengthSq()===0&&(Math.abs(n.z)===1?lr.x+=1e-4:lr.z+=1e-4,lr.normalize(),sr.crossVectors(n,lr)),sr.normalize(),cr.crossVectors(lr,sr),r[0]=sr.x,r[4]=cr.x,r[8]=lr.x,r[1]=sr.y,r[5]=cr.y,r[9]=lr.y,r[2]=sr.z,r[6]=cr.z,r[10]=lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],ie=r[7],ae=r[11],oe=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*ie,i[8]=a*C+o*D+s*te+c*ae,i[12]=a*w+o*O+s*ne+c*oe,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*ie,i[9]=l*C+u*D+d*te+f*ae,i[13]=l*w+u*O+d*ne+f*oe,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*ie,i[10]=p*C+m*D+h*te+g*ae,i[14]=p*w+m*O+h*ne+g*oe,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*ie,i[11]=_*C+v*D+y*te+b*ae,i[15]=_*w+v*O+y*ne+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(r[0],r[1],r[2]).length(),o=rr.set(r[4],r[5],r[6]).length(),s=rr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ir.copy(this);let c=1/a,l=1/o,u=1/s;return ir.elements[0]*=c,ir.elements[1]*=c,ir.elements[2]*=c,ir.elements[4]*=l,ir.elements[5]*=l,ir.elements[6]*=l,ir.elements[8]*=u,ir.elements[9]*=u,ir.elements[10]*=u,t.setFromRotationMatrix(ir),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=nt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=nt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},rr=new j,ir=new nr,ar=new j(0,0,0),or=new j(1,1,1),sr=new j,cr=new j,lr=new j,ur=new nr,dr=new tn,fr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(A(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-A(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(A(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-A(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(A(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-A(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ct(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ur.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ur,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dr.setFromEuler(this),this.setFromQuaternion(dr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fr.DEFAULT_ORDER=`XYZ`;var pr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},mr=0,hr=new j,gr=new tn,_r=new nr,ei=new j,ti=new j,ni=new j,ri=new tn,ii=new j(1,0,0),ai=new j(0,1,0),oi=new j(0,0,1),si={type:`added`},ci={type:`removed`},li={type:`childadded`,child:null},ui={type:`childremoved`,child:null},di=class e extends dt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new j,n=new fr,r=new tn,i=new j(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new nr},normalMatrix:{value:new an}}),this.matrix=new nr,this.matrixWorld=new nr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(ii,e)}rotateY(e){return this.rotateOnAxis(ai,e)}rotateZ(e){return this.rotateOnAxis(oi,e)}translateOnAxis(e,t){return hr.copy(e).applyQuaternion(this.quaternion),this.position.add(hr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ii,e)}translateY(e){return this.translateOnAxis(ai,e)}translateZ(e){return this.translateOnAxis(oi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_r.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ei.copy(e):ei.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ti.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_r.lookAt(ti,ei,this.up):_r.lookAt(ei,ti,this.up),this.quaternion.setFromRotationMatrix(_r),r&&(_r.extractRotation(r.matrixWorld),gr.setFromRotationMatrix(_r),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(lt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null):lt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ci),ui.child=e,this.dispatchEvent(ui),ui.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_r.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_r.multiply(e.parent.matrixWorld)),e.applyMatrix4(_r),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(si),li.child=e,this.dispatchEvent(li),li.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,e,ni),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ti,ri,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};di.DEFAULT_UP=new j(0,1,0),di.DEFAULT_MATRIX_AUTO_UPDATE=!0,di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},pi={h:0,s:0,l:0},mi={h:0,s:0,l:0};function hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ge){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ln.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ln.workingColorSpace){return this.r=e,this.g=t,this.b=n,ln.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ln.workingColorSpace){if(e=gt(e,1),t=A(t,0,1),n=A(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hi(i,r,e+1/3),this.g=hi(i,r,e),this.b=hi(i,r,e-1/3)}return ln.colorSpaceToWorking(this,r),this}setStyle(e,t=ge){function n(t){t!==void 0&&parseFloat(t)<1&&ct(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:ct(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);ct(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ge){let n=fi[e.toLowerCase()];return n===void 0?ct(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}copyLinearToSRGB(e){return this.r=dn(e.r),this.g=dn(e.g),this.b=dn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ge){return ln.workingToColorSpace(_i.copy(this),e),Math.round(A(_i.r*255,0,255))*65536+Math.round(A(_i.g*255,0,255))*256+Math.round(A(_i.b*255,0,255))}getHexString(e=ge){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ln.workingColorSpace){ln.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ln.workingColorSpace){return ln.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ge){ln.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(mi);let n=_t(pi.h,mi.h,t),r=_t(pi.s,mi.s,t),i=_t(pi.l,mi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new gi;gi.NAMES=fi;var ea=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(na.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(na.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=na.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,na):na.fromBufferAttribute(r,t),na.applyMatrix4(e.matrixWorld),this.expandByPoint(na);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,na),na.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ua),da.subVectors(this.max,ua),ia.subVectors(e.a,ua),aa.subVectors(e.b,ua),oa.subVectors(e.c,ua),sa.subVectors(aa,ia),ca.subVectors(oa,aa),la.subVectors(ia,oa);let t=[0,-sa.z,sa.y,0,-ca.z,ca.y,0,-la.z,la.y,sa.z,0,-sa.x,ca.z,0,-ca.x,la.z,0,-la.x,-sa.y,sa.x,0,-ca.y,ca.x,0,-la.y,la.x,0];return!ma(t,ia,aa,oa,da)||(t=[1,0,0,0,1,0,0,0,1],!ma(t,ia,aa,oa,da))?!1:(fa.crossVectors(sa,ca),t=[fa.x,fa.y,fa.z],ma(t,ia,aa,oa,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,na).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(na).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ta=[new j,new j,new j,new j,new j,new j,new j,new j],na=new j,ra=new ea,ia=new j,aa=new j,oa=new j,sa=new j,ca=new j,la=new j,ua=new j,da=new j,fa=new j,pa=new j;function ma(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pa.fromArray(e,a);let o=i.x*Math.abs(pa.x)+i.y*Math.abs(pa.y)+i.z*Math.abs(pa.z),s=t.dot(pa),c=n.dot(pa),l=r.dot(pa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ha=new ea,ga=new j,_a=new j,eo=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ha.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ga,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_a.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(_a)),this.expandByPoint(ga.copy(e.center).sub(_a))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},to=new j,no=new j,ro=new an,io=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=to.subVectors(n,t).cross(no.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(to),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ro.getNormalMatrix(e),r=this.coplanarPoint(to).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ao=new eo,oo=new en(.5,.5),so=new j,co=class{constructor(e=new io,t=new io,n=new io,r=new io,i=new io,a=new io){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=nt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){return ao.center.set(0,0,0),ao.radius=.7071067811865476+oo.distanceTo(e.center),ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(so.x=r.normal.x>0?e.max.x:e.min.x,so.y=r.normal.y>0?e.max.y:e.min.y,so.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function lo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function uo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var fo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},po=class extends fo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pe,endingEnd:pe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case me:i=e,o=2*t-n;break;case he:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case me:a=e,s=2*n-t;break;case he:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},mo=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ho=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends fo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ts(n,t,g,y,r);i[p]=_o(x,o,_,b,m)}return i}};function _o(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function es(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ts(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=_o(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=es(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ns=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),uo(e.settings)&&(n.settings={inTangents:lo(e.settings.inTangents,Array),outTangents:lo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case le:t=this.InterpolantFactoryMethodDiscrete;break;case ue:t=this.InterpolantFactoryMethodLinear;break;case de:t=this.InterpolantFactoryMethodSmooth;break;case fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return ct(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return le;case this.InterpolantFactoryMethodLinear:return ue;case this.InterpolantFactoryMethodSmooth:return de;case this.InterpolantFactoryMethodBezier:return fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;uo(this.settings)&&(rs(this.settings.inTangents,e),rs(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;uo(this.settings)&&(is(this.settings.inTangents,e),is(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(lt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){lt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){lt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&it(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){lt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===de,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,uo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rs(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function is(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ns.prototype.ValueTypeName=``,ns.prototype.TimeBufferType=Float32Array,ns.prototype.ValueBufferType=Float32Array,ns.prototype.DefaultInterpolation=ue;var as=class extends ns{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName=`bool`,as.prototype.ValueBufferType=Array,as.prototype.DefaultInterpolation=le,as.prototype.InterpolantFactoryMethodLinear=void 0,as.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}};os.prototype.ValueTypeName=`color`;var ss=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}};ss.prototype.ValueTypeName=`number`;var cs=class extends fo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ls=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cs(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName=`quaternion`,ls.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends ns{constructor(e,t,n){super(e,t,n)}};us.prototype.ValueTypeName=`string`,us.prototype.ValueBufferType=Array,us.prototype.DefaultInterpolation=le,us.prototype.InterpolantFactoryMethodLinear=void 0,us.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends ns{constructor(e,t,n,r){super(e,t,n,r)}};ds.prototype.ValueTypeName=`vector`;var fs=new j,ps=new tn,ms=new j,hs=class extends di{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new nr,this.projectionMatrix=new nr,this.projectionMatrixInverse=new nr,this.coordinateSystem=nt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fs,ps,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fs,ps,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fs,ps,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fs,ps,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new j,_s=new en,ec=new en,tc=class extends hs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mt*2*Math.atan(Math.tan(pt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,_s,ec),t.subVectors(ec,_s)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nc=class extends hs{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rc=RegExp(`[\\[\\]\\.:\\/]`,`g`),ic=`[^\\[\\]\\.:\\/]`,ac=`((?:WC+[\\/:])*)`.replace(`WC`,ic),oc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ic),sc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ic),cc=RegExp(`^`+ac+`([^\\[\\]:\\/]+)?`+oc+sc+`$`),lc=[`material`,`materials`,`bones`,`map`],uc=class{constructor(e,t,n){let r=n||dc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(rc,``)}static parseTrackName(e){let t=cc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);lc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ct(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){lt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){lt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){lt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){lt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){lt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){lt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){lt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){lt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){lt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){lt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dc.Composite=uc,dc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dc.prototype.GetterByBindingType=[dc.prototype._getValue_direct,dc.prototype._getValue_array,dc.prototype._getValue_arrayElement,dc.prototype._getValue_toArray],dc.prototype.SetterByBindingTypeAndVersioning=[[dc.prototype._setValue_direct,dc.prototype._setValue_direct_setNeedsUpdate,dc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dc.prototype._setValue_array,dc.prototype._setValue_array_setNeedsUpdate,dc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dc.prototype._setValue_arrayElement,dc.prototype._setValue_arrayElement_setNeedsUpdate,dc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dc.prototype._setValue_fromArray,dc.prototype._setValue_fromArray_setNeedsUpdate,dc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?ct(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function fc(e,t,n){return{ids:t.map(t=>e.indexOf(t)+1).filter(Boolean),distance:n,bounds:new eo,seen:!1,hidden:!1}}function pc(e=Math.random){let t=e();if(t<.1)return 325;let n=1+Math.floor((t-.1)/.9*998);return n<325?n:n+1}var mc=class{constructor({first:e,last:t,ms:n},r){this.range=[e,t],this.visible=!0,this.positions=[],this.active=!1,this.duration=0,this.ends=n.map(e=>this.duration+=e);for(let n=0;n<r.length;n+=20){let i=r[n+15];i<e||i>t||this.positions.push(new j().fromArray(r,n+16))}}observe(e,t){this.active=this.visible&&this.positions.some(n=>e.distanceToSquared(n)<144&&t.containsPoint(n))}frame(e){if(!this.active||!this.visible)return 0;let t=Math.floor(e*1e3)%this.duration;return this.ends.findIndex(e=>t<e)}},hc=class{constructor(e,t,n=Math.random){this.random=n,this.meet=e.meet||[],this.notices=e.notices?new mc(e.notices,t):null,this.plaques=fc(e.labels,[`行管中心 · 左右门牌`],23),this.roof=fc(e.labels,[...[...`唯美品格`].map(e=>`唯美品格 · 屋顶字 · `+e),...[`左`,`右`].map(e=>`唯美品格 · 画面`+e+`塔 · 字牌背面钢架`)],165),this.banner=fc(e.labels,[`第八十二届田径运动会 · 主席台下幅`],76),this.ceremony=fc(e.labels,[`体育馆 · 活动横幅 · 2018—2019开学典礼`],56),this.groups=[this.plaques,this.roof,this.banner,this.ceremony];let r=new Map;for(let e of this.groups)for(let t of e.ids)r.set(t,e);let i=new eo;for(let e=0;e<t.length;e+=20){let n=t[e+15];if(!n)continue;let a=r.get(n);a&&(i.center.fromArray(t,e+16),i.radius=t[e+19]+.45,a.bounds.union(i))}}configure(e,t,n){if(this.quantum!==t||this.sports!==n){if(this.quantum!==t){this.quantum=t;for(let e of[this.plaques,this.roof])e.seen=!1,e.hidden=t&&this.random()>=.5;this.ceremony.seen=!1,t&&this.ceremony.ids.length&&e.maps.printYear(this.year()),e.world.signs?.enable(t)}this.sports=n,this.banner.seen=!1,n&&e.maps.printEdition(t?pc(this.random):82),this.apply(e)}}year(){return 2e3+Math.floor(this.random()*100)}apply(e){let t=[];this.plaques.hidden&&t.push(...this.plaques.ids),this.roof.hidden&&t.push(...this.roof.ids),this.quantum||t.push(...this.ceremony.ids),e.hideParts(t,this.sports?[]:this.meet,this.notices?.visible===!1?this.notices.range:[])}observe(e,t,n){if(!this.quantum)return;let r=!1;for(let i of this.groups){if(i===this.banner&&!this.sports)continue;let{bounds:a,distance:o}=i;if(!a.isEmpty()){if(!i.seen)i.seen=n.distanceToSquared(a.center)<o**2&&t.containsPoint(a.center);else if(!t.intersectsSphere(a)){if(i.seen=!1,i===this.banner)e.maps.printEdition(pc(this.random));else if(i===this.ceremony)e.maps.printYear(this.year());else{let e=this.random()>=.5;e!==i.hidden&&(r=!0),i.hidden=e}}}}r&&this.apply(e)}};function gc(e,t){let n=[];for(let r=0;r<t.length;){let i=t[r++];for(;r<t.length&&t[r]===t[r-1]+3;)r++;let a=e.slice(i,t[r-1]+3);n.push({byte:i*4,original:a,blank:new Uint32Array(a.length)})}return n}var _c=class{constructor(e,t,n,r=Math.random){this.write=n,this.random=r,this.items=e.map(([e,n,r,...i])=>({bounds:new eo(new j(e,n,r),.35),runs:gc(t,i),changed:!1,seen:!1})),this.enabled=!1}set(e,t){if(e.changed!==t){e.changed=t;for(let{byte:n,blank:r,original:i}of e.runs)this.write(n,t?r:i)}}enable(e){if(this.enabled===e)return;if(this.enabled=e,!e){for(let e of this.items)this.set(e,!1),e.seen=!1;return}let t=this.items.slice(),n=Math.ceil(t.length/6);for(let e=0;e<n;e++){let e=Math.floor(this.random()*t.length);this.set(t.splice(e,1)[0],!0)}}observe(e,t){if(this.enabled)for(let n of this.items){let{center:r}=n.bounds;if(!n.seen)n.seen=t.distanceToSquared(r)<144&&e.containsPoint(r);else if(!e.intersectsSphere(n.bounds)){n.seen=!1;let t=this.items.filter(t=>!e.intersectsSphere(t.bounds)),r=t[Math.floor(this.random()*t.length)],i=n.changed;this.set(n,r.changed),this.set(r,i)}}}},el=[[.12,.36,.46,0],[.48,.72,.72,0],[1,1.12,1,0],[1,1.72,1.64,11]];function tl(e,t){let n=0;for(let[r,i]of e.entries())i[3]=n,n+=i[4],t.has(r)&&(n+=i[4]);return n}var nl=540/Math.tan(34*Math.PI/180),rl=0,il=1,al=2,ol=3,sl=4,cl=5,ll=6;function ul(e){let t=e.batches.map(e=>e.slice()),n=new Uint32Array(t.length*7),r=new Float32Array(n.buffer),i=new Set(e.lawnBatches),a=new Set(e.panes),o=new Set(e.litter),s=new Set([...o,...e.cutouts]);for(let[i,a,o,c,l]of e.lod){let e=i*7+Number(n[i*7]!==0);n[e]=t.length,r[e+2]=c/nl,s.has(i)&&s.add(t.length),t.push([a,o,t[i][2],0,l,t[i][5],t[i][6]])}let c=[[],[]];for(let[t,l]of e.batches.entries()){let e=t*7,u=rl;a.has(t)?u=cl:i.has(t)?u=al:l[6]?u=sl:l[5]?u=il:o.has(t)&&(u=ol,r[e+2]=1/nl),u===rl&&s.has(t)&&(u=ll);let d=n[e]||t,f=u===il?t:d,p=u===il?d:n[e+1]||d;c[0].push(f),c[1].push(p),n.set([f,p,u],e+4)}return{rows:t,lod:n,end:tl(t,i),cutouts:s,shadowLOD:c}}function*dl(e,t){let{segments:n,size:r,stride:i}=e.chunks.geometry,a=new Set(e.batches.map(e=>e[2]*i)),o=[n.length],s=r;for(let e=n.length-1;e>0;e--){let t=n[e];for(let[,e]of t[5]?.copies??[])s=Math.min(s,e*i);t[2]<=s&&a.has(t[2])&&o.push(e)}let c=e=>n[e]?.[2]??r,l=0;for(;l<n.length;){let e=c(l),r=o.find(n=>c(n)-e<=t);if(r===void 0||r<=l)throw Error(`单组校园模型超过显卡缓冲区上限，无法载入校园。`);let a=e/i,s=n.slice(l,r).map(t=>{let n=t.slice();n[2]-=e;let r=n[5];if(r?.copies){let e=r.copies.map(([e,t,n])=>[e,t-a,n]);n[5]={...r,copies:e}}return n});yield{base:a,stride:i,size:c(r)-e,segments:s},l=r}}function*fl(e,t){for(let[n,r]of Object.entries(e.chunks))if(n===`geometry`&&r.size>t)for(let r of dl(e,t))yield[n,r];else yield[n,r]}function pl(e,t,n,r){let i=[],a=new Uint32Array(e.length*6);for(let[o,[,s,c,l]]of e.entries()){let{stream:e,offset:u}=t.locations.get(c);i.push(e),a.set([s,0,r[o],u,n?l:0,l],o*6)}return{commands:a,streams:i}}var ml=25165824;function hl({batches:e,plainMeshes:t,chunks:n}){let r=new ArrayBuffer(Math.min(n.geometry.size,ml)),i=new Set(t),a=new Map,o=0,s=0;return{staging:r,upload:function(t,n,c){let l=new Uint32Array(r,0,c/4),u=n+l.length/7,d={count:0},f={count:0},p=[];for(;o<e.length&&e[o][2]<u;){let t=o++,n=e[t][2],r=(e[o]?.[2]??u)-n,s=i.has(t)?d:f,c=s.count;a.set(n,{stream:s,offset:c}),p.push({start:n,n:r,stream:s,offset:c}),s.count+=r}if(!p.length)return;let m=f.count+d.count,h=t.createBuffer({label:`网格顶点`,size:20*m+8*f.count,usage:GPUBufferUsage.VERTEX,mappedAtCreation:!0});f.buffer=d.buffer=h,f.start=0,d.start=20*f.count,f.uv=20*m,s=Math.max(s,d.count*8);let g=new Uint32Array(h.getMappedRange());for(let{start:e,n:t,stream:r,offset:i}of p){let a=r.start/4+5*i,o=f.uv/4+2*i,s=(e-n)*7,c=s+t*7;for(;s<c;s+=7)g[a++]=l[s],g[a++]=l[s+1],g[a++]=l[s+2],g[a++]=l[s+3],g[a++]=l[s+4],r===f&&(g[o++]=l[s+5],g[o++]=l[s+6])}h.unmap()},finish:function(e){let t=s&&e.createBuffer({label:`共用空 UV`,size:s,usage:GPUBufferUsage.VERTEX});return{locations:a,zeroUV:t}}}}function gl({batches:e,lod:t,chunks:n,signStrokes:r=[]}){let i=n.geometry.size/n.geometry.stride,a=e.map((t,n)=>(e[n+1]?.[2]??i)-t[2]>65536),o=e.map(([e,t],n)=>({id:n,start:e,count:t}));for(let[e,n,r]of t)o.push({id:e,start:n,count:r});let s=r.map(([e,t,n,...r])=>[e,t,n,...r.map(e=>{let t=o.findLastIndex(t=>t.start<=e);return a[o[t].id]=!0,{i:t,offset:e}})]),c=o.map(({id:e})=>a[e]),l=0,u=o.map(({count:e},t)=>{let n=l;return c[t]&&(l+=e),n}),d=l*2;for(let[e,t]of o.entries())c[e]||(u[e]=d,d+=t.count);let f=Math.ceil(d/2)*4;for(let e of s)for(let t=3;t<e.length;t++){let{i:n,offset:r}=e[t];e[t]=u[n]+r-o[n].start}return{size:f,first:u,wide:c,signs:s,writer:function(e){let t=new Uint32Array(e),n=new Uint16Array(e),r=0;return(e,i)=>{let a=e+i.length;for(let s=e;s<a;){let l=o[r],d=Math.min(a,l.start+l.count);(c[r]?t:n).set(i.subarray(s-e,d-e),u[r]+s-l.start),d===l.start+l.count&&r++,s=d}}}}}var _l;async function eu(e){if(!_l){let e=new f;_l=e.init().then(()=>e)}let t=await fetch(e);if(!t.ok)throw Error(`无法读取校园光照图集 `+e.pathname);let[n,r]=await Promise.all([_l,t.arrayBuffer()]);return n.decode(new Uint8Array(r))}var tu=`
struct Quad { @builtin(position) clip: vec4f, @location(0) uv: vec2f }
@vertex fn quad(@builtin(vertex_index) i: u32) -> Quad {
  let p = vec2f(f32((i<<1u)&2u),f32(i&2u));
  return Quad(vec4f(p*2.-1.,0.,1.),vec2f(p.x,1.-p.y));
}
`;function nu(e,t,n){let r=e.createBuffer({size:t.byteLength,usage:n,mappedAtCreation:!0});return new Uint8Array(r.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),r.unmap(),r}function ru(e,t,n,r,i,a=0){return e.createTexture({label:t,format:n,size:[r,i],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|a})}function iu(e,t,n){let r=e.createShaderModule({label:n,code:t});return r.getCompilationInfo().then(e=>{for(let t of e.messages)console[t.type===`error`?`error`:`warn`](n,t.lineNum,t.linePos,t.message)}),r}function au(e,t,n,...r){return e.createRenderPipelineAsync({label:n,layout:`auto`,vertex:{module:t,entryPoint:`quad`},fragment:{module:t,entryPoint:n,targets:r.map(e=>({format:e}))}})}function ou(e,t,n,r){let i=e.beginRenderPass({label:t.label,colorAttachments:[{view:r,loadOp:`clear`,storeOp:`store`}]});i.setPipeline(t),i.setBindGroup(0,n),i.draw(3),i.end()}function su(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:Object.entries(n).flatMap(([e,t])=>t?[{binding:Number(e),resource:t instanceof GPUBuffer?{buffer:t}:t}]:[])})}var cu={source:`校园 · 校舍与室外环境 · 12-21 13:19:18`,sky:[-.152502,-.069676,.163502,.47534],probes:[{name:`第一餐厅`,eye:[-112.43,29.53,2.27],center:[-115.607,27.138,2.203],extent:[16.585,9.65,1.56],axis:[.4686158,.8834021],lighting:[-.035091,.016534,.085252,.282757]},{name:`第一餐厅二层`,eye:[-115.886,24.585,6.73],center:[-114.788,25.312,6.66],extent:[17.815,10.529,1.56],axis:[.4686158,.8834021],lighting:[-.003304,-.015238,.101312,.318604]},{name:`第一餐厅三层`,eye:[-115.886,24.585,10.48],center:[-114.788,25.312,10.41],extent:[17.815,10.529,1.56],axis:[.4686158,.8834021],lighting:[66e-6,-.01676,.10396,.315551]},{name:`科高门厅`,eye:[-114.104,-110.333,2.35],center:[-113.822,-110.527,2.407],extent:[6.62,3.62,1.709],axis:[.4673127,.8840921],lighting:[-.002183,.002289,.085943,.153009]},{name:`科高前环廊`,eye:[-119.85,-107.295,2.35],center:[-119.993,-107.265,4.819],extent:[9.09,3.36,4.121],axis:[.4673127,.8840921],lighting:[.009569,.002963,-576e-6,.051716]},{name:`科高中庭`,eye:[-126.33,-103.83,3.35],center:[-128.793,-102.568,6.997],extent:[7.24,6.615,6.82],axis:[.4673127,.8840921],lighting:[-.006847,.015969,.027292,.048]},{name:`新疆部圆厅`,eye:[135.54,8.19,2.53],center:[135.542,8.194,9.714],extent:[8.5,8.5,8.822],axis:[.8819624,-.4713198],lighting:[.009882,.003346,.007351,.057694]},{name:`游泳馆门厅`,eye:[149.635,72.689,2.794],center:[151.678,70.043,2.643],extent:[12.145,7.554,1.34],axis:[.8827017,-.4699338],lighting:[-.055395,-.103874,.02819,.240532]},{name:`泳池`,eye:[184.45,94.937,4.595],center:[184.45,94.937,8.445],extent:[29.376,14.762,5.325],axis:[.8827017,-.4699338],lighting:[.001045,.00713,.022455,.162295]},{name:`跳水区`,eye:[217.335,79.98,5.55],center:[220.253,79.1,8.835],extent:[9.67,11.905,5.715],axis:[.8827017,-.4699338],lighting:[-.029666,.031482,574e-6,.050565]},{name:`体育馆训练区`,eye:[102.651,100.342,2.745],center:[96.333,98.56,3.849],extent:[7.97,8.138,2.541],axis:[.8827017,-.4699338],lighting:[-.026574,.006562,.083123,.128121]},{name:`体育馆北乒乓与攀岩`,eye:[112.534,127.844,2.745],center:[110.185,124.58,3.849],extent:[7.97,8.69,2.541],axis:[.8827017,-.4699338],lighting:[.016297,-.022983,.076911,.116767]},{name:`体育馆主场`,eye:[139.061,93.296,3.433],center:[127.509,98.346,11.811],extent:[19.47,26.45,10.508],axis:[.8827017,-.4699338],lighting:[-.131164,.059214,-.195459,.258803]},{name:`高中部前厅`,eye:[-39.31376,-15.16853,2.85321],center:[-39.238028,-15.499528,7.2212],extent:[7.195,7.958,5.9088],axis:[.9783985,.2067278],lighting:[.020139,-.044051,.001059,.156437]},{name:`高中部主梯`,eye:[-40.82473,-8.52693,2.88],center:[-40.309159,-10.967052,7.85622],extent:[3.616,10.748,6.54378],axis:[.9783985,.2067278],lighting:[.028792,.013721,.04552,.162918]},{name:`国际部圆厅`,eye:[36.66186,-98.42253,2.99],center:[36.80741,-98.14833,3.0515],extent:[6.33933,3.40694,1.7335],axis:[.88328087,-.46884423],lighting:[-.100778,-.178532,.045835,.215811]},{name:`国际部二层连廊`,eye:[35.79241,-99.65529,7.159],center:[36.23289,-99.2307,7.0445],extent:[9.17097,2.68155,1.6075],axis:[.88328087,-.46884423],lighting:[-.177434,-.291143,.096941,.432367]},{name:`国际部图书馆`,eye:[43.8191,-87.23151,1.716],center:[44.07072,-83.93169,2.5155],extent:[12.76685,12.36565,2.4195],axis:[.88328087,-.46884423],lighting:[.018389,.013337,-.053607,.265046]},{name:`国际部小剧场`,eye:[44.15133,-83.77981,6.76],center:[44.00801,-84.04983,9.801],extent:[12.53169,12.22305,4.667],axis:[.88328087,-.46884423],lighting:[.005829,.012272,-.014351,.124328]},{name:`dp04`,eye:[-83.224,-218.591,1.506],radius:46,lighting:[-.061857,-.015469,.071243,.19391]},{name:`dp24`,eye:[-52.732,-135.72,1.576],radius:33,lighting:[-.102733,-.061728,.021532,.339804]},{name:`dp27`,eye:[-40.867,-116.095,1.378],radius:35,lighting:[-.022583,-.031053,.040418,.08509]},{name:`dp34`,eye:[-158.564,-76.535,1.538],radius:54,lighting:[-.025771,.010956,.052048,.142885]},{name:`dp40`,eye:[-13.625,11.83,1.516],radius:43,lighting:[-.020688,-.057852,.043151,.136602]},{name:`dp42`,eye:[53.389,43.613,1.494],radius:42,lighting:[-.0358,-.023422,.1167,.126879]},{name:`dp43`,eye:[-38.084,97.136,1.508],radius:55,lighting:[-.141202,-.005096,.084525,.358389]},{name:`dp46`,eye:[13.951,194.67,4.59],radius:61,lighting:[-.129338,-.083734,.009114,.414336]},{name:`dp47`,eye:[83.227,118.591,1.504],radius:44,lighting:[-.108411,-.019434,.030872,.246744]},{name:`dp51`,eye:[123.636,-11.703,1.489],radius:41,lighting:[-.122301,-.06743,.08548,.370612]},{name:`dp52`,eye:[94.563,-59.725,1.522],radius:41,lighting:[.030684,-.003966,.026478,.117684]},{name:`dp53`,eye:[7.357,-142.353,1.703],radius:52,lighting:[-.054448,-.042903,.148991,.249624]},{name:`dp88`,eye:[-81.736,-127.994,1.466],radius:39,lighting:[.006576,.019421,.04032,.275726]},{name:`dp91`,eye:[39.846,-187.479,1.523],radius:57,lighting:[-.044614,-.035802,.135624,.182993]},{name:`dp92`,eye:[74.395,-117.248,1.522],radius:53,lighting:[.023035,-.025489,.060388,.077791]},{name:`hp010`,eye:[-133.384,-48.891,14.941],radius:60,lighting:[-.134665,-.051536,.171701,.376814]},{name:`hp011`,eye:[-35.018,-50.735,14.836],radius:46,lighting:[-.167121,.005001,.160978,.368542]},{name:`hp012`,eye:[86.723,-29.663,16.239],radius:53,lighting:[-.122783,-.019535,.127687,.418872]},{name:`hp1`,eye:[-21.339,98.779,13.147],radius:72,lighting:[-.183028,-.046473,.158104,.388385]}],windows:JSON.parse(`{"color":[0.84,0.93,1.0],"panes":[[-32.605339,-12.686225,14.24859,6.5,-0.953424,-0.301632,0.527785,0.332821],[-32.605339,-12.686225,14.784359,6.5,-0.953424,-0.301632,0.527785,0.202949],[-33.962116,-10.218822,14.24859,6.5,-0.76542,-0.643531,0.527786,0.33282],[-33.962116,-10.218822,14.784359,6.5,-0.76542,-0.643531,0.527786,0.202948],[-36.159859,-8.458459,14.24859,6.5,-0.460887,-0.887459,0.527784,0.332821],[-36.159859,-8.458459,14.784359,6.5,-0.460887,-0.887459,0.527784,0.202949],[-45.890541,-11.536924,14.24859,6.5,0.887459,-0.460887,0.527785,0.332821],[-45.890541,-11.536924,14.784359,6.5,0.887459,-0.460887,0.527785,0.202949],[-46.675858,-14.241033,14.24859,6.5,0.996279,-0.086188,0.527785,0.332821],[-46.675858,-14.241033,14.784359,6.5,0.996279,-0.086188,0.527785,0.202949],[-46.366592,-17.039833,14.24859,6.5,0.953425,0.301631,0.527786,0.33282],[-46.366592,-17.039833,14.784359,6.5,0.953425,0.301631,0.527786,0.202948],[-45.009808,-19.507238,14.24859,6.5,0.76542,0.643531,0.527786,0.33282],[-45.009808,-19.507238,14.784359,6.5,0.76542,0.643531,0.527786,0.202948],[-42.812069,-21.267603,14.24859,6.5,0.460887,0.887459,0.527787,0.332819],[-42.812069,-21.267603,14.784359,6.5,0.460887,0.887459,0.527787,0.202948],[-40.107964,-22.052931,14.24859,6.5,0.086188,0.996279,0.527785,0.33282],[-40.107964,-22.052931,14.784359,6.5,0.086188,0.996279,0.527785,0.202949],[-37.309158,-21.743656,14.24859,6.5,-0.301632,0.953424,0.527786,0.33282],[-37.309158,-21.743656,14.784359,6.5,-0.301632,0.953424,0.527786,0.202948],[-34.841759,-20.386875,14.24859,6.5,-0.643532,0.765419,0.527785,0.332821],[-34.841759,-20.386875,14.784359,6.5,-0.643532,0.765419,0.527785,0.202949],[-33.08139,-18.189135,14.24859,6.5,-0.887459,0.460887,0.527784,0.332821],[-33.08139,-18.189135,14.784359,6.5,-0.887459,0.460887,0.527784,0.202949],[-32.296066,-15.485028,14.24859,6.5,-0.996279,0.086188,0.527785,0.33282],[-32.296066,-15.485028,14.784359,6.5,-0.996279,0.086188,0.527785,0.202949],[-42.074051,-0.203304,5.471025,3.8,0.076513,-0.997069,0.022087,1.046076],[-39.97023,-0.653148,5.471025,3.8,-0.477571,-0.878593,0.022089,1.045952],[-40.048992,-0.612115,5.471025,3.8,-0.45689,-0.889523,0.06696,1.046034],[-40.168842,-0.553196,5.471025,3.8,-0.425321,-0.905043,0.066961,1.046026],[-40.290688,-0.49853,5.471025,3.8,-0.393226,-0.919442,0.066962,1.046006],[-40.414383,-0.448183,5.471025,3.8,-0.360643,-0.932704,0.06696,1.046045],[-40.539776,-0.402218,5.471025,3.8,-0.327615,-0.944811,0.06696,1.046046],[-40.666702,-0.360691,5.471025,3.8,-0.294181,-0.95575,0.066964,1.045982],[-40.795013,-0.323654,5.471025,3.8,-0.260383,-0.965505,0.066958,1.046072],[-40.924545,-0.291154,5.471025,3.8,-0.226263,-0.974066,0.066964,1.04598],[-41.055145,-0.263229,5.471025,3.8,-0.191863,-0.981422,0.06696,1.046038],[-41.186642,-0.239915,5.471025,3.8,-0.157225,-0.987563,0.066961,1.046024],[-41.318882,-0.221241,5.471025,3.8,-0.122393,-0.992482,0.066961,1.046021],[-41.451691,-0.20723,5.471025,3.8,-0.087409,-0.996172,0.066962,1.046012],[-41.584915,-0.197898,5.471025,3.8,-0.052318,-0.99863,0.06696,1.046045],[-41.718384,-0.193258,5.471025,3.8,-0.017161,-0.999853,0.06696,1.046038],[-41.851933,-0.193315,5.471025,3.8,0.018016,-0.999838,0.06696,1.046036],[-41.985397,-0.198069,5.471025,3.8,0.053172,-0.998585,0.066962,1.046012],[-42.074051,-0.203304,9.451025,3.8,0.076513,-0.997069,0.022087,1.046076],[-39.97023,-0.653148,9.451025,3.8,-0.477571,-0.878593,0.022089,1.045952],[-40.048992,-0.612115,9.451025,3.8,-0.45689,-0.889523,0.06696,1.046034],[-40.168842,-0.553196,9.451025,3.8,-0.425321,-0.905043,0.066961,1.046026],[-40.290688,-0.49853,9.451025,3.8,-0.393225,-0.919442,0.06696,1.046036],[-40.414383,-0.448183,9.451025,3.8,-0.360643,-0.932704,0.06696,1.046045],[-40.539776,-0.402218,9.451025,3.8,-0.327615,-0.944811,0.06696,1.046046],[-40.666702,-0.360691,9.451025,3.8,-0.294181,-0.95575,0.066962,1.046012],[-40.795013,-0.323654,9.451025,3.8,-0.260383,-0.965505,0.066958,1.046072],[-40.924545,-0.291154,9.451025,3.8,-0.226263,-0.974066,0.066964,1.04598],[-41.055145,-0.263229,9.451025,3.8,-0.191863,-0.981422,0.06696,1.046039],[-41.186642,-0.239915,9.451025,3.8,-0.157225,-0.987563,0.066961,1.046024],[-41.318882,-0.221241,9.451025,3.8,-0.122393,-0.992482,0.066961,1.046021],[-41.451691,-0.20723,9.451025,3.8,-0.087409,-0.996172,0.066962,1.046012],[-41.584915,-0.197898,9.451025,3.8,-0.052318,-0.99863,0.06696,1.046045],[-41.718384,-0.193258,9.451025,3.8,-0.017161,-0.999853,0.06696,1.046039],[-41.851933,-0.193315,9.451025,3.8,0.018016,-0.999838,0.06696,1.046036],[-41.985397,-0.198069,9.451025,3.8,0.053172,-0.998585,0.066962,1.046012],[-44.791332,-1.671808,5.471025,3.8,0.792164,-0.610309,0.022088,1.046015],[-43.049301,-0.409366,5.471025,3.8,0.333365,-0.942798,0.022087,1.046062],[-43.1325,-0.440442,5.471025,3.8,0.355325,-0.934743,0.066962,1.046006],[-43.256477,-0.490083,5.471025,3.8,0.387982,-0.921667,0.066961,1.04603],[-43.378635,-0.544055,5.471025,3.8,0.420159,-0.90745,0.066962,1.046003],[-43.498821,-0.60229,5.471025,3.8,0.451816,-0.892111,0.066961,1.046029],[-43.616879,-0.664716,5.471025,3.8,0.482914,-0.875668,0.066962,1.046015],[-43.73267,-0.731255,5.471025,3.8,0.513415,-0.858141,0.066961,1.04602],[-43.84605,-0.801827,5.471025,3.8,0.54328,-0.839552,0.066961,1.046022],[-43.956879,-0.876342,5.471025,3.8,0.572473,-0.819924,0.06696,1.046038],[-44.065018,-0.95471,5.471025,3.8,0.600957,-0.799281,0.066961,1.046024],[-44.170334,-1.036832,5.471025,3.8,0.628698,-0.77765,0.066962,1.046009],[-44.272694,-1.122608,5.471025,3.8,0.655661,-0.755056,0.066961,1.046016],[-44.371979,-1.211931,5.471025,3.8,0.681812,-0.731528,0.066961,1.046019],[-44.468052,-1.30469,5.471025,3.8,0.707119,-0.707094,0.066961,1.046018],[-44.56081,-1.400772,5.471025,3.8,0.731552,-0.681786,0.06696,1.046032],[-44.650131,-1.500057,5.471025,3.8,0.755079,-0.655633,0.066962,1.046005],[-44.735901,-1.602421,5.471025,3.8,0.777672,-0.62867,0.066961,1.046029],[-44.791332,-1.671808,9.451025,3.8,0.792164,-0.610309,0.022088,1.046015],[-43.049301,-0.409366,9.451025,3.8,0.333365,-0.942798,0.022087,1.046062],[-43.1325,-0.440442,9.451025,3.8,0.355325,-0.934743,0.066962,1.046006],[-43.256477,-0.490083,9.451025,3.8,0.387982,-0.921667,0.066961,1.04603],[-43.378635,-0.544055,9.451025,3.8,0.420159,-0.90745,0.06696,1.046033],[-43.498821,-0.60229,9.451025,3.8,0.451816,-0.892111,0.066961,1.046029],[-43.616879,-0.664716,9.451025,3.8,0.482914,-0.875668,0.066962,1.046015],[-43.73267,-0.731255,9.451025,3.8,0.513415,-0.858141,0.066959,1.04605],[-43.84605,-0.801827,9.451025,3.8,0.54328,-0.839552,0.066961,1.046023],[-43.956879,-0.876342,9.451025,3.8,0.572473,-0.819924,0.06696,1.046038],[-44.065018,-0.95471,9.451025,3.8,0.600957,-0.799281,0.066961,1.046025],[-44.170334,-1.036832,9.451025,3.8,0.628698,-0.77765,0.066962,1.046009],[-44.272694,-1.122608,9.451025,3.8,0.655661,-0.755056,0.066961,1.046016],[-44.371979,-1.211931,9.451025,3.8,0.681812,-0.731528,0.066961,1.046019],[-44.468052,-1.30469,9.451025,3.8,0.707119,-0.707094,0.066961,1.046018],[-44.56081,-1.400772,9.451025,3.8,0.731552,-0.681786,0.06696,1.046033],[-44.650131,-1.500057,9.451025,3.8,0.755079,-0.655633,0.066962,1.046005],[-44.735901,-1.602421,9.451025,3.8,0.777672,-0.62867,0.06696,1.046045],[-39.724468,-23.607224,7.832217,4.0,-0.206728,0.978399,0.493282,0.248654],[-39.461143,-23.551586,6.855718,4.0,-0.206728,0.978399,0.224142,0.635842],[-39.987797,-23.662863,6.855718,4.0,-0.206728,0.978399,0.22414,0.635848],[-39.461143,-23.551586,10.988794,4.0,-0.206728,0.978399,0.224142,0.686868],[-39.987797,-23.662863,10.988794,4.0,-0.206728,0.978399,0.22414,0.686874],[-39.13839,-21.582323,3.957936,3.8,-0.206728,0.978399,1.003001,0.3815],[-37.085709,-21.148607,3.957936,3.8,-0.206728,0.978399,1.002999,0.3815],[-39.627533,-21.690786,1.877436,3.8,-0.206728,0.978399,0.427001,0.424999],[-39.627533,-21.690786,2.954436,3.8,-0.206728,0.978399,0.427001,0.421999],[-38.647179,-21.483644,1.877436,3.8,-0.206728,0.978399,0.426999,0.425001],[-38.647179,-21.483644,2.954436,3.8,-0.206728,0.978399,0.426999,0.422001],[-32.214672,-5.785771,4.005294,5.2,0.206728,-0.978399,0.824948,0.248654],[-32.507187,-5.847577,3.003282,5.2,0.206728,-0.978399,0.525973,0.66136],[-31.656031,-5.667735,3.003282,5.2,0.206728,-0.978399,0.253975,0.661357],[-35.01038,-6.376482,4.005294,5.2,0.206728,-0.978399,0.824949,0.248654],[-35.302898,-6.438288,3.003282,5.2,0.206728,-0.978399,0.525972,0.661361],[-34.45174,-6.258446,3.003282,5.2,0.206728,-0.978399,0.253976,0.661355],[33.786018,-102.751686,4.293,4.2,0.468844,0.883281,0.469327,0.303],[32.926029,-102.214973,4.293,4.2,0.587724,0.809062,0.466967,0.303001],[32.925453,-102.215767,1.914499,4.2,0.587724,0.809062,0.366048,0.4285],[32.925453,-102.215767,3.217999,4.2,0.587724,0.809062,0.366046,0.599003],[32.235481,-101.598,2.6455,4.2,0.750882,0.660436,0.386131,1.280508],[32.231274,-101.593216,4.293,4.2,0.750882,0.660436,0.392506,0.302998],[34.687809,-103.230354,4.293,4.2,0.468844,0.883281,0.469326,0.303],[35.614254,-103.641876,4.293,4.2,0.340756,0.940152,0.466969,0.302999],[35.613918,-103.642799,1.914499,4.2,0.340756,0.940152,0.366047,0.428501],[35.613918,-103.642799,3.217999,4.2,0.340756,0.940152,0.366047,0.599001],[36.512215,-103.868088,2.6455,4.2,0.126229,0.992001,0.386132,1.280504],[36.518532,-103.868889,4.293,4.2,0.126229,0.992001,0.392504,0.302999],[34.459003,-101.48381,8.1185,4.2,0.468844,0.883281,0.469324,0.204501],[33.563702,-101.008591,8.1185,4.2,0.468844,0.883281,0.461977,0.2045],[33.563244,-101.009453,6.0335,4.2,0.468844,0.883281,0.361059,0.428498],[33.563244,-101.009453,7.2395,4.2,0.468844,0.883281,0.361059,0.501498],[32.690472,-100.545074,6.667,4.2,0.468844,0.883281,0.444341,1.183001],[32.684845,-100.542091,8.1185,4.2,0.468844,0.883281,0.450708,0.204501],[35.360794,-101.962479,8.1185,4.2,0.468844,0.883281,0.469328,0.204499],[36.256092,-102.437706,8.1185,4.2,0.468844,0.883281,0.461977,0.2045],[36.255634,-102.438568,6.0335,4.2,0.468844,0.883281,0.361059,0.428498],[36.255634,-102.438568,7.2395,4.2,0.468844,0.883281,0.361059,0.501498],[37.129326,-102.901215,6.667,4.2,0.468844,0.883281,0.444342,1.182998],[37.134949,-102.904198,8.1185,4.2,0.468844,0.883281,0.45071,0.2045],[28.944815,-98.72113,7.289001,3.6,0.468845,0.88328,1.065616,1.100997],[26.060175,-97.189972,7.289001,3.6,0.468845,0.88328,1.065614,1.100999],[40.745865,-104.985115,7.289001,3.6,0.468845,0.88328,1.065611,1.101002],[43.630505,-106.516273,7.289001,3.6,0.468845,0.88328,1.065613,1.101],[143.871857,65.323471,3.872,5.5,0.469934,0.882702,0.711998,0.339001],[145.27359,64.577217,3.872,5.5,0.469934,0.882702,0.815999,0.339],[146.675323,63.830959,3.872,5.5,0.469934,0.882702,0.712,0.339],[138.107422,68.376488,2.004,5.5,0.469934,0.882702,0.605,0.37],[139.136642,67.828545,2.004,5.5,0.469934,0.882702,0.488997,0.370002],[140.054657,67.339813,2.004,5.5,0.469934,0.882702,0.479001,0.369999],[140.932938,66.872231,2.004,5.5,0.469934,0.882702,0.444004,0.369997],[141.77681,66.422974,2.004,5.5,0.469934,0.882702,0.440001,0.37],[138.107422,68.376488,3.331,5.5,0.469934,0.882702,0.605,0.884999],[139.136642,67.828545,3.331,5.5,0.469934,0.882702,0.488997,0.885005],[140.054657,67.339813,3.331,5.5,0.469934,0.882702,0.479001,0.884998],[140.932938,66.872231,3.331,5.5,0.469934,0.882702,0.444004,0.884992],[141.77681,66.422974,3.331,5.5,0.469934,0.882702,0.440001,0.884999],[148.708664,62.732586,3.331,5.5,0.469934,0.882702,0.394993,0.885016],[149.521622,62.299774,3.331,5.5,0.469934,0.882702,0.453998,0.885004],[150.408737,61.827492,3.331,5.5,0.469934,0.882702,0.478996,0.885007],[151.326752,61.33876,3.331,5.5,0.469934,0.882702,0.488995,0.88501],[152.28096,60.830761,3.331,5.5,0.469934,0.882702,0.520001,0.884997],[154.163757,59.828392,2.974,5.5,0.469934,0.882702,0.254999,0.660002],[154.880508,59.446808,2.974,5.5,0.469934,0.882702,0.485005,0.659993],[154.623642,59.583557,3.971,5.5,0.469934,0.882702,0.776,0.265],[156.838348,58.404495,2.974,5.5,0.469934,0.882702,0.254998,0.660003],[157.555099,58.022907,2.974,5.5,0.469934,0.882702,0.484997,0.660005],[157.298233,58.15966,3.971,5.5,0.469934,0.882702,0.775999,0.265],[144.141968,65.179672,2.427,5.5,0.469934,0.882702,0.369002,0.997994],[147.068115,63.621838,2.425,5.5,0.469934,0.882702,0.266994,1.055026],[166.132492,120.911865,7.78,5.0,-0.469934,-0.882702,0.554625,0.471001],[167.150467,120.369911,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[168.181671,119.820915,7.78,5.0,-0.469934,-0.882702,0.539616,0.471007],[169.186417,119.286011,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[171.337769,118.140663,7.78,5.0,-0.469934,-0.882702,0.554625,0.470999],[172.355743,117.598717,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[173.386963,117.049713,7.78,5.0,-0.469934,-0.882702,0.539625,0.471001],[174.391708,116.514809,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[176.54306,115.369469,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[177.56105,114.827507,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[178.592255,114.278511,7.78,5.0,-0.469934,-0.882702,0.539618,0.471007],[179.597,113.743614,7.78,5.0,-0.469934,-0.882702,0.554617,0.471007],[181.748367,112.598259,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[182.766327,112.056313,7.78,5.0,-0.469934,-0.882702,0.554626,0.470996],[183.797546,111.507317,7.78,5.0,-0.469934,-0.882702,0.539633,0.470994],[184.802292,110.972404,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[186.953644,109.827065,7.78,5.0,-0.469934,-0.882702,0.554626,0.471003],[187.971634,109.28511,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[189.002838,108.736107,7.78,5.0,-0.469934,-0.882702,0.539619,0.471006],[190.007584,108.20121,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[192.158951,107.055862,7.78,5.0,-0.469934,-0.882702,0.55463,0.470996],[193.176926,106.513908,7.78,5.0,-0.469934,-0.882702,0.554625,0.471001],[194.20813,105.964912,7.78,5.0,-0.469934,-0.882702,0.539625,0.471001],[195.212875,105.430016,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[197.364227,104.28466,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[198.382202,103.742714,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[199.413422,103.19371,7.78,5.0,-0.469934,-0.882702,0.539625,0.471004],[200.418152,102.658813,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[202.569519,101.513466,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[203.587509,100.971512,7.78,5.0,-0.469934,-0.882702,0.554625,0.470997],[204.618713,100.422508,7.78,5.0,-0.469934,-0.882702,0.539625,0.470997],[205.623444,99.887611,7.78,5.0,-0.469934,-0.882702,0.554632,0.470994],[207.774826,98.742256,7.78,5.0,-0.469934,-0.882702,0.554626,0.470999],[208.792786,98.20031,7.78,5.0,-0.469934,-0.882702,0.554626,0.471003],[209.824005,97.651314,7.78,5.0,-0.469934,-0.882702,0.539625,0.471001],[210.828751,97.116409,7.78,5.0,-0.469934,-0.882702,0.554628,0.470997],[212.980103,95.971062,7.78,5.0,-0.469934,-0.882702,0.554625,0.471001],[213.998077,95.429115,7.78,5.0,-0.469934,-0.882702,0.554628,0.471001],[215.029297,94.880119,7.78,5.0,-0.469934,-0.882702,0.539633,0.470994],[216.034042,94.345207,7.78,5.0,-0.469934,-0.882702,0.554634,0.470993],[157.87886,92.860092,7.795644,4.0,0.469934,0.882702,0.554626,0.455353],[158.896851,92.318138,7.795644,4.0,0.469934,0.882702,0.554626,0.455355],[159.928055,91.769142,7.795644,4.0,0.469934,0.882702,0.539619,0.455363],[160.9328,91.234238,7.795644,4.0,0.469934,0.882702,0.554625,0.455358],[163.084167,90.08889,7.795644,4.0,0.469934,0.882702,0.554626,0.455355],[164.102142,89.546936,7.795644,4.0,0.469934,0.882702,0.554626,0.455359],[165.133347,88.99794,7.795644,4.0,0.469934,0.882702,0.539625,0.455353],[166.138092,88.463036,7.795644,4.0,0.469934,0.882702,0.554617,0.455363],[168.289459,87.317688,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[169.307419,86.775742,7.795644,4.0,0.469934,0.882702,0.554626,0.455352],[170.338638,86.226738,7.795644,4.0,0.469934,0.882702,0.539625,0.45536],[171.343384,85.691833,7.795644,4.0,0.469934,0.882702,0.554628,0.455354],[173.494736,84.546494,7.795644,4.0,0.469934,0.882702,0.554628,0.455357],[174.512726,84.004539,7.795644,4.0,0.469934,0.882702,0.554625,0.455357],[175.54393,83.455536,7.795644,4.0,0.469934,0.882702,0.539627,0.455355],[176.548676,82.920639,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[178.700043,81.775291,7.795644,4.0,0.469934,0.882702,0.554628,0.455354],[179.718018,81.233337,7.795644,4.0,0.469934,0.882702,0.554625,0.455357],[180.749222,80.684341,7.795644,4.0,0.469934,0.882702,0.539619,0.455358],[181.753967,80.149437,7.795644,4.0,0.469934,0.882702,0.554625,0.45536],[183.905319,79.004089,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[184.923294,78.462143,7.795644,4.0,0.469934,0.882702,0.554628,0.455354],[185.954514,77.913139,7.795644,4.0,0.469934,0.882702,0.539631,0.455355],[186.959244,77.378242,7.795644,4.0,0.469934,0.882702,0.554634,0.455345],[189.110611,76.232887,7.795644,4.0,0.469934,0.882702,0.554628,0.455357],[190.128601,75.690941,7.795644,4.0,0.469934,0.882702,0.554625,0.455353],[191.159805,75.141937,7.795644,4.0,0.469934,0.882702,0.539618,0.455363],[192.164536,74.60704,7.795644,4.0,0.469934,0.882702,0.554626,0.455355]]}`)},lu=80,uu=320,du=6,fu=4084,pu=e=>Math.floor(e/8+lu/2);function mu(e,[t,n],r,i,a){let o=Math.min(79,pu(t+r)),s=Math.min(79,pu(n+i));for(let c=Math.max(0,pu(n-i));c<=s;c++)for(let n=Math.max(0,pu(t-r));n<=o;n++)e[c*lu+n].push(a)}function hu({color:e,panes:t}){let n=Array.from({length:lu**2},()=>[]);for(let e of t){let[,,,,t,r,i]=e;mu(n,e,Math.abs(r)*i+2,Math.abs(t)*i+2,e)}let r=n.reduce((e,t)=>e+t.length,0),i=new Float32Array(4+n.length+r*8);i.set(e);let a=new Uint32Array(i.buffer,12,n.length+1),o=0;for(let[e,t]of n.entries()){for(let e of t)i.set(e,4+n.length+8*o++);a[e+1]=o}return i}function gu({probes:e,sky:t}){let n=Array.from({length:lu**2},()=>[]),r=[];for(let[t,i]of e.entries()){let{eye:e,center:a=e,radius:o=0,axis:s=[1,0],lighting:c}=i,[l,u,d]=i.extent??[o,o,o],[f,p]=s,m=Math.abs(f)*l+Math.abs(p)*u,h=Math.abs(p)*l+Math.abs(f)*u,g=o?2/(o*o):0;r.push(...e,f,...a,p,l,u,d,g,...c),mu(n,a,m,h,t)}let i=new Uint32Array(n.length+1),a=[];for(let[e,t]of n.entries())a.push(...t),i[e+1]=a.length;let o=new Float32Array(fu+i.length+a.length);o.set(t),o.set(r,4);let s=new Uint32Array(o.buffer,fu*4);return s.set(i),s.set(a,i.length),o}async function _u(e){let t=await eu(new URL(new URL(`reflections-gaVrpE6r.zst`,import.meta.url).href,``+import.meta.url)),n=1+cu.probes.length,r=e.createTexture({label:`校园 · 八面体反射`,size:[uu,uu,n],mipLevelCount:du,format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING}),i=0;for(let a=0;a<du;a++){let o=uu>>a;e.queue.writeTexture({texture:r,mipLevel:a},t,{offset:i,bytesPerRow:o*4,rowsPerImage:o},[o,o,n]),i+=n*o*o*4}let a=e.createTexture({label:`矩形窗光 · LTC`,size:[64,64],format:`rgba16float`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});return e.queue.writeTexture({texture:a},t,{offset:i,bytesPerRow:512},[64,64]),{ltc:a.createView(),reflections:r.createView({dimension:`2d-array`}),windows:nu(e,hu(cu.windows),GPUBufferUsage.STORAGE),reflectionTable:nu(e,gu(cu),GPUBufferUsage.STORAGE)}}var ed={source:`校园 · 校舍与室外环境 · 12-21 13:19:18`,regions:[{name:`第一餐厅`,origin:[-115.607,27.138,2.203],axes:[[.4686158,.8834021,0],[-.8834021,.4686158,0],[0,0,1]],grid:{first:[-16.525000000000002,-9.59,-1.5],step:[.4932835820895523,.4917948717948718,.5],size:[68,40,7],columns:4,bias:.25,fade:[.16,.16,-.06],page:59,row:200},charts:[{plane:[2,1,-1.56],bounds:[-16.5854,-9.6499,16.5855,9.6497],rect:[2,2,316,184],page:0},{plane:[2,-1,1.56],bounds:[-15.7859,-9.0303,3.4141,7.1697],rect:[2,190,134,113],page:0},{plane:[2,-1,1.56],bounds:[3.4141,-5.4303,16.0141,7.1697],rect:[140,190,88,88],page:0},{plane:[2,-1,1.466],bounds:[-13.1459,7.1697,8.3241,9.6497],rect:[2,54,150,17],page:1},{plane:[1,1,-9.6499],bounds:[-16.5854,-1.56,10.2361,1.56],rect:[2,2,188,22],page:1},{plane:[0,-1,3.4141],bounds:[-9.6499,-1.56,-5.4103,1.56],rect:[232,190,30,22],page:0},{plane:[1,1,-5.2503],bounds:[3.4141,-1.56,10.3641,1.56],rect:[266,190,49,22],page:0},{plane:[0,1,-16.5854],bounds:[-9.6498,-1.56,9.6497,1.56],rect:[2,28,135,22],page:1},{plane:[0,-1,16.5855],bounds:[-5.7603,-1.56,9.6497,1.56],rect:[194,2,108,22],page:1},{plane:[1,1,-5.7603],bounds:[10.3641,-1.56,16.5855,1.56],rect:[141,28,44,22],page:1}]},{name:`第一餐厅二层`,origin:[-114.788,25.312,6.66],axes:[[.4686158,.8834021,0],[-.8834021,.4686158,0],[0,0,1]],grid:{first:[-17.755000000000003,-10.469,-1.5],step:[.5072857142857143,.4985238095238095,.5],size:[71,43,7],columns:4,bias:.25,fade:[.16,.16,-.06],page:47,row:216},charts:[{plane:[2,1,-1.56],bounds:[-17.8146,-10.5291,13.5934,10.5289],rect:[2,2,314,211],page:2},{plane:[2,1,-1.56],bounds:[13.5934,-4.3211,17.8148,10.5289],rect:[2,2,42,148],page:3},{plane:[2,-1,1.56],bounds:[-16.9566,-9.8511,11.5134,8.7489],rect:[48,2,199,130],page:3},{plane:[2,-1,1.56],bounds:[11.5134,-3.8511,17.2434,8.7489],rect:[251,2,40,88],page:3},{plane:[2,-1,1.39],bounds:[-6.1766,8.7489,9.3834,10.5289],rect:[2,206,109,12],page:3},{plane:[1,1,-10.5291],bounds:[-17.8146,-1.56,17.8148,1.56],rect:[2,154,249,22],page:3},{plane:[0,1,-17.8146],bounds:[-10.5291,-1.56,10.5289,1.56],rect:[2,180,147,22],page:3},{plane:[0,-1,17.8148],bounds:[-4.1811,-1.56,10.5289,1.56],rect:[153,180,103,22],page:3},{plane:[1,1,-4.1811],bounds:[11.5934,-1.56,17.8148,1.56],rect:[255,154,44,22],page:3}]},{name:`第一餐厅三层`,origin:[-114.788,25.312,10.41],axes:[[.4686158,.8834021,0],[-.8834021,.4686158,0],[0,0,1]],grid:{first:[-17.755000000000003,-10.469,-1.5],step:[.5072857142857143,.4985238095238095,.5],size:[71,43,7],columns:4,bias:.25,fade:[.16,.16,-.06],page:53,row:213},charts:[{plane:[2,1,-1.56],bounds:[-17.8146,-10.5291,13.5934,10.5289],rect:[2,2,314,211],page:4},{plane:[2,1,-1.56],bounds:[13.5934,-4.3211,17.8148,10.5289],rect:[2,2,42,148],page:5},{plane:[2,-1,1.56],bounds:[-16.9566,-9.8511,11.5134,8.7489],rect:[48,2,199,130],page:5},{plane:[2,-1,1.56],bounds:[11.5134,-3.8511,17.2434,8.7489],rect:[251,2,40,88],page:5},{plane:[2,-1,1.39],bounds:[-4.6166,8.7489,9.5534,10.5289],rect:[2,206,99,12],page:5},{plane:[1,1,-10.5291],bounds:[-17.8146,-1.56,17.8148,1.56],rect:[2,154,249,22],page:5},{plane:[0,1,-17.8146],bounds:[-10.5291,-1.56,10.5289,1.56],rect:[2,180,147,22],page:5},{plane:[0,-1,17.8148],bounds:[-4.1811,-1.56,10.5289,1.56],rect:[153,180,103,22],page:5},{plane:[1,1,-4.1811],bounds:[11.5934,-1.56,17.8148,1.56],rect:[255,154,44,22],page:5}]},{name:`科高中庭`,origin:[-126.32534790039062,-103.8272705078125,0],axes:[[.8840919733047485,-.4673120081424713,0],[.4673120081424713,.8840919733047485,0],[0,0,1]],grid:{first:[-10.75,-4.75,.13],step:[.5,.5,.5],size:[52,52,32],columns:6,bias:.25,fade:[2.5,2.5,-.06],page:35,row:0},charts:[{plane:[1,-1,6.97],bounds:[-3.2,0,4.4,10.4],rect:[234,166,53,73],page:6},{plane:[1,-1,7.2],bounds:[-3,1,11.6,10],rect:[104,247,102,63],page:6},{plane:[1,-1,9.01],bounds:[3,.3,13,4.1],rect:[150,2,70,27],page:7},{plane:[1,-1,17.4],bounds:[-2,.4,12,9.6],rect:[2,247,98,64],page:6},{plane:[1,-1,8.917],bounds:[7,.7,11,3.3],rect:[282,247,28,18],page:6},{plane:[2,1,.177],bounds:[-8,-1,2.25,8],rect:[163,2,102,90],page:6},{plane:[2,1,.698],bounds:[-3,2,12,18],rect:[2,2,150,160],page:6},{plane:[2,-1,9.588],bounds:[-2,7,14,18],rect:[2,166,112,77],page:6},{plane:[2,-1,5.048],bounds:[-3,7,13,18],rect:[118,166,112,77],page:6},{plane:[2,-1,8.454],bounds:[3,6,13,10],rect:[2,2,70,28],page:7},{plane:[2,-1,3.82],bounds:[3,6,13,10],rect:[76,2,70,28],page:7},{plane:[2,1,.524],bounds:[2.34,2.8,2.83,7.1],rect:[269,2,5,43],page:6},{plane:[2,1,.351],bounds:[2.01,2.8,2.5,7.1],rect:[278,2,5,43],page:6},{plane:[0,-1,2.784],bounds:[2.8,.12,7.1,.7],rect:[219,94,30,4],page:7},{plane:[2,1,2.968],bounds:[-2.085,-10.33,-.725,-7.28],rect:[228,247,14,30],page:6},{plane:[2,1,2.968],bounds:[-2.085,7.2,-.725,10.415],rect:[287,2,14,32],page:6},{plane:[2,1,.8493],bounds:[3.5403,-8.955,3.861,-7.295],rect:[305,2,3,17],page:6},{plane:[2,1,.8493],bounds:[3.5403,7.215,3.861,8.815],rect:[86,34,3,16],page:7},{plane:[2,1,1.0007],bounds:[3.2356,-8.955,3.5563,-7.295],rect:[312,2,3,17],page:6},{plane:[2,1,1.0007],bounds:[3.2356,7.215,3.5563,8.815],rect:[93,34,3,16],page:7},{plane:[2,1,1.152],bounds:[2.931,-8.955,3.2516,-7.295],rect:[309,166,3,17],page:6},{plane:[2,1,1.152],bounds:[2.931,7.215,3.2516,8.815],rect:[100,34,3,16],page:7},{plane:[2,1,1.3033],bounds:[2.6263,-8.955,2.947,-7.295],rect:[314,247,3,17],page:6},{plane:[2,1,1.3033],bounds:[2.6263,7.215,2.947,8.815],rect:[107,34,3,16],page:7},{plane:[2,1,1.4547],bounds:[2.3217,-8.955,2.6423,-7.295],rect:[224,2,3,17],page:7},{plane:[2,1,1.4547],bounds:[2.3217,7.215,2.6423,8.815],rect:[114,34,3,16],page:7},{plane:[2,1,1.606],bounds:[2.017,-8.955,2.3376,-7.295],rect:[231,2,3,17],page:7},{plane:[2,1,1.606],bounds:[2.017,7.215,2.3376,8.815],rect:[121,34,3,16],page:7},{plane:[2,1,1.7573],bounds:[1.7123,-8.955,2.033,-7.295],rect:[238,2,3,17],page:7},{plane:[2,1,1.7573],bounds:[1.7123,7.215,2.033,8.815],rect:[128,34,3,16],page:7},{plane:[2,1,1.9087],bounds:[1.4076,-8.955,1.7283,-7.295],rect:[245,2,3,17],page:7},{plane:[2,1,1.9087],bounds:[1.4076,7.215,1.7283,8.815],rect:[135,34,3,16],page:7},{plane:[2,1,2.06],bounds:[1.103,-8.955,1.4236,-7.295],rect:[252,2,3,17],page:7},{plane:[2,1,2.06],bounds:[1.103,7.215,1.4236,8.815],rect:[142,34,3,16],page:7},{plane:[2,1,2.2113],bounds:[.7983,-8.955,1.119,-7.295],rect:[259,2,3,17],page:7},{plane:[2,1,2.2113],bounds:[.7983,7.215,1.119,8.815],rect:[149,34,3,16],page:7},{plane:[2,1,2.3627],bounds:[.4936,-8.955,.8143,-7.295],rect:[266,2,3,17],page:7},{plane:[2,1,2.3627],bounds:[.4936,7.215,.8143,8.815],rect:[156,34,3,16],page:7},{plane:[2,1,2.514],bounds:[.189,-8.955,.5096,-7.295],rect:[273,2,3,17],page:7},{plane:[2,1,2.514],bounds:[.189,7.215,.5096,8.815],rect:[163,34,3,16],page:7},{plane:[2,1,2.6653],bounds:[-.1157,-8.955,.205,-7.295],rect:[280,2,3,17],page:7},{plane:[2,1,2.6653],bounds:[-.1157,7.215,.205,8.815],rect:[170,34,3,16],page:7},{plane:[2,1,2.8167],bounds:[-.4204,-8.955,-.0997,-7.295],rect:[287,2,3,17],page:7},{plane:[2,1,2.8167],bounds:[-.4204,7.215,-.0997,8.815],rect:[177,34,3,16],page:7},{plane:[2,1,2.968],bounds:[-.725,-8.955,-.4043,-7.295],rect:[294,2,3,17],page:7},{plane:[2,1,2.968],bounds:[-.725,7.215,-.4043,8.815],rect:[184,34,3,16],page:7},{plane:[2,1,3.1193],bounds:[-.741,-10.285,-.4204,-9.005],rect:[100,75,3,13],page:7},{plane:[2,1,3.1193],bounds:[-.741,8.87,-.4204,10.37],rect:[86,55,3,15],page:7},{plane:[2,1,3.2707],bounds:[-.4364,-10.285,-.1157,-9.005],rect:[107,75,3,13],page:7},{plane:[2,1,3.2707],bounds:[-.4364,8.87,-.1157,10.37],rect:[93,55,3,15],page:7},{plane:[2,1,3.422],bounds:[-.1317,-10.285,.189,-9.005],rect:[114,75,3,13],page:7},{plane:[2,1,3.422],bounds:[-.1317,8.87,.189,10.37],rect:[100,55,3,15],page:7},{plane:[2,1,3.5733],bounds:[.173,-10.285,.4936,-9.005],rect:[121,75,3,13],page:7},{plane:[2,1,3.5733],bounds:[.173,8.87,.4936,10.37],rect:[107,55,3,15],page:7},{plane:[2,1,3.7247],bounds:[.4777,-10.285,.7983,-9.005],rect:[128,75,3,13],page:7},{plane:[2,1,3.7247],bounds:[.4777,8.87,.7983,10.37],rect:[114,55,3,15],page:7},{plane:[2,1,3.876],bounds:[.7823,-10.285,1.103,-9.005],rect:[135,75,3,13],page:7},{plane:[2,1,3.876],bounds:[.7823,8.87,1.103,10.37],rect:[121,55,3,15],page:7},{plane:[2,1,4.0273],bounds:[1.087,-10.285,1.4076,-9.005],rect:[142,75,3,13],page:7},{plane:[2,1,4.0273],bounds:[1.087,8.87,1.4076,10.37],rect:[128,55,3,15],page:7},{plane:[2,1,4.1787],bounds:[1.3916,-10.285,1.7123,-9.005],rect:[149,75,3,13],page:7},{plane:[2,1,4.1787],bounds:[1.3916,8.87,1.7123,10.37],rect:[135,55,3,15],page:7},{plane:[2,1,4.33],bounds:[1.6963,-10.285,2.017,-9.005],rect:[156,75,3,13],page:7},{plane:[2,1,4.33],bounds:[1.6963,8.87,2.017,10.37],rect:[142,55,3,15],page:7},{plane:[2,1,4.4813],bounds:[2.001,-10.285,2.3217,-9.005],rect:[163,75,3,13],page:7},{plane:[2,1,4.4813],bounds:[2.001,8.87,2.3217,10.37],rect:[149,55,3,15],page:7},{plane:[2,1,4.6327],bounds:[2.3056,-10.285,2.6263,-9.005],rect:[170,75,3,13],page:7},{plane:[2,1,4.6327],bounds:[2.3056,8.87,2.6263,10.37],rect:[156,55,3,15],page:7},{plane:[2,1,4.784],bounds:[2.6103,-10.285,2.931,-9.005],rect:[177,75,3,13],page:7},{plane:[2,1,4.784],bounds:[2.6103,8.87,2.931,10.37],rect:[163,55,3,15],page:7},{plane:[2,1,4.9353],bounds:[2.915,-10.285,3.2356,-9.005],rect:[184,75,3,13],page:7},{plane:[2,1,4.9353],bounds:[2.915,8.87,3.2356,10.37],rect:[170,55,3,15],page:7},{plane:[2,1,5.0867],bounds:[3.2196,-10.285,3.5403,-9.005],rect:[191,75,3,13],page:7},{plane:[2,1,5.0867],bounds:[3.2196,8.87,3.5403,10.37],rect:[177,55,3,15],page:7},{plane:[2,1,5.238],bounds:[3.5243,-10.285,3.845,-9.005],rect:[198,75,3,13],page:7},{plane:[2,1,5.238],bounds:[3.5243,8.87,3.845,10.37],rect:[184,55,3,15],page:7},{plane:[2,1,7.508],bounds:[-2.085,-10.33,-.725,-7.28],rect:[246,247,14,30],page:6},{plane:[2,1,7.508],bounds:[-2.085,7.2,-.725,10.415],rect:[291,166,14,32],page:6},{plane:[2,1,5.3893],bounds:[3.5403,-8.955,3.861,-7.295],rect:[301,2,3,17],page:7},{plane:[2,1,5.3893],bounds:[3.5403,7.215,3.861,8.815],rect:[191,34,3,16],page:7},{plane:[2,1,5.5407],bounds:[3.2356,-8.955,3.5563,-7.295],rect:[308,2,3,17],page:7},{plane:[2,1,5.5407],bounds:[3.2356,7.215,3.5563,8.815],rect:[198,34,3,16],page:7},{plane:[2,1,5.692],bounds:[2.931,-8.955,3.2516,-7.295],rect:[315,2,3,17],page:7},{plane:[2,1,5.692],bounds:[2.931,7.215,3.2516,8.815],rect:[205,34,3,16],page:7},{plane:[2,1,5.8433],bounds:[2.6263,-8.955,2.947,-7.295],rect:[2,34,3,17],page:7},{plane:[2,1,5.8433],bounds:[2.6263,7.215,2.947,8.815],rect:[212,34,3,16],page:7},{plane:[2,1,5.9947],bounds:[2.3217,-8.955,2.6423,-7.295],rect:[9,34,3,17],page:7},{plane:[2,1,5.9947],bounds:[2.3217,7.215,2.6423,8.815],rect:[219,34,3,16],page:7},{plane:[2,1,6.146],bounds:[2.017,-8.955,2.3376,-7.295],rect:[16,34,3,17],page:7},{plane:[2,1,6.146],bounds:[2.017,7.215,2.3376,8.815],rect:[226,34,3,16],page:7},{plane:[2,1,6.2973],bounds:[1.7123,-8.955,2.033,-7.295],rect:[23,34,3,17],page:7},{plane:[2,1,6.2973],bounds:[1.7123,7.215,2.033,8.815],rect:[233,34,3,16],page:7},{plane:[2,1,6.4487],bounds:[1.4076,-8.955,1.7283,-7.295],rect:[30,34,3,17],page:7},{plane:[2,1,6.4487],bounds:[1.4076,7.215,1.7283,8.815],rect:[240,34,3,16],page:7},{plane:[2,1,6.6],bounds:[1.103,-8.955,1.4236,-7.295],rect:[37,34,3,17],page:7},{plane:[2,1,6.6],bounds:[1.103,7.215,1.4236,8.815],rect:[247,34,3,16],page:7},{plane:[2,1,6.7513],bounds:[.7983,-8.955,1.119,-7.295],rect:[44,34,3,17],page:7},{plane:[2,1,6.7513],bounds:[.7983,7.215,1.119,8.815],rect:[254,34,3,16],page:7},{plane:[2,1,6.9027],bounds:[.4936,-8.955,.8143,-7.295],rect:[51,34,3,17],page:7},{plane:[2,1,6.9027],bounds:[.4936,7.215,.8143,8.815],rect:[261,34,3,16],page:7},{plane:[2,1,7.054],bounds:[.189,-8.955,.5096,-7.295],rect:[58,34,3,17],page:7},{plane:[2,1,7.054],bounds:[.189,7.215,.5096,8.815],rect:[268,34,3,16],page:7},{plane:[2,1,7.2053],bounds:[-.1157,-8.955,.205,-7.295],rect:[65,34,3,17],page:7},{plane:[2,1,7.2053],bounds:[-.1157,7.215,.205,8.815],rect:[275,34,3,16],page:7},{plane:[2,1,7.3567],bounds:[-.4204,-8.955,-.0997,-7.295],rect:[72,34,3,17],page:7},{plane:[2,1,7.3567],bounds:[-.4204,7.215,-.0997,8.815],rect:[282,34,3,16],page:7},{plane:[2,1,7.508],bounds:[-.725,-8.955,-.4043,-7.295],rect:[79,34,3,17],page:7},{plane:[2,1,7.508],bounds:[-.725,7.215,-.4043,8.815],rect:[289,34,3,16],page:7},{plane:[2,1,7.6593],bounds:[-.741,-10.285,-.4204,-9.005],rect:[205,75,3,13],page:7},{plane:[2,1,7.6593],bounds:[-.741,8.87,-.4204,10.37],rect:[191,55,3,15],page:7},{plane:[2,1,7.8107],bounds:[-.4364,-10.285,-.1157,-9.005],rect:[212,75,3,13],page:7},{plane:[2,1,7.8107],bounds:[-.4364,8.87,-.1157,10.37],rect:[198,55,3,15],page:7},{plane:[2,1,7.962],bounds:[-.1317,-10.285,.189,-9.005],rect:[219,75,3,13],page:7},{plane:[2,1,7.962],bounds:[-.1317,8.87,.189,10.37],rect:[205,55,3,15],page:7},{plane:[2,1,8.1133],bounds:[.173,-10.285,.4936,-9.005],rect:[226,75,3,13],page:7},{plane:[2,1,8.1133],bounds:[.173,8.87,.4936,10.37],rect:[212,55,3,15],page:7},{plane:[2,1,8.2647],bounds:[.4777,-10.285,.7983,-9.005],rect:[233,75,3,13],page:7},{plane:[2,1,8.2647],bounds:[.4777,8.87,.7983,10.37],rect:[219,55,3,15],page:7},{plane:[2,1,8.416],bounds:[.7823,-10.285,1.103,-9.005],rect:[240,75,3,13],page:7},{plane:[2,1,8.416],bounds:[.7823,8.87,1.103,10.37],rect:[226,55,3,15],page:7},{plane:[2,1,8.5673],bounds:[1.087,-10.285,1.4076,-9.005],rect:[247,75,3,13],page:7},{plane:[2,1,8.5673],bounds:[1.087,8.87,1.4076,10.37],rect:[233,55,3,15],page:7},{plane:[2,1,8.7187],bounds:[1.3916,-10.285,1.7123,-9.005],rect:[254,75,3,13],page:7},{plane:[2,1,8.7187],bounds:[1.3916,8.87,1.7123,10.37],rect:[240,55,3,15],page:7},{plane:[2,1,8.87],bounds:[1.6963,-10.285,2.017,-9.005],rect:[261,75,3,13],page:7},{plane:[2,1,8.87],bounds:[1.6963,8.87,2.017,10.37],rect:[247,55,3,15],page:7},{plane:[2,1,9.0213],bounds:[2.001,-10.285,2.3217,-9.005],rect:[268,75,3,13],page:7},{plane:[2,1,9.0213],bounds:[2.001,8.87,2.3217,10.37],rect:[254,55,3,15],page:7},{plane:[2,1,9.1727],bounds:[2.3056,-10.285,2.6263,-9.005],rect:[275,75,3,13],page:7},{plane:[2,1,9.1727],bounds:[2.3056,8.87,2.6263,10.37],rect:[261,55,3,15],page:7},{plane:[2,1,9.324],bounds:[2.6103,-10.285,2.931,-9.005],rect:[282,75,3,13],page:7},{plane:[2,1,9.324],bounds:[2.6103,8.87,2.931,10.37],rect:[268,55,3,15],page:7},{plane:[2,1,9.4753],bounds:[2.915,-10.285,3.2356,-9.005],rect:[289,75,3,13],page:7},{plane:[2,1,9.4753],bounds:[2.915,8.87,3.2356,10.37],rect:[275,55,3,15],page:7},{plane:[2,1,9.6267],bounds:[3.2196,-10.285,3.5403,-9.005],rect:[296,75,3,13],page:7},{plane:[2,1,9.6267],bounds:[3.2196,8.87,3.5403,10.37],rect:[282,55,3,15],page:7},{plane:[2,1,9.778],bounds:[3.5243,-10.285,3.845,-9.005],rect:[303,75,3,13],page:7},{plane:[2,1,9.778],bounds:[3.5243,8.87,3.845,10.37],rect:[289,55,3,15],page:7},{plane:[2,1,12.249],bounds:[-2.085,-10.33,-.725,-7.67],rect:[264,247,14,27],page:6},{plane:[2,1,9.9324],bounds:[3.5594,-8.955,3.861,-7.685],rect:[310,75,3,13],page:7},{plane:[2,1,10.0869],bounds:[3.2737,-8.955,3.5754,-7.685],rect:[2,94,3,13],page:7},{plane:[2,1,10.2413],bounds:[2.9881,-8.955,3.2897,-7.685],rect:[9,94,3,13],page:7},{plane:[2,1,10.3958],bounds:[2.7025,-8.955,3.0041,-7.685],rect:[16,94,3,13],page:7},{plane:[2,1,10.5502],bounds:[2.4169,-8.955,2.7185,-7.685],rect:[23,94,3,13],page:7},{plane:[2,1,10.7046],bounds:[2.1312,-8.955,2.4329,-7.685],rect:[30,94,3,13],page:7},{plane:[2,1,10.8591],bounds:[1.8456,-8.955,2.1472,-7.685],rect:[37,94,3,13],page:7},{plane:[2,1,11.0135],bounds:[1.56,-8.955,1.8616,-7.685],rect:[44,94,3,13],page:7},{plane:[2,1,11.1679],bounds:[1.2744,-8.955,1.576,-7.685],rect:[51,94,3,13],page:7},{plane:[2,1,11.3224],bounds:[.9887,-8.955,1.2904,-7.685],rect:[58,94,3,13],page:7},{plane:[2,1,11.4768],bounds:[.7031,-8.955,1.0047,-7.685],rect:[65,94,3,13],page:7},{plane:[2,1,11.6313],bounds:[.4175,-8.955,.7191,-7.685],rect:[72,94,3,13],page:7},{plane:[2,1,11.7857],bounds:[.1319,-8.955,.4335,-7.685],rect:[79,94,3,13],page:7},{plane:[2,1,11.9401],bounds:[-.1538,-8.955,.1479,-7.685],rect:[86,94,3,13],page:7},{plane:[2,1,12.0946],bounds:[-.4394,-8.955,-.1378,-7.685],rect:[93,94,3,13],page:7},{plane:[2,1,12.249],bounds:[-.725,-8.955,-.4234,-7.685],rect:[100,94,3,13],page:7},{plane:[2,1,12.4034],bounds:[-.741,-10.285,-.4394,-9.005],rect:[107,94,3,13],page:7},{plane:[2,1,12.5579],bounds:[-.4554,-10.285,-.1538,-9.005],rect:[114,94,3,13],page:7},{plane:[2,1,12.7123],bounds:[-.1698,-10.285,.1319,-9.005],rect:[121,94,3,13],page:7},{plane:[2,1,12.8667],bounds:[.1159,-10.285,.4175,-9.005],rect:[128,94,3,13],page:7},{plane:[2,1,13.0212],bounds:[.4015,-10.285,.7031,-9.005],rect:[135,94,3,13],page:7},{plane:[2,1,13.1756],bounds:[.6871,-10.285,.9887,-9.005],rect:[142,94,3,13],page:7},{plane:[2,1,13.3301],bounds:[.9727,-10.285,1.2744,-9.005],rect:[149,94,3,13],page:7},{plane:[2,1,13.4845],bounds:[1.2584,-10.285,1.56,-9.005],rect:[156,94,3,13],page:7},{plane:[2,1,13.6389],bounds:[1.544,-10.285,1.8456,-9.005],rect:[163,94,3,13],page:7},{plane:[2,1,13.7934],bounds:[1.8296,-10.285,2.1312,-9.005],rect:[170,94,3,13],page:7},{plane:[2,1,13.9478],bounds:[2.1152,-10.285,2.4169,-9.005],rect:[177,94,3,13],page:7},{plane:[2,1,14.1023],bounds:[2.4009,-10.285,2.7025,-9.005],rect:[184,94,3,13],page:7},{plane:[2,1,14.2567],bounds:[2.6865,-10.285,2.9881,-9.005],rect:[191,94,3,13],page:7},{plane:[2,1,14.4111],bounds:[2.9721,-10.285,3.2737,-9.005],rect:[198,94,3,13],page:7},{plane:[2,1,14.5656],bounds:[3.2577,-10.285,3.5594,-9.005],rect:[205,94,3,13],page:7},{plane:[2,1,14.72],bounds:[3.5434,-10.285,3.845,-9.005],rect:[212,94,3,13],page:7},{plane:[2,1,12.048],bounds:[-2.085,7.2,-.725,10.415],rect:[210,247,14,32],page:6},{plane:[2,1,9.9293],bounds:[3.5403,7.215,3.861,8.815],rect:[296,34,3,16],page:7},{plane:[2,1,10.0807],bounds:[3.2356,7.215,3.5563,8.815],rect:[303,34,3,16],page:7},{plane:[2,1,10.232],bounds:[2.931,7.215,3.2516,8.815],rect:[310,34,3,16],page:7},{plane:[2,1,10.3833],bounds:[2.6263,7.215,2.947,8.815],rect:[2,55,3,16],page:7},{plane:[2,1,10.5347],bounds:[2.3217,7.215,2.6423,8.815],rect:[9,55,3,16],page:7},{plane:[2,1,10.686],bounds:[2.017,7.215,2.3376,8.815],rect:[16,55,3,16],page:7},{plane:[2,1,10.8373],bounds:[1.7123,7.215,2.033,8.815],rect:[23,55,3,16],page:7},{plane:[2,1,10.9887],bounds:[1.4076,7.215,1.7283,8.815],rect:[30,55,3,16],page:7},{plane:[2,1,11.14],bounds:[1.103,7.215,1.4236,8.815],rect:[37,55,3,16],page:7},{plane:[2,1,11.2913],bounds:[.7983,7.215,1.119,8.815],rect:[44,55,3,16],page:7},{plane:[2,1,11.4427],bounds:[.4936,7.215,.8143,8.815],rect:[51,55,3,16],page:7},{plane:[2,1,11.594],bounds:[.189,7.215,.5096,8.815],rect:[58,55,3,16],page:7},{plane:[2,1,11.7453],bounds:[-.1157,7.215,.205,8.815],rect:[65,55,3,16],page:7},{plane:[2,1,11.8967],bounds:[-.4204,7.215,-.0997,8.815],rect:[72,55,3,16],page:7},{plane:[2,1,12.048],bounds:[-.725,7.215,-.4043,8.815],rect:[79,55,3,16],page:7},{plane:[2,1,12.2052],bounds:[-.741,8.87,-.4562,10.37],rect:[296,55,3,15],page:7},{plane:[2,1,12.3624],bounds:[-.4722,8.87,-.1874,10.37],rect:[303,55,3,15],page:7},{plane:[2,1,12.5195],bounds:[-.2034,8.87,.0815,10.37],rect:[310,55,3,15],page:7},{plane:[2,1,12.6767],bounds:[.0655,8.87,.3503,10.37],rect:[2,75,3,15],page:7},{plane:[2,1,12.8339],bounds:[.3343,8.87,.6191,10.37],rect:[9,75,3,15],page:7},{plane:[2,1,12.9911],bounds:[.6031,8.87,.8879,10.37],rect:[16,75,3,15],page:7},{plane:[2,1,13.1482],bounds:[.8719,8.87,1.1567,10.37],rect:[23,75,3,15],page:7},{plane:[2,1,13.3054],bounds:[1.1407,8.87,1.4256,10.37],rect:[30,75,3,15],page:7},{plane:[2,1,13.4626],bounds:[1.4096,8.87,1.6944,10.37],rect:[37,75,3,15],page:7},{plane:[2,1,13.6198],bounds:[1.6784,8.87,1.9632,10.37],rect:[44,75,3,15],page:7},{plane:[2,1,13.7769],bounds:[1.9472,8.87,2.232,10.37],rect:[51,75,3,15],page:7},{plane:[2,1,13.9341],bounds:[2.216,8.87,2.5009,10.37],rect:[58,75,3,15],page:7},{plane:[2,1,14.0913],bounds:[2.4849,8.87,2.7697,10.37],rect:[65,75,3,15],page:7},{plane:[2,1,14.2485],bounds:[2.7537,8.87,3.0385,10.37],rect:[72,75,3,15],page:7},{plane:[2,1,14.4056],bounds:[3.0225,8.87,3.3073,10.37],rect:[79,75,3,15],page:7},{plane:[2,1,14.5628],bounds:[3.2913,8.87,3.5762,10.37],rect:[86,75,3,15],page:7},{plane:[2,1,14.72],bounds:[3.5602,8.87,3.845,10.37],rect:[93,75,3,15],page:7},{plane:[2,1,9.938],bounds:[3.845,-7.28,4.1,7.2],rect:[156,2,3,145],page:6},{plane:[0,-1,-.725],bounds:[-10.285,2.968,-9.005,3.0983],rect:[253,94,9,2],page:7},{plane:[0,-1,-.725],bounds:[-10.285,7.508,-9.005,7.6383],rect:[266,94,9,2],page:7},{plane:[0,-1,-.725],bounds:[-10.285,12.249,-9.005,12.3824],rect:[279,94,9,2],page:7},{plane:[0,-1,-.725],bounds:[8.87,2.968,10.37,3.0983],rect:[292,94,10,2],page:7},{plane:[0,-1,-.725],bounds:[8.87,7.508,10.37,7.6383],rect:[306,94,10,2],page:7},{plane:[0,-1,-.725],bounds:[8.87,12.048,10.37,12.1842],rect:[2,111,10,2],page:7},{plane:[0,-1,-.4562],bounds:[8.87,12.2052,10.37,12.3414],rect:[16,111,10,2],page:7},{plane:[0,-1,-.4394],bounds:[-10.285,12.4034,-9.005,12.5369],rect:[30,111,9,2],page:7},{plane:[0,-1,-.4204],bounds:[-10.285,3.1193,-9.005,3.2497],rect:[43,111,9,2],page:7},{plane:[0,-1,-.4204],bounds:[-10.285,7.6593,-9.005,7.7897],rect:[56,111,9,2],page:7},{plane:[0,-1,-.4204],bounds:[8.87,3.1193,10.37,3.2497],rect:[69,111,10,2],page:7},{plane:[0,-1,-.4204],bounds:[8.87,7.6593,10.37,7.7897],rect:[83,111,10,2],page:7},{plane:[0,-1,-.1874],bounds:[8.87,12.3624,10.37,12.4985],rect:[97,111,10,2],page:7},{plane:[0,-1,-.1538],bounds:[-10.285,12.5579,-9.005,12.6913],rect:[111,111,9,2],page:7},{plane:[0,-1,-.1157],bounds:[-10.285,3.2707,-9.005,3.401],rect:[124,111,9,2],page:7},{plane:[0,-1,-.1157],bounds:[-10.285,7.8107,-9.005,7.941],rect:[137,111,9,2],page:7},{plane:[0,-1,-.1157],bounds:[8.87,3.2707,10.37,3.401],rect:[150,111,10,2],page:7},{plane:[0,-1,-.1157],bounds:[8.87,7.8107,10.37,7.941],rect:[164,111,10,2],page:7},{plane:[0,-1,.0815],bounds:[8.87,12.5195,10.37,12.6557],rect:[178,111,10,2],page:7},{plane:[0,-1,.1319],bounds:[-10.285,12.7123,-9.005,12.8457],rect:[192,111,9,2],page:7},{plane:[0,-1,.189],bounds:[-10.285,3.422,-9.005,3.5523],rect:[205,111,9,2],page:7},{plane:[0,-1,.189],bounds:[-10.285,7.962,-9.005,8.0923],rect:[218,111,9,2],page:7},{plane:[0,-1,.189],bounds:[8.87,3.422,10.37,3.5523],rect:[231,111,10,2],page:7},{plane:[0,-1,.189],bounds:[8.87,7.962,10.37,8.0923],rect:[245,111,10,2],page:7},{plane:[0,-1,.3503],bounds:[8.87,12.6767,10.37,12.8129],rect:[259,111,10,2],page:7},{plane:[0,-1,.4175],bounds:[-10.285,12.8667,-9.005,13.0002],rect:[273,111,9,2],page:7},{plane:[0,-1,.4936],bounds:[-10.285,3.5733,-9.005,3.7037],rect:[286,111,9,2],page:7},{plane:[0,-1,.4936],bounds:[-10.285,8.1133,-9.005,8.2437],rect:[299,111,9,2],page:7},{plane:[0,-1,.4936],bounds:[8.87,3.5733,10.37,3.7037],rect:[2,117,10,2],page:7},{plane:[0,-1,.4936],bounds:[8.87,8.1133,10.37,8.2437],rect:[16,117,10,2],page:7},{plane:[0,-1,.6191],bounds:[8.87,12.8339,10.37,12.9701],rect:[30,117,10,2],page:7},{plane:[0,-1,.7031],bounds:[-10.285,13.0212,-9.005,13.1546],rect:[44,117,9,2],page:7},{plane:[0,-1,.7983],bounds:[-10.285,3.7247,-9.005,3.855],rect:[57,117,9,2],page:7},{plane:[0,-1,.7983],bounds:[-10.285,8.2647,-9.005,8.395],rect:[70,117,9,2],page:7},{plane:[0,-1,.7983],bounds:[8.87,3.7247,10.37,3.855],rect:[83,117,10,2],page:7},{plane:[0,-1,.7983],bounds:[8.87,8.2647,10.37,8.395],rect:[97,117,10,2],page:7},{plane:[0,-1,.8879],bounds:[8.87,12.9911,10.37,13.1272],rect:[111,117,10,2],page:7},{plane:[0,-1,.9887],bounds:[-10.285,13.1756,-9.005,13.3091],rect:[125,117,9,2],page:7},{plane:[0,-1,1.103],bounds:[-10.285,3.876,-9.005,4.0063],rect:[138,117,9,2],page:7},{plane:[0,-1,1.103],bounds:[-10.285,8.416,-9.005,8.5463],rect:[151,117,9,2],page:7},{plane:[0,-1,1.103],bounds:[8.87,3.876,10.37,4.0063],rect:[164,117,10,2],page:7},{plane:[0,-1,1.103],bounds:[8.87,8.416,10.37,8.5463],rect:[178,117,10,2],page:7},{plane:[0,-1,1.1567],bounds:[8.87,13.1482,10.37,13.2844],rect:[192,117,10,2],page:7},{plane:[0,-1,1.2744],bounds:[-10.285,13.3301,-9.005,13.4635],rect:[206,117,9,2],page:7},{plane:[0,-1,1.4076],bounds:[-10.285,4.0273,-9.005,4.1577],rect:[219,117,9,2],page:7},{plane:[0,-1,1.4076],bounds:[-10.285,8.5673,-9.005,8.6977],rect:[232,117,9,2],page:7},{plane:[0,-1,1.4076],bounds:[8.87,4.0273,10.37,4.1577],rect:[245,117,10,2],page:7},{plane:[0,-1,1.4076],bounds:[8.87,8.5673,10.37,8.6977],rect:[259,117,10,2],page:7},{plane:[0,-1,1.4256],bounds:[8.87,13.3054,10.37,13.4416],rect:[273,117,10,2],page:7},{plane:[0,-1,1.56],bounds:[-10.285,13.4845,-9.005,13.6179],rect:[287,117,9,2],page:7},{plane:[0,-1,1.6944],bounds:[8.87,13.4626,10.37,13.5988],rect:[300,117,10,2],page:7},{plane:[0,-1,1.7123],bounds:[-10.285,4.1787,-9.005,4.309],rect:[2,123,9,2],page:7},{plane:[0,-1,1.7123],bounds:[-10.285,8.7187,-9.005,8.849],rect:[15,123,9,2],page:7},{plane:[0,-1,1.7123],bounds:[8.87,4.1787,10.37,4.309],rect:[28,123,10,2],page:7},{plane:[0,-1,1.7123],bounds:[8.87,8.7187,10.37,8.849],rect:[42,123,10,2],page:7},{plane:[0,-1,1.8456],bounds:[-10.285,13.6389,-9.005,13.7724],rect:[56,123,9,2],page:7},{plane:[0,-1,1.9632],bounds:[8.87,13.6198,10.37,13.7559],rect:[69,123,10,2],page:7},{plane:[0,-1,2.017],bounds:[-10.285,4.33,-9.005,4.4603],rect:[83,123,9,2],page:7},{plane:[0,-1,2.017],bounds:[-10.285,8.87,-9.005,9.0003],rect:[96,123,9,2],page:7},{plane:[0,-1,2.017],bounds:[8.87,4.33,10.37,4.4603],rect:[109,123,10,2],page:7},{plane:[0,-1,2.017],bounds:[8.87,8.87,10.37,9.0003],rect:[123,123,10,2],page:7},{plane:[0,-1,2.1312],bounds:[-10.285,13.7934,-9.005,13.9268],rect:[137,123,9,2],page:7},{plane:[0,-1,2.232],bounds:[8.87,13.7769,10.37,13.9131],rect:[150,123,10,2],page:7},{plane:[0,-1,2.3217],bounds:[-10.285,4.4813,-9.005,4.6117],rect:[164,123,9,2],page:7},{plane:[0,-1,2.3217],bounds:[-10.285,9.0213,-9.005,9.1517],rect:[177,123,9,2],page:7},{plane:[0,-1,2.3217],bounds:[8.87,4.4813,10.37,4.6117],rect:[190,123,10,2],page:7},{plane:[0,-1,2.3217],bounds:[8.87,9.0213,10.37,9.1517],rect:[204,123,10,2],page:7},{plane:[0,-1,2.4169],bounds:[-10.285,13.9478,-9.005,14.0813],rect:[218,123,9,2],page:7},{plane:[0,-1,2.5009],bounds:[8.87,13.9341,10.37,14.0703],rect:[231,123,10,2],page:7},{plane:[0,-1,2.6263],bounds:[-10.285,4.6327,-9.005,4.763],rect:[245,123,9,2],page:7},{plane:[0,-1,2.6263],bounds:[-10.285,9.1727,-9.005,9.303],rect:[258,123,9,2],page:7},{plane:[0,-1,2.6263],bounds:[8.87,4.6327,10.37,4.763],rect:[271,123,10,2],page:7},{plane:[0,-1,2.6263],bounds:[8.87,9.1727,10.37,9.303],rect:[285,123,10,2],page:7},{plane:[0,-1,2.7025],bounds:[-10.285,14.1023,-9.005,14.2357],rect:[299,123,9,2],page:7},{plane:[0,-1,2.7697],bounds:[8.87,14.0913,10.37,14.2275],rect:[2,129,10,2],page:7},{plane:[0,-1,2.931],bounds:[-10.285,4.784,-9.005,4.9143],rect:[16,129,9,2],page:7},{plane:[0,-1,2.931],bounds:[-10.285,9.324,-9.005,9.4543],rect:[29,129,9,2],page:7},{plane:[0,-1,2.931],bounds:[8.87,4.784,10.37,4.9143],rect:[42,129,10,2],page:7},{plane:[0,-1,2.931],bounds:[8.87,9.324,10.37,9.4543],rect:[56,129,10,2],page:7},{plane:[0,-1,2.9881],bounds:[-10.285,14.2567,-9.005,14.3901],rect:[70,129,9,2],page:7},{plane:[0,-1,3.0385],bounds:[8.87,14.2485,10.37,14.3846],rect:[83,129,10,2],page:7},{plane:[0,-1,3.2356],bounds:[-10.285,4.9353,-9.005,5.0657],rect:[97,129,9,2],page:7},{plane:[0,-1,3.2356],bounds:[-10.285,9.4753,-9.005,9.6057],rect:[110,129,9,2],page:7},{plane:[0,-1,3.2356],bounds:[8.87,4.9353,10.37,5.0657],rect:[123,129,10,2],page:7},{plane:[0,-1,3.2356],bounds:[8.87,9.4753,10.37,9.6057],rect:[137,129,10,2],page:7},{plane:[0,-1,3.2737],bounds:[-10.285,14.4111,-9.005,14.5446],rect:[151,129,9,2],page:7},{plane:[0,-1,3.3073],bounds:[8.87,14.4056,10.37,14.5418],rect:[164,129,10,2],page:7},{plane:[0,-1,3.5403],bounds:[-10.285,5.0867,-9.005,5.217],rect:[178,129,9,2],page:7},{plane:[0,-1,3.5403],bounds:[-10.285,9.6267,-9.005,9.757],rect:[191,129,9,2],page:7},{plane:[0,-1,3.5403],bounds:[8.87,5.0867,10.37,5.217],rect:[204,129,10,2],page:7},{plane:[0,-1,3.5403],bounds:[8.87,9.6267,10.37,9.757],rect:[218,129,10,2],page:7},{plane:[0,-1,3.5594],bounds:[-10.285,14.5656,-9.005,14.699],rect:[232,129,9,2],page:7},{plane:[0,-1,3.5762],bounds:[8.87,14.5628,10.37,14.699],rect:[245,129,10,2],page:7},{plane:[0,1,-.4394],bounds:[-8.955,12.0946,-7.685,12.228],rect:[259,129,9,2],page:7},{plane:[0,1,-.4204],bounds:[-8.955,2.8167,-7.295,2.947],rect:[272,129,12,2],page:7},{plane:[0,1,-.4204],bounds:[-8.955,7.3567,-7.295,7.487],rect:[288,129,12,2],page:7},{plane:[0,1,-.4204],bounds:[7.215,2.8167,8.815,2.947],rect:[304,129,11,2],page:7},{plane:[0,1,-.4204],bounds:[7.215,7.3567,8.815,7.487],rect:[2,135,11,2],page:7},{plane:[0,1,-.4204],bounds:[7.215,11.8967,8.815,12.027],rect:[17,135,11,2],page:7},{plane:[0,1,-.1538],bounds:[-8.955,11.9401,-7.685,12.0736],rect:[32,135,9,2],page:7},{plane:[0,1,-.1157],bounds:[-8.955,2.6653,-7.295,2.7957],rect:[45,135,12,2],page:7},{plane:[0,1,-.1157],bounds:[-8.955,7.2053,-7.295,7.3357],rect:[61,135,12,2],page:7},{plane:[0,1,-.1157],bounds:[7.215,2.6653,8.815,2.7957],rect:[77,135,11,2],page:7},{plane:[0,1,-.1157],bounds:[7.215,7.2053,8.815,7.3357],rect:[92,135,11,2],page:7},{plane:[0,1,-.1157],bounds:[7.215,11.7453,8.815,11.8757],rect:[107,135,11,2],page:7},{plane:[0,1,.1319],bounds:[-8.955,11.7857,-7.685,11.9191],rect:[122,135,9,2],page:7},{plane:[0,1,.189],bounds:[-8.955,2.514,-7.295,2.6443],rect:[135,135,12,2],page:7},{plane:[0,1,.189],bounds:[-8.955,7.054,-7.295,7.1843],rect:[151,135,12,2],page:7},{plane:[0,1,.189],bounds:[7.215,2.514,8.815,2.6443],rect:[167,135,11,2],page:7},{plane:[0,1,.189],bounds:[7.215,7.054,8.815,7.1843],rect:[182,135,11,2],page:7},{plane:[0,1,.189],bounds:[7.215,11.594,8.815,11.7243],rect:[197,135,11,2],page:7},{plane:[0,1,.4175],bounds:[-8.955,11.6313,-7.685,11.7647],rect:[212,135,9,2],page:7},{plane:[0,1,.4936],bounds:[-8.955,2.3627,-7.295,2.493],rect:[225,135,12,2],page:7},{plane:[0,1,.4936],bounds:[-8.955,6.9027,-7.295,7.033],rect:[241,135,12,2],page:7},{plane:[0,1,.4936],bounds:[7.215,2.3627,8.815,2.493],rect:[257,135,11,2],page:7},{plane:[0,1,.4936],bounds:[7.215,6.9027,8.815,7.033],rect:[272,135,11,2],page:7},{plane:[0,1,.4936],bounds:[7.215,11.4427,8.815,11.573],rect:[287,135,11,2],page:7},{plane:[0,1,.7031],bounds:[-8.955,11.4768,-7.685,11.6103],rect:[302,135,9,2],page:7},{plane:[0,1,.7983],bounds:[-8.955,2.2113,-7.295,2.3417],rect:[2,141,12,2],page:7},{plane:[0,1,.7983],bounds:[-8.955,6.7513,-7.295,6.8817],rect:[18,141,12,2],page:7},{plane:[0,1,.7983],bounds:[7.215,2.2113,8.815,2.3417],rect:[34,141,11,2],page:7},{plane:[0,1,.7983],bounds:[7.215,6.7513,8.815,6.8817],rect:[49,141,11,2],page:7},{plane:[0,1,.7983],bounds:[7.215,11.2913,8.815,11.4217],rect:[64,141,11,2],page:7},{plane:[0,1,.9887],bounds:[-8.955,11.3224,-7.685,11.4558],rect:[79,141,9,2],page:7},{plane:[0,1,1.103],bounds:[-8.955,2.06,-7.295,2.1903],rect:[92,141,12,2],page:7},{plane:[0,1,1.103],bounds:[-8.955,6.6,-7.295,6.7303],rect:[108,141,12,2],page:7},{plane:[0,1,1.103],bounds:[7.215,2.06,8.815,2.1903],rect:[124,141,11,2],page:7},{plane:[0,1,1.103],bounds:[7.215,6.6,8.815,6.7303],rect:[139,141,11,2],page:7},{plane:[0,1,1.103],bounds:[7.215,11.14,8.815,11.2703],rect:[154,141,11,2],page:7},{plane:[0,1,1.2744],bounds:[-8.955,11.1679,-7.685,11.3014],rect:[169,141,9,2],page:7},{plane:[0,1,1.4076],bounds:[-8.955,1.9087,-7.295,2.039],rect:[182,141,12,2],page:7},{plane:[0,1,1.4076],bounds:[-8.955,6.4487,-7.295,6.579],rect:[198,141,12,2],page:7},{plane:[0,1,1.4076],bounds:[7.215,1.9087,8.815,2.039],rect:[214,141,11,2],page:7},{plane:[0,1,1.4076],bounds:[7.215,6.4487,8.815,6.579],rect:[229,141,11,2],page:7},{plane:[0,1,1.4076],bounds:[7.215,10.9887,8.815,11.119],rect:[244,141,11,2],page:7},{plane:[0,1,1.56],bounds:[-8.955,11.0135,-7.685,11.1469],rect:[259,141,9,2],page:7},{plane:[0,1,1.7123],bounds:[-8.955,1.7573,-7.295,1.8877],rect:[272,141,12,2],page:7},{plane:[0,1,1.7123],bounds:[-8.955,6.2973,-7.295,6.4277],rect:[288,141,12,2],page:7},{plane:[0,1,1.7123],bounds:[7.215,1.7573,8.815,1.8877],rect:[304,141,11,2],page:7},{plane:[0,1,1.7123],bounds:[7.215,6.2973,8.815,6.4277],rect:[2,147,11,2],page:7},{plane:[0,1,1.7123],bounds:[7.215,10.8373,8.815,10.9677],rect:[17,147,11,2],page:7},{plane:[0,1,1.8456],bounds:[-8.955,10.8591,-7.685,10.9925],rect:[32,147,9,2],page:7},{plane:[0,1,2.017],bounds:[-8.955,1.606,-7.295,1.7363],rect:[45,147,12,2],page:7},{plane:[0,1,2.017],bounds:[-8.955,6.146,-7.295,6.2763],rect:[61,147,12,2],page:7},{plane:[0,1,2.017],bounds:[7.215,1.606,8.815,1.7363],rect:[77,147,11,2],page:7},{plane:[0,1,2.017],bounds:[7.215,6.146,8.815,6.2763],rect:[92,147,11,2],page:7},{plane:[0,1,2.017],bounds:[7.215,10.686,8.815,10.8163],rect:[107,147,11,2],page:7},{plane:[0,1,2.1312],bounds:[-8.955,10.7046,-7.685,10.8381],rect:[122,147,9,2],page:7},{plane:[0,1,2.3217],bounds:[-8.955,1.4547,-7.295,1.585],rect:[135,147,12,2],page:7},{plane:[0,1,2.3217],bounds:[-8.955,5.9947,-7.295,6.125],rect:[151,147,12,2],page:7},{plane:[0,1,2.3217],bounds:[7.215,1.4547,8.815,1.585],rect:[167,147,11,2],page:7},{plane:[0,1,2.3217],bounds:[7.215,5.9947,8.815,6.125],rect:[182,147,11,2],page:7},{plane:[0,1,2.3217],bounds:[7.215,10.5347,8.815,10.665],rect:[197,147,11,2],page:7},{plane:[0,1,2.4169],bounds:[-8.955,10.5502,-7.685,10.6836],rect:[212,147,9,2],page:7},{plane:[0,1,2.6263],bounds:[-8.955,1.3033,-7.295,1.4337],rect:[225,147,12,2],page:7},{plane:[0,1,2.6263],bounds:[-8.955,5.8433,-7.295,5.9737],rect:[241,147,12,2],page:7},{plane:[0,1,2.6263],bounds:[7.215,1.3033,8.815,1.4337],rect:[257,147,11,2],page:7},{plane:[0,1,2.6263],bounds:[7.215,5.8433,8.815,5.9737],rect:[272,147,11,2],page:7},{plane:[0,1,2.6263],bounds:[7.215,10.3833,8.815,10.5137],rect:[287,147,11,2],page:7},{plane:[0,1,2.7025],bounds:[-8.955,10.3958,-7.685,10.5292],rect:[302,147,9,2],page:7},{plane:[0,1,2.931],bounds:[-8.955,1.152,-7.295,1.2823],rect:[2,153,12,2],page:7},{plane:[0,1,2.931],bounds:[-8.955,5.692,-7.295,5.8223],rect:[18,153,12,2],page:7},{plane:[0,1,2.931],bounds:[7.215,1.152,8.815,1.2823],rect:[34,153,11,2],page:7},{plane:[0,1,2.931],bounds:[7.215,5.692,8.815,5.8223],rect:[49,153,11,2],page:7},{plane:[0,1,2.931],bounds:[7.215,10.232,8.815,10.3623],rect:[64,153,11,2],page:7},{plane:[0,1,2.9881],bounds:[-8.955,10.2413,-7.685,10.3748],rect:[79,153,9,2],page:7},{plane:[0,1,3.2356],bounds:[-8.955,1.0007,-7.295,1.131],rect:[92,153,12,2],page:7},{plane:[0,1,3.2356],bounds:[-8.955,5.5407,-7.295,5.671],rect:[108,153,12,2],page:7},{plane:[0,1,3.2356],bounds:[7.215,1.0007,8.815,1.131],rect:[124,153,11,2],page:7},{plane:[0,1,3.2356],bounds:[7.215,5.5407,8.815,5.671],rect:[139,153,11,2],page:7},{plane:[0,1,3.2356],bounds:[7.215,10.0807,8.815,10.211],rect:[154,153,11,2],page:7},{plane:[0,1,3.2737],bounds:[-8.955,10.0869,-7.685,10.2203],rect:[169,153,9,2],page:7},{plane:[0,1,3.5403],bounds:[-8.955,.8493,-7.295,.9797],rect:[182,153,12,2],page:7},{plane:[0,1,3.5403],bounds:[-8.955,5.3893,-7.295,5.5197],rect:[198,153,12,2],page:7},{plane:[0,1,3.5403],bounds:[7.215,.8493,8.815,.9797],rect:[214,153,11,2],page:7},{plane:[0,1,3.5403],bounds:[7.215,5.3893,8.815,5.5197],rect:[229,153,11,2],page:7},{plane:[0,1,3.5403],bounds:[7.215,9.9293,8.815,10.0597],rect:[244,153,11,2],page:7},{plane:[0,1,3.5594],bounds:[-8.955,9.9324,-7.685,10.0659],rect:[259,153,9,2],page:7},{plane:[0,1,3.845],bounds:[-8.955,.698,-7.295,.8283],rect:[272,153,12,2],page:7},{plane:[0,1,3.845],bounds:[-8.955,5.238,-7.295,5.3683],rect:[288,153,12,2],page:7},{plane:[0,1,3.845],bounds:[-8.955,9.778,-7.685,9.9114],rect:[304,153,9,2],page:7},{plane:[0,1,3.845],bounds:[7.215,.698,8.815,.8283],rect:[2,159,11,2],page:7},{plane:[0,1,3.845],bounds:[7.215,5.238,8.815,5.3683],rect:[17,159,11,2],page:7},{plane:[0,1,3.845],bounds:[7.215,9.778,8.815,9.9083],rect:[32,159,11,2],page:7}]},{name:`新疆部圆厅`,origin:[135.542,8.194,9.714],axes:[[.8819624,-.4713198,0],[.4713198,.8819624,0],[0,0,1]],grid:{first:[-8.44,-8.44,-8.761999999999999],step:[.4964705882352941,.4964705882352941,.4867777777777777],size:[35,35,37],columns:9,bias:.25,fade:[.16,.16,-.06],page:71,row:0},charts:[{plane:[2,1,-8.822],bounds:[-8.5,-8.5,8.5,8.5],rect:[2,2,170,170],page:8}]},{name:`游泳馆门厅`,origin:[151.678,70.043,2.643],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-12.084999999999999,-7.494000000000001,-1.28],step:[.49326530612244895,.49960000000000004,.4266666666666667],size:[50,31,7],columns:6,bias:.25,fade:[.16,.16,-.06],page:71,row:243},charts:[{plane:[2,1,-1.34],bounds:[-12.1446,-7.5543,12.1454,7.5537],rect:[2,2,243,151],page:9},{plane:[2,-1,1.34],bounds:[-12.1446,-7.5543,12.1454,7.5537],rect:[2,157,170,106],page:9},{plane:[1,-1,7.5537],bounds:[-12.1446,-1.34,2.2054,1.34],rect:[176,157,100,19],page:9},{plane:[0,1,-11.8376],bounds:[-2.1843,-1.236,4.7067,1.34],rect:[2,290,48,18],page:9},{plane:[1,1,-7.5543],bounds:[-12.1446,-1.34,12.1454,1.34],rect:[2,267,170,19],page:9},{plane:[0,-1,12.0174],bounds:[-7.5543,-1.34,2.8457,1.34],rect:[176,267,73,19],page:9},{plane:[1,-1,-2.0643],bounds:[5.8154,-1.34,12.0174,1.34],rect:[249,2,43,19],page:9},{plane:[1,1,-1.5343],bounds:[5.8154,-1.34,11.4454,1.34],rect:[253,267,39,19],page:9},{plane:[0,-1,5.8854],bounds:[-7.5543,-1.243,-3.7343,1.34],rect:[280,157,27,18],page:9}]},{name:`泳池`,origin:[184.45,94.937,8.445],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-29.316,-14.702,-6.511],step:[.8376000000000001,.8167777777777778,.7850666666666667],size:[71,37,16],columns:4,bias:.25,fade:[.16,.16,-.06],page:77,row:0},charts:[{plane:[2,1,-6.571],bounds:[-26.134,-9.289,23.866,11.711],rect:[2,2,316,133],page:11},{plane:[2,1,-5.325],bounds:[-29.376,-14.762,29.376,-10.034],rect:[2,169,316,25],page:11},{plane:[2,1,-5.325],bounds:[-29.376,12.456,29.376,14.762],rect:[2,305,316,12],page:11},{plane:[2,1,-5.325],bounds:[-29.376,-10.034,-27.199,12.456],rect:[2,2,22,225],page:10},{plane:[2,1,-5.325],bounds:[24.931,-10.034,29.376,12.456],rect:[28,2,44,225],page:10},{plane:[2,1,-4.965],bounds:[-26.954,-9.789,-26.134,12.211],rect:[76,2,8,220],page:10},{plane:[2,1,-4.965],bounds:[23.866,-9.789,24.686,12.211],rect:[88,2,8,220],page:10},{plane:[2,1,-5.192],bounds:[-26.134,-9.789,23.866,-9.289],rect:[2,2,316,3],page:12},{plane:[2,1,-5.192],bounds:[-26.134,11.711,23.866,12.211],rect:[2,9,316,3],page:12},{plane:[1,1,-14.762],bounds:[-29.234,-5.221,29.016,-2.775],rect:[2,271,316,13],page:11},{plane:[1,-1,14.762],bounds:[-29.234,-5.221,29.016,-2.775],rect:[2,288,316,13],page:11},{plane:[1,1,-14.171],bounds:[-29.376,-2.775,29.339,1.0402],rect:[2,224,316,21],page:11},{plane:[1,-1,14.171],bounds:[-29.376,-2.775,29.339,1.2536],rect:[2,198,316,22],page:11},{plane:[0,1,-29.376],bounds:[-14.171,-5.227,14.171,-2.69],rect:[2,249,198,18],page:11},{plane:[0,1,-29.028],bounds:[-14.159,-2.678,14.159,.997],rect:[2,139,198,26],page:11},{plane:[0,1,-29.376],bounds:[-14.171,1.009,14.171,5.325],rect:[100,2,198,30],page:10}]},{name:`跳水区`,origin:[220.253,79.1,8.835],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-9.61,-11.845,-8.645],step:[.4928205128205128,.4935416666666666,.4931034482758621],size:[40,49,30],columns:8,bias:.25,fade:[.16,.16,-.06],page:65,row:0},charts:[{plane:[2,1,-8.705],bounds:[-9.0397,-9.2846,3.2003,9.0854],rect:[72,2,122,184],page:13},{plane:[2,1,-5.715],bounds:[-9.6697,-11.9046,9.6703,-9.7186],rect:[2,114,193,22],page:14},{plane:[2,1,-5.715],bounds:[-9.6697,9.5194,9.6703,11.9054],rect:[2,86,193,24],page:14},{plane:[2,1,-5.715],bounds:[-9.6697,-9.7186,-9.4737,9.5194],rect:[2,2,2,192],page:13},{plane:[2,1,-5.715],bounds:[3.6343,-9.7186,9.6703,9.5194],rect:[8,2,60,192],page:13},{plane:[2,1,-5.582],bounds:[-9.4737,-9.7186,3.6343,-9.2846],rect:[141,2,131,4],page:14},{plane:[2,1,-5.582],bounds:[-9.4737,9.0854,3.6343,9.5194],rect:[2,140,131,4],page:14},{plane:[2,1,-5.582],bounds:[-9.4737,-9.2846,-9.0397,9.0854],rect:[198,2,4,184],page:13},{plane:[2,1,-5.582],bounds:[3.2003,-9.2846,3.6343,9.0854],rect:[206,2,4,184],page:13},{plane:[0,-1,9.6703],bounds:[-11.9046,-5.715,11.9054,5.715],rect:[2,198,167,80],page:13},{plane:[1,1,-11.9046],bounds:[-9.6697,-5.715,9.6703,5.715],rect:[173,198,135,80],page:13},{plane:[1,-1,11.9054],bounds:[-9.6697,-5.715,9.6703,5.715],rect:[2,2,135,80],page:14}]},{name:`体育馆训练区`,origin:[96.333,98.56,3.849],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-7.91,-8.078,-2.481],step:[.494375,.48957575757575755,.4962],size:[33,34,11],columns:9,bias:.25,fade:[.16,.16,-.06],ceiling:[-.434,0,2.486,-.326],page:71,row:175},charts:[{plane:[2,1,-2.541],bounds:[-7.9704,-8.1378,4.5746,8.1372],rect:[2,2,125,163],page:15},{plane:[2,1,-2.541],bounds:[4.5746,-3.7278,7.9696,8.1372],rect:[131,2,34,119],page:15},{plane:[1,1,-8.1378],bounds:[-1.9204,-2.541,4.6096,2.541],rect:[183,2,46,36],page:15},{plane:[2,-1,-.436],bounds:[6.4796,-3.4478,7.9696,8.1372],rect:[169,2,10,81],page:15},{plane:[0,-1,7.9696],bounds:[-3.4478,-2.541,8.1372,-.326],rect:[2,169,81,16],page:15},{plane:[1,-1,7.9222],bounds:[-7.9704,-2.541,-1.9204,2.541],rect:[233,2,42,36],page:15},{plane:[0,1,-7.9704],bounds:[-8.1378,-2.541,7.9122,-1.049],rect:[87,169,112,10],page:15}]},{name:`体育馆北乒乓与攀岩`,origin:[110.185,124.58,3.849],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-7.91,-8.629999999999999,-2.481],step:[.494375,.4931428571428571,.4962],size:[33,36,11],columns:9,bias:.25,fade:[.16,.16,-.06],ceiling:[-.434,0,2.486,-.326],page:65,row:196},charts:[{plane:[2,1,-2.541],bounds:[-7.9699,-8.6902,5.5801,8.6898],rect:[2,2,136,174],page:16},{plane:[2,1,-2.541],bounds:[5.5801,-8.6902,7.9701,3.1648],rect:[142,2,24,119],page:16},{plane:[1,-1,8.6898],bounds:[-7.9699,-2.541,5.5801,2.541],rect:[184,2,95,36],page:16},{plane:[1,1,-8.6902],bounds:[-1.9199,-2.541,3.4801,2.541],rect:[2,180,38,36],page:16},{plane:[2,-1,-.436],bounds:[6.4801,-8.6902,7.9701,2.8948],rect:[170,2,10,81],page:16},{plane:[0,-1,7.9701],bounds:[-8.6902,-2.541,2.8948,-.326],rect:[90,180,81,16],page:16},{plane:[1,1,-8.4752],bounds:[-7.9699,-2.541,-1.9199,2.541],rect:[44,180,42,36],page:16},{plane:[0,1,-7.9699],bounds:[-8.4652,-2.541,8.5158,-1.049],rect:[175,180,119,10],page:16}]},{name:`体育馆主场`,origin:[127.509,98.346,11.811],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-19.41,-26.39,-10.447999999999999],step:[.8439130434782609,.8512903225806452,.8358399999999999],size:[47,63,26],columns:6,bias:.25,fade:[.16,.16,-.06],page:29,row:0},charts:[{plane:[2,1,-10.498],bounds:[-16.6501,7.9004,-9.5501,23.1004],rect:[2,2,71,152],page:18},{plane:[2,1,-10.498],bounds:[-16.6501,-23.0996,-9.5501,-7.8996],rect:[77,2,71,152],page:18},{plane:[2,1,-10.498],bounds:[2.0699,7.9004,9.1699,23.1004],rect:[152,2,71,152],page:18},{plane:[2,1,-10.498],bounds:[3.0099,-23.0996,10.1099,-7.8996],rect:[227,2,71,152],page:18},{plane:[2,1,-10.508],bounds:[-19.4701,-26.4496,11.9399,26.4504],rect:[2,2,188,316],page:17},{plane:[2,1,-9.758],bounds:[11.9399,-8.8796,19.4699,8.8804],rect:[237,2,75,178],page:17},{plane:[2,1,-10.508],bounds:[11.9399,-23.8596,19.4699,-8.8796],rect:[2,158,75,150],page:18},{plane:[2,1,-10.508],bounds:[11.9399,8.8804,19.4699,23.8604],rect:[81,158,75,150],page:18},{plane:[2,-1,5.058],bounds:[13.7399,-23.4996,19.4699,23.5004],rect:[194,2,39,316],page:17},{plane:[1,1,-22.7496],bounds:[13.7399,-8.098,19.4699,4.009],rect:[160,158,40,85],page:18},{plane:[1,-1,22.7504],bounds:[13.7399,-8.098,19.4699,4.009],rect:[204,158,40,85],page:18},{plane:[0,1,-19.4701],bounds:[-17.9096,-10.406,17.9104,-8.288],rect:[2,2,251,15],page:19}]},{name:`体育馆主场 · 西看台`,origin:[127.509,98.346,11.811],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-35.49,-23.66,-8.57],step:[.6528,.676,.6703999999999999],size:[26,71,26],columns:12,bias:.5408000000000001,fade:[.16,.16,-.06],page:53,row:0},charts:[]},{name:`体育馆主场 · 北看台`,origin:[127.509,98.346,11.811],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-21.97,23.35,-8.57],step:[.5091428571428571,.49130434782608684,.5084375],size:[71,24,33],columns:4,bias:.40731428571428574,fade:[.16,.16,-.06],page:41,row:0},charts:[]},{name:`体育馆主场 · 南看台`,origin:[127.509,98.346,11.811],axes:[[.8827017,-.4699338,0],[.4699338,.8827017,0],[0,0,1]],grid:{first:[-21.97,-34.65,-8.57],step:[.5091428571428571,.49130434782608684,.5084375],size:[71,24,33],columns:4,bias:.40731428571428574,fade:[.16,.16,-.06],page:47,row:0},charts:[]},{name:`高中部前厅`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-7.105,-5.862,-5.8382],step:[.49000000000000005,.4903571428571429,.43837499999999996],size:[30,29,9],columns:10,bias:.25,fade:[.16,.16,-.06],page:77,row:148},charts:[{plane:[2,1,-5.90876],bounds:[-7.195,-5.932,7.195,7.958],rect:[2,163,144,139],page:20},{plane:[2,1,-5.90876],bounds:[-2.213,-7.958,1.991,-5.932],rect:[2,248,42,20],page:21},{plane:[2,1,-5.89576],bounds:[.169,-7.542,1.699,-3.342],rect:[298,2,15,42],page:20},{plane:[2,-1,-2.79876],bounds:[-2.213,-7.737,1.991,-6.092],rect:[229,248,29,12],page:21},{plane:[2,-1,-2.2712],bounds:[-7.195,-5.932,7.195,7.958],rect:[107,2,101,97],page:21},{plane:[2,-1,-2.7212],bounds:[-4.067,-3.282,3.845,4.63],rect:[161,116,55,55],page:21},{plane:[0,1,-7.195],bounds:[-5.932,-4.71876,7.958,5.9088],rect:[212,2,97,74],page:21},{plane:[0,-1,7.195],bounds:[-5.932,-4.71876,7.958,5.9088],rect:[2,116,97,74],page:21},{plane:[0,-1,7.149],bounds:[.718,-5.8438,7.558,-2.2718],rect:[209,194,48,25],page:21},{plane:[0,-1,7.084],bounds:[.718,-5.8438,7.558,-4.5088],rect:[262,248,48,9],page:21},{plane:[0,-1,7.019],bounds:[.718,-5.8438,7.558,-4.6188],rect:[2,272,48,9],page:21},{plane:[0,-1,6.954],bounds:[.718,-5.8438,7.558,-4.5188],rect:[54,272,48,9],page:21},{plane:[0,1,-7.169],bounds:[-5.932,-5.90876,7.958,-4.71876],rect:[106,272,97,8],page:21},{plane:[0,-1,7.169],bounds:[-5.932,-5.90876,7.958,-4.71876],rect:[207,272,97,8],page:21},{plane:[1,1,-5.932],bounds:[-7.195,-4.71876,7.195,-2.2712],rect:[48,248,101,17],page:21},{plane:[1,1,-5.906],bounds:[-7.195,-5.90876,7.195,-4.71876],rect:[2,285,101,8],page:21},{plane:[0,1,-2.213],bounds:[-7.737,-5.90876,-6.092,-2.79876],rect:[279,116,12,22],page:21},{plane:[0,-1,1.991],bounds:[-7.737,-5.90876,-6.092,-2.79876],rect:[295,116,12,22],page:21},{plane:[1,-1,7.958],bounds:[-7.195,-5.90876,-3.73,5.9088],rect:[255,163,24,83],page:20},{plane:[1,-1,7.958],bounds:[3.508,-5.90876,7.195,5.9088],rect:[283,163,26,83],page:20},{plane:[2,1,-2.0812],bounds:[-7.195,-7.738,7.195,7.958],rect:[2,2,144,157],page:20},{plane:[2,-1,1.7088],bounds:[-7.195,-7.738,7.195,7.958],rect:[150,163,101,110],page:20},{plane:[2,-1,1.2588],bounds:[-4.067,-3.282,3.845,4.63],rect:[220,116,55,55],page:21},{plane:[2,1,1.8988],bounds:[-7.195,-7.738,7.195,7.958],rect:[150,2,144,157],page:20},{plane:[2,-1,5.9088],bounds:[-7.195,-7.738,7.195,7.958],rect:[2,2,101,110],page:21},{plane:[1,1,-7.738],bounds:[-3.961,-2.0812,3.739,5.9088],rect:[103,116,54,56],page:21},{plane:[2,1,-5.90876],bounds:[-3.727,7.958,3.505,9.258],rect:[153,248,72,13],page:21},{plane:[1,-1,9.258],bounds:[-3.721,-5.90876,3.499,-2.9212],rect:[261,194,51,21],page:21},{plane:[2,1,-3.70055],bounds:[-3.727,11.578,3.505,15.404],rect:[57,194,72,38],page:21},{plane:[2,1,-.0912],bounds:[-3.727,11.738,3.505,15.404],rect:[133,194,72,37],page:21},{plane:[2,-1,7.1788],bounds:[-3.727,8.288,3.505,15.404],rect:[2,194,51,50],page:21},{plane:[2,1,-3.8478],bounds:[-1.781,11.278,1.559,11.578],rect:[259,285,33,3],page:21},{plane:[2,1,-3.995],bounds:[-1.781,10.978,1.559,11.278],rect:[2,297,33,3],page:21},{plane:[2,1,-4.1422],bounds:[-1.781,10.678,1.559,10.978],rect:[39,297,33,3],page:21},{plane:[2,1,-4.2894],bounds:[-1.781,10.378,1.559,10.678],rect:[76,297,33,3],page:21},{plane:[2,1,-4.4366],bounds:[-1.781,10.078,1.559,10.378],rect:[113,297,33,3],page:21},{plane:[2,1,-4.5838],bounds:[-1.781,9.778,1.559,10.078],rect:[150,297,33,3],page:21},{plane:[2,1,-4.7311],bounds:[-1.781,9.478,1.559,9.778],rect:[187,297,33,3],page:21},{plane:[2,1,-4.8783],bounds:[-1.781,9.178,1.559,9.478],rect:[224,297,33,3],page:21},{plane:[2,1,-5.0255],bounds:[-1.781,8.878,1.559,9.178],rect:[261,297,33,3],page:21},{plane:[2,1,-5.1727],bounds:[-1.781,8.578,1.559,8.878],rect:[2,304,33,3],page:21},{plane:[2,1,-5.3199],bounds:[-1.781,8.278,1.559,8.578],rect:[39,304,33,3],page:21},{plane:[2,1,-5.4671],bounds:[-1.781,7.978,1.559,8.278],rect:[76,304,33,3],page:21},{plane:[2,1,-5.6143],bounds:[-1.781,7.678,1.559,7.978],rect:[113,304,33,3],page:21},{plane:[2,1,-5.7616],bounds:[-1.781,7.378,1.559,7.678],rect:[150,304,33,3],page:21},{plane:[2,1,-2.2284],bounds:[-3.727,8.328,-1.867,8.653],rect:[296,285,19,3],page:21},{plane:[2,1,-2.2284],bounds:[1.645,8.328,3.505,8.653],rect:[298,297,19,3],page:21},{plane:[2,1,-2.3756],bounds:[-3.727,8.653,-1.867,8.978],rect:[187,304,19,3],page:21},{plane:[2,1,-2.3756],bounds:[1.645,8.653,3.505,8.978],rect:[210,304,19,3],page:21},{plane:[2,1,-2.5228],bounds:[-3.727,8.978,-1.867,9.303],rect:[233,304,19,3],page:21},{plane:[2,1,-2.5228],bounds:[1.645,8.978,3.505,9.303],rect:[256,304,19,3],page:21},{plane:[2,1,-2.6701],bounds:[-3.727,9.303,-1.867,9.628],rect:[279,304,19,3],page:21},{plane:[2,1,-2.6701],bounds:[1.645,9.303,3.505,9.628],rect:[2,311,19,3],page:21},{plane:[2,1,-2.8173],bounds:[-3.727,9.628,-1.867,9.953],rect:[25,311,19,3],page:21},{plane:[2,1,-2.8173],bounds:[1.645,9.628,3.505,9.953],rect:[48,311,19,3],page:21},{plane:[2,1,-2.9645],bounds:[-3.727,9.953,-1.867,10.278],rect:[71,311,19,3],page:21},{plane:[2,1,-2.9645],bounds:[1.645,9.953,3.505,10.278],rect:[94,311,19,3],page:21},{plane:[2,1,-3.1117],bounds:[-3.727,10.278,-1.867,10.603],rect:[117,311,19,3],page:21},{plane:[2,1,-3.1117],bounds:[1.645,10.278,3.505,10.603],rect:[140,311,19,3],page:21},{plane:[2,1,-3.2589],bounds:[-3.727,10.603,-1.867,10.928],rect:[163,311,19,3],page:21},{plane:[2,1,-3.2589],bounds:[1.645,10.603,3.505,10.928],rect:[186,311,19,3],page:21},{plane:[2,1,-3.4061],bounds:[-3.727,10.928,-1.867,11.253],rect:[209,311,19,3],page:21},{plane:[2,1,-3.4061],bounds:[1.645,10.928,3.505,11.253],rect:[232,311,19,3],page:21},{plane:[2,1,-3.5533],bounds:[-3.727,11.253,-1.867,11.578],rect:[255,311,19,3],page:21},{plane:[2,1,-3.5533],bounds:[1.645,11.253,3.505,11.578],rect:[278,311,19,3],page:21},{plane:[2,1,-2.0812],bounds:[-3.727,7.958,3.505,8.328],rect:[107,285,72,4],page:21},{plane:[2,1,-.2443],bounds:[-1.781,11.4538,1.559,11.738],rect:[2,2,33,3],page:22},{plane:[2,1,-.3974],bounds:[-1.781,11.1697,1.559,11.4538],rect:[39,2,33,3],page:22},{plane:[2,1,-.5504],bounds:[-1.781,10.8855,1.559,11.1697],rect:[76,2,33,3],page:22},{plane:[2,1,-.7035],bounds:[-1.781,10.6013,1.559,10.8855],rect:[113,2,33,3],page:22},{plane:[2,1,-.8566],bounds:[-1.781,10.3172,1.559,10.6013],rect:[150,2,33,3],page:22},{plane:[2,1,-1.0097],bounds:[-1.781,10.033,1.559,10.3172],rect:[187,2,33,3],page:22},{plane:[2,1,-1.1627],bounds:[-1.781,9.7488,1.559,10.033],rect:[224,2,33,3],page:22},{plane:[2,1,-1.3158],bounds:[-1.781,9.4647,1.559,9.7488],rect:[261,2,33,3],page:22},{plane:[2,1,-1.4689],bounds:[-1.781,9.1805,1.559,9.4647],rect:[2,9,33,3],page:22},{plane:[2,1,-1.622],bounds:[-1.781,8.8963,1.559,9.1805],rect:[39,9,33,3],page:22},{plane:[2,1,-1.775],bounds:[-1.781,8.6122,1.559,8.8963],rect:[76,9,33,3],page:22},{plane:[2,1,-1.9281],bounds:[-1.781,8.328,1.559,8.6122],rect:[113,9,33,3],page:22},{plane:[2,1,1.7457],bounds:[-3.727,8.328,-1.867,8.6122],rect:[298,2,19,3],page:22},{plane:[2,1,1.7457],bounds:[1.645,8.328,3.505,8.6122],rect:[150,9,19,3],page:22},{plane:[2,1,1.5926],bounds:[-3.727,8.6122,-1.867,8.8963],rect:[173,9,19,3],page:22},{plane:[2,1,1.5926],bounds:[1.645,8.6122,3.505,8.8963],rect:[196,9,19,3],page:22},{plane:[2,1,1.4396],bounds:[-3.727,8.8963,-1.867,9.1805],rect:[219,9,19,3],page:22},{plane:[2,1,1.4396],bounds:[1.645,8.8963,3.505,9.1805],rect:[242,9,19,3],page:22},{plane:[2,1,1.2865],bounds:[-3.727,9.1805,-1.867,9.4647],rect:[265,9,19,3],page:22},{plane:[2,1,1.2865],bounds:[1.645,9.1805,3.505,9.4647],rect:[288,9,19,3],page:22},{plane:[2,1,1.1334],bounds:[-3.727,9.4647,-1.867,9.7488],rect:[2,16,19,3],page:22},{plane:[2,1,1.1334],bounds:[1.645,9.4647,3.505,9.7488],rect:[25,16,19,3],page:22},{plane:[2,1,.9803],bounds:[-3.727,9.7488,-1.867,10.033],rect:[48,16,19,3],page:22},{plane:[2,1,.9803],bounds:[1.645,9.7488,3.505,10.033],rect:[71,16,19,3],page:22},{plane:[2,1,.8273],bounds:[-3.727,10.033,-1.867,10.3172],rect:[94,16,19,3],page:22},{plane:[2,1,.8273],bounds:[1.645,10.033,3.505,10.3172],rect:[117,16,19,3],page:22},{plane:[2,1,.6742],bounds:[-3.727,10.3172,-1.867,10.6013],rect:[140,16,19,3],page:22},{plane:[2,1,.6742],bounds:[1.645,10.3172,3.505,10.6013],rect:[163,16,19,3],page:22},{plane:[2,1,.5211],bounds:[-3.727,10.6013,-1.867,10.8855],rect:[186,16,19,3],page:22},{plane:[2,1,.5211],bounds:[1.645,10.6013,3.505,10.8855],rect:[209,16,19,3],page:22},{plane:[2,1,.368],bounds:[-3.727,10.8855,-1.867,11.1697],rect:[232,16,19,3],page:22},{plane:[2,1,.368],bounds:[1.645,10.8855,3.505,11.1697],rect:[255,16,19,3],page:22},{plane:[2,1,.215],bounds:[-3.727,11.1697,-1.867,11.4538],rect:[278,16,19,3],page:22},{plane:[2,1,.215],bounds:[1.645,11.1697,3.505,11.4538],rect:[2,23,19,3],page:22},{plane:[2,1,.0619],bounds:[-3.727,11.4538,-1.867,11.738],rect:[25,23,19,3],page:22},{plane:[2,1,.0619],bounds:[1.645,11.4538,3.505,11.738],rect:[48,23,19,3],page:22},{plane:[2,1,1.8988],bounds:[-3.727,7.958,3.505,8.328],rect:[183,285,72,4],page:21},{plane:[1,-1,7.378],bounds:[-1.781,-5.9088,1.559,-5.7616],rect:[71,23,23,2],page:22},{plane:[1,-1,7.678],bounds:[-1.781,-5.7616,1.559,-5.6143],rect:[98,23,23,2],page:22},{plane:[1,-1,7.978],bounds:[-1.781,-5.6143,1.559,-5.4671],rect:[125,23,23,2],page:22},{plane:[1,-1,8.278],bounds:[-1.781,-5.4671,1.559,-5.3199],rect:[152,23,23,2],page:22},{plane:[1,-1,8.328],bounds:[-1.781,-2.0812,1.559,-1.9281],rect:[179,23,23,2],page:22},{plane:[1,-1,8.578],bounds:[-1.781,-5.3199,1.559,-5.1727],rect:[206,23,23,2],page:22},{plane:[1,-1,8.6122],bounds:[-1.781,-1.9281,1.559,-1.775],rect:[233,23,23,2],page:22},{plane:[1,-1,8.878],bounds:[-1.781,-5.1727,1.559,-5.0255],rect:[260,23,23,2],page:22},{plane:[1,-1,8.8963],bounds:[-1.781,-1.775,1.559,-1.622],rect:[287,23,23,2],page:22},{plane:[1,-1,9.178],bounds:[-1.781,-5.0255,1.559,-4.8783],rect:[2,30,23,2],page:22},{plane:[1,-1,9.1805],bounds:[-1.781,-1.622,1.559,-1.4689],rect:[29,30,23,2],page:22},{plane:[1,-1,9.4647],bounds:[-1.781,-1.4689,1.559,-1.3158],rect:[56,30,23,2],page:22},{plane:[1,-1,9.478],bounds:[-1.781,-4.8783,1.559,-4.7311],rect:[83,30,23,2],page:22},{plane:[1,-1,9.7488],bounds:[-1.781,-1.3158,1.559,-1.1627],rect:[110,30,23,2],page:22},{plane:[1,-1,9.778],bounds:[-1.781,-4.7311,1.559,-4.5838],rect:[137,30,23,2],page:22},{plane:[1,-1,10.033],bounds:[-1.781,-1.1627,1.559,-1.0097],rect:[164,30,23,2],page:22},{plane:[1,-1,10.078],bounds:[-1.781,-4.5838,1.559,-4.4366],rect:[191,30,23,2],page:22},{plane:[1,-1,10.3172],bounds:[-1.781,-1.0097,1.559,-.8566],rect:[218,30,23,2],page:22},{plane:[1,-1,10.378],bounds:[-1.781,-4.4366,1.559,-4.2894],rect:[245,30,23,2],page:22},{plane:[1,-1,10.6013],bounds:[-1.781,-.8566,1.559,-.7035],rect:[272,30,23,2],page:22},{plane:[1,-1,10.678],bounds:[-1.781,-4.2894,1.559,-4.1422],rect:[2,36,23,2],page:22},{plane:[1,-1,10.8855],bounds:[-1.781,-.7035,1.559,-.5504],rect:[29,36,23,2],page:22},{plane:[1,-1,10.978],bounds:[-1.781,-4.1422,1.559,-3.995],rect:[56,36,23,2],page:22},{plane:[1,-1,11.1697],bounds:[-1.781,-.5504,1.559,-.3974],rect:[83,36,23,2],page:22},{plane:[1,-1,11.278],bounds:[-1.781,-3.995,1.559,-3.8478],rect:[110,36,23,2],page:22},{plane:[1,-1,11.4538],bounds:[-1.781,-.3974,1.559,-.2443],rect:[137,36,23,2],page:22},{plane:[1,-1,11.578],bounds:[-1.781,-3.8478,1.559,-3.7006],rect:[164,36,23,2],page:22},{plane:[1,-1,11.738],bounds:[-1.781,-.2443,1.559,-.0912],rect:[191,36,23,2],page:22},{plane:[1,1,8.328],bounds:[-3.727,-2.2284,-1.867,-2.0812],rect:[302,304,13,2],page:21},{plane:[1,1,8.328],bounds:[-3.727,1.7457,-1.867,1.8988],rect:[301,311,13,2],page:21},{plane:[1,1,8.328],bounds:[1.645,-2.2284,3.505,-2.0812],rect:[301,16,13,2],page:22},{plane:[1,1,8.328],bounds:[1.645,1.7457,3.505,1.8988],rect:[299,30,13,2],page:22},{plane:[1,1,8.6122],bounds:[-3.727,1.5926,-1.867,1.7457],rect:[218,36,13,2],page:22},{plane:[1,1,8.6122],bounds:[1.645,1.5926,3.505,1.7457],rect:[235,36,13,2],page:22},{plane:[1,1,8.653],bounds:[-3.727,-2.3756,-1.867,-2.2284],rect:[252,36,13,2],page:22},{plane:[1,1,8.653],bounds:[1.645,-2.3756,3.505,-2.2284],rect:[269,36,13,2],page:22},{plane:[1,1,8.8963],bounds:[-3.727,1.4396,-1.867,1.5926],rect:[286,36,13,2],page:22},{plane:[1,1,8.8963],bounds:[1.645,1.4396,3.505,1.5926],rect:[303,36,13,2],page:22},{plane:[1,1,8.978],bounds:[-3.727,-2.5228,-1.867,-2.3756],rect:[2,42,13,2],page:22},{plane:[1,1,8.978],bounds:[1.645,-2.5228,3.505,-2.3756],rect:[19,42,13,2],page:22},{plane:[1,1,9.1805],bounds:[-3.727,1.2865,-1.867,1.4396],rect:[36,42,13,2],page:22},{plane:[1,1,9.1805],bounds:[1.645,1.2865,3.505,1.4396],rect:[53,42,13,2],page:22},{plane:[1,1,9.303],bounds:[-3.727,-2.6701,-1.867,-2.5228],rect:[70,42,13,2],page:22},{plane:[1,1,9.303],bounds:[1.645,-2.6701,3.505,-2.5228],rect:[87,42,13,2],page:22},{plane:[1,1,9.4647],bounds:[-3.727,1.1334,-1.867,1.2865],rect:[104,42,13,2],page:22},{plane:[1,1,9.4647],bounds:[1.645,1.1334,3.505,1.2865],rect:[121,42,13,2],page:22},{plane:[1,1,9.628],bounds:[-3.727,-2.8173,-1.867,-2.6701],rect:[138,42,13,2],page:22},{plane:[1,1,9.628],bounds:[1.645,-2.8173,3.505,-2.6701],rect:[155,42,13,2],page:22},{plane:[1,1,9.7488],bounds:[-3.727,.9803,-1.867,1.1334],rect:[172,42,13,2],page:22},{plane:[1,1,9.7488],bounds:[1.645,.9803,3.505,1.1334],rect:[189,42,13,2],page:22},{plane:[1,1,9.953],bounds:[-3.727,-2.9645,-1.867,-2.8173],rect:[206,42,13,2],page:22},{plane:[1,1,9.953],bounds:[1.645,-2.9645,3.505,-2.8173],rect:[223,42,13,2],page:22},{plane:[1,1,10.033],bounds:[-3.727,.8273,-1.867,.9803],rect:[240,42,13,2],page:22},{plane:[1,1,10.033],bounds:[1.645,.8273,3.505,.9803],rect:[257,42,13,2],page:22},{plane:[1,1,10.278],bounds:[-3.727,-3.1117,-1.867,-2.9645],rect:[274,42,13,2],page:22},{plane:[1,1,10.278],bounds:[1.645,-3.1117,3.505,-2.9645],rect:[291,42,13,2],page:22},{plane:[1,1,10.3172],bounds:[-3.727,.6742,-1.867,.8273],rect:[2,48,13,2],page:22},{plane:[1,1,10.3172],bounds:[1.645,.6742,3.505,.8273],rect:[19,48,13,2],page:22},{plane:[1,1,10.6013],bounds:[-3.727,.5211,-1.867,.6742],rect:[36,48,13,2],page:22},{plane:[1,1,10.6013],bounds:[1.645,.5211,3.505,.6742],rect:[53,48,13,2],page:22},{plane:[1,1,10.603],bounds:[-3.727,-3.2589,-1.867,-3.1117],rect:[70,48,13,2],page:22},{plane:[1,1,10.603],bounds:[1.645,-3.2589,3.505,-3.1117],rect:[87,48,13,2],page:22},{plane:[1,1,10.8855],bounds:[-3.727,.368,-1.867,.5211],rect:[104,48,13,2],page:22},{plane:[1,1,10.8855],bounds:[1.645,.368,3.505,.5211],rect:[121,48,13,2],page:22},{plane:[1,1,10.928],bounds:[-3.727,-3.4061,-1.867,-3.2589],rect:[138,48,13,2],page:22},{plane:[1,1,10.928],bounds:[1.645,-3.4061,3.505,-3.2589],rect:[155,48,13,2],page:22},{plane:[1,1,11.1697],bounds:[-3.727,.215,-1.867,.368],rect:[172,48,13,2],page:22},{plane:[1,1,11.1697],bounds:[1.645,.215,3.505,.368],rect:[189,48,13,2],page:22},{plane:[1,1,11.253],bounds:[-3.727,-3.5533,-1.867,-3.4061],rect:[206,48,13,2],page:22},{plane:[1,1,11.253],bounds:[1.645,-3.5533,3.505,-3.4061],rect:[223,48,13,2],page:22},{plane:[1,1,11.4538],bounds:[-3.727,.0619,-1.867,.215],rect:[240,48,13,2],page:22},{plane:[1,1,11.4538],bounds:[1.645,.0619,3.505,.215],rect:[257,48,13,2],page:22},{plane:[1,1,11.578],bounds:[-3.727,-3.7006,-1.867,-3.5533],rect:[274,48,13,2],page:22},{plane:[1,1,11.578],bounds:[1.645,-3.7006,3.505,-3.5533],rect:[291,48,13,2],page:22},{plane:[1,1,11.738],bounds:[-3.727,-.0912,-1.867,.0619],rect:[2,54,13,2],page:22},{plane:[1,1,11.738],bounds:[1.645,-.0912,3.505,.0619],rect:[19,54,13,2],page:22}]},{name:`高中部前厅 · 双道门`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-2.091,-7.792,-5.8362],step:[.495,.42500000000000004,.4928333333333333],size:[9,5,7],columns:35,bias:.4,fade:[.16,.16,-.06],page:29,row:315},charts:[]},{name:`高中部前厅 · 二层环廊`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-7.105,-7.599,-1.9062],step:[.49000000000000005,.49670967741935484,.44437499999999996],size:[30,32,9],columns:10,bias:.4,fade:[.16,.16,-.06],page:59,row:280},charts:[]},{name:`高中部前厅 · 三层环廊`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-6.89,-7.599,2.0638],step:[.4989285714285714,.49670967741935484,.466625],size:[29,32,9],columns:11,bias:.4,fade:[.16,.16,-.06],page:65,row:268},charts:[]},{name:`高中部前厅 · 圆顶`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-4.781,-3.996,5.6388],step:[.49157894736842106,.49157894736842106,.48742857142857154],size:[20,20,8],columns:16,bias:.4,fade:[.16,.16,-.06],page:53,row:299},charts:[]},{name:`高中部前厅 · 主梯`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-3.301,7.72,-5.5232],step:[.49076923076923085,.4629166666666667,.48546153846153844],size:[14,13,27],columns:22,bias:.4,fade:[.16,.16,-.06],page:77,row:177},charts:[]},{name:`高中部前厅 · 弧窗平台`,origin:[-39.238028,-15.499528,7.2212],axes:[[.9783985,.2067278,0],[-.2067278,.9783985,0],[0,0,1]],grid:{first:[-1.468,13.025,-3.62055],step:[.4523333333333333,.42300000000000004,.4872431818181818],size:[7,6,23],columns:45,bias:.4,fade:[.16,.16,-.06],page:59,row:312},charts:[]},{name:`国际部圆厅`,origin:[36.80741,-98.14833,3.0515],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-6.279330000000001,-3.34694,-1.6735],step:[.4830253846153847,.47813428571428573,.47814285714285715],size:[27,15,8],columns:11,bias:.25,fade:[.16,.16,-.06],page:47,row:302},charts:[{plane:[2,-1,1.7315],bounds:[-4.0293,-8.038,4.0371,-4.0572],rect:[209,2,56,28],page:23},{plane:[2,1,-1.7335],bounds:[-3.9338,-7.156,3.9416,-5.8688],rect:[95,125,79,13],page:23},{plane:[1,1,-7.7902],bounds:[-3.9868,-1.7275,3.9946,.6515],rect:[133,102,56,17],page:23},{plane:[2,1,-1.7335],bounds:[-11.13548,-3.90694,9.17097,1.47673],rect:[2,2,203,54],page:23},{plane:[2,1,-1.7335],bounds:[-6.33933,1.47673,6.33933,3.40694],rect:[2,102,127,19],page:23},{plane:[2,1,-1.7335],bounds:[-4.02927,-5.49948,4.03711,-3.90694],rect:[193,102,81,16],page:23},{plane:[2,-1,1.5915],bounds:[-11.13548,-3.90694,9.17097,1.47673],rect:[2,60,142,38],page:23},{plane:[2,-1,1.5915],bounds:[-6.33933,1.47673,6.33933,3.40694],rect:[2,125,89,14],page:23},{plane:[2,1,-1.7335],bounds:[-11.13548,1.47673,-6.33933,2.16259],rect:[178,125,48,7],page:23},{plane:[2,-1,1.5915],bounds:[-11.13548,1.47673,-6.33933,2.16259],rect:[26,143,34,5],page:23},{plane:[1,-1,2.14201],bounds:[-11.13548,-1.7335,-6.33933,-.7735],rect:[284,60,34,7],page:23},{plane:[1,-1,2.16259],bounds:[-11.13548,-.7735,-6.33933,.1725],rect:[278,102,34,7],page:23},{plane:[1,-1,2.16259],bounds:[-11.13548,.2345,-6.33933,.5875],rect:[64,143,34,2],page:23},{plane:[1,-1,2.16259],bounds:[-11.13548,.7015,-6.33933,1.5915],rect:[278,125,34,6],page:23},{plane:[1,-1,2.14201],bounds:[-11.13548,.1725,-6.33933,.2345],rect:[102,143,34,2],page:23},{plane:[1,-1,2.14201],bounds:[-11.13548,.5875,-6.33933,.7015],rect:[140,143,34,2],page:23},{plane:[1,-1,1.45615],bounds:[6.33933,-1.7335,9.17097,-.7735],rect:[230,125,20,7],page:23},{plane:[1,-1,1.47673],bounds:[6.33933,-.7735,9.17097,.1725],rect:[254,125,20,7],page:23},{plane:[1,-1,1.47673],bounds:[6.33933,.2345,9.17097,.5875],rect:[178,143,20,2],page:23},{plane:[1,-1,1.47673],bounds:[6.33933,.7015,9.17097,1.5915],rect:[2,143,20,6],page:23},{plane:[1,-1,1.45615],bounds:[6.33933,.1725,9.17097,.2345],rect:[202,143,20,2],page:23},{plane:[1,-1,1.45615],bounds:[6.33933,.5875,9.17097,.7015],rect:[226,143,20,2],page:23},{plane:[2,1,-1.6157],bounds:[9.1592,-.6201,9.4009,1.4767],rect:[269,2,2,21],page:23},{plane:[2,1,-1.484],bounds:[9.3891,-.6201,9.6308,1.4767],rect:[275,2,2,21],page:23},{plane:[2,1,-1.3522],bounds:[9.619,-.6201,9.8607,1.4767],rect:[281,2,2,21],page:23},{plane:[2,1,-1.2205],bounds:[9.8489,-.6201,10.0906,1.4767],rect:[287,2,2,21],page:23},{plane:[2,1,-1.0887],bounds:[10.0788,-.6201,10.3205,1.4767],rect:[293,2,2,21],page:23},{plane:[2,1,-.9569],bounds:[10.3087,-.6201,10.5504,1.4767],rect:[299,2,2,21],page:23},{plane:[2,1,-.8252],bounds:[10.5386,-.6201,10.7803,1.4767],rect:[305,2,2,21],page:23},{plane:[2,1,-.6934],bounds:[10.7685,-.6201,11.0102,1.4767],rect:[311,2,2,21],page:23},{plane:[2,1,-.5617],bounds:[10.9984,-.6201,11.2401,1.4767],rect:[148,60,2,21],page:23},{plane:[2,1,-.4299],bounds:[11.2283,-.6201,11.47,1.4767],rect:[154,60,2,21],page:23},{plane:[2,1,-.2982],bounds:[11.4582,-.6201,11.6999,1.4767],rect:[160,60,2,21],page:23},{plane:[2,1,-.1664],bounds:[11.6881,-.6201,11.9298,1.4767],rect:[166,60,2,21],page:23},{plane:[2,1,-.0346],bounds:[11.9181,-.6201,13.1154,1.4767],rect:[172,60,12,21],page:23},{plane:[2,1,.0971],bounds:[13.1036,-.6201,13.3453,1.4767],rect:[188,60,2,21],page:23},{plane:[2,1,.2289],bounds:[13.3335,-.6201,13.5752,1.4767],rect:[194,60,2,21],page:23},{plane:[2,1,.3606],bounds:[13.5634,-.6201,13.8051,1.4767],rect:[200,60,2,21],page:23},{plane:[2,1,.4924],bounds:[13.7933,-.6201,14.035,1.4767],rect:[206,60,2,21],page:23},{plane:[2,1,.6242],bounds:[14.0232,-.6201,14.2649,1.4767],rect:[212,60,2,21],page:23},{plane:[2,1,.7559],bounds:[14.2531,-.6201,14.4948,1.4767],rect:[218,60,2,21],page:23},{plane:[2,1,.8877],bounds:[14.483,-.6201,14.7247,1.4767],rect:[224,60,2,21],page:23},{plane:[2,1,1.0194],bounds:[14.7129,-.6201,14.9546,1.4767],rect:[230,60,2,21],page:23},{plane:[2,1,1.1512],bounds:[14.9428,-.6201,15.1845,1.4767],rect:[236,60,2,21],page:23},{plane:[2,1,1.2829],bounds:[15.1728,-.6201,15.4144,1.4767],rect:[242,60,2,21],page:23},{plane:[2,1,1.4147],bounds:[15.4027,-.6201,15.6443,1.4767],rect:[248,60,2,21],page:23},{plane:[2,1,1.5465],bounds:[15.6326,-.6201,15.8742,1.4767],rect:[254,60,2,21],page:23},{plane:[2,1,1.6782],bounds:[15.8625,-.6201,16.1041,1.4767],rect:[260,60,2,21],page:23},{plane:[2,1,1.81],bounds:[16.0924,-.6201,16.334,1.4767],rect:[266,60,2,21],page:23},{plane:[2,1,1.9417],bounds:[16.3223,-.6201,16.5639,1.4767],rect:[272,60,2,21],page:23},{plane:[2,1,2.0735],bounds:[16.5522,-.6201,16.7938,1.4767],rect:[278,60,2,21],page:23},{plane:[0,-1,9.171],bounds:[-.6201,-1.7475,1.4767,-1.6417],rect:[250,143,15,2],page:23},{plane:[0,-1,9.4009],bounds:[-.6201,-1.6157,1.4767,-1.51],rect:[269,143,15,2],page:23},{plane:[0,-1,9.6308],bounds:[-.6201,-1.484,1.4767,-1.3782],rect:[288,143,15,2],page:23},{plane:[0,-1,9.8607],bounds:[-.6201,-1.3522,1.4767,-1.2465],rect:[2,153,15,2],page:23},{plane:[0,-1,10.0906],bounds:[-.6201,-1.2205,1.4767,-1.1147],rect:[21,153,15,2],page:23},{plane:[0,-1,10.3205],bounds:[-.6201,-1.0887,1.4767,-.9829],rect:[40,153,15,2],page:23},{plane:[0,-1,10.5504],bounds:[-.6201,-.9569,1.4767,-.8512],rect:[59,153,15,2],page:23},{plane:[0,-1,10.7803],bounds:[-.6201,-.8252,1.4767,-.7194],rect:[78,153,15,2],page:23},{plane:[0,-1,11.0102],bounds:[-.6201,-.6934,1.4767,-.5877],rect:[97,153,15,2],page:23},{plane:[0,-1,11.2401],bounds:[-.6201,-.5617,1.4767,-.4559],rect:[116,153,15,2],page:23},{plane:[0,-1,11.47],bounds:[-.6201,-.4299,1.4767,-.3242],rect:[135,153,15,2],page:23},{plane:[0,-1,11.6999],bounds:[-.6201,-.2982,1.4767,-.1924],rect:[154,153,15,2],page:23},{plane:[0,-1,11.9298],bounds:[-.6201,-.1664,1.4767,-.0606],rect:[173,153,15,2],page:23},{plane:[0,-1,13.1154],bounds:[-.6201,-.0346,1.4767,.0711],rect:[192,153,15,2],page:23},{plane:[0,-1,13.3453],bounds:[-.6201,.0971,1.4767,.2029],rect:[211,153,15,2],page:23},{plane:[0,-1,13.5752],bounds:[-.6201,.2289,1.4767,.3346],rect:[230,153,15,2],page:23},{plane:[0,-1,13.8051],bounds:[-.6201,.3606,1.4767,.4664],rect:[249,153,15,2],page:23},{plane:[0,-1,14.035],bounds:[-.6201,.4924,1.4767,.5982],rect:[268,153,15,2],page:23},{plane:[0,-1,14.2649],bounds:[-.6201,.6242,1.4767,.7299],rect:[287,153,15,2],page:23},{plane:[0,-1,14.4948],bounds:[-.6201,.7559,1.4767,.8617],rect:[2,159,15,2],page:23},{plane:[0,-1,14.7247],bounds:[-.6201,.8877,1.4767,.9934],rect:[21,159,15,2],page:23},{plane:[0,-1,14.9546],bounds:[-.6201,1.0194,1.4767,1.1252],rect:[40,159,15,2],page:23},{plane:[0,-1,15.1845],bounds:[-.6201,1.1512,1.4767,1.2569],rect:[59,159,15,2],page:23},{plane:[0,-1,15.4144],bounds:[-.6201,1.2829,1.4767,1.3887],rect:[78,159,15,2],page:23},{plane:[0,-1,15.6443],bounds:[-.6201,1.4147,1.4767,1.5205],rect:[97,159,15,2],page:23},{plane:[0,-1,15.8742],bounds:[-.6201,1.5465,1.4767,1.6522],rect:[116,159,15,2],page:23},{plane:[0,-1,16.1041],bounds:[-.6201,1.6782,1.4767,1.784],rect:[135,159,15,2],page:23},{plane:[0,-1,16.334],bounds:[-.6201,1.81,1.4767,1.9157],rect:[154,159,15,2],page:23},{plane:[0,-1,16.5639],bounds:[-.6201,1.9417,1.4767,2.0475],rect:[173,159,15,2],page:23}]},{name:`国际部圆厅 · 门斗`,origin:[36.80741,-98.14833,3.0515],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-3.9693,-7.978,-1.6875],step:[.49665000000000004,.4568,.47985714285714287],size:[17,11,8],columns:18,bias:.4,fade:[.16,.16,-.06],page:77,row:239},charts:[]},{name:`国际部圆厅 · 西廊`,origin:[36.80741,-98.14833,3.0515],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-11.07548,-3.84694,-1.6735],step:[.4723163636363637,.4957941666666667,.45785714285714285],size:[12,13,8],columns:26,bias:.4,fade:[.16,.16,-.06],page:65,row:300},charts:[]},{name:`国际部圆厅 · 东廊`,origin:[36.80741,-98.14833,3.0515],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[5.88,-3.84694,-1.6735],step:[.4615671428571429,.4785154545454546,.45785714285714285],size:[8,12,8],columns:40,bias:.4,fade:[.16,.16,-.06],page:71,row:305},charts:[]},{name:`国际部圆厅 · 东梯`,origin:[36.80741,-98.14833,3.0515],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[9.05,-.56005,-1.6875],step:[.48774000000000006,.49150000000000005,.48186666666666667],size:[17,5,16],columns:18,bias:.4,fade:[.16,.16,-.06],page:77,row:250},charts:[]},{name:`国际部二层连廊`,origin:[36.23289,-99.2307,7.0445],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-11.82503,-2.62155,-1.8475],step:[.49357666666666666,.47851545454545447,.485],size:[67,12,8],columns:4,bias:.25,fade:[.16,.16,-.06],page:77,row:203},charts:[{plane:[2,-1,1.3255],bounds:[-3.0528,-4.7318,3.0606,-2.8318],rect:[250,156,43,13],page:24},{plane:[2,1,-1.5935],bounds:[-2.9573,-4.5086,2.9651,-3.2298],rect:[171,184,59,13],page:24},{plane:[1,-1,4.36191],bounds:[-28.62008,-1.9195,-19.27275,7.7655],rect:[2,2,65,68],page:24},{plane:[0,1,-11.88503],bounds:[-2.68155,-1.9075,1.65373,1.6075],rect:[187,121,30,25],page:24},{plane:[0,-1,-12.05257],bounds:[-2.68155,-1.9075,1.65373,1.6075],rect:[221,121,30,25],page:24},{plane:[1,1,-2.68155],bounds:[-11.7772,-.8825,11.7851,1.6075],rect:[2,184,165,17],page:24},{plane:[1,1,-2.6551],bounds:[-11.88503,-1.9075,-3.061,-.9095],rect:[92,205,62,7],page:24},{plane:[1,1,-2.6551],bounds:[3.061,-1.9075,11.7851,-.9095],rect:[158,205,61,7],page:24},{plane:[2,-1,1.6075],bounds:[-11.88503,-2.68155,20.81103,2.70212],rect:[77,74,229,38],page:24},{plane:[2,-1,1.6075],bounds:[-19.27275,1.65373,-11.88503,4.36191],rect:[137,156,52,19],page:24},{plane:[2,1,-1.6075],bounds:[-3.55473,-2.94155,3.55473,1.39996],rect:[2,74,71,43],page:24},{plane:[2,1,-1.6075],bounds:[-4.27685,1.39996,4.27685,2.70212],rect:[2,205,86,13],page:24},{plane:[2,1,-1.7575],bounds:[-3.87807,-2.68155,-3.55473,1.39996],rect:[290,2,3,41],page:24},{plane:[2,1,-1.7575],bounds:[3.55473,-2.68155,3.87807,1.39996],rect:[297,2,3,41],page:24},{plane:[2,1,-1.9075],bounds:[-11.88503,-2.68155,-3.87807,2.70212],rect:[71,2,80,54],page:24},{plane:[2,1,-1.9075],bounds:[-19.27275,1.65373,-11.88503,4.36191],rect:[82,121,74,27],page:24},{plane:[2,1,-1.9075],bounds:[3.87807,-2.68155,9.17097,2.70212],rect:[155,2,53,54],page:24},{plane:[2,1,-1.9075],bounds:[9.17097,-2.68155,16.79384,.44172],rect:[2,121,76,31],page:24},{plane:[2,1,-1.9075],bounds:[16.79384,-2.68155,18.51829,2.70212],rect:[212,2,17,54],page:24},{plane:[2,1,-1.9075],bounds:[18.51829,-2.68155,20.81103,.05665],rect:[160,121,23,27],page:24},{plane:[1,-1,.44172],bounds:[9.17097,-.5655,16.79384,1.6075],rect:[193,156,53,15],page:24},{plane:[1,-1,.42408],bounds:[9.17097,-1.8255,16.79384,-.5655],rect:[234,184,53,9],page:24},{plane:[1,-1,2.69135],bounds:[9.17097,-5.7405,16.79384,1.6075],rect:[233,2,53,51],page:24},{plane:[2,1,2.9505],bounds:[-28.6201,1.9712,-28.3386,4.3619],rect:[304,2,3,24],page:24},{plane:[2,1,2.7882],bounds:[-28.3386,1.9712,-28.0572,4.3619],rect:[311,2,3,24],page:24},{plane:[2,1,2.6258],bounds:[-28.0572,1.9712,-27.7758,4.3619],rect:[310,74,3,24],page:24},{plane:[2,1,2.4635],bounds:[-27.7758,1.9712,-27.4943,4.3619],rect:[255,121,3,24],page:24},{plane:[2,1,2.3012],bounds:[-27.4943,1.9712,-27.2129,4.3619],rect:[262,121,3,24],page:24},{plane:[2,1,2.1388],bounds:[-27.2129,1.9712,-26.9314,4.3619],rect:[269,121,3,24],page:24},{plane:[2,1,1.9765],bounds:[-26.9314,1.9712,-26.65,4.3619],rect:[276,121,3,24],page:24},{plane:[2,1,1.8142],bounds:[-26.65,1.9712,-26.3686,4.3619],rect:[283,121,3,24],page:24},{plane:[2,1,1.6518],bounds:[-26.3686,1.9712,-26.0871,4.3619],rect:[290,121,3,24],page:24},{plane:[2,1,1.4895],bounds:[-26.0871,1.9712,-25.8057,4.3619],rect:[297,121,3,24],page:24},{plane:[2,1,1.3272],bounds:[-25.8057,1.9712,-25.5242,4.3619],rect:[304,121,3,24],page:24},{plane:[2,1,1.1648],bounds:[-25.5242,1.9712,-25.2428,4.3619],rect:[311,121,3,24],page:24},{plane:[2,1,1.0025],bounds:[-25.2428,1.9712,-24.9614,4.3619],rect:[2,156,3,24],page:24},{plane:[2,1,.8402],bounds:[-24.9614,1.9712,-24.6799,4.3619],rect:[9,156,3,24],page:24},{plane:[2,1,.6778],bounds:[-24.6799,1.9712,-24.3985,4.3619],rect:[16,156,3,24],page:24},{plane:[2,1,.5155],bounds:[-24.3985,1.9712,-23.2129,4.3619],rect:[23,156,12,24],page:24},{plane:[2,1,.3532],bounds:[-23.2129,1.9712,-22.9315,4.3619],rect:[39,156,3,24],page:24},{plane:[2,1,.1908],bounds:[-22.9315,1.9712,-22.65,4.3619],rect:[46,156,3,24],page:24},{plane:[2,1,.0285],bounds:[-22.65,1.9712,-22.3686,4.3619],rect:[53,156,3,24],page:24},{plane:[2,1,-.1338],bounds:[-22.3686,1.9712,-22.0871,4.3619],rect:[60,156,3,24],page:24},{plane:[2,1,-.2962],bounds:[-22.0871,1.9712,-21.8057,4.3619],rect:[67,156,3,24],page:24},{plane:[2,1,-.4585],bounds:[-21.8057,1.9712,-21.5243,4.3619],rect:[74,156,3,24],page:24},{plane:[2,1,-.6208],bounds:[-21.5243,1.9712,-21.2428,4.3619],rect:[81,156,3,24],page:24},{plane:[2,1,-.7832],bounds:[-21.2428,1.9712,-20.9614,4.3619],rect:[88,156,3,24],page:24},{plane:[2,1,-.9455],bounds:[-20.9614,1.9712,-20.6799,4.3619],rect:[95,156,3,24],page:24},{plane:[2,1,-1.1078],bounds:[-20.6799,1.9712,-20.3985,4.3619],rect:[102,156,3,24],page:24},{plane:[2,1,-1.2702],bounds:[-20.3985,1.9712,-20.1171,4.3619],rect:[109,156,3,24],page:24},{plane:[2,1,-1.4325],bounds:[-20.1171,1.9712,-19.8356,4.3619],rect:[116,156,3,24],page:24},{plane:[2,1,-1.5948],bounds:[-19.8356,1.9712,-19.5542,4.3619],rect:[123,156,3,24],page:24},{plane:[2,1,-1.7572],bounds:[-19.5542,1.9712,-19.2727,4.3619],rect:[130,156,3,24],page:24},{plane:[0,1,-28.3386],bounds:[1.9712,2.7882,4.3619,2.9505],rect:[297,156,17,2],page:24},{plane:[0,1,-28.0572],bounds:[1.9712,2.6258,4.3619,2.7882],rect:[291,184,17,2],page:24},{plane:[0,1,-27.7758],bounds:[1.9712,2.4635,4.3619,2.6258],rect:[223,205,17,2],page:24},{plane:[0,1,-27.4943],bounds:[1.9712,2.3012,4.3619,2.4635],rect:[244,205,17,2],page:24},{plane:[0,1,-27.2129],bounds:[1.9712,2.1388,4.3619,2.3012],rect:[265,205,17,2],page:24},{plane:[0,1,-26.9314],bounds:[1.9712,1.9765,4.3619,2.1388],rect:[286,205,17,2],page:24},{plane:[0,1,-26.65],bounds:[1.9712,1.8142,4.3619,1.9765],rect:[2,222,17,2],page:24},{plane:[0,1,-26.3686],bounds:[1.9712,1.6518,4.3619,1.8142],rect:[23,222,17,2],page:24},{plane:[0,1,-26.0871],bounds:[1.9712,1.4895,4.3619,1.6518],rect:[44,222,17,2],page:24},{plane:[0,1,-25.8057],bounds:[1.9712,1.3272,4.3619,1.4895],rect:[65,222,17,2],page:24},{plane:[0,1,-25.5242],bounds:[1.9712,1.1648,4.3619,1.3272],rect:[86,222,17,2],page:24},{plane:[0,1,-25.2428],bounds:[1.9712,1.0025,4.3619,1.1648],rect:[107,222,17,2],page:24},{plane:[0,1,-24.9614],bounds:[1.9712,.8402,4.3619,1.0025],rect:[128,222,17,2],page:24},{plane:[0,1,-24.6799],bounds:[1.9712,.6778,4.3619,.8402],rect:[149,222,17,2],page:24},{plane:[0,1,-24.3985],bounds:[1.9712,.5155,4.3619,.6778],rect:[170,222,17,2],page:24},{plane:[0,1,-23.2129],bounds:[1.9712,.3532,4.3619,.5155],rect:[191,222,17,2],page:24},{plane:[0,1,-22.9315],bounds:[1.9712,.1908,4.3619,.3532],rect:[212,222,17,2],page:24},{plane:[0,1,-22.65],bounds:[1.9712,.0285,4.3619,.1908],rect:[233,222,17,2],page:24},{plane:[0,1,-22.3686],bounds:[1.9712,-.1338,4.3619,.0285],rect:[254,222,17,2],page:24},{plane:[0,1,-22.0871],bounds:[1.9712,-.2962,4.3619,-.1338],rect:[275,222,17,2],page:24},{plane:[0,1,-21.8057],bounds:[1.9712,-.4585,4.3619,-.2962],rect:[296,222,17,2],page:24},{plane:[0,1,-21.5243],bounds:[1.9712,-.6208,4.3619,-.4585],rect:[2,228,17,2],page:24},{plane:[0,1,-21.2428],bounds:[1.9712,-.7832,4.3619,-.6208],rect:[23,228,17,2],page:24},{plane:[0,1,-20.9614],bounds:[1.9712,-.9455,4.3619,-.7832],rect:[44,228,17,2],page:24},{plane:[0,1,-20.6799],bounds:[1.9712,-1.1078,4.3619,-.9455],rect:[65,228,17,2],page:24},{plane:[0,1,-20.3985],bounds:[1.9712,-1.2702,4.3619,-1.1078],rect:[86,228,17,2],page:24},{plane:[0,1,-20.1171],bounds:[1.9712,-1.4325,4.3619,-1.2702],rect:[107,228,17,2],page:24},{plane:[0,1,-19.8356],bounds:[1.9712,-1.5948,4.3619,-1.4325],rect:[128,228,17,2],page:24},{plane:[0,1,-19.5542],bounds:[1.9712,-1.7572,4.3619,-1.5948],rect:[149,228,17,2],page:24},{plane:[0,1,-19.2727],bounds:[1.9712,-1.9195,4.3619,-1.7572],rect:[170,228,17,2],page:24}]},{name:`国际部二层连廊 · 门斗`,origin:[36.23289,-99.2307,7.0445],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-2.9928,-4.6718,-1.5335],step:[.49944999999999995,.41005,.4665000000000001],size:[13,6,7],columns:24,bias:.4,fade:[.16,.16,-.06],page:65,row:313},charts:[]},{name:`国际部二层连廊 · 西廊`,origin:[36.23289,-99.2307,7.0445],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-19.33275,1.71373,-1.8475],step:[.4729825000000001,.4313633333333334,.485],size:[17,7,8],columns:18,bias:.4,fade:[.16,.16,-.06],page:35,row:312},charts:[]},{name:`国际部二层连廊 · 西梯`,origin:[36.23289,-99.2307,7.0445],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-28.56008,2.0312,-1.8595],step:[.49196473684210523,.45414200000000005,.47824999999999995],size:[20,6,21],columns:16,bias:.4,fade:[.16,.16,-.06],page:77,row:227},charts:[]},{name:`国际部图书馆`,origin:[44.07072,-83.93169,2.5155],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-12.70685,-12.30565,-2.3595],step:[.4983078431372549,.492226,.47190000000000004],size:[52,51,11],columns:6,bias:.25,fade:[.16,.16,-.06],page:41,row:216},charts:[{plane:[2,1,-2.4195],bounds:[-12.76685,-12.36565,12.76685,12.36565],rect:[2,2,255,247],page:25},{plane:[2,-1,2.4195],bounds:[-12.76685,-12.36565,12.76685,12.36565],rect:[2,2,179,173],page:26},{plane:[0,1,-12.76685],bounds:[-12.36565,-2.4195,12.36565,2.4195],rect:[2,179,173,34],page:26},{plane:[0,-1,12.76685],bounds:[-12.36565,-2.4195,12.36565,2.4195],rect:[2,217,173,34],page:26},{plane:[1,1,-12.36565],bounds:[-12.76685,-2.4195,12.76685,2.4195],rect:[2,255,179,34],page:26},{plane:[1,-1,12.36565],bounds:[-12.76685,-2.4195,12.76685,2.4195],rect:[2,2,179,34],page:27},{plane:[1,1,-12.46945],bounds:[-10.92285,-1.1595,11.42255,1.9235],rect:[2,40,156,22],page:27},{plane:[2,1,-1.2115],bounds:[-8.0883,-12.5557,-6.2757,-12.3656],rect:[179,179,18,2],page:26},{plane:[2,1,-1.2115],bounds:[6.7753,-12.5557,8.588,-12.3656],rect:[201,179,18,2],page:26},{plane:[2,1,-2.2987],bounds:[-3.7916,-12.3656,-3.5155,-10.115],rect:[261,2,3,23],page:25},{plane:[2,1,-2.2987],bounds:[4.0152,-12.3656,4.2912,-10.115],rect:[268,2,3,23],page:25},{plane:[2,1,-2.1779],bounds:[-4.0676,-12.3656,-3.7916,-10.115],rect:[275,2,3,23],page:25},{plane:[2,1,-2.1779],bounds:[4.2912,-12.3656,4.5672,-10.115],rect:[282,2,3,23],page:25},{plane:[2,1,-2.0571],bounds:[-4.3436,-12.3656,-4.0676,-10.115],rect:[289,2,3,23],page:25},{plane:[2,1,-2.0571],bounds:[4.5672,-12.3656,4.8433,-10.115],rect:[296,2,3,23],page:25},{plane:[2,1,-1.9363],bounds:[-4.6196,-12.3656,-4.3436,-10.115],rect:[303,2,3,23],page:25},{plane:[2,1,-1.9363],bounds:[4.8433,-12.3656,5.1193,-10.115],rect:[310,2,3,23],page:25},{plane:[2,1,-1.8155],bounds:[-4.8956,-12.3656,-4.6196,-10.115],rect:[185,2,3,23],page:26},{plane:[2,1,-1.8155],bounds:[5.1193,-12.3656,5.3953,-10.115],rect:[192,2,3,23],page:26},{plane:[2,1,-1.6947],bounds:[-5.1716,-12.3656,-4.8956,-10.115],rect:[199,2,3,23],page:26},{plane:[2,1,-1.6947],bounds:[5.3953,-12.3656,5.6713,-10.115],rect:[206,2,3,23],page:26},{plane:[2,1,-1.5739],bounds:[-5.4476,-12.3656,-5.1716,-10.115],rect:[213,2,3,23],page:26},{plane:[2,1,-1.5739],bounds:[5.6713,-12.3656,5.9473,-10.115],rect:[220,2,3,23],page:26},{plane:[2,1,-1.4531],bounds:[-5.7236,-12.3656,-5.4476,-10.115],rect:[227,2,3,23],page:26},{plane:[2,1,-1.4531],bounds:[5.9473,-12.3656,6.2233,-10.115],rect:[234,2,3,23],page:26},{plane:[2,1,-1.3323],bounds:[-5.9996,-12.3656,-5.7236,-10.115],rect:[241,2,3,23],page:26},{plane:[2,1,-1.3323],bounds:[6.2233,-12.3656,6.4993,-10.115],rect:[248,2,3,23],page:26},{plane:[2,1,-1.2115],bounds:[-8.441,-12.3656,-5.9996,-10.115],rect:[255,2,24,23],page:26},{plane:[2,1,-1.2115],bounds:[6.4993,-12.3656,8.9407,-10.115],rect:[283,2,24,23],page:26},{plane:[0,-1,4.0152],bounds:[-12.3656,-2.4195,-10.115,-2.2987],rect:[223,179,16,2],page:26},{plane:[0,-1,4.2912],bounds:[-12.3656,-2.2987,-10.115,-2.1779],rect:[243,179,16,2],page:26},{plane:[0,-1,4.5672],bounds:[-12.3656,-2.1779,-10.115,-2.0571],rect:[263,179,16,2],page:26},{plane:[0,-1,4.8433],bounds:[-12.3656,-2.0571,-10.115,-1.9363],rect:[283,179,16,2],page:26},{plane:[0,-1,5.1193],bounds:[-12.3656,-1.9363,-10.115,-1.8155],rect:[179,217,16,2],page:26},{plane:[0,-1,5.3953],bounds:[-12.3656,-1.8155,-10.115,-1.6947],rect:[199,217,16,2],page:26},{plane:[0,-1,5.6713],bounds:[-12.3656,-1.6947,-10.115,-1.5739],rect:[219,217,16,2],page:26},{plane:[0,-1,5.9473],bounds:[-12.3656,-1.5739,-10.115,-1.4531],rect:[239,217,16,2],page:26},{plane:[0,-1,6.2233],bounds:[-12.3656,-1.4531,-10.115,-1.3323],rect:[259,217,16,2],page:26},{plane:[0,-1,6.4993],bounds:[-12.3656,-1.3323,-10.115,-1.2115],rect:[279,217,16,2],page:26},{plane:[0,1,-5.9996],bounds:[-12.3656,-1.3323,-10.115,-1.2115],rect:[299,217,16,2],page:26},{plane:[0,1,-5.7236],bounds:[-12.3656,-1.4531,-10.115,-1.3323],rect:[185,255,16,2],page:26},{plane:[0,1,-5.4476],bounds:[-12.3656,-1.5739,-10.115,-1.4531],rect:[205,255,16,2],page:26},{plane:[0,1,-5.1716],bounds:[-12.3656,-1.6947,-10.115,-1.5739],rect:[225,255,16,2],page:26},{plane:[0,1,-4.8956],bounds:[-12.3656,-1.8155,-10.115,-1.6947],rect:[245,255,16,2],page:26},{plane:[0,1,-4.6196],bounds:[-12.3656,-1.9363,-10.115,-1.8155],rect:[265,255,16,2],page:26},{plane:[0,1,-4.3436],bounds:[-12.3656,-2.0571,-10.115,-1.9363],rect:[285,255,16,2],page:26},{plane:[0,1,-4.0676],bounds:[-12.3656,-2.1779,-10.115,-2.0571],rect:[185,2,16,2],page:27},{plane:[0,1,-3.7916],bounds:[-12.3656,-2.2987,-10.115,-2.1779],rect:[205,2,16,2],page:27},{plane:[0,1,-3.5155],bounds:[-12.3656,-2.4195,-10.115,-2.2987],rect:[225,2,16,2],page:27}]},{name:`国际部小剧场`,origin:[44.00801,-84.04983,9.801],axes:[[.88328087,-.46884423,0],[.46884423,.88328087,0],[0,0,1]],grid:{first:[-12.471689999999999,-12.16305,-4.607],step:[.49886759999999997,.49645102040816325,.4849473684210526],size:[51,50,20],columns:6,bias:.25,fade:[.16,.16,-.06],page:59,row:0},charts:[{plane:[2,1,.194],bounds:[-12.53169,-12.22305,12.53169,-10.22034],rect:[2,157,251,20],page:28},{plane:[2,1,-4.667],bounds:[-12.53169,-1.22963,12.53169,3.7115],rect:[2,104,251,49],page:28},{plane:[2,1,-4.028],bounds:[-8.66343,2.46127,8.66343,12.22305],rect:[2,2,173,98],page:28}]}]},td=320**2*4,nd=8200,rd=36,id=560,ad=32,od=26120;function sd({plane:[e,,t],bounds:n}){let r=n.slice(0,2),i=n.slice(2);return r.splice(e,0,t-.008),i.splice(e,0,t+.008),{low:r,high:i}}function cd({origin:e,axes:t,grid:n,charts:r}){let{first:i,step:a,size:o,bias:s}=n,c=i.map(e=>e-s-.12),l=i.map((e,t)=>e+(o[t]-1)*a[t]+s+.12);for(let e of r){let{low:t,high:n}=sd(e);for(let e=0;e<3;e++)c[e]=Math.min(c[e],t[e]),l[e]=Math.max(l[e],n[e])}let u=[...e],d=[...e];for(let[e,n]of t.entries())for(let t=0;t<3;t++){let r=n[t]*c[e],i=n[t]*l[e];u[t]+=Math.min(r,i),d[t]+=Math.max(r,i)}return{low:u,high:d}}function ld(e,t,n,r){if(!t.length)return;let i=[n,n,8],a=i.map((e,n)=>Math.min(...t.map(e=>e.low[n]))-.01),o=i.map((e,n)=>e/(Math.max(...t.map(e=>e.high[n]))+.01-a[n]));e.set([...a,0,...o]);for(let[e,{low:s,high:c}]of t.entries()){let t=s.map((e,t)=>Math.max(0,Math.floor((e-.01-a[t])*o[t]))),l=c.map((e,t)=>Math.min(i[t]-1,Math.floor((e+.01-a[t])*o[t])));for(let i=t[2];i<=l[2];i++)for(let a=t[1];a<=l[1];a++)for(let o=t[0];o<=l[0];o++)r((i*n+a)*n+o,e)}}function ud(e){if(e.length>ad)throw Error(`校园位置索引最多容纳 32 个室内区域`);let t=new Float32Array(od),n=new Uint32Array(t.buffer,32,8192);ld(t,e.map(cd),32,(e,t)=>{n[e]|=1<<t});let r=[];for(let[n,{origin:i,axes:a,grid:o,charts:s}]of e.entries()){let e=t.subarray(nd+n*id);e.set([...i,0,...a.flatMap(e=>[...e,0])]),e.set([...o.first,o.bias],16),e.set([...o.step,64+o.page],20),e.set([...o.size,o.columns],24),e.set([...o.fade,o.row],28),o.ceiling&&e.set(o.ceiling,32);let c=Array.from({length:512},()=>[]);ld(e.subarray(rd),s.map(sd),8,(e,t)=>c[e].push(s[t]));let l=new Uint32Array(t.buffer,e.byteOffset+176,c.length+1);l[0]=r.length/12;for(let[e,t]of c.entries()){for(let{plane:e,page:n,bounds:i,rect:a}of t)r.push(...e,64+n,...i,...a);l[e+1]=r.length/12}}let i=new Float32Array(od+r.length);return i.set(t),i.set(r,od),i}async function dd(e){let t=await eu(new URL(new URL(`indirect-rJzq1NW3.zst`,import.meta.url).href,``+import.meta.url)),n=64+t.byteLength/td,r=new Uint8Array(n*td);return r.set(e),r.set(t,e.byteLength),{bytes:r,depth:n,regions:ud(ed.regions)}}var fd={size:4096,span:640,base:-3,height:8};function pd(e,t,n){let r=e[t]|e[t+n]<<8|e[t+2*n]<<16|e[t+3*n]<<24;return r>>>1^-(r&1)}function md(e,t,n){n&&t<0&&hd(e,t,n);for(let n=0;n<e.length;n+=20){e[n+4]+=t*(e[n+1]^0x80000000),e[n+5]+=t*e[n];for(let r=16;r<19;r++)e[n+r]+=t*e[n+r-4]}n&&t>0&&hd(e,t,n)}function hd(e,t,n){let r=new Float32Array(e.buffer,e.byteOffset,e.length),i=new Int32Array(1),a=new Float32Array(i.buffer),o=0;for(let[s,c,l,u,d,f,p,m=0]of n){let n=o+s*20;if(!Number.isInteger(s)||s<1||n>e.length)throw Error(`原始包围盒区间不符`);for(;o<n;o+=20){e[o+15]+=t*m;let n=0;for(let s=0;s<3;s++){let m=r[o+s],h=r[o+s+4],g=r[o+s+8],_=Math.fround(Math.abs(m)*d+Math.abs(h)*f+Math.abs(g)*p);n=Math.fround(n+Math.fround(_*_)),a[0]=r[o+s+12]+Math.fround(m*c+h*l+g*u),Number.isFinite(a[0])&&(e[o+s+16]+=t*(i[0]-e[o+s+12]))}a[0]=Math.sqrt(n),Number.isFinite(a[0])&&(e[o+19]+=t*i[0])}}}function gd(e,t,n,{columns:r,xy:i}){let a=2*r,o=a+8*i,s=(e.length-o)/4;if(!Number.isInteger(r)||!Number.isInteger(i)||i<1||i>r||!Number.isInteger(s)||s<1||s>r)throw Error(`原始碰撞块大小不符`);let c=new Int32Array(t,n,3*r),l=0,u=0,d=0,f=0,p=0;for(let t=0,n=0;t<r;t++,n+=3){let m=e[t],h=e[r+t];if(m>t||h>t)throw Error(`原始碰撞引用越界`);m?(c[n]=c[n-3*m],c[n+1]=c[n+1-3*m]):(l=l+pd(e,a+f,i)|0,u=u+pd(e,a+4*i+f,i)|0,c[n]=l,c[n+1]=u,f++),h?c[n+2]=c[n+2-3*h]:(d=d+pd(e,o+p++,s)|0,c[n+2]=d)}if(f!==i||p!==s)throw Error(`原始碰撞点数不符`)}function _d(e,t,n){let r=new Uint8Array(n),i=new Uint32Array(4),a=new Float32Array(n),o=0,s=0;for(let n=0;n<e.length;n++){if(e[n]){o=0;continue}let c=t[n*7+4]>>>24;if((o=c>=1&&c<=3||c===75?o+1:0)&&o%4==0)r[s]=1;else if(o>4&&o%4==2)r[s]=2;else if(!e[n+1]&&!e[n+2]&&!e[n+3]&&e[n+4]===3){let t=n+4;for(;e[t]===3&&!e[t+1]&&!e[t+2]&&e[t+3]===5;)t+=4;let i=(t-n)/4+1;if(i>=4&&e[t]===3&&e[t+1]===t-n+1&&e[t+2]===t-n-1&&e[t+3]===5){let e=Math.fround(1+2*Math.cos(2*Math.PI/i));r.fill(3,s+6,s+i*2),a.fill(e,s+6,s+i*2)}}i[r[s++]]++}if(i[0]!==n)return{kind:r,sizes:i,factor:a}}function ef(e,t,n,r){if(!t&&!r)return e;let{kind:i,sizes:a,factor:o}=t||{sizes:[e.length,0,0,0]},s=[0,a[0],a[0]+a[1],a[0]+a[1]+a[2]],c=new Int32Array(e.length),l=new Float32Array((n?e:c).buffer),u=new Int32Array(1),d=new Float32Array(u.buffer),f=0;for(let t=0;t<e.length;t++){let a=i?.[t]??0,p=s[a]++;if(a===1&&(d[0]=l[t-1]+l[t-3]-l[t-2]),a===2&&(d[0]=l[t-4]+l[t-5]-l[t-1]),a===3){i[t-1]!==3&&(f=t);let e=t-f,n=l[t-2],r=l[t-(e<2?5:4)];d[0]=l[t-([6,4,7,7][e]??6)]+o[t]*(n-r)}if(r){let i=a?Math.round(d[0]*r):0,o=Math.abs(i)<16777216?i:0;if(n){let n=l[t]*r;c[p]=Number.isInteger(n)&&Math.abs(n-o)<16777216&&!Object.is(n,-0)?n-o:e[t]}else Math.abs(e[p])<16777216?l[t]=(e[p]+o)/r:c[t]=e[p];continue}let m=a&&Number.isFinite(d[0])?u[0]:0;n?c[p]=e[t]-m:c[t]=e[p]+m}return c}function tf(e,t){let n=e[t+7]-e[t],r=e[t+8]-e[t+1],i=e[t+9]-e[t+2],a=e[t+14]-e[t],o=e[t+15]-e[t+1],s=e[t+16]-e[t+2],c=r*s-i*o,l=i*a-n*s,u=n*o-r*a,d=127/Math.sqrt(c*c+l*l+u*u);return Number.isFinite(d)?Math.round(c*d)&255|(Math.round(l*d)&255)<<8|(Math.round(u*d)&255)<<16:0}function nf(e,t,n,r,{points:i,unit:a,fields:o,cards:s,copies:c}){let l=r/4;if(o.length!==l+1||!Number.isInteger(i)||i<=0||i*r>1<<24)throw Error(`顶点块大小不符`);let u=new Int32Array(t,n,i*l),d=new Float32Array(t,n,i*l),f=e.subarray(0,i),p=o[0],m=i,h=0,g=[];for(let e=0;e<i;e++)if(f[e]||h++,f[e]>e)throw Error(`顶点引用越界`);if(h!==p)throw Error(`顶点数不符`);for(let e=0;e<l;e++){g.push(m);let t=o[e+1];if(!Number.isInteger(t)||t<1||t>i)throw Error(`顶点列计数不符`);m+=e===3||e===4?t*5:(e<3?p:i)+4*t}if(m!==e.length)throw Error(`顶点列长度不符`);function _(t){let n=l===7&&t===3,r=g[t],i=o[t+1],a=0;for(let o=0;o<i;o++){let s=e[r+o],c=r+i+(n?2:4)*o,f=n&&s>=3?tf(d,a):0,p=e[c]+f&255,m=e[c+1]+(f>>>8)&255,h=e[n?r+i*3+o:c+2]+(f>>>16)&255,g=e[n?r+i*4+o:c+3],_=p|m<<8|h<<16|g<<24,v=a+s*l;if(!s||v>u.length)throw Error(`顶点属性越界`);for(;a<v;a+=l)u[a+t]=_}if(a!==u.length)throw Error(`顶点属性计数不符`)}l===7&&_(4);let v=s&&_d(f,u,p);for(let t of l===7?[0,1,2,5,6]:[0,1,2]){let n=g[t],r=o[t+1],s=t<3?p:i,c=new Int32Array(s),d=0,m=0;for(let t=0;t<s;t++){let i=e[n+t];if(i>t)throw Error(`顶点列引用越界`);i||(d=d+pd(e,n+s+m++,r)|0),c[t]=i?c[t-i]:d}if(m!==r)throw Error(`顶点列数量不符`);let h=t<3?ef(c,v,!1,a):c;for(let e=0,n=t,r=0;e<i;e++,n+=l)u[n]=t<3&&f[e]?u[n-f[e]*l]:h[r++]}if(_(3),c){let e=new Int32Array(t);for(let[t,r,a]of c){if(l!==7||!Number.isInteger(t)||!Number.isInteger(r)||!Number.isInteger(a)||t<0||r<0||t>=a||a>i||r+a-t>n/28+t)throw Error(`坐标段引用越界`);for(let n=t*7,i=r*7;n<a*7;n+=7,i+=7)u[n]=e[i],u[n+1]=e[i+1],u[n+2]=e[i+2]}}}function rf(e,t,n,r,i){if(i?.columns!==void 0)return gd(e,t,n,i);if(i?.points)return nf(e,t,n,r,i);let a=new Int32Array(t,n,e.length/4),o=e.length/r;for(let t=0;t<r/4;t++){let n=0;for(let i=0,s=t;i<o;i++,s+=r/4)n=n+pd(e,t*4*o+i,o)|0,a[s]=n}(i===`axes`||i?.boxes)&&md(a,1,i.boxes)}function af(e,t,n=0){let r=t.length;for(let i=0;i<t.length;i++){let a=e[i],o=a&127,s=7;for(;a>=128;){if(r>=e.length||s>28)throw Error(`索引差分块损坏`);a=e[r++],o|=(a&127)<<s,s+=7}n=n+(o>>>1^-(o&1))|0,t[i]=n}if(r!==e.length)throw Error(`索引差分块大小不符`)}function of(e,t,n=!1){let r=new Uint8Array(e.buffer,e.byteOffset,e.byteLength),i=new Uint8Array(r.length),a=r.length/409600;if(!Number.isInteger(t)||t<=0||320%t||!Number.isInteger(a)||a<=0)throw Error(`光照分区尺寸不符`);let o=0;for(let e=0;e<320;e+=t)for(let s=0;s<320;s+=t)for(let c=0;c<a;c++)for(let a=e;a<e+t;a++){let e=((c*320+a)*320+s)*4,l=n?o:e;i.set(r.subarray(l,l+t*4),n?e:o),o+=t*4}return i}var sf=new f,[cf]=await Promise.all([fetch(new URL(`physics-DALNx2Mk.bin`,import.meta.url).href,{cache:`force-cache`}),sf.init()]);if(!cf.ok)throw Error(`物理引擎未能下载，请刷新页面。`);var lf=sf.decode(new Uint8Array(await cf.arrayBuffer()),3082103),uf=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,dm.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,dm.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawbroadphase_free(e,0)}castRayAndGetNormal(e,t,n,r,i,a,o,s,c,l,u,d){try{z(e,fp),z(t,N),z(n,M),z(r,L),z(i,L);let f=J.rawbroadphase_castRayAndGetNormal(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a,o,s,W(c)?2**53-1:c>>>0,!W(l),W(l)?0:l,!W(u),W(u)?0:u,B(d));return f===0?void 0:em.__wrap(f)}finally{U[q++]=void 0}}castRay(e,t,n,r,i,a,o,s,c,l,u,d){try{z(e,fp),z(t,N),z(n,M),z(r,L),z(i,L);let f=J.rawbroadphase_castRay(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a,o,s,W(c)?2**53-1:c>>>0,!W(l),W(l)?0:l,!W(u),W(u)?0:u,B(d));return f===0?void 0:_p.__wrap(f)}finally{U[q++]=void 0}}castShape(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){try{z(e,fp),z(t,N),z(n,M),z(r,L),z(i,P),z(a,L),z(o,F);let h=J.rawbroadphase_castShape(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr,s,c,l,u,W(d)?2**53-1:d>>>0,!W(f),W(f)?0:f,!W(p),W(p)?0:p,B(m));return h===0?void 0:pf.__wrap(h)}finally{U[q++]=void 0}}collidersWithAabbIntersectingAabb(e,t,n,r,i,a){try{z(e,fp),z(t,N),z(n,M),z(r,L),z(i,L),J.rawbroadphase_collidersWithAabbIntersectingAabb(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,B(a))}finally{U[q++]=void 0}}intersectionWithShape(e,t,n,r,i,a,o,s,c,l,u){try{let p=J.__wbindgen_add_to_stack_pointer(-16);z(e,fp),z(t,N),z(n,M),z(r,L),z(i,P),z(a,F),J.rawbroadphase_intersectionWithShape(p,this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o,W(s)?2**53-1:s>>>0,!W(c),W(c)?0:c,!W(l),W(l)?0:l,B(u));var d=V().getInt32(p+0,!0),f=V().getFloat64(p+8,!0);return d===0?void 0:f}finally{J.__wbindgen_add_to_stack_pointer(16),U[q++]=void 0}}intersectionsWithPoint(e,t,n,r,i,a,o,s,c,l){try{z(e,fp),z(t,N),z(n,M),z(r,L),J.rawbroadphase_intersectionsWithPoint(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,B(i),a,W(o)?2**53-1:o>>>0,!W(s),W(s)?0:s,!W(c),W(c)?0:c,B(l))}finally{U[q++]=void 0,U[q++]=void 0}}intersectionsWithRay(e,t,n,r,i,a,o,s,c,l,u,d,f){try{z(e,fp),z(t,N),z(n,M),z(r,L),z(i,L),J.rawbroadphase_intersectionsWithRay(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a,o,B(s),c,W(l)?2**53-1:l>>>0,!W(u),W(u)?0:u,!W(d),W(d)?0:d,B(f))}finally{U[q++]=void 0,U[q++]=void 0}}intersectionsWithShape(e,t,n,r,i,a,o,s,c,l,u,d){try{z(e,fp),z(t,N),z(n,M),z(r,L),z(i,P),z(a,F),J.rawbroadphase_intersectionsWithShape(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,B(o),s,W(c)?2**53-1:c>>>0,!W(l),W(l)?0:l,!W(u),W(u)?0:u,B(d))}finally{U[q++]=void 0,U[q++]=void 0}}constructor(){let e=J.rawbroadphase_new();return this.__wbg_ptr=e,dm.register(this,this.__wbg_ptr,this),this}projectPointAndGetFeature(e,t,n,r,i,a,o,s,c){try{z(e,fp),z(t,N),z(n,M),z(r,L);let l=J.rawbroadphase_projectPointAndGetFeature(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,W(a)?2**53-1:a>>>0,!W(o),W(o)?0:o,!W(s),W(s)?0:s,B(c));return l===0?void 0:hp.__wrap(l)}finally{U[q++]=void 0}}projectPoint(e,t,n,r,i,a,o,s,c,l){try{z(e,fp),z(t,N),z(n,M),z(r,L);let u=J.rawbroadphase_projectPoint(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a,W(o)?2**53-1:o>>>0,!W(s),W(s)?0:s,!W(c),W(c)?0:c,B(l));return u===0?void 0:hp.__wrap(u)}finally{U[q++]=void 0}}};Symbol.dispose&&(uf.prototype[Symbol.dispose]=uf.prototype.free);var df=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,fm.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawccdsolver_free(e,0)}constructor(){let e=J.rawccdsolver_new();return this.__wbg_ptr=e,fm.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(df.prototype[Symbol.dispose]=df.prototype.free);var ff=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,pm.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawcharactercollision_free(e,0)}handle(){return J.rawcharactercollision_handle(this.__wbg_ptr)}constructor(){let e=J.rawcharactercollision_new();return this.__wbg_ptr=e,pm.register(this,this.__wbg_ptr,this),this}toi(){return J.rawcharactercollision_toi(this.__wbg_ptr)}translationDeltaApplied(e){try{J.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}translationDeltaRemaining(e){try{J.rawcharactercollision_translationDeltaRemaining(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}worldNormal1(e){try{J.rawcharactercollision_worldNormal1(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}worldNormal2(e){try{J.rawcharactercollision_worldNormal2(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}worldWitness1(e){try{J.rawcharactercollision_worldWitness1(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}worldWitness2(e){try{J.rawcharactercollision_worldWitness2(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}};Symbol.dispose&&(ff.prototype[Symbol.dispose]=ff.prototype.free);var M=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,mm.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,mm.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawcolliderset_free(e,0)}coActiveCollisionTypes(e){return J.rawcolliderset_coActiveCollisionTypes(this.__wbg_ptr,e)}coActiveEvents(e){return J.rawcolliderset_coActiveEvents(this.__wbg_ptr,e)>>>0}coActiveHooks(e){return J.rawcolliderset_coActiveHooks(this.__wbg_ptr,e)>>>0}coCastCollider(e,t,n,r,i,a,o){z(t,L),z(r,L);let s=J.rawcolliderset_coCastCollider(this.__wbg_ptr,e,t.__wbg_ptr,n,r.__wbg_ptr,i,a,o);return s===0?void 0:pf.__wrap(s)}coCastRayAndGetNormal(e,t,n,r,i){z(t,L),z(n,L);let a=J.rawcolliderset_coCastRayAndGetNormal(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r,i);return a===0?void 0:tm.__wrap(a)}coCastRay(e,t,n,r,i){return z(t,L),z(n,L),J.rawcolliderset_coCastRay(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r,i)}coCastShape(e,t,n,r,i,a,o,s,c){z(t,L),z(n,F),z(r,L),z(i,P),z(a,L);let l=J.rawcolliderset_coCastShape(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o,s,c);return l===0?void 0:rm.__wrap(l)}coCollisionGroups(e){return J.rawcolliderset_coCollisionGroups(this.__wbg_ptr,e)>>>0}coCombineVoxelStates(e,t,n,r,i){J.rawcolliderset_coCombineVoxelStates(this.__wbg_ptr,e,t,n,r,i)}coCompoundFlags(e){let t=J.rawcolliderset_coCompoundFlags(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coContactCollider(e,t,n){let r=J.rawcolliderset_coContactCollider(this.__wbg_ptr,e,t,n);return r===0?void 0:im.__wrap(r)}coContactForceEventThreshold(e){return J.rawcolliderset_coContactForceEventThreshold(this.__wbg_ptr,e)}coContactShape(e,t,n,r,i){z(t,F),z(n,L),z(r,P);let a=J.rawcolliderset_coContactShape(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i);return a===0?void 0:im.__wrap(a)}coContactSkin(e){return J.rawcolliderset_coContactSkin(this.__wbg_ptr,e)}coContainsPoint(e,t){return z(t,L),J.rawcolliderset_coContainsPoint(this.__wbg_ptr,e,t.__wbg_ptr)!==0}coDensity(e){return J.rawcolliderset_coDensity(this.__wbg_ptr,e)}coFrictionCombineRule(e){return J.rawcolliderset_coFrictionCombineRule(this.__wbg_ptr,e)>>>0}coFriction(e){return J.rawcolliderset_coFriction(this.__wbg_ptr,e)}coHalfExtents(e,t){try{return J.rawcolliderset_coHalfExtents(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}coHalfHeight(e){let t=J.rawcolliderset_coHalfHeight(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coHalfspaceNormal(e,t){try{return J.rawcolliderset_coHalfspaceNormal(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}coHeightFieldFlags(e){let t=J.rawcolliderset_coHeightFieldFlags(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coHeightfieldHeights(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16),i;J.rawcolliderset_coHeightfieldHeights(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getInt32(r+4,!0);return t!==0&&(i=hg(t,n).slice(),J.__wbindgen_export2(t,4*n,4)),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}coHeightfieldNCols(e){let t=J.rawcolliderset_coHeightfieldNCols(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coHeightfieldNRows(e){let t=J.rawcolliderset_coHeightfieldNRows(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coHeightfieldScale(e,t){try{return J.rawcolliderset_coHeightfieldScale(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}coIndices(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16),i;J.rawcolliderset_coIndices(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getInt32(r+4,!0);return t!==0&&(i=_g(t,n).slice(),J.__wbindgen_export2(t,4*n,4)),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}coIntersectsRay(e,t,n,r){return z(t,L),z(n,L),J.rawcolliderset_coIntersectsRay(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r)!==0}coIntersectsShape(e,t,n,r){return z(t,F),z(n,L),z(r,P),J.rawcolliderset_coIntersectsShape(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr)!==0}coIsDeformable(e){return J.rawcolliderset_coIsDeformable(this.__wbg_ptr,e)!==0}coIsEnabled(e){return J.rawcolliderset_coIsEnabled(this.__wbg_ptr,e)!==0}coIsSensor(e){return J.rawcolliderset_coIsSensor(this.__wbg_ptr,e)!==0}coMass(e){return J.rawcolliderset_coMass(this.__wbg_ptr,e)}coParent(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawcolliderset_coParent(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getFloat64(r+8,!0);return t===0?void 0:n}finally{J.__wbindgen_add_to_stack_pointer(16)}}coPolylineFlags(e){let t=J.rawcolliderset_coPolylineFlags(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coProjectPoint(e,t,n){z(t,L);let r=J.rawcolliderset_coProjectPoint(this.__wbg_ptr,e,t.__wbg_ptr,n);return gp.__wrap(r)}coPropagateVoxelChange(e,t,n,r,i,a,o,s){J.rawcolliderset_coPropagateVoxelChange(this.__wbg_ptr,e,t,n,r,i,a,o,s)}coRadius(e){let t=J.rawcolliderset_coRadius(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coRestitutionCombineRule(e){return J.rawcolliderset_coRestitutionCombineRule(this.__wbg_ptr,e)>>>0}coRestitution(e){return J.rawcolliderset_coRestitution(this.__wbg_ptr,e)}coRotationWrtParent(e,t){try{return J.rawcolliderset_coRotationWrtParent(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}coRotation(e,t){try{J.rawcolliderset_coRotation(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}coRoundRadius(e){let t=J.rawcolliderset_coRoundRadius(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coSetActiveCollisionTypes(e,t){J.rawcolliderset_coSetActiveCollisionTypes(this.__wbg_ptr,e,t)}coSetActiveEvents(e,t){J.rawcolliderset_coSetActiveEvents(this.__wbg_ptr,e,t)}coSetActiveHooks(e,t){J.rawcolliderset_coSetActiveHooks(this.__wbg_ptr,e,t)}coSetCollisionGroups(e,t){J.rawcolliderset_coSetCollisionGroups(this.__wbg_ptr,e,t)}coSetContactForceEventThreshold(e,t){J.rawcolliderset_coSetContactForceEventThreshold(this.__wbg_ptr,e,t)}coSetContactSkin(e,t){J.rawcolliderset_coSetContactSkin(this.__wbg_ptr,e,t)}coSetDensity(e,t){J.rawcolliderset_coSetDensity(this.__wbg_ptr,e,t)}coSetEnabled(e,t){J.rawcolliderset_coSetEnabled(this.__wbg_ptr,e,t)}coSetFrictionCombineRule(e,t){J.rawcolliderset_coSetFrictionCombineRule(this.__wbg_ptr,e,t)}coSetFriction(e,t){J.rawcolliderset_coSetFriction(this.__wbg_ptr,e,t)}coSetHalfExtents(e,t){z(t,L),J.rawcolliderset_coSetHalfExtents(this.__wbg_ptr,e,t.__wbg_ptr)}coSetHalfHeight(e,t){J.rawcolliderset_coSetHalfHeight(this.__wbg_ptr,e,t)}coSetMassProperties(e,t,n,r,i){z(n,L),z(r,L),z(i,P),J.rawcolliderset_coSetMassProperties(this.__wbg_ptr,e,t,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr)}coSetMass(e,t){J.rawcolliderset_coSetMass(this.__wbg_ptr,e,t)}coSetRadius(e,t){J.rawcolliderset_coSetRadius(this.__wbg_ptr,e,t)}coSetRestitutionCombineRule(e,t){J.rawcolliderset_coSetRestitutionCombineRule(this.__wbg_ptr,e,t)}coSetRestitution(e,t){J.rawcolliderset_coSetRestitution(this.__wbg_ptr,e,t)}coSetRotationWrtParent(e,t,n,r,i){J.rawcolliderset_coSetRotationWrtParent(this.__wbg_ptr,e,t,n,r,i)}coSetRotation(e,t,n,r,i){J.rawcolliderset_coSetRotation(this.__wbg_ptr,e,t,n,r,i)}coSetRoundRadius(e,t){J.rawcolliderset_coSetRoundRadius(this.__wbg_ptr,e,t)}coSetSensor(e,t){J.rawcolliderset_coSetSensor(this.__wbg_ptr,e,t)}coSetShape(e,t){z(t,F),J.rawcolliderset_coSetShape(this.__wbg_ptr,e,t.__wbg_ptr)}coSetSolverGroups(e,t){J.rawcolliderset_coSetSolverGroups(this.__wbg_ptr,e,t)}coSetTranslationWrtParent(e,t,n,r){J.rawcolliderset_coSetTranslationWrtParent(this.__wbg_ptr,e,t,n,r)}coSetTranslation(e,t,n,r){J.rawcolliderset_coSetTranslation(this.__wbg_ptr,e,t,n,r)}coSetVoxel(e,t,n,r,i){J.rawcolliderset_coSetVoxel(this.__wbg_ptr,e,t,n,r,i)}coShapeType(e){return J.rawcolliderset_coShapeType(this.__wbg_ptr,e)}coShape(e){let t=J.rawcolliderset_coShape(this.__wbg_ptr,e);return F.__wrap(t)}coSoftBody(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawcolliderset_coSoftBody(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getFloat64(r+8,!0);return t===0?void 0:n}finally{J.__wbindgen_add_to_stack_pointer(16)}}coSolverGroups(e){return J.rawcolliderset_coSolverGroups(this.__wbg_ptr,e)>>>0}coTranslationWrtParent(e,t){try{return J.rawcolliderset_coTranslationWrtParent(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}coTranslation(e,t){try{J.rawcolliderset_coTranslation(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}coTriMeshFlags(e){let t=J.rawcolliderset_coTriMeshFlags(this.__wbg_ptr,e);return t===2**53-1?void 0:t}coVertices(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16),i;J.rawcolliderset_coVertices(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getInt32(r+4,!0);return t!==0&&(i=hg(t,n).slice(),J.__wbindgen_export2(t,4*n,4)),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}coVolume(e){return J.rawcolliderset_coVolume(this.__wbg_ptr,e)}coVoxelData(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16),i;J.rawcolliderset_coVoxelData(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getInt32(r+4,!0);return t!==0&&(i=gg(t,n).slice(),J.__wbindgen_export2(t,4*n,4)),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}coVoxelSize(e){let t=J.rawcolliderset_coVoxelSize(this.__wbg_ptr,e);return t===0?void 0:L.__wrap(t)}contains(e){return J.rawcolliderset_contains(this.__wbg_ptr,e)!==0}createCollider(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w){try{let D=J.__wbindgen_add_to_stack_pointer(-16);z(t,F),z(n,L),z(r,P),z(o,L),z(s,L),z(c,P),z(w,N),J.rawcolliderset_createCollider(D,this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a,o.__wbg_ptr,s.__wbg_ptr,c.__wbg_ptr,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w.__wbg_ptr);var T=V().getInt32(D+0,!0),E=V().getFloat64(D+8,!0);return T===0?void 0:E}finally{J.__wbindgen_add_to_stack_pointer(16)}}createDeformableCollider(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O){try{let te=J.__wbindgen_add_to_stack_pointer(-16);z(t,F),z(n,L),z(r,P),z(o,L),z(s,L),z(c,P);let ne=G(C,J.__wbindgen_export3),re=Y;z(D,N),z(O,sm),J.rawcolliderset_createDeformableCollider(te,this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a,o.__wbg_ptr,s.__wbg_ptr,c.__wbg_ptr,l,u,d,f,p,m,h,g,_,v,y,b,x,S,ne,re,w,T,E,D.__wbg_ptr,O.__wbg_ptr);var ee=V().getInt32(te+0,!0),k=V().getFloat64(te+8,!0);return ee===0?void 0:k}finally{J.__wbindgen_add_to_stack_pointer(16)}}forEachColliderHandle(e){try{J.rawcolliderset_forEachColliderHandle(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}isHandleValid(e){return J.rawcolliderset_isHandleValid(this.__wbg_ptr,e)!==0}len(){return J.rawcolliderset_len(this.__wbg_ptr)>>>0}constructor(){let e=J.rawcolliderset_new();return this.__wbg_ptr=e,mm.register(this,this.__wbg_ptr,this),this}remove(e,t,n,r,i){z(t,sp),z(n,N),z(r,sm),J.rawcolliderset_remove(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i)}};Symbol.dispose&&(M.prototype[Symbol.dispose]=M.prototype.free);var pf=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,hm.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,hm.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawcollidershapecasthit_free(e,0)}colliderHandle(){return J.rawcollidershapecasthit_colliderHandle(this.__wbg_ptr)}getComponents(e){try{J.rawcollidershapecasthit_getComponents(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}};Symbol.dispose&&(pf.prototype[Symbol.dispose]=pf.prototype.free);var mf=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,gm.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,gm.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawcontactforceevent_free(e,0)}collider1(){return J.rawcontactforceevent_collider1(this.__wbg_ptr)}collider2(){return J.rawcontactforceevent_collider2(this.__wbg_ptr)}max_force_direction(e){try{J.rawcontactforceevent_max_force_direction(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}max_force_magnitude(){return J.rawcontactforceevent_max_force_magnitude(this.__wbg_ptr)}total_force(e){try{J.rawcontactforceevent_total_force(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}total_force_magnitude(){return J.rawcontactforceevent_total_force_magnitude(this.__wbg_ptr)}};Symbol.dispose&&(mf.prototype[Symbol.dispose]=mf.prototype.free);var hf=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,_m.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,_m.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawcontactmanifold_free(e,0)}contact_dist(e){return J.rawcontactmanifold_contact_dist(this.__wbg_ptr,e)}contact_fid1(e){return J.rawcontactmanifold_contact_fid1(this.__wbg_ptr,e)>>>0}contact_fid2(e){return J.rawcontactmanifold_contact_fid2(this.__wbg_ptr,e)>>>0}contact_impulse(e){return J.rawcontactmanifold_contact_impulse(this.__wbg_ptr,e)}contact_local_p1(e,t){try{return J.rawcontactmanifold_contact_local_p1(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}contact_local_p2(e,t){try{return J.rawcontactmanifold_contact_local_p2(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}contact_tangent_impulse_x(e){return J.rawcontactmanifold_contact_tangent_impulse_x(this.__wbg_ptr,e)}contact_tangent_impulse_y(e){return J.rawcontactmanifold_contact_tangent_impulse_y(this.__wbg_ptr,e)}friction(){return J.rawcontactmanifold_friction(this.__wbg_ptr)}local_n1(e){try{J.rawcontactmanifold_local_n1(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}local_n2(e){try{J.rawcontactmanifold_local_n2(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}normal(e){try{J.rawcontactmanifold_normal(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}num_contacts(){return J.rawcontactmanifold_num_contacts(this.__wbg_ptr)>>>0}num_solver_contacts(){return J.rawcontactmanifold_num_solver_contacts(this.__wbg_ptr)>>>0}restitution(){return J.rawcontactmanifold_restitution(this.__wbg_ptr)}solver_contact_dist(e){return J.rawcontactmanifold_solver_contact_dist(this.__wbg_ptr,e)}solver_contact_point(e,t,n){try{return z(e,N),J.rawcontactmanifold_solver_contact_point(this.__wbg_ptr,e.__wbg_ptr,t,B(n))!==0}finally{U[q++]=void 0}}solver_contact_tangent_velocity(e,t){try{J.rawcontactmanifold_solver_contact_tangent_velocity(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}subshape1(){return J.rawcontactmanifold_subshape1(this.__wbg_ptr)>>>0}subshape2(){return J.rawcontactmanifold_subshape2(this.__wbg_ptr)>>>0}};Symbol.dispose&&(hf.prototype[Symbol.dispose]=hf.prototype.free);var gf=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,eh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,eh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawcontactpair_free(e,0)}collider1(){return J.rawcontactpair_collider1(this.__wbg_ptr)}collider2(){return J.rawcontactpair_collider2(this.__wbg_ptr)}contactManifold(e){let t=J.rawcontactpair_contactManifold(this.__wbg_ptr,e);return t===0?void 0:hf.__wrap(t)}numContactManifolds(){return J.rawcontactpair_numContactManifolds(this.__wbg_ptr)>>>0}};Symbol.dispose&&(gf.prototype[Symbol.dispose]=gf.prototype.free);var _f=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,th.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,th.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawconvexmeshdata_free(e,0)}get indices(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.__wbg_get_rawconvexmeshdata_indices(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}get vertices(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.__wbg_get_rawconvexmeshdata_vertices(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=hg(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}set indices(e){let t=G(e,J.__wbindgen_export3),n=Y;J.__wbg_set_rawconvexmeshdata_indices(this.__wbg_ptr,t,n)}set vertices(e){let t=K(e,J.__wbindgen_export3),n=Y;J.__wbg_set_rawconvexmeshdata_vertices(this.__wbg_ptr,t,n)}};Symbol.dispose&&(_f.prototype[Symbol.dispose]=_f.prototype.free);var ep=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,nh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawdebugrenderpipeline_free(e,0)}colors(){return p_(J.rawdebugrenderpipeline_colors(this.__wbg_ptr))}constructor(){let e=J.rawdebugrenderpipeline_new();return this.__wbg_ptr=e,nh.register(this,this.__wbg_ptr,this),this}render(e,t,n,r,i,a,o,s){try{z(e,N),z(t,M),z(n,sm),z(r,ap),z(i,dp),z(a,fp),J.rawdebugrenderpipeline_render(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o,B(s))}finally{U[q++]=void 0}}vertices(){return p_(J.rawdebugrenderpipeline_vertices(this.__wbg_ptr))}};Symbol.dispose&&(ep.prototype[Symbol.dispose]=ep.prototype.free);var tp=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,rh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,rh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawdeserializedworld_free(e,0)}takeBodies(){let e=J.rawdeserializedworld_takeBodies(this.__wbg_ptr);return e===0?void 0:N.__wrap(e)}takeBroadPhase(){let e=J.rawdeserializedworld_takeBroadPhase(this.__wbg_ptr);return e===0?void 0:uf.__wrap(e)}takeColliders(){let e=J.rawdeserializedworld_takeColliders(this.__wbg_ptr);return e===0?void 0:M.__wrap(e)}takeGravity(){let e=J.rawdeserializedworld_takeGravity(this.__wbg_ptr);return e===0?void 0:L.__wrap(e)}takeImpulseJoints(){let e=J.rawdeserializedworld_takeImpulseJoints(this.__wbg_ptr);return e===0?void 0:ap.__wrap(e)}takeIntegrationParameters(){let e=J.rawdeserializedworld_takeIntegrationParameters(this.__wbg_ptr);return e===0?void 0:op.__wrap(e)}takeIslandManager(){let e=J.rawdeserializedworld_takeIslandManager(this.__wbg_ptr);return e===0?void 0:sp.__wrap(e)}takeMultibodyJoints(){let e=J.rawdeserializedworld_takeMultibodyJoints(this.__wbg_ptr);return e===0?void 0:dp.__wrap(e)}takeNarrowPhase(){let e=J.rawdeserializedworld_takeNarrowPhase(this.__wbg_ptr);return e===0?void 0:fp.__wrap(e)}takeSoftBodies(){let e=J.rawdeserializedworld_takeSoftBodies(this.__wbg_ptr);return e===0?void 0:sm.__wrap(e)}};Symbol.dispose&&(tp.prototype[Symbol.dispose]=tp.prototype.free);var np=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ih.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawdynamicraycastvehiclecontroller_free(e,0)}add_wheel(e,t,n,r,i){z(e,L),z(t,L),z(n,L),J.rawdynamicraycastvehiclecontroller_add_wheel(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r,i)}chassis(){return J.rawdynamicraycastvehiclecontroller_chassis(this.__wbg_ptr)}current_vehicle_speed(){return J.rawdynamicraycastvehiclecontroller_current_vehicle_speed(this.__wbg_ptr)}index_forward_axis(){return J.rawdynamicraycastvehiclecontroller_index_forward_axis(this.__wbg_ptr)>>>0}index_up_axis(){return J.rawdynamicraycastvehiclecontroller_index_up_axis(this.__wbg_ptr)>>>0}constructor(e){let t=J.rawdynamicraycastvehiclecontroller_new(e);return this.__wbg_ptr=t,ih.register(this,this.__wbg_ptr,this),this}num_wheels(){return J.rawdynamicraycastvehiclecontroller_num_wheels(this.__wbg_ptr)>>>0}set_index_forward_axis(e){J.rawdynamicraycastvehiclecontroller_set_index_forward_axis(this.__wbg_ptr,e)}set_index_up_axis(e){J.rawdynamicraycastvehiclecontroller_set_index_up_axis(this.__wbg_ptr,e)}set_wheel_axle_cs(e,t){z(t,L),J.rawdynamicraycastvehiclecontroller_set_wheel_axle_cs(this.__wbg_ptr,e,t.__wbg_ptr)}set_wheel_brake(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_brake(this.__wbg_ptr,e,t)}set_wheel_chassis_connection_point_cs(e,t){z(t,L),J.rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs(this.__wbg_ptr,e,t.__wbg_ptr)}set_wheel_direction_cs(e,t){z(t,L),J.rawdynamicraycastvehiclecontroller_set_wheel_direction_cs(this.__wbg_ptr,e,t.__wbg_ptr)}set_wheel_engine_force(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_engine_force(this.__wbg_ptr,e,t)}set_wheel_friction_slip(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_friction_slip(this.__wbg_ptr,e,t)}set_wheel_max_suspension_force(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force(this.__wbg_ptr,e,t)}set_wheel_max_suspension_travel(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel(this.__wbg_ptr,e,t)}set_wheel_radius(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_radius(this.__wbg_ptr,e,t)}set_wheel_side_friction_stiffness(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness(this.__wbg_ptr,e,t)}set_wheel_steering(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_steering(this.__wbg_ptr,e,t)}set_wheel_suspension_compression(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression(this.__wbg_ptr,e,t)}set_wheel_suspension_relaxation(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation(this.__wbg_ptr,e,t)}set_wheel_suspension_rest_length(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length(this.__wbg_ptr,e,t)}set_wheel_suspension_stiffness(e,t){J.rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness(this.__wbg_ptr,e,t)}update_vehicle(e,t,n,r,i,a,o,s){try{z(t,uf),z(n,fp),z(r,N),z(i,M),J.rawdynamicraycastvehiclecontroller_update_vehicle(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a,W(o)?2**53-1:o>>>0,B(s))}finally{U[q++]=void 0}}wheel_axle_cs(e,t){try{return J.rawdynamicraycastvehiclecontroller_wheel_axle_cs(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}wheel_brake(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_brake(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_chassis_connection_point_cs(e,t){try{return J.rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}wheel_contact_normal_ws(e,t){try{return J.rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}wheel_contact_point_ws(e,t){try{return J.rawdynamicraycastvehiclecontroller_wheel_contact_point_ws(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}wheel_direction_cs(e,t){try{return J.rawdynamicraycastvehiclecontroller_wheel_direction_cs(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}wheel_engine_force(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_engine_force(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_forward_impulse(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_forward_impulse(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_friction_slip(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_friction_slip(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_ground_object(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawdynamicraycastvehiclecontroller_wheel_ground_object(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getFloat64(r+8,!0);return t===0?void 0:n}finally{J.__wbindgen_add_to_stack_pointer(16)}}wheel_hard_point_ws(e,t){try{return J.rawdynamicraycastvehiclecontroller_wheel_hard_point_ws(this.__wbg_ptr,e,B(t))!==0}finally{U[q++]=void 0}}wheel_is_in_contact(e){return J.rawdynamicraycastvehiclecontroller_wheel_is_in_contact(this.__wbg_ptr,e)!==0}wheel_max_suspension_force(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_max_suspension_force(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_max_suspension_travel(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_radius(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_radius(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_rotation(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_rotation(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_side_friction_stiffness(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_side_impulse(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_side_impulse(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_steering(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_steering(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_suspension_compression(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_suspension_compression(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_suspension_force(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_suspension_force(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_suspension_length(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_suspension_length(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_suspension_relaxation(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_suspension_rest_length(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length(this.__wbg_ptr,e);return t===2**53-1?void 0:t}wheel_suspension_stiffness(e){let t=J.rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness(this.__wbg_ptr,e);return t===2**53-1?void 0:t}};Symbol.dispose&&(np.prototype[Symbol.dispose]=np.prototype.free);var rp=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ah.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_raweventqueue_free(e,0)}clear(){J.raweventqueue_clear(this.__wbg_ptr)}drainCollisionEvents(e){try{J.raweventqueue_drainCollisionEvents(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}drainContactForceEvents(e){try{J.raweventqueue_drainContactForceEvents(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}drainSoftBodyTearEvents(e){try{J.raweventqueue_drainSoftBodyTearEvents(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}constructor(e){let t=J.raweventqueue_new(e);return this.__wbg_ptr=t,ah.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(rp.prototype[Symbol.dispose]=rp.prototype.free),Object.freeze({Vertex:0,0:`Vertex`,Edge:1,1:`Edge`,Face:2,2:`Face`,Unknown:3,3:`Unknown`});var ip=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,oh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,oh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawgenericjoint_free(e,0)}static fixed(t,n,r,i){z(t,L),z(n,P),z(r,L),z(i,P);let a=J.rawgenericjoint_fixed(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr);return e.__wrap(a)}static generic(t,n,r,i){z(t,L),z(n,L),z(r,L);let a=J.rawgenericjoint_generic(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i);return a===0?void 0:e.__wrap(a)}static prismatic(t,n,r,i,a,o){z(t,L),z(n,L),z(r,L);let s=J.rawgenericjoint_prismatic(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a,o);return s===0?void 0:e.__wrap(s)}static revoluteWithAxes(t,n,r,i){z(t,L),z(n,L),z(r,L),z(i,L);let a=J.rawgenericjoint_revoluteWithAxes(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr);return a===0?void 0:e.__wrap(a)}static revolute(t,n,r){z(t,L),z(n,L),z(r,L);let i=J.rawgenericjoint_revolute(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr);return i===0?void 0:e.__wrap(i)}static rope(t,n,r){z(n,L),z(r,L);let i=J.rawgenericjoint_rope(t,n.__wbg_ptr,r.__wbg_ptr);return e.__wrap(i)}static spherical(t,n){z(t,L),z(n,L);let r=J.rawgenericjoint_spherical(t.__wbg_ptr,n.__wbg_ptr);return e.__wrap(r)}static spring(t,n,r,i,a){z(i,L),z(a,L);let o=J.rawgenericjoint_spring(t,n,r,i.__wbg_ptr,a.__wbg_ptr);return e.__wrap(o)}};Symbol.dispose&&(ip.prototype[Symbol.dispose]=ip.prototype.free);var ap=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,sh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,sh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawimpulsejointset_free(e,0)}contains(e){return J.rawimpulsejointset_contains(this.__wbg_ptr,e)!==0}createJoint(e,t,n,r){return z(e,ip),J.rawimpulsejointset_createJoint(this.__wbg_ptr,e.__wbg_ptr,t,n,r)}forEachJointAttachedToRigidBody(e,t){try{J.rawimpulsejointset_forEachJointAttachedToRigidBody(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}forEachJointHandle(e){try{J.rawimpulsejointset_forEachJointHandle(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}jointAnchor1(e,t){try{J.rawimpulsejointset_jointAnchor1(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}jointAnchor2(e,t){try{J.rawimpulsejointset_jointAnchor2(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}jointBodyHandle1(e){return J.rawimpulsejointset_jointBodyHandle1(this.__wbg_ptr,e)}jointBodyHandle2(e){return J.rawimpulsejointset_jointBodyHandle2(this.__wbg_ptr,e)}jointConfigureMotorModel(e,t,n){J.rawimpulsejointset_jointConfigureMotorModel(this.__wbg_ptr,e,t,n)}jointConfigureMotorPosition(e,t,n,r,i){J.rawimpulsejointset_jointConfigureMotorPosition(this.__wbg_ptr,e,t,n,r,i)}jointConfigureMotorVelocity(e,t,n,r){J.rawimpulsejointset_jointConfigureMotorVelocity(this.__wbg_ptr,e,t,n,r)}jointConfigureMotor(e,t,n,r,i,a){J.rawimpulsejointset_jointConfigureMotor(this.__wbg_ptr,e,t,n,r,i,a)}jointContactsEnabled(e){return J.rawimpulsejointset_jointContactsEnabled(this.__wbg_ptr,e)!==0}jointFrameX1(e,t){try{J.rawimpulsejointset_jointFrameX1(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}jointFrameX2(e,t){try{J.rawimpulsejointset_jointFrameX2(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}jointLimitsEnabled(e,t){return J.rawimpulsejointset_jointLimitsEnabled(this.__wbg_ptr,e,t)!==0}jointLimitsMax(e,t){return J.rawimpulsejointset_jointLimitsMax(this.__wbg_ptr,e,t)}jointLimitsMin(e,t){return J.rawimpulsejointset_jointLimitsMin(this.__wbg_ptr,e,t)}jointSetAnchor1(e,t){z(t,L),J.rawimpulsejointset_jointSetAnchor1(this.__wbg_ptr,e,t.__wbg_ptr)}jointSetAnchor2(e,t){z(t,L),J.rawimpulsejointset_jointSetAnchor2(this.__wbg_ptr,e,t.__wbg_ptr)}jointSetContactsEnabled(e,t){J.rawimpulsejointset_jointSetContactsEnabled(this.__wbg_ptr,e,t)}jointSetFrameX1(e,t){z(t,P),J.rawimpulsejointset_jointSetFrameX1(this.__wbg_ptr,e,t.__wbg_ptr)}jointSetFrameX2(e,t){z(t,P),J.rawimpulsejointset_jointSetFrameX2(this.__wbg_ptr,e,t.__wbg_ptr)}jointSetLimits(e,t,n,r){J.rawimpulsejointset_jointSetLimits(this.__wbg_ptr,e,t,n,r)}jointSetLocalFrame1(e,t,n){z(t,L),z(n,P),J.rawimpulsejointset_jointSetLocalFrame1(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr)}jointSetLocalFrame2(e,t,n){z(t,L),z(n,P),J.rawimpulsejointset_jointSetLocalFrame2(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr)}jointSetMotorMaxForce(e,t,n){J.rawimpulsejointset_jointSetMotorMaxForce(this.__wbg_ptr,e,t,n)}jointType(e){return J.rawimpulsejointset_jointType(this.__wbg_ptr,e)}len(){return J.rawimpulsejointset_len(this.__wbg_ptr)>>>0}constructor(){let e=J.rawimpulsejointset_new();return this.__wbg_ptr=e,sh.register(this,this.__wbg_ptr,this),this}remove(e,t){J.rawimpulsejointset_remove(this.__wbg_ptr,e,t)}};Symbol.dispose&&(ap.prototype[Symbol.dispose]=ap.prototype.free);var op=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,ch.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ch.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawintegrationparameters_free(e,0)}get contact_erp(){return J.rawintegrationparameters_contact_erp(this.__wbg_ptr)}get dt(){return J.rawintegrationparameters_dt(this.__wbg_ptr)}get lengthUnit(){return J.rawintegrationparameters_lengthUnit(this.__wbg_ptr)}get maxCcdSubsteps(){return J.rawintegrationparameters_maxCcdSubsteps(this.__wbg_ptr)>>>0}constructor(){let e=J.rawintegrationparameters_new();return this.__wbg_ptr=e,ch.register(this,this.__wbg_ptr,this),this}get normalizedAllowedLinearError(){return J.rawintegrationparameters_normalizedAllowedLinearError(this.__wbg_ptr)}get normalizedPredictionDistance(){return J.rawintegrationparameters_normalizedPredictionDistance(this.__wbg_ptr)}get numInternalPgsIterations(){return J.rawintegrationparameters_numInternalPgsIterations(this.__wbg_ptr)>>>0}get numSolverIterations(){return J.rawintegrationparameters_numSolverIterations(this.__wbg_ptr)>>>0}set contact_natural_frequency(e){J.rawintegrationparameters_set_contact_natural_frequency(this.__wbg_ptr,e)}set dt(e){J.rawintegrationparameters_set_dt(this.__wbg_ptr,e)}set lengthUnit(e){J.rawintegrationparameters_set_lengthUnit(this.__wbg_ptr,e)}set maxCcdSubsteps(e){J.rawintegrationparameters_set_maxCcdSubsteps(this.__wbg_ptr,e)}set normalizedAllowedLinearError(e){J.rawintegrationparameters_set_normalizedAllowedLinearError(this.__wbg_ptr,e)}set normalizedPredictionDistance(e){J.rawintegrationparameters_set_normalizedPredictionDistance(this.__wbg_ptr,e)}set numInternalPgsIterations(e){J.rawintegrationparameters_set_numInternalPgsIterations(this.__wbg_ptr,e)}set numSolverIterations(e){J.rawintegrationparameters_set_numSolverIterations(this.__wbg_ptr,e)}set softBodiesContactStiffening(e){J.rawintegrationparameters_set_softBodiesContactStiffening(this.__wbg_ptr,e)}set softBodiesFemLinearTolerance(e){J.rawintegrationparameters_set_softBodiesFemLinearTolerance(this.__wbg_ptr,e)}set softBodiesFemMaxDenseDofs(e){J.rawintegrationparameters_set_softBodiesFemMaxDenseDofs(this.__wbg_ptr,e)}set softBodiesFemMaxLinearIterations(e){J.rawintegrationparameters_set_softBodiesFemMaxLinearIterations(this.__wbg_ptr,e)}set softBodiesMaxExtraSubsteps(e){J.rawintegrationparameters_set_softBodiesMaxExtraSubsteps(this.__wbg_ptr,e)}set softBodiesRecovery(e){z(e,lm),J.rawintegrationparameters_set_softBodiesRecovery(this.__wbg_ptr,e.__wbg_ptr)}set softBodiesResweepStrain(e){J.rawintegrationparameters_set_softBodiesResweepStrain(this.__wbg_ptr,e)}get softBodiesContactStiffening(){return J.rawintegrationparameters_softBodiesContactStiffening(this.__wbg_ptr)}get softBodiesFemLinearTolerance(){return J.rawintegrationparameters_softBodiesFemLinearTolerance(this.__wbg_ptr)}get softBodiesFemMaxDenseDofs(){return J.rawintegrationparameters_softBodiesFemMaxDenseDofs(this.__wbg_ptr)>>>0}get softBodiesFemMaxLinearIterations(){return J.rawintegrationparameters_softBodiesFemMaxLinearIterations(this.__wbg_ptr)>>>0}get softBodiesMaxExtraSubsteps(){return J.rawintegrationparameters_softBodiesMaxExtraSubsteps(this.__wbg_ptr)>>>0}get softBodiesRecovery(){let e=J.rawintegrationparameters_softBodiesRecovery(this.__wbg_ptr);return lm.__wrap(e)}get softBodiesResweepStrain(){return J.rawintegrationparameters_softBodiesResweepStrain(this.__wbg_ptr)}};Symbol.dispose&&(op.prototype[Symbol.dispose]=op.prototype.free);var sp=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,lh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,lh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawislandmanager_free(e,0)}forEachActiveRigidBodyHandle(e){try{J.rawislandmanager_forEachActiveRigidBodyHandle(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}constructor(){let e=J.rawislandmanager_new();return this.__wbg_ptr=e,lh.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(sp.prototype[Symbol.dispose]=sp.prototype.free);var cp=Object.freeze({LinX:0,0:`LinX`,LinY:1,1:`LinY`,LinZ:2,2:`LinZ`,AngX:3,3:`AngX`,AngY:4,4:`AngY`,AngZ:5,5:`AngZ`}),lp=Object.freeze({Revolute:0,0:`Revolute`,Fixed:1,1:`Fixed`,Prismatic:2,2:`Prismatic`,Rope:3,3:`Rope`,Spring:4,4:`Spring`,Spherical:5,5:`Spherical`,Generic:6,6:`Generic`}),up=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,uh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawkinematiccharactercontroller_free(e,0)}autostepEnabled(){return J.rawkinematiccharactercontroller_autostepEnabled(this.__wbg_ptr)!==0}autostepIncludesDynamicBodies(){let e=J.rawkinematiccharactercontroller_autostepIncludesDynamicBodies(this.__wbg_ptr);return e===0xffffff?void 0:e!==0}autostepMaxHeight(){let e=J.rawkinematiccharactercontroller_autostepMaxHeight(this.__wbg_ptr);return e===2**53-1?void 0:e}autostepMinWidth(){let e=J.rawkinematiccharactercontroller_autostepMinWidth(this.__wbg_ptr);return e===2**53-1?void 0:e}computeColliderMovement(e,t,n,r,i,a,o,s,c,l,u,d){try{z(t,uf),z(n,fp),z(r,N),z(i,M),z(o,L),J.rawkinematiccharactercontroller_computeColliderMovement(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a,o.__wbg_ptr,s,W(c)?2**53-1:Math.fround(c),l,W(u)?2**53-1:u>>>0,B(d))}finally{U[q++]=void 0}}computedCollision(e,t){return z(t,ff),J.rawkinematiccharactercontroller_computedCollision(this.__wbg_ptr,e,t.__wbg_ptr)!==0}computedGrounded(){return J.rawkinematiccharactercontroller_computedGrounded(this.__wbg_ptr)!==0}computedMovement(e){try{J.rawkinematiccharactercontroller_computedMovement(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}disableAutostep(){J.rawkinematiccharactercontroller_disableAutostep(this.__wbg_ptr)}disableSnapToGround(){J.rawkinematiccharactercontroller_disableSnapToGround(this.__wbg_ptr)}enableAutostep(e,t,n){J.rawkinematiccharactercontroller_enableAutostep(this.__wbg_ptr,e,t,n)}enableSnapToGround(e){J.rawkinematiccharactercontroller_enableSnapToGround(this.__wbg_ptr,e)}maxSlopeClimbAngle(){return J.rawkinematiccharactercontroller_maxSlopeClimbAngle(this.__wbg_ptr)}minSlopeSlideAngle(){return J.rawkinematiccharactercontroller_minSlopeSlideAngle(this.__wbg_ptr)}constructor(e){let t=J.rawkinematiccharactercontroller_new(e);return this.__wbg_ptr=t,uh.register(this,this.__wbg_ptr,this),this}normalNudgeFactor(){return J.rawkinematiccharactercontroller_normalNudgeFactor(this.__wbg_ptr)}numComputedCollisions(){return J.rawkinematiccharactercontroller_numComputedCollisions(this.__wbg_ptr)>>>0}offset(){return J.rawkinematiccharactercontroller_offset(this.__wbg_ptr)}setMaxSlopeClimbAngle(e){J.rawkinematiccharactercontroller_setMaxSlopeClimbAngle(this.__wbg_ptr,e)}setMinSlopeSlideAngle(e){J.rawkinematiccharactercontroller_setMinSlopeSlideAngle(this.__wbg_ptr,e)}setNormalNudgeFactor(e){J.rawkinematiccharactercontroller_setNormalNudgeFactor(this.__wbg_ptr,e)}setOffset(e){J.rawkinematiccharactercontroller_setOffset(this.__wbg_ptr,e)}setSlideEnabled(e){J.rawkinematiccharactercontroller_setSlideEnabled(this.__wbg_ptr,e)}setUp(e){z(e,L),J.rawkinematiccharactercontroller_setUp(this.__wbg_ptr,e.__wbg_ptr)}slideEnabled(){return J.rawkinematiccharactercontroller_slideEnabled(this.__wbg_ptr)!==0}snapToGroundDistance(){let e=J.rawkinematiccharactercontroller_snapToGroundDistance(this.__wbg_ptr);return e===2**53-1?void 0:e}snapToGroundEnabled(){return J.rawkinematiccharactercontroller_snapToGroundEnabled(this.__wbg_ptr)!==0}up(){let e=J.rawkinematiccharactercontroller_up(this.__wbg_ptr);return L.__wrap(e)}};Symbol.dispose&&(up.prototype[Symbol.dispose]=up.prototype.free),Object.freeze({AccelerationBased:0,0:`AccelerationBased`,ForceBased:1,1:`ForceBased`});var dp=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,dh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,dh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawmultibodyjointset_free(e,0)}contains(e){return J.rawmultibodyjointset_contains(this.__wbg_ptr,e)!==0}createJoint(e,t,n,r){return z(e,ip),J.rawmultibodyjointset_createJoint(this.__wbg_ptr,e.__wbg_ptr,t,n,r)}forEachJointAttachedToRigidBody(e,t){try{J.rawmultibodyjointset_forEachJointAttachedToRigidBody(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}forEachJointHandle(e){try{J.rawmultibodyjointset_forEachJointHandle(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}jointAnchor1(e){let t=J.rawmultibodyjointset_jointAnchor1(this.__wbg_ptr,e);return L.__wrap(t)}jointAnchor2(e){let t=J.rawmultibodyjointset_jointAnchor2(this.__wbg_ptr,e);return L.__wrap(t)}jointContactsEnabled(e){return J.rawmultibodyjointset_jointContactsEnabled(this.__wbg_ptr,e)!==0}jointFrameX1(e){let t=J.rawmultibodyjointset_jointFrameX1(this.__wbg_ptr,e);return P.__wrap(t)}jointFrameX2(e){let t=J.rawmultibodyjointset_jointFrameX2(this.__wbg_ptr,e);return P.__wrap(t)}jointLimitsEnabled(e,t){return J.rawmultibodyjointset_jointLimitsEnabled(this.__wbg_ptr,e,t)!==0}jointLimitsMax(e,t){return J.rawmultibodyjointset_jointLimitsMax(this.__wbg_ptr,e,t)}jointLimitsMin(e,t){return J.rawmultibodyjointset_jointLimitsMin(this.__wbg_ptr,e,t)}jointSetContactsEnabled(e,t){J.rawmultibodyjointset_jointSetContactsEnabled(this.__wbg_ptr,e,t)}jointType(e){return J.rawmultibodyjointset_jointType(this.__wbg_ptr,e)}constructor(){let e=J.rawmultibodyjointset_new();return this.__wbg_ptr=e,dh.register(this,this.__wbg_ptr,this),this}remove(e,t){J.rawmultibodyjointset_remove(this.__wbg_ptr,e,t)}};Symbol.dispose&&(dp.prototype[Symbol.dispose]=dp.prototype.free);var fp=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,fh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,fh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawnarrowphase_free(e,0)}contact_pair(e,t){let n=J.rawnarrowphase_contact_pair(this.__wbg_ptr,e,t);return n===0?void 0:gf.__wrap(n)}contact_pairs_with(e,t){J.rawnarrowphase_contact_pairs_with(this.__wbg_ptr,e,R(t))}intersection_pair(e,t){return J.rawnarrowphase_intersection_pair(this.__wbg_ptr,e,t)!==0}intersection_pairs_with(e,t){J.rawnarrowphase_intersection_pairs_with(this.__wbg_ptr,e,R(t))}constructor(){let e=J.rawnarrowphase_new();return this.__wbg_ptr=e,fh.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(fp.prototype[Symbol.dispose]=fp.prototype.free);var pp=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ph.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawphysicspipeline_free(e,0)}is_profiler_enabled(){return J.rawphysicspipeline_is_profiler_enabled(this.__wbg_ptr)!==0}constructor(){let e=J.rawphysicspipeline_new();return this.__wbg_ptr=e,ph.register(this,this.__wbg_ptr,this),this}set_profiler_enabled(e){J.rawphysicspipeline_set_profiler_enabled(this.__wbg_ptr,e)}stepWithEvents(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){z(e,L),z(t,op),z(n,sp),z(r,uf),z(i,fp),z(a,N),z(o,M),z(s,sm),z(c,ap),z(l,dp),z(u,df),z(d,rp),J.rawphysicspipeline_stepWithEvents(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr,s.__wbg_ptr,c.__wbg_ptr,l.__wbg_ptr,u.__wbg_ptr,d.__wbg_ptr,R(f),R(p),R(m))}step(e,t,n,r,i,a,o,s,c,l,u){z(e,L),z(t,op),z(n,sp),z(r,uf),z(i,fp),z(a,N),z(o,M),z(s,sm),z(c,ap),z(l,dp),z(u,df),J.rawphysicspipeline_step(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr,s.__wbg_ptr,c.__wbg_ptr,l.__wbg_ptr,u.__wbg_ptr)}timing_broad_phase(){return J.rawphysicspipeline_timing_broad_phase(this.__wbg_ptr)}timing_ccd(){return J.rawphysicspipeline_timing_ccd(this.__wbg_ptr)}timing_ccd_broad_phase(){return J.rawphysicspipeline_timing_ccd_broad_phase(this.__wbg_ptr)}timing_ccd_narrow_phase(){return J.rawphysicspipeline_timing_ccd_narrow_phase(this.__wbg_ptr)}timing_ccd_solver(){return J.rawphysicspipeline_timing_ccd_solver(this.__wbg_ptr)}timing_ccd_toi_computation(){return J.rawphysicspipeline_timing_ccd_toi_computation(this.__wbg_ptr)}timing_collision_detection(){return J.rawphysicspipeline_timing_collision_detection(this.__wbg_ptr)}timing_island_construction(){return J.rawphysicspipeline_timing_island_construction(this.__wbg_ptr)}timing_narrow_phase(){return J.rawphysicspipeline_timing_narrow_phase(this.__wbg_ptr)}timing_solver(){return J.rawphysicspipeline_timing_solver(this.__wbg_ptr)}timing_step(){return J.rawphysicspipeline_timing_step(this.__wbg_ptr)}timing_user_changes(){return J.rawphysicspipeline_timing_user_changes(this.__wbg_ptr)}timing_velocity_assembly(){return J.rawphysicspipeline_timing_velocity_assembly(this.__wbg_ptr)}timing_velocity_resolution(){return J.rawphysicspipeline_timing_velocity_resolution(this.__wbg_ptr)}timing_velocity_update(){return J.rawphysicspipeline_timing_velocity_update(this.__wbg_ptr)}timing_velocity_writeback(){return J.rawphysicspipeline_timing_velocity_writeback(this.__wbg_ptr)}};Symbol.dispose&&(pp.prototype[Symbol.dispose]=pp.prototype.free);var mp=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,mh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawpidcontroller_free(e,0)}angular_correction(e,t,n,r,i,a){try{z(t,N),z(r,P),z(i,L),J.rawpidcontroller_angular_correction(this.__wbg_ptr,e,t.__wbg_ptr,n,r.__wbg_ptr,i.__wbg_ptr,B(a))}finally{U[q++]=void 0}}apply_angular_correction(e,t,n,r,i){z(t,N),z(r,P),z(i,L),J.rawpidcontroller_apply_angular_correction(this.__wbg_ptr,e,t.__wbg_ptr,n,r.__wbg_ptr,i.__wbg_ptr)}apply_linear_correction(e,t,n,r,i){z(t,N),z(r,L),z(i,L),J.rawpidcontroller_apply_linear_correction(this.__wbg_ptr,e,t.__wbg_ptr,n,r.__wbg_ptr,i.__wbg_ptr)}linear_correction(e,t,n,r,i,a){try{z(t,N),z(r,L),z(i,L),J.rawpidcontroller_linear_correction(this.__wbg_ptr,e,t.__wbg_ptr,n,r.__wbg_ptr,i.__wbg_ptr,B(a))}finally{U[q++]=void 0}}constructor(e,t,n,r){let i=J.rawpidcontroller_new(e,t,n,r);return this.__wbg_ptr=i,mh.register(this,this.__wbg_ptr,this),this}reset_integrals(){J.rawpidcontroller_reset_integrals(this.__wbg_ptr)}set_axes_mask(e){J.rawpidcontroller_set_axes_mask(this.__wbg_ptr,e)}set_kd(e,t){J.rawpidcontroller_set_kd(this.__wbg_ptr,e,t)}set_ki(e,t){J.rawpidcontroller_set_ki(this.__wbg_ptr,e,t)}set_kp(e,t){J.rawpidcontroller_set_kp(this.__wbg_ptr,e,t)}};Symbol.dispose&&(mp.prototype[Symbol.dispose]=mp.prototype.free);var hp=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,hh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,hh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawpointcolliderprojection_free(e,0)}colliderHandle(){return J.rawpointcolliderprojection_colliderHandle(this.__wbg_ptr)}featureId(){let e=J.rawpointcolliderprojection_featureId(this.__wbg_ptr);return e===2**53-1?void 0:e}featureType(){return J.rawpointcolliderprojection_featureType(this.__wbg_ptr)}isInside(){return J.rawpointcolliderprojection_isInside(this.__wbg_ptr)!==0}point(e){try{J.rawpointcolliderprojection_point(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}};Symbol.dispose&&(hp.prototype[Symbol.dispose]=hp.prototype.free);var gp=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,gh.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,gh.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawpointprojection_free(e,0)}isInside(){return J.rawpointprojection_isInside(this.__wbg_ptr)!==0}point(e){try{J.rawpointprojection_point(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}};Symbol.dispose&&(gp.prototype[Symbol.dispose]=gp.prototype.free);var _p=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,_h.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,_h.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawraycolliderhit_free(e,0)}colliderHandle(){return J.rawraycolliderhit_colliderHandle(this.__wbg_ptr)}timeOfImpact(){return J.rawraycolliderhit_timeOfImpact(this.__wbg_ptr)}};Symbol.dispose&&(_p.prototype[Symbol.dispose]=_p.prototype.free);var em=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,eg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,eg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawraycolliderintersection_free(e,0)}colliderHandle(){return J.rawraycolliderintersection_colliderHandle(this.__wbg_ptr)}featureId(){let e=J.rawraycolliderintersection_featureId(this.__wbg_ptr);return e===2**53-1?void 0:e}featureType(){return J.rawraycolliderintersection_featureType(this.__wbg_ptr)}normal(e){try{J.rawraycolliderintersection_normal(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}time_of_impact(){return J.rawraycolliderintersection_time_of_impact(this.__wbg_ptr)}};Symbol.dispose&&(em.prototype[Symbol.dispose]=em.prototype.free);var tm=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,tg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,tg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawrayintersection_free(e,0)}featureId(){let e=J.rawrayintersection_featureId(this.__wbg_ptr);return e===2**53-1?void 0:e}featureType(){return J.rawrayintersection_featureType(this.__wbg_ptr)}normal(e){try{J.rawrayintersection_normal(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}time_of_impact(){return J.rawrayintersection_time_of_impact(this.__wbg_ptr)}};Symbol.dispose&&(tm.prototype[Symbol.dispose]=tm.prototype.free);var N=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,ng.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ng.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawrigidbodyset_free(e,0)}contains(e){return J.rawrigidbodyset_contains(this.__wbg_ptr,e)!==0}createRigidBody(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E){return z(t,L),z(n,P),z(o,L),z(s,L),z(c,L),z(l,L),z(u,P),J.rawrigidbodyset_createRigidBody(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r,i,a,o.__wbg_ptr,s.__wbg_ptr,c.__wbg_ptr,l.__wbg_ptr,u.__wbg_ptr,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E)}forEachRigidBodyHandle(e){try{J.rawrigidbodyset_forEachRigidBodyHandle(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}len(){return J.rawrigidbodyset_len(this.__wbg_ptr)>>>0}constructor(){let e=J.rawrigidbodyset_new();return this.__wbg_ptr=e,ng.register(this,this.__wbg_ptr,this),this}propagateModifiedBodyPositionsToColliders(e){z(e,M),J.rawrigidbodyset_propagateModifiedBodyPositionsToColliders(this.__wbg_ptr,e.__wbg_ptr)}rbAddForceAtPoint(e,t,n,r){z(t,L),z(n,L),J.rawrigidbodyset_rbAddForceAtPoint(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r)}rbAddForce(e,t,n){z(t,L),J.rawrigidbodyset_rbAddForce(this.__wbg_ptr,e,t.__wbg_ptr,n)}rbAddTorque(e,t,n){z(t,L),J.rawrigidbodyset_rbAddTorque(this.__wbg_ptr,e,t.__wbg_ptr,n)}rbAdditionalPgsIterations(e){return J.rawrigidbodyset_rbAdditionalPgsIterations(this.__wbg_ptr,e)>>>0}rbAdditionalSolverIterations(e){return J.rawrigidbodyset_rbAdditionalSolverIterations(this.__wbg_ptr,e)>>>0}rbAngularDamping(e){return J.rawrigidbodyset_rbAngularDamping(this.__wbg_ptr,e)}rbAngvel(e,t){try{J.rawrigidbodyset_rbAngvel(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbApplyImpulseAtPoint(e,t,n,r){z(t,L),z(n,L),J.rawrigidbodyset_rbApplyImpulseAtPoint(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r)}rbApplyImpulse(e,t,n){z(t,L),J.rawrigidbodyset_rbApplyImpulse(this.__wbg_ptr,e,t.__wbg_ptr,n)}rbApplyTorqueImpulse(e,t,n){z(t,L),J.rawrigidbodyset_rbApplyTorqueImpulse(this.__wbg_ptr,e,t.__wbg_ptr,n)}rbBodyType(e){return J.rawrigidbodyset_rbBodyType(this.__wbg_ptr,e)}rbCollider(e,t){return J.rawrigidbodyset_rbCollider(this.__wbg_ptr,e,t)}rbDominanceGroup(e){return J.rawrigidbodyset_rbDominanceGroup(this.__wbg_ptr,e)}rbEffectiveAngularInertia(e,t){try{J.rawrigidbodyset_rbEffectiveAngularInertia(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbEffectiveInvMass(e,t){try{J.rawrigidbodyset_rbEffectiveInvMass(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbEffectiveWorldInvInertia(e,t){try{J.rawrigidbodyset_rbEffectiveWorldInvInertia(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbEnableCcd(e,t){J.rawrigidbodyset_rbEnableCcd(this.__wbg_ptr,e,t)}rbGravityScale(e){return J.rawrigidbodyset_rbGravityScale(this.__wbg_ptr,e)}rbInvMass(e){return J.rawrigidbodyset_rbInvMass(this.__wbg_ptr,e)}rbInvPrincipalInertia(e,t){try{J.rawrigidbodyset_rbInvPrincipalInertia(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbIsCcdEnabled(e){return J.rawrigidbodyset_rbIsCcdEnabled(this.__wbg_ptr,e)!==0}rbIsDynamic(e){return J.rawrigidbodyset_rbIsDynamic(this.__wbg_ptr,e)!==0}rbIsEnabled(e){return J.rawrigidbodyset_rbIsEnabled(this.__wbg_ptr,e)!==0}rbIsFixed(e){return J.rawrigidbodyset_rbIsFixed(this.__wbg_ptr,e)!==0}rbIsKinematic(e){return J.rawrigidbodyset_rbIsKinematic(this.__wbg_ptr,e)!==0}rbIsMoving(e){return J.rawrigidbodyset_rbIsMoving(this.__wbg_ptr,e)!==0}rbIsSleeping(e){return J.rawrigidbodyset_rbIsSleeping(this.__wbg_ptr,e)!==0}rbIsSoftFrame(e){return J.rawrigidbodyset_rbIsSoftFrame(this.__wbg_ptr,e)!==0}rbLinearDamping(e){return J.rawrigidbodyset_rbLinearDamping(this.__wbg_ptr,e)}rbLinvel(e,t){try{J.rawrigidbodyset_rbLinvel(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbLocalCom(e,t){try{J.rawrigidbodyset_rbLocalCom(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbLockRotations(e,t,n){J.rawrigidbodyset_rbLockRotations(this.__wbg_ptr,e,t,n)}rbLockTranslations(e,t,n){J.rawrigidbodyset_rbLockTranslations(this.__wbg_ptr,e,t,n)}rbMass(e){return J.rawrigidbodyset_rbMass(this.__wbg_ptr,e)}rbNextRotation(e,t){try{J.rawrigidbodyset_rbNextRotation(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbNextTranslation(e,t){try{J.rawrigidbodyset_rbNextTranslation(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbNumColliders(e){return J.rawrigidbodyset_rbNumColliders(this.__wbg_ptr,e)>>>0}rbPrincipalInertiaLocalFrame(e,t){try{J.rawrigidbodyset_rbPrincipalInertiaLocalFrame(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbPrincipalInertia(e,t){try{J.rawrigidbodyset_rbPrincipalInertia(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbRecomputeMassPropertiesFromColliders(e,t){z(t,M),J.rawrigidbodyset_rbRecomputeMassPropertiesFromColliders(this.__wbg_ptr,e,t.__wbg_ptr)}rbResetForces(e,t){J.rawrigidbodyset_rbResetForces(this.__wbg_ptr,e,t)}rbResetTorques(e,t){J.rawrigidbodyset_rbResetTorques(this.__wbg_ptr,e,t)}rbRotation(e,t){try{J.rawrigidbodyset_rbRotation(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbSetAdditionalMassProperties(e,t,n,r,i,a){z(n,L),z(r,L),z(i,P),J.rawrigidbodyset_rbSetAdditionalMassProperties(this.__wbg_ptr,e,t,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a)}rbSetAdditionalMass(e,t,n){J.rawrigidbodyset_rbSetAdditionalMass(this.__wbg_ptr,e,t,n)}rbSetAdditionalPgsIterations(e,t){J.rawrigidbodyset_rbSetAdditionalPgsIterations(this.__wbg_ptr,e,t)}rbSetAdditionalSolverIterations(e,t){J.rawrigidbodyset_rbSetAdditionalSolverIterations(this.__wbg_ptr,e,t)}rbSetAngularDamping(e,t){J.rawrigidbodyset_rbSetAngularDamping(this.__wbg_ptr,e,t)}rbSetAngvel(e,t,n){z(t,L),J.rawrigidbodyset_rbSetAngvel(this.__wbg_ptr,e,t.__wbg_ptr,n)}rbSetBodyType(e,t,n){J.rawrigidbodyset_rbSetBodyType(this.__wbg_ptr,e,t,n)}rbSetDominanceGroup(e,t){J.rawrigidbodyset_rbSetDominanceGroup(this.__wbg_ptr,e,t)}rbSetEnabledRotations(e,t,n,r,i){J.rawrigidbodyset_rbSetEnabledRotations(this.__wbg_ptr,e,t,n,r,i)}rbSetEnabledTranslations(e,t,n,r,i){J.rawrigidbodyset_rbSetEnabledTranslations(this.__wbg_ptr,e,t,n,r,i)}rbSetEnabled(e,t){J.rawrigidbodyset_rbSetEnabled(this.__wbg_ptr,e,t)}rbSetGravityScale(e,t,n){J.rawrigidbodyset_rbSetGravityScale(this.__wbg_ptr,e,t,n)}rbSetLinearDamping(e,t){J.rawrigidbodyset_rbSetLinearDamping(this.__wbg_ptr,e,t)}rbSetLinvel(e,t,n){z(t,L),J.rawrigidbodyset_rbSetLinvel(this.__wbg_ptr,e,t.__wbg_ptr,n)}rbSetNextKinematicRotation(e,t,n,r,i){J.rawrigidbodyset_rbSetNextKinematicRotation(this.__wbg_ptr,e,t,n,r,i)}rbSetNextKinematicTranslation(e,t,n,r){J.rawrigidbodyset_rbSetNextKinematicTranslation(this.__wbg_ptr,e,t,n,r)}rbSetRotation(e,t,n,r,i,a){J.rawrigidbodyset_rbSetRotation(this.__wbg_ptr,e,t,n,r,i,a)}rbSetSoftCcdPrediction(e,t){J.rawrigidbodyset_rbSetSoftCcdPrediction(this.__wbg_ptr,e,t)}rbSetTranslation(e,t,n,r,i){J.rawrigidbodyset_rbSetTranslation(this.__wbg_ptr,e,t,n,r,i)}rbSetUserData(e,t){J.rawrigidbodyset_rbSetUserData(this.__wbg_ptr,e,t)}rbSleep(e){J.rawrigidbodyset_rbSleep(this.__wbg_ptr,e)}rbSoftBody(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawrigidbodyset_rbSoftBody(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getFloat64(r+8,!0);return t===0?void 0:n}finally{J.__wbindgen_add_to_stack_pointer(16)}}rbSoftCcdPrediction(e){return J.rawrigidbodyset_rbSoftCcdPrediction(this.__wbg_ptr,e)}rbSoftCluster(e){let t=J.rawrigidbodyset_rbSoftCluster(this.__wbg_ptr,e);return t===2**53-1?void 0:t}rbTranslation(e,t){try{J.rawrigidbodyset_rbTranslation(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbUserData(e){return J.rawrigidbodyset_rbUserData(this.__wbg_ptr,e)>>>0}rbUserForce(e,t){try{J.rawrigidbodyset_rbUserForce(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbUserTorque(e,t){try{J.rawrigidbodyset_rbUserTorque(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}rbVelocityAtPoint(e,t,n){try{z(t,L),J.rawrigidbodyset_rbVelocityAtPoint(this.__wbg_ptr,e,t.__wbg_ptr,B(n))}finally{U[q++]=void 0}}rbWakeUp(e){J.rawrigidbodyset_rbWakeUp(this.__wbg_ptr,e)}rbWorldCom(e,t){try{J.rawrigidbodyset_rbWorldCom(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}remove(e,t,n,r,i,a){z(t,sp),z(n,M),z(r,sm),z(i,ap),z(a,dp),J.rawrigidbodyset_remove(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr)}};Symbol.dispose&&(N.prototype[Symbol.dispose]=N.prototype.free),Object.freeze({Dynamic:0,0:`Dynamic`,Fixed:1,1:`Fixed`,KinematicPositionBased:2,2:`KinematicPositionBased`,KinematicVelocityBased:3,3:`KinematicVelocityBased`,SoftFrame:4,4:`SoftFrame`});var P=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,rg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,rg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawrotation_free(e,0)}static identity(){let t=J.rawrotation_identity();return e.__wrap(t)}constructor(e,t,n,r){let i=J.rawrotation_new(e,t,n,r);return this.__wbg_ptr=i,rg.register(this,this.__wbg_ptr,this),this}get w(){return J.rawrotation_w(this.__wbg_ptr)}get x(){return J.rawrotation_x(this.__wbg_ptr)}get y(){return J.rawrotation_y(this.__wbg_ptr)}get z(){return J.rawrotation_z(this.__wbg_ptr)}};Symbol.dispose&&(P.prototype[Symbol.dispose]=P.prototype.free);var nm=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ig.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawserializationpipeline_free(e,0)}deserializeAll(e){let t=J.rawserializationpipeline_deserializeAll(this.__wbg_ptr,R(e));return t===0?void 0:tp.__wrap(t)}constructor(){let e=J.rawserializationpipeline_new();return this.__wbg_ptr=e,ig.register(this,this.__wbg_ptr,this),this}serializeAll(e,t,n,r,i,a,o,s,c,l){return z(e,L),z(t,op),z(n,sp),z(r,uf),z(i,fp),z(a,N),z(o,M),z(s,sm),z(c,ap),z(l,dp),p_(J.rawserializationpipeline_serializeAll(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr,s.__wbg_ptr,c.__wbg_ptr,l.__wbg_ptr))}};Symbol.dispose&&(nm.prototype[Symbol.dispose]=nm.prototype.free);var F=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,ag.register(n,n.__wbg_ptr,n),n}static __unwrap(t){return t instanceof e?t.__destroy_into_raw():0}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ag.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawshape_free(e,0)}static ball(t){let n=J.rawshape_ball(t);return e.__wrap(n)}static capsule(t,n){let r=J.rawshape_capsule(t,n);return e.__wrap(r)}castRayAndGetNormal(e,t,n,r,i,a){z(e,L),z(t,P),z(n,L),z(r,L);let o=J.rawshape_castRayAndGetNormal(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a);return o===0?void 0:tm.__wrap(o)}castRay(e,t,n,r,i,a){return z(e,L),z(t,P),z(n,L),z(r,L),J.rawshape_castRay(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a)}castShape(t,n,r,i,a,o,s,c,l,u){z(t,L),z(n,P),z(r,L),z(i,e),z(a,L),z(o,P),z(s,L);let d=J.rawshape_castShape(this.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr,s.__wbg_ptr,c,l,u);return d===0?void 0:rm.__wrap(d)}compoundFlags(){let e=J.rawshape_compoundFlags(this.__wbg_ptr);return e===2**53-1?void 0:e}compoundLen(){let e=J.rawshape_compoundLen(this.__wbg_ptr);return e===2**53-1?void 0:e}compoundRotation(e){let t=J.rawshape_compoundRotation(this.__wbg_ptr,e);return t===0?void 0:P.__wrap(t)}compoundShape(t){let n=J.rawshape_compoundShape(this.__wbg_ptr,t);return n===0?void 0:e.__wrap(n)}compoundTranslation(e){let t=J.rawshape_compoundTranslation(this.__wbg_ptr,e);return t===0?void 0:L.__wrap(t)}static compound(t,n,r,i){let a=function(e,t){let n=t(4*e.length,4)>>>0,r=V();for(let t=0;t<e.length;t++)r.setUint32(n+4*t,R(e[t]),!0);return Y=e.length,n}(t,J.__wbindgen_export3),o=Y,s=K(n,J.__wbindgen_export3),c=Y,l=K(r,J.__wbindgen_export3),u=Y,d=J.rawshape_compound(a,o,s,c,l,u,i);return e.__wrap(d)}static cone(t,n){let r=J.rawshape_cone(t,n);return e.__wrap(r)}contactShape(t,n,r,i,a,o){z(t,L),z(n,P),z(r,e),z(i,L),z(a,P);let s=J.rawshape_contactShape(this.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o);return s===0?void 0:im.__wrap(s)}containsPoint(e,t,n){return z(e,L),z(t,P),z(n,L),J.rawshape_containsPoint(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr)!==0}static convexDecompositionWithParams(t,n,r,i){let a=K(t,J.__wbindgen_export3),o=Y,s=G(n,J.__wbindgen_export3),c=Y;z(r,um);let l=J.rawshape_convexDecompositionWithParams(a,o,s,c,r.__wbg_ptr,i);return l===0?void 0:e.__wrap(l)}static convexDecomposition(t,n,r){let i=K(t,J.__wbindgen_export3),a=Y,o=G(n,J.__wbindgen_export3),s=Y,c=J.rawshape_convexDecomposition(i,a,o,s,r);return c===0?void 0:e.__wrap(c)}static convexHull(t){let n=K(t,J.__wbindgen_export3),r=Y,i=J.rawshape_convexHull(n,r);return i===0?void 0:e.__wrap(i)}convexMeshData(){let e=J.rawshape_convexMeshData(this.__wbg_ptr);return e===0?void 0:_f.__wrap(e)}static convexMesh(t,n){let r=K(t,J.__wbindgen_export3),i=Y,a=G(n,J.__wbindgen_export3),o=Y,s=J.rawshape_convexMesh(r,i,a,o);return s===0?void 0:e.__wrap(s)}static cuboid(t,n,r){let i=J.rawshape_cuboid(t,n,r);return e.__wrap(i)}static cylinder(t,n){let r=J.rawshape_cylinder(t,n);return e.__wrap(r)}halfExtents(){let e=J.rawshape_halfExtents(this.__wbg_ptr);return e===0?void 0:L.__wrap(e)}halfHeight(){let e=J.rawshape_halfHeight(this.__wbg_ptr);return e===2**53-1?void 0:e}halfspaceNormal(){let e=J.rawshape_halfspaceNormal(this.__wbg_ptr);return e===0?void 0:L.__wrap(e)}static halfspace(t){z(t,L);let n=J.rawshape_halfspace(t.__wbg_ptr);return e.__wrap(n)}heightFieldFlags(){let e=J.rawshape_heightFieldFlags(this.__wbg_ptr);return e===2**53-1?void 0:e}heightfieldHeights(){try{let n=J.__wbindgen_add_to_stack_pointer(-16),r;J.rawshape_heightfieldHeights(n,this.__wbg_ptr);var e=V().getInt32(n+0,!0),t=V().getInt32(n+4,!0);return e!==0&&(r=hg(e,t).slice(),J.__wbindgen_export2(e,4*t,4)),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}heightfieldNCols(){let e=J.rawshape_heightfieldNCols(this.__wbg_ptr);return e===2**53-1?void 0:e}heightfieldNRows(){let e=J.rawshape_heightfieldNRows(this.__wbg_ptr);return e===2**53-1?void 0:e}heightfieldScale(){let e=J.rawshape_heightfieldScale(this.__wbg_ptr);return e===0?void 0:L.__wrap(e)}static heightfield(t,n,r,i,a){let o=K(r,J.__wbindgen_export3),s=Y;z(i,L);let c=J.rawshape_heightfield(t,n,o,s,i.__wbg_ptr,a);return e.__wrap(c)}indices(){try{let n=J.__wbindgen_add_to_stack_pointer(-16),r;J.rawshape_indices(n,this.__wbg_ptr);var e=V().getInt32(n+0,!0),t=V().getInt32(n+4,!0);return e!==0&&(r=_g(e,t).slice(),J.__wbindgen_export2(e,4*t,4)),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}intersectsRay(e,t,n,r,i){return z(e,L),z(t,P),z(n,L),z(r,L),J.rawshape_intersectsRay(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i)!==0}intersectsShape(t,n,r,i,a){return z(t,L),z(n,P),z(r,e),z(i,L),z(a,P),J.rawshape_intersectsShape(this.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr)!==0}polylineFlags(){let e=J.rawshape_polylineFlags(this.__wbg_ptr);return e===2**53-1?void 0:e}static polyline(t,n,r){let i=K(t,J.__wbindgen_export3),a=Y,o=G(n,J.__wbindgen_export3),s=Y,c=J.rawshape_polyline(i,a,o,s,r);return e.__wrap(c)}projectPoint(e,t,n,r){z(e,L),z(t,P),z(n,L);let i=J.rawshape_projectPoint(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr,r);return gp.__wrap(i)}radius(){let e=J.rawshape_radius(this.__wbg_ptr);return e===2**53-1?void 0:e}static roundCone(t,n,r){let i=J.rawshape_roundCone(t,n,r);return e.__wrap(i)}static roundConvexHull(t,n){let r=K(t,J.__wbindgen_export3),i=Y,a=J.rawshape_roundConvexHull(r,i,n);return a===0?void 0:e.__wrap(a)}static roundConvexMesh(t,n,r){let i=K(t,J.__wbindgen_export3),a=Y,o=G(n,J.__wbindgen_export3),s=Y,c=J.rawshape_roundConvexMesh(i,a,o,s,r);return c===0?void 0:e.__wrap(c)}static roundCuboid(t,n,r,i){let a=J.rawshape_roundCuboid(t,n,r,i);return e.__wrap(a)}static roundCylinder(t,n,r){let i=J.rawshape_roundCylinder(t,n,r);return e.__wrap(i)}roundRadius(){let e=J.rawshape_roundRadius(this.__wbg_ptr);return e===2**53-1?void 0:e}static roundTriangle(t,n,r,i){z(t,L),z(n,L),z(r,L);let a=J.rawshape_roundTriangle(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i);return e.__wrap(a)}static segment(t,n){z(t,L),z(n,L);let r=J.rawshape_segment(t.__wbg_ptr,n.__wbg_ptr);return e.__wrap(r)}shapeType(){return J.rawshape_shapeType(this.__wbg_ptr)}triMeshFlags(){let e=J.rawshape_triMeshFlags(this.__wbg_ptr);return e===2**53-1?void 0:e}static triangle(t,n,r){z(t,L),z(n,L),z(r,L);let i=J.rawshape_triangle(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr);return e.__wrap(i)}static trimesh(t,n,r){let i=K(t,J.__wbindgen_export3),a=Y,o=G(n,J.__wbindgen_export3),s=Y,c=J.rawshape_trimesh(i,a,o,s,r);return c===0?void 0:e.__wrap(c)}vertices(){try{let n=J.__wbindgen_add_to_stack_pointer(-16),r;J.rawshape_vertices(n,this.__wbg_ptr);var e=V().getInt32(n+0,!0),t=V().getInt32(n+4,!0);return e!==0&&(r=hg(e,t).slice(),J.__wbindgen_export2(e,4*t,4)),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}voxelData(){try{let n=J.__wbindgen_add_to_stack_pointer(-16),r;J.rawshape_voxelData(n,this.__wbg_ptr);var e=V().getInt32(n+0,!0),t=V().getInt32(n+4,!0);return e!==0&&(r=gg(e,t).slice(),J.__wbindgen_export2(e,4*t,4)),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}voxelSize(){let e=J.rawshape_voxelSize(this.__wbg_ptr);return e===0?void 0:L.__wrap(e)}static voxelsFromPoints(t,n){z(t,L);let r=K(n,J.__wbindgen_export3),i=Y,a=J.rawshape_voxelsFromPoints(t.__wbg_ptr,r,i);return e.__wrap(a)}static voxels(t,n){z(t,L);let r=G(n,J.__wbindgen_export3),i=Y,a=J.rawshape_voxels(t.__wbg_ptr,r,i);return e.__wrap(a)}};Symbol.dispose&&(F.prototype[Symbol.dispose]=F.prototype.free);var rm=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,og.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,og.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawshapecasthit_free(e,0)}getComponents(e){try{J.rawshapecasthit_getComponents(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}};Symbol.dispose&&(rm.prototype[Symbol.dispose]=rm.prototype.free);var im=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,sg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,sg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawshapecontact_free(e,0)}getComponents(e){try{J.rawshapecontact_getComponents(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}};Symbol.dispose&&(im.prototype[Symbol.dispose]=im.prototype.free);var I=Object.freeze({Ball:0,0:`Ball`,Cuboid:1,1:`Cuboid`,Capsule:2,2:`Capsule`,Segment:3,3:`Segment`,Polyline:4,4:`Polyline`,Triangle:5,5:`Triangle`,TriMesh:6,6:`TriMesh`,HeightField:7,7:`HeightField`,Compound:8,8:`Compound`,ConvexPolyhedron:9,9:`ConvexPolyhedron`,Cylinder:10,10:`Cylinder`,Cone:11,11:`Cone`,RoundCuboid:12,12:`RoundCuboid`,RoundTriangle:13,13:`RoundTriangle`,RoundCylinder:14,14:`RoundCylinder`,RoundCone:15,15:`RoundCone`,RoundConvexPolyhedron:16,16:`RoundConvexPolyhedron`,HalfSpace:17,17:`HalfSpace`,Voxels:18,18:`Voxels`}),am=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,cg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,cg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawsoftbodybuilder_free(e,0)}addEdges(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_addEdges(this.__wbg_ptr,t,n)}append(t){z(t,e),J.rawsoftbodybuilder_append(this.__wbg_ptr,t.__wbg_ptr)}cellEdges(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodybuilder_cellEdges(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}static clothAnisotropic(t,n,r,i,a,o,s,c,l,u,d){z(t,L),z(n,L),z(r,L);let f=J.rawsoftbodybuilder_clothAnisotropic(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a,o,s,c,l,u,d);return e.__wrap(f)}static clothTube(t,n,r,i,a,o){z(t,L),z(n,L);let s=J.rawsoftbodybuilder_clothTube(t.__wbg_ptr,n.__wbg_ptr,r,i,a,o);return e.__wrap(s)}static cloth(t,n,r,i,a){z(t,L),z(n,L),z(r,L);let o=J.rawsoftbodybuilder_cloth(t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i,a);return e.__wrap(o)}static cuboid(t,n,r,i,a){z(t,L),z(n,L);let o=J.rawsoftbodybuilder_cuboid(t.__wbg_ptr,n.__wbg_ptr,r,i,a);return e.__wrap(o)}material(){let e=J.rawsoftbodybuilder_material(this.__wbg_ptr);return om.__wrap(e)}constructor(e){let t=K(e,J.__wbindgen_export3),n=Y,r=J.rawsoftbodybuilder_new(t,n);return this.__wbg_ptr=r,cg.register(this,this.__wbg_ptr,this),this}numParticles(){return J.rawsoftbodybuilder_numParticles(this.__wbg_ptr)>>>0}particlePositions(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodybuilder_particlePositions(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=hg(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}static rope(t,n,r){z(t,L),z(n,L);let i=J.rawsoftbodybuilder_rope(t.__wbg_ptr,n.__wbg_ptr,r);return e.__wrap(i)}setAdditionalPgsIterations(e){J.rawsoftbodybuilder_setAdditionalPgsIterations(this.__wbg_ptr,e)}setAdditionalSolverIterations(e){J.rawsoftbodybuilder_setAdditionalSolverIterations(this.__wbg_ptr,e)}setBendEdges(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setBendEdges(this.__wbg_ptr,t,n)}setCanSleep(e){J.rawsoftbodybuilder_setCanSleep(this.__wbg_ptr,e)}setCellModel(e){J.rawsoftbodybuilder_setCellModel(this.__wbg_ptr,e)}setCells(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setCells(this.__wbg_ptr,t,n)}setDihedrals(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setDihedrals(this.__wbg_ptr,t,n)}setDominanceGroup(e){J.rawsoftbodybuilder_setDominanceGroup(this.__wbg_ptr,e)}setEdgeSoftness(e,t,n){let r=G(e,J.__wbindgen_export3),i=Y,a=K(t,J.__wbindgen_export3),o=Y,s=K(n,J.__wbindgen_export3),c=Y;J.rawsoftbodybuilder_setEdgeSoftness(this.__wbg_ptr,r,i,a,o,s,c)}setEdgeTearResistance(e,t){let n=G(e,J.__wbindgen_export3),r=Y,i=K(t,J.__wbindgen_export3),a=Y;J.rawsoftbodybuilder_setEdgeTearResistance(this.__wbg_ptr,n,r,i,a)}setEdges(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setEdges(this.__wbg_ptr,t,n)}setGravityScale(e){J.rawsoftbodybuilder_setGravityScale(this.__wbg_ptr,e)}setLinearDamping(e){J.rawsoftbodybuilder_setLinearDamping(this.__wbg_ptr,e)}setMass(e){J.rawsoftbodybuilder_setMass(this.__wbg_ptr,e)}setMasses(e){let t=K(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setMasses(this.__wbg_ptr,t,n)}setMaterial(e){z(e,om),J.rawsoftbodybuilder_setMaterial(this.__wbg_ptr,e.__wbg_ptr)}setNoSurfaceCollider(){J.rawsoftbodybuilder_setNoSurfaceCollider(this.__wbg_ptr)}setOriented(e){J.rawsoftbodybuilder_setOriented(this.__wbg_ptr,e)}setParticleMass(e){J.rawsoftbodybuilder_setParticleMass(this.__wbg_ptr,e)}setParticleRadius(e){J.rawsoftbodybuilder_setParticleRadius(this.__wbg_ptr,e)}setPinnedParticles(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setPinnedParticles(this.__wbg_ptr,t,n)}setPositions(e){let t=K(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setPositions(this.__wbg_ptr,t,n)}setSelfContacts(e){J.rawsoftbodybuilder_setSelfContacts(this.__wbg_ptr,e)}setShapeMatching(e){J.rawsoftbodybuilder_setShapeMatching(this.__wbg_ptr,e)}setSkinCollision(e){J.rawsoftbodybuilder_setSkinCollision(this.__wbg_ptr,e)}setSkin(e,t){let n=K(e,J.__wbindgen_export3),r=Y,i=G(t,J.__wbindgen_export3),a=Y;J.rawsoftbodybuilder_setSkin(this.__wbg_ptr,n,r,i,a)}setSoftness(e,t){J.rawsoftbodybuilder_setSoftness(this.__wbg_ptr,e,t)}setSolver(e){J.rawsoftbodybuilder_setSolver(this.__wbg_ptr,e)}setSurfaceCollider(e,t,n,r,i,a,o,s,c,l,u,d){J.rawsoftbodybuilder_setSurfaceCollider(this.__wbg_ptr,e,t,n,r,i,a,o,s,c,l,u,d)}setSurface(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setSurface(this.__wbg_ptr,t,n)}setTensionOnly(){J.rawsoftbodybuilder_setTensionOnly(this.__wbg_ptr)}setVolumeFactor(e){J.rawsoftbodybuilder_setVolumeFactor(this.__wbg_ptr,e)}setVolumePreservation(e){J.rawsoftbodybuilder_setVolumePreservation(this.__wbg_ptr,e)}setWire(e){let t=G(e,J.__wbindgen_export3),n=Y;J.rawsoftbodybuilder_setWire(this.__wbg_ptr,t,n)}static sphere(t,n,r){z(t,L);let i=J.rawsoftbodybuilder_sphere(t.__wbg_ptr,n,r);return e.__wrap(i)}surfaceDihedrals(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodybuilder_surfaceDihedrals(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}surfaceEdges(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodybuilder_surfaceEdges(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}translated(e){z(e,L),J.rawsoftbodybuilder_translated(this.__wbg_ptr,e.__wbg_ptr)}static trimesh(t,n){let r=K(t,J.__wbindgen_export3),i=Y,a=G(n,J.__wbindgen_export3),o=Y,s=J.rawsoftbodybuilder_trimesh(r,i,a,o);return s===0?void 0:e.__wrap(s)}static volumetric(t,n,r,i){let a=K(t,J.__wbindgen_export3),o=Y,s=G(n,J.__wbindgen_export3),c=Y,l=J.rawsoftbodybuilder_volumetric(a,o,s,c,r,i);return l===0?void 0:e.__wrap(l)}};Symbol.dispose&&(am.prototype[Symbol.dispose]=am.prototype.free),Object.freeze({Volume:0,0:`Volume`,Corotational:1,1:`Corotational`,NeoHookean:2,2:`NeoHookean`});var om=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,lg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,lg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawsoftbodymaterial_free(e,0)}get bendDampingRatio(){return J.rawsoftbodymaterial_bendDampingRatio(this.__wbg_ptr)}get bendFrequency(){return J.rawsoftbodymaterial_bendFrequency(this.__wbg_ptr)}get deformationDamping(){return J.rawsoftbodymaterial_deformationDamping(this.__wbg_ptr)}get edgeDampingRatio(){return J.rawsoftbodymaterial_edgeDampingRatio(this.__wbg_ptr)}get edgeFrequency(){return J.rawsoftbodymaterial_edgeFrequency(this.__wbg_ptr)}get edgePlasticCreep(){return J.rawsoftbodymaterial_edgePlasticCreep(this.__wbg_ptr)}get edgePlasticFlow(){return J.rawsoftbodymaterial_edgePlasticFlow(this.__wbg_ptr)}get edgePlasticMax(){return J.rawsoftbodymaterial_edgePlasticMax(this.__wbg_ptr)}get edgePlasticYield(){return J.rawsoftbodymaterial_edgePlasticYield(this.__wbg_ptr)}get elasticDampingRatio(){return J.rawsoftbodymaterial_elasticDampingRatio(this.__wbg_ptr)}get interiorStrength(){return J.rawsoftbodymaterial_interiorStrength(this.__wbg_ptr)}get maxTearsPerStep(){return J.rawsoftbodymaterial_maxTearsPerStep(this.__wbg_ptr)>>>0}get minPiece(){let e=J.rawsoftbodymaterial_minPiece(this.__wbg_ptr);return e===2**53-1?void 0:e}constructor(){let e=J.rawsoftbodymaterial_new();return this.__wbg_ptr=e,lg.register(this,this.__wbg_ptr,this),this}get plasticCreep(){return J.rawsoftbodymaterial_plasticCreep(this.__wbg_ptr)}get plasticMax(){return J.rawsoftbodymaterial_plasticMax(this.__wbg_ptr)}get plasticYield(){return J.rawsoftbodymaterial_plasticYield(this.__wbg_ptr)}get poissonRatio(){return J.rawsoftbodymaterial_poissonRatio(this.__wbg_ptr)}set bendDampingRatio(e){J.rawsoftbodymaterial_set_bendDampingRatio(this.__wbg_ptr,e)}set bendFrequency(e){J.rawsoftbodymaterial_set_bendFrequency(this.__wbg_ptr,e)}set deformationDamping(e){J.rawsoftbodymaterial_set_deformationDamping(this.__wbg_ptr,e)}set edgeDampingRatio(e){J.rawsoftbodymaterial_set_edgeDampingRatio(this.__wbg_ptr,e)}set edgeFrequency(e){J.rawsoftbodymaterial_set_edgeFrequency(this.__wbg_ptr,e)}set edgePlasticCreep(e){J.rawsoftbodymaterial_set_edgePlasticCreep(this.__wbg_ptr,e)}set edgePlasticFlow(e){J.rawsoftbodymaterial_set_edgePlasticFlow(this.__wbg_ptr,e)}set edgePlasticMax(e){J.rawsoftbodymaterial_set_edgePlasticMax(this.__wbg_ptr,e)}set edgePlasticYield(e){J.rawsoftbodymaterial_set_edgePlasticYield(this.__wbg_ptr,e)}set elasticDampingRatio(e){J.rawsoftbodymaterial_set_elasticDampingRatio(this.__wbg_ptr,e)}set interiorStrength(e){J.rawsoftbodymaterial_set_interiorStrength(this.__wbg_ptr,e)}set maxTearsPerStep(e){J.rawsoftbodymaterial_set_maxTearsPerStep(this.__wbg_ptr,e)}set minPiece(e){J.rawsoftbodymaterial_set_minPiece(this.__wbg_ptr,W(e)?2**53-1:e>>>0)}set plasticCreep(e){J.rawsoftbodymaterial_set_plasticCreep(this.__wbg_ptr,e)}set plasticMax(e){J.rawsoftbodymaterial_set_plasticMax(this.__wbg_ptr,e)}set plasticYield(e){J.rawsoftbodymaterial_set_plasticYield(this.__wbg_ptr,e)}set poissonRatio(e){J.rawsoftbodymaterial_set_poissonRatio(this.__wbg_ptr,e)}set shapeMatchingDampingRatio(e){J.rawsoftbodymaterial_set_shapeMatchingDampingRatio(this.__wbg_ptr,e)}set shapeMatchingFrequency(e){J.rawsoftbodymaterial_set_shapeMatchingFrequency(this.__wbg_ptr,e)}set tearForce(e){J.rawsoftbodymaterial_set_tearForce(this.__wbg_ptr,W(e)?2**53-1:Math.fround(e))}set tearSmoothing(e){J.rawsoftbodymaterial_set_tearSmoothing(this.__wbg_ptr,e)}set tearStrain(e){J.rawsoftbodymaterial_set_tearStrain(this.__wbg_ptr,W(e)?2**53-1:Math.fround(e))}set volumeDampingRatio(e){J.rawsoftbodymaterial_set_volumeDampingRatio(this.__wbg_ptr,e)}set volumeFrequency(e){J.rawsoftbodymaterial_set_volumeFrequency(this.__wbg_ptr,e)}set youngModulus(e){J.rawsoftbodymaterial_set_youngModulus(this.__wbg_ptr,e)}get shapeMatchingDampingRatio(){return J.rawsoftbodymaterial_shapeMatchingDampingRatio(this.__wbg_ptr)}get shapeMatchingFrequency(){return J.rawsoftbodymaterial_shapeMatchingFrequency(this.__wbg_ptr)}get tearForce(){let e=J.rawsoftbodymaterial_tearForce(this.__wbg_ptr);return e===2**53-1?void 0:e}get tearSmoothing(){return J.rawsoftbodymaterial_tearSmoothing(this.__wbg_ptr)}get tearStrain(){let e=J.rawsoftbodymaterial_tearStrain(this.__wbg_ptr);return e===2**53-1?void 0:e}tears(){return J.rawsoftbodymaterial_tears(this.__wbg_ptr)!==0}static uniform(t,n){let r=J.rawsoftbodymaterial_uniform(t,n);return e.__wrap(r)}get volumeDampingRatio(){return J.rawsoftbodymaterial_volumeDampingRatio(this.__wbg_ptr)}get volumeFrequency(){return J.rawsoftbodymaterial_volumeFrequency(this.__wbg_ptr)}get youngModulus(){return J.rawsoftbodymaterial_youngModulus(this.__wbg_ptr)}};Symbol.dispose&&(om.prototype[Symbol.dispose]=om.prototype.free);var sm=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,ug.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,ug.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawsoftbodyset_free(e,0)}addCluster(e,t,n,r){let i=G(t,J.__wbindgen_export3),a=Y;z(n,N),z(r,M);let o=J.rawsoftbodyset_addCluster(this.__wbg_ptr,e,i,a,n.__wbg_ptr,r.__wbg_ptr);return o===2**53-1?void 0:o}contains(e){return J.rawsoftbodyset_contains(this.__wbg_ptr,e)!==0}cut(e,t,n,r,i,a,o){let s=K(t,J.__wbindgen_export3),c=Y;z(n,sp),z(r,N),z(i,M),z(a,ap),z(o,dp);let l=J.rawsoftbodyset_cut(this.__wbg_ptr,e,s,c,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr);return l===0?void 0:cm.__wrap(l)}forEachSoftBodyHandle(e){try{J.rawsoftbodyset_forEachSoftBodyHandle(this.__wbg_ptr,B(e))}finally{U[q++]=void 0}}insert(e,t,n){return z(e,am),z(t,N),z(n,M),J.rawsoftbodyset_insert(this.__wbg_ptr,e.__wbg_ptr,t.__wbg_ptr,n.__wbg_ptr)}len(){return J.rawsoftbodyset_len(this.__wbg_ptr)>>>0}constructor(){let e=J.rawsoftbodyset_new();return this.__wbg_ptr=e,ug.register(this,this.__wbg_ptr,this),this}removeCluster(e,t,n,r,i,a,o){return z(n,sp),z(r,N),z(i,M),z(a,ap),z(o,dp),J.rawsoftbodyset_removeCluster(this.__wbg_ptr,e,t,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr)!==0}remove(e,t,n,r,i,a){z(t,sp),z(n,N),z(r,M),z(i,ap),z(a,dp),J.rawsoftbodyset_remove(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr)}sbAddForce(e,t,n){z(t,L),J.rawsoftbodyset_sbAddForce(this.__wbg_ptr,e,t.__wbg_ptr,n)}sbAddParticleForce(e,t,n,r){z(n,L),J.rawsoftbodyset_sbAddParticleForce(this.__wbg_ptr,e,t,n.__wbg_ptr,r)}sbApplyImpulseAtPoint(e,t,n,r,i){z(t,L),z(n,L),J.rawsoftbodyset_sbApplyImpulseAtPoint(this.__wbg_ptr,e,t.__wbg_ptr,n.__wbg_ptr,r,i)}sbApplyImpulse(e,t,n){z(t,L),J.rawsoftbodyset_sbApplyImpulse(this.__wbg_ptr,e,t.__wbg_ptr,n)}sbApplyParticleImpulse(e,t,n,r){z(n,L),J.rawsoftbodyset_sbApplyParticleImpulse(this.__wbg_ptr,e,t,n.__wbg_ptr,r)}sbApplyRadialImpulse(e,t,n,r,i){z(t,L),J.rawsoftbodyset_sbApplyRadialImpulse(this.__wbg_ptr,e,t.__wbg_ptr,n,r,i)}sbAttachParticle(e,t,n,r){z(r,N),J.rawsoftbodyset_sbAttachParticle(this.__wbg_ptr,e,t,n,r.__wbg_ptr)}sbAttachmentBody(e,t){return J.rawsoftbodyset_sbAttachmentBody(this.__wbg_ptr,e,t)}sbAttachmentParticle(e,t){return J.rawsoftbodyset_sbAttachmentParticle(this.__wbg_ptr,e,t)>>>0}sbBoundary(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbBoundary(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=_g(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbCellModel(e){return J.rawsoftbodyset_sbCellModel(this.__wbg_ptr,e)}sbCellRestVolume(e,t){return J.rawsoftbodyset_sbCellRestVolume(this.__wbg_ptr,e,t)}sbCellStiffnessScale(e,t){return J.rawsoftbodyset_sbCellStiffnessScale(this.__wbg_ptr,e,t)}sbCellStress(e,t){return J.rawsoftbodyset_sbCellStress(this.__wbg_ptr,e,t)}sbCellTearResistance(e,t){return J.rawsoftbodyset_sbCellTearResistance(this.__wbg_ptr,e,t)}sbCells(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbCells(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=_g(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbCenterOfMass(e,t){try{J.rawsoftbodyset_sbCenterOfMass(this.__wbg_ptr,e,B(t))}finally{U[q++]=void 0}}sbClusterParticles(e,t){try{let a=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbClusterParticles(a,this.__wbg_ptr,e,t);var n=V().getInt32(a+0,!0),r=V().getInt32(a+4,!0),i=_g(n,r).slice();return J.__wbindgen_export2(n,4*r,4),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbClusterProxy(e,t){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbClusterProxy(i,this.__wbg_ptr,e,t);var n=V().getInt32(i+0,!0),r=V().getFloat64(i+8,!0);return n===0?void 0:r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbClusterShapeMatchingEnabled(e,t){return J.rawsoftbodyset_sbClusterShapeMatchingEnabled(this.__wbg_ptr,e,t)!==0}sbDetachParticle(e,t){return J.rawsoftbodyset_sbDetachParticle(this.__wbg_ptr,e,t)!==0}sbDihedralRestAngle(e,t){return J.rawsoftbodyset_sbDihedralRestAngle(this.__wbg_ptr,e,t)}sbDihedrals(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbDihedrals(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=_g(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbEdgeImpulse(e,t){return J.rawsoftbodyset_sbEdgeImpulse(this.__wbg_ptr,e,t)}sbEdgeIsBend(e,t){return J.rawsoftbodyset_sbEdgeIsBend(this.__wbg_ptr,e,t)!==0}sbEdgePlasticStrain(e,t){return J.rawsoftbodyset_sbEdgePlasticStrain(this.__wbg_ptr,e,t)}sbEdgeRestLength(e,t){return J.rawsoftbodyset_sbEdgeRestLength(this.__wbg_ptr,e,t)}sbEdgeStress(e,t){return J.rawsoftbodyset_sbEdgeStress(this.__wbg_ptr,e,t)}sbEdgeTearResistance(e,t){return J.rawsoftbodyset_sbEdgeTearResistance(this.__wbg_ptr,e,t)}sbEdges(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbEdges(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=_g(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbEnableClusterShapeMatching(e,t,n){J.rawsoftbodyset_sbEnableClusterShapeMatching(this.__wbg_ptr,e,t,n)}sbEnableVolumePreservation(e,t){J.rawsoftbodyset_sbEnableVolumePreservation(this.__wbg_ptr,e,t)}sbGravityScale(e){return J.rawsoftbodyset_sbGravityScale(this.__wbg_ptr,e)}sbHasPendingTears(e){return J.rawsoftbodyset_sbHasPendingTears(this.__wbg_ptr,e)!==0}sbIsClusterLive(e,t){return J.rawsoftbodyset_sbIsClusterLive(this.__wbg_ptr,e,t)!==0}sbIsEnabled(e){return J.rawsoftbodyset_sbIsEnabled(this.__wbg_ptr,e)!==0}sbIsParticleDamaged(e,t){return J.rawsoftbodyset_sbIsParticleDamaged(this.__wbg_ptr,e,t)!==0}sbIsParticleOnSurface(e,t){return J.rawsoftbodyset_sbIsParticleOnSurface(this.__wbg_ptr,e,t)!==0}sbIsParticlePinned(e,t){return J.rawsoftbodyset_sbIsParticlePinned(this.__wbg_ptr,e,t)!==0}sbIsSleeping(e){return J.rawsoftbodyset_sbIsSleeping(this.__wbg_ptr,e)!==0}sbLinearDamping(e){return J.rawsoftbodyset_sbLinearDamping(this.__wbg_ptr,e)}sbMass(e){return J.rawsoftbodyset_sbMass(this.__wbg_ptr,e)}sbMaterial(e){let t=J.rawsoftbodyset_sbMaterial(this.__wbg_ptr,e);return om.__wrap(t)}sbMeshCluster(e,t){let n=J.rawsoftbodyset_sbMeshCluster(this.__wbg_ptr,e,t);return n===2**53-1?void 0:n}sbMeshCollider(e,t){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbMeshCollider(i,this.__wbg_ptr,e,t);var n=V().getInt32(i+0,!0),r=V().getFloat64(i+8,!0);return n===0?void 0:r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbMeshCollisionEnabled(e,t){return J.rawsoftbodyset_sbMeshCollisionEnabled(this.__wbg_ptr,e,t)!==0}sbMeshIndices(e,t){try{let a=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbMeshIndices(a,this.__wbg_ptr,e,t);var n=V().getInt32(a+0,!0),r=V().getInt32(a+4,!0),i=_g(n,r).slice();return J.__wbindgen_export2(n,4*r,4),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbMeshIsOriented(e,t){return J.rawsoftbodyset_sbMeshIsOriented(this.__wbg_ptr,e,t)!==0}sbMeshIsSkinned(e,t){return J.rawsoftbodyset_sbMeshIsSkinned(this.__wbg_ptr,e,t)!==0}sbMeshOfCollider(e,t){let n=J.rawsoftbodyset_sbMeshOfCollider(this.__wbg_ptr,e,t);return n===2**53-1?void 0:n}sbMeshVertices(e,t){try{let a=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbMeshVertices(a,this.__wbg_ptr,e,t);var n=V().getInt32(a+0,!0),r=V().getInt32(a+4,!0),i=hg(n,r).slice();return J.__wbindgen_export2(n,4*r,4),i}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbNumAttachments(e){return J.rawsoftbodyset_sbNumAttachments(this.__wbg_ptr,e)>>>0}sbNumCells(e){return J.rawsoftbodyset_sbNumCells(this.__wbg_ptr,e)>>>0}sbNumClusters(e){return J.rawsoftbodyset_sbNumClusters(this.__wbg_ptr,e)>>>0}sbNumDihedrals(e){return J.rawsoftbodyset_sbNumDihedrals(this.__wbg_ptr,e)>>>0}sbNumEdges(e){return J.rawsoftbodyset_sbNumEdges(this.__wbg_ptr,e)>>>0}sbNumMeshes(e){return J.rawsoftbodyset_sbNumMeshes(this.__wbg_ptr,e)>>>0}sbNumParticles(e){return J.rawsoftbodyset_sbNumParticles(this.__wbg_ptr,e)>>>0}sbOrigin(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbOrigin(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getFloat64(r+8,!0);return t===0?void 0:n}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbParticleMass(e,t){return J.rawsoftbodyset_sbParticleMass(this.__wbg_ptr,e,t)}sbParticlePosition(e,t,n){try{J.rawsoftbodyset_sbParticlePosition(this.__wbg_ptr,e,t,B(n))}finally{U[q++]=void 0}}sbParticlePositions(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbParticlePositions(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=hg(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbParticleRadius(e){return J.rawsoftbodyset_sbParticleRadius(this.__wbg_ptr,e)}sbParticleRestPosition(e,t,n){try{J.rawsoftbodyset_sbParticleRestPosition(this.__wbg_ptr,e,t,B(n))}finally{U[q++]=void 0}}sbParticleVelocities(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbParticleVelocities(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=hg(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbParticleVelocity(e,t,n){try{J.rawsoftbodyset_sbParticleVelocity(this.__wbg_ptr,e,t,B(n))}finally{U[q++]=void 0}}sbPieces(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodyset_sbPieces(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=function(e,t){return e>>>=0,(i_!==null&&i_.byteLength!==0||(i_=new Float64Array(J.memory.buffer)),i_).subarray(e/8,e/8+t)}(t,n).slice();return J.__wbindgen_export2(t,8*n,8),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}sbResetForces(e,t){J.rawsoftbodyset_sbResetForces(this.__wbg_ptr,e,t)}sbResetPlasticity(e){J.rawsoftbodyset_sbResetPlasticity(this.__wbg_ptr,e)}sbRestVolume(e){return J.rawsoftbodyset_sbRestVolume(this.__wbg_ptr,e)}sbRootBody(e){return J.rawsoftbodyset_sbRootBody(this.__wbg_ptr,e)}sbSetAdditionalPgsIterations(e,t){J.rawsoftbodyset_sbSetAdditionalPgsIterations(this.__wbg_ptr,e,t)}sbSetClusterEdgeSoftness(e,t,n,r){J.rawsoftbodyset_sbSetClusterEdgeSoftness(this.__wbg_ptr,e,t,W(n)?2**53-1:Math.fround(n),W(r)?2**53-1:Math.fround(r))}sbSetClusterKinematicTarget(e,t,n,r){z(n,L),z(r,P),J.rawsoftbodyset_sbSetClusterKinematicTarget(this.__wbg_ptr,e,t,n.__wbg_ptr,r.__wbg_ptr)}sbSetClusterPinned(e,t,n){J.rawsoftbodyset_sbSetClusterPinned(this.__wbg_ptr,e,t,n)}sbSetClusterStiffnessScale(e,t,n){J.rawsoftbodyset_sbSetClusterStiffnessScale(this.__wbg_ptr,e,t,n)}sbSetClusterTearResistance(e,t,n){J.rawsoftbodyset_sbSetClusterTearResistance(this.__wbg_ptr,e,t,n)}sbSetEnabled(e,t){J.rawsoftbodyset_sbSetEnabled(this.__wbg_ptr,e,t)}sbSetMaterial(e,t){z(t,om),J.rawsoftbodyset_sbSetMaterial(this.__wbg_ptr,e,t.__wbg_ptr)}sbSetParticleKinematicTarget(e,t,n){z(n,L),J.rawsoftbodyset_sbSetParticleKinematicTarget(this.__wbg_ptr,e,t,n.__wbg_ptr)}sbSetParticlePinned(e,t,n){J.rawsoftbodyset_sbSetParticlePinned(this.__wbg_ptr,e,t,n)}sbSetParticlePosition(e,t,n){z(n,L),J.rawsoftbodyset_sbSetParticlePosition(this.__wbg_ptr,e,t,n.__wbg_ptr)}sbSetParticleVelocity(e,t,n){z(n,L),J.rawsoftbodyset_sbSetParticleVelocity(this.__wbg_ptr,e,t,n.__wbg_ptr)}sbSetSolver(e,t){J.rawsoftbodyset_sbSetSolver(this.__wbg_ptr,e,t)}sbSetUserData(e,t){J.rawsoftbodyset_sbSetUserData(this.__wbg_ptr,e,t)}sbSetVolumeFactor(e,t){J.rawsoftbodyset_sbSetVolumeFactor(this.__wbg_ptr,e,t)}sbSolver(e){return J.rawsoftbodyset_sbSolver(this.__wbg_ptr,e)}sbTearCell(e,t){J.rawsoftbodyset_sbTearCell(this.__wbg_ptr,e,t)}sbTearEdge(e,t){J.rawsoftbodyset_sbTearEdge(this.__wbg_ptr,e,t)}sbTopologyVersion(e){return J.rawsoftbodyset_sbTopologyVersion(this.__wbg_ptr,e)>>>0}sbUserData(e){return J.rawsoftbodyset_sbUserData(this.__wbg_ptr,e)}sbVolumeFactor(e){return J.rawsoftbodyset_sbVolumeFactor(this.__wbg_ptr,e)}sbVolumePreservationEnabled(e){return J.rawsoftbodyset_sbVolumePreservationEnabled(this.__wbg_ptr,e)!==0}sbVolume(e){return J.rawsoftbodyset_sbVolume(this.__wbg_ptr,e)}sbWakeUp(e){J.rawsoftbodyset_sbWakeUp(this.__wbg_ptr,e)}tear(e,t,n,r,i,a,o,s){let c=G(t,J.__wbindgen_export3),l=Y,u=G(n,J.__wbindgen_export3),d=Y;z(r,sp),z(i,N),z(a,M),z(o,ap),z(s,dp);let f=J.rawsoftbodyset_tear(this.__wbg_ptr,e,c,l,u,d,r.__wbg_ptr,i.__wbg_ptr,a.__wbg_ptr,o.__wbg_ptr,s.__wbg_ptr);return f===0?void 0:cm.__wrap(f)}wakeUp(e,t,n){z(t,N),J.rawsoftbodyset_wakeUp(this.__wbg_ptr,e,t.__wbg_ptr,n)}};Symbol.dispose&&(sm.prototype[Symbol.dispose]=sm.prototype.free),Object.freeze({Constraints:0,0:`Constraints`,Fem:1,1:`Fem`});var cm=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,dg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,dg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawsoftbodytearevent_free(e,0)}clusterSplitCluster(e){return J.rawsoftbodytearevent_clusterSplitCluster(this.__wbg_ptr,e)>>>0}clusterSplitKeepsProxy(e){return J.rawsoftbodytearevent_clusterSplitKeepsProxy(this.__wbg_ptr,e)!==0}clusterSplitProxy(e){return J.rawsoftbodytearevent_clusterSplitProxy(this.__wbg_ptr,e)}clusterSplitSoftBody(e){return J.rawsoftbodytearevent_clusterSplitSoftBody(this.__wbg_ptr,e)}clusterSplitSource(e){return J.rawsoftbodytearevent_clusterSplitSource(this.__wbg_ptr,e)>>>0}insertedParticles(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_insertedParticles(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}movedJointFrom(e){return J.rawsoftbodytearevent_movedJointFrom(this.__wbg_ptr,e)}movedJointTo(e){return J.rawsoftbodytearevent_movedJointTo(this.__wbg_ptr,e)}movedJoint(e){return J.rawsoftbodytearevent_movedJoint(this.__wbg_ptr,e)}numClusterSplits(){return J.rawsoftbodytearevent_numClusterSplits(this.__wbg_ptr)>>>0}numMovedJoints(){return J.rawsoftbodytearevent_numMovedJoints(this.__wbg_ptr)>>>0}numPieces(){return J.rawsoftbodytearevent_numPieces(this.__wbg_ptr)>>>0}particleDestinationBody(e){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_particleDestinationBody(r,this.__wbg_ptr,e);var t=V().getInt32(r+0,!0),n=V().getFloat64(r+8,!0);return t===0?void 0:n}finally{J.__wbindgen_add_to_stack_pointer(16)}}particleDestinationIndex(e){let t=J.rawsoftbodytearevent_particleDestinationIndex(this.__wbg_ptr,e);return t===2**53-1?void 0:t}pieceClusters(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_pieceClusters(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=_g(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}pieceParticles(e){try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_pieceParticles(i,this.__wbg_ptr,e);var t=V().getInt32(i+0,!0),n=V().getInt32(i+4,!0),r=_g(t,n).slice();return J.__wbindgen_export2(t,4*n,4),r}finally{J.__wbindgen_add_to_stack_pointer(16)}}pieceSoftBody(e){return J.rawsoftbodytearevent_pieceSoftBody(this.__wbg_ptr,e)}removedEdges(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_removedEdges(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}seeds(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_seeds(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}softBody(){return J.rawsoftbodytearevent_softBody(this.__wbg_ptr)}splitParticles(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_splitParticles(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}tornCells(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_tornCells(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}tornEdges(){try{let r=J.__wbindgen_add_to_stack_pointer(-16);J.rawsoftbodytearevent_tornEdges(r,this.__wbg_ptr);var e=V().getInt32(r+0,!0),t=V().getInt32(r+4,!0),n=_g(e,t).slice();return J.__wbindgen_export2(e,4*t,4),n}finally{J.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(cm.prototype[Symbol.dispose]=cm.prototype.free),Object.freeze({Both:0,0:`Both`,Compression:1,1:`Compression`,Tension:2,2:`Tension`}),Object.freeze({Direct:0,0:`Direct`,DirectByPosition:1,1:`DirectByPosition`,Skinned:2,2:`Skinned`}),Object.freeze({Keep:0,0:`Keep`,StandDown:1,1:`StandDown`,AlongNormal:2,2:`AlongNormal`});var lm=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,fg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,fg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawsoftrecoverysettings_free(e,0)}get authoredVelocityMargin(){return J.rawsoftrecoverysettings_authoredVelocityMargin(this.__wbg_ptr)!==0}get crossBodyDetection(){return J.rawsoftrecoverysettings_crossBodyDetection(this.__wbg_ptr)!==0}get crossBodyExpelGate(){return J.rawsoftrecoverysettings_crossBodyExpelGate(this.__wbg_ptr)!==0}get crossingRepulsionGuide(){return J.rawsoftrecoverysettings_crossingRepulsionGuide(this.__wbg_ptr)!==0}get crossingRepulsionSelfGuide(){return J.rawsoftrecoverysettings_crossingRepulsionSelfGuide(this.__wbg_ptr)!==0}get crossingRepulsion(){return J.rawsoftrecoverysettings_crossingRepulsion(this.__wbg_ptr)!==0}get detectionMotionGating(){return J.rawsoftrecoverysettings_detectionMotionGating(this.__wbg_ptr)!==0}get edgeSpeculation(){return J.rawsoftrecoverysettings_edgeSpeculation(this.__wbg_ptr)!==0}get edgeStandDown(){return J.rawsoftrecoverysettings_edgeStandDown(this.__wbg_ptr)!==0}get invertedCellDetection(){return J.rawsoftrecoverysettings_invertedCellDetection(this.__wbg_ptr)!==0}constructor(){let e=J.rawsoftrecoverysettings_new();return this.__wbg_ptr=e,fg.register(this,this.__wbg_ptr,this),this}get overlapConstraintPace(){return J.rawsoftrecoverysettings_overlapConstraintPace(this.__wbg_ptr)}get overlapConstraints(){return J.rawsoftrecoverysettings_overlapConstraints(this.__wbg_ptr)!==0}get overlapEdgeStandDown(){return J.rawsoftrecoverysettings_overlapEdgeStandDown(this.__wbg_ptr)!==0}get overlapKeptDepth(){return J.rawsoftrecoverysettings_overlapKeptDepth(this.__wbg_ptr)}get overlapMultiVolume(){return J.rawsoftrecoverysettings_overlapMultiVolume(this.__wbg_ptr)!==0}get overlapNormalPush(){return J.rawsoftrecoverysettings_overlapNormalPush(this.__wbg_ptr)!==0}get overlapPatchConstraints(){return J.rawsoftrecoverysettings_overlapPatchConstraints(this.__wbg_ptr)}get overlapPatience(){return J.rawsoftrecoverysettings_overlapPatience(this.__wbg_ptr)>>>0}get overlapProgressMargin(){return J.rawsoftrecoverysettings_overlapProgressMargin(this.__wbg_ptr)}get overlapRigid(){return J.rawsoftrecoverysettings_overlapRigid(this.__wbg_ptr)!==0}get overlapSelfRegions(){return J.rawsoftrecoverysettings_overlapSelfRegions(this.__wbg_ptr)!==0}get overlapSkinVolume(){return J.rawsoftrecoverysettings_overlapSkinVolume(this.__wbg_ptr)!==0}get overlapSkipSelfTangled(){return J.rawsoftrecoverysettings_overlapSkipSelfTangled(this.__wbg_ptr)!==0}get overlapSplit(){return J.rawsoftrecoverysettings_overlapSplit(this.__wbg_ptr)>>>0}get recoveryPace(){return J.rawsoftrecoverysettings_recoveryPace(this.__wbg_ptr)}get selfCrossingDetection(){return J.rawsoftrecoverysettings_selfCrossingDetection(this.__wbg_ptr)!==0}get selfStandDown(){return J.rawsoftrecoverysettings_selfStandDown(this.__wbg_ptr)!==0}set authoredVelocityMargin(e){J.rawsoftrecoverysettings_set_authoredVelocityMargin(this.__wbg_ptr,e)}set crossBodyDetection(e){J.rawsoftrecoverysettings_set_crossBodyDetection(this.__wbg_ptr,e)}set crossBodyExpelGate(e){J.rawsoftrecoverysettings_set_crossBodyExpelGate(this.__wbg_ptr,e)}set crossingRepulsionGuide(e){J.rawsoftrecoverysettings_set_crossingRepulsionGuide(this.__wbg_ptr,e)}set crossingRepulsionSelfGuide(e){J.rawsoftrecoverysettings_set_crossingRepulsionSelfGuide(this.__wbg_ptr,e)}set crossingRepulsion(e){J.rawsoftrecoverysettings_set_crossingRepulsion(this.__wbg_ptr,e)}set detectionMotionGating(e){J.rawsoftrecoverysettings_set_detectionMotionGating(this.__wbg_ptr,e)}set edgeSpeculation(e){J.rawsoftrecoverysettings_set_edgeSpeculation(this.__wbg_ptr,e)}set edgeStandDown(e){J.rawsoftrecoverysettings_set_edgeStandDown(this.__wbg_ptr,e)}set invertedCellDetection(e){J.rawsoftrecoverysettings_set_invertedCellDetection(this.__wbg_ptr,e)}set overlapConstraintPace(e){J.rawsoftrecoverysettings_set_overlapConstraintPace(this.__wbg_ptr,e)}set overlapConstraints(e){J.rawsoftrecoverysettings_set_overlapConstraints(this.__wbg_ptr,e)}set overlapEdgeStandDown(e){J.rawsoftrecoverysettings_set_overlapEdgeStandDown(this.__wbg_ptr,e)}set overlapKeptDepth(e){J.rawsoftrecoverysettings_set_overlapKeptDepth(this.__wbg_ptr,e)}set overlapMultiVolume(e){J.rawsoftrecoverysettings_set_overlapMultiVolume(this.__wbg_ptr,e)}set overlapNormalPush(e){J.rawsoftrecoverysettings_set_overlapNormalPush(this.__wbg_ptr,e)}set overlapPatchConstraints(e){J.rawsoftrecoverysettings_set_overlapPatchConstraints(this.__wbg_ptr,e)}set overlapPatience(e){J.rawsoftrecoverysettings_set_overlapPatience(this.__wbg_ptr,e)}set overlapProgressMargin(e){J.rawsoftrecoverysettings_set_overlapProgressMargin(this.__wbg_ptr,e)}set overlapRigid(e){J.rawsoftrecoverysettings_set_overlapRigid(this.__wbg_ptr,e)}set overlapSelfRegions(e){J.rawsoftrecoverysettings_set_overlapSelfRegions(this.__wbg_ptr,e)}set overlapSkinVolume(e){J.rawsoftrecoverysettings_set_overlapSkinVolume(this.__wbg_ptr,e)}set overlapSkipSelfTangled(e){J.rawsoftrecoverysettings_set_overlapSkipSelfTangled(this.__wbg_ptr,e)}set overlapSplit(e){J.rawsoftrecoverysettings_set_overlapSplit(this.__wbg_ptr,e)}set recoveryPace(e){J.rawsoftrecoverysettings_set_recoveryPace(this.__wbg_ptr,e)}set selfCrossingDetection(e){J.rawsoftrecoverysettings_set_selfCrossingDetection(this.__wbg_ptr,e)}set selfStandDown(e){J.rawsoftrecoverysettings_set_selfStandDown(this.__wbg_ptr,e)}};Symbol.dispose&&(lm.prototype[Symbol.dispose]=lm.prototype.free);var um=class{__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,pg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawvhacdparameters_free(e,0)}get alpha(){return J.rawvhacdparameters_alpha(this.__wbg_ptr)}get beta(){return J.rawvhacdparameters_beta(this.__wbg_ptr)}get concavity(){return J.rawvhacdparameters_concavity(this.__wbg_ptr)}get convex_hull_approximation(){return J.rawvhacdparameters_convex_hull_approximation(this.__wbg_ptr)!==0}get convex_hull_downsampling(){return J.rawvhacdparameters_convex_hull_downsampling(this.__wbg_ptr)>>>0}get max_convex_hulls(){return J.rawvhacdparameters_max_convex_hulls(this.__wbg_ptr)>>>0}constructor(){let e=J.rawvhacdparameters_new();return this.__wbg_ptr=e,pg.register(this,this.__wbg_ptr,this),this}get plane_downsampling(){return J.rawvhacdparameters_plane_downsampling(this.__wbg_ptr)>>>0}get resolution(){return J.rawvhacdparameters_resolution(this.__wbg_ptr)>>>0}set alpha(e){J.rawvhacdparameters_set_alpha(this.__wbg_ptr,e)}set beta(e){J.rawvhacdparameters_set_beta(this.__wbg_ptr,e)}set concavity(e){J.rawvhacdparameters_set_concavity(this.__wbg_ptr,e)}set convex_hull_approximation(e){J.rawvhacdparameters_set_convex_hull_approximation(this.__wbg_ptr,e)}set convex_hull_downsampling(e){J.rawvhacdparameters_set_convex_hull_downsampling(this.__wbg_ptr,e)}set max_convex_hulls(e){J.rawvhacdparameters_set_max_convex_hulls(this.__wbg_ptr,e)}set plane_downsampling(e){J.rawvhacdparameters_set_plane_downsampling(this.__wbg_ptr,e)}set resolution(e){J.rawvhacdparameters_set_resolution(this.__wbg_ptr,e)}};Symbol.dispose&&(um.prototype[Symbol.dispose]=um.prototype.free);var L=class e{static __wrap(t){let n=Object.create(e.prototype);return n.__wbg_ptr=t,mg.register(n,n.__wbg_ptr,n),n}__destroy_into_raw(){let e=this.__wbg_ptr;return this.__wbg_ptr=0,mg.unregister(this),e}free(){let e=this.__destroy_into_raw();J.__wbg_rawvector_free(e,0)}constructor(e,t,n){let r=J.rawvector_new(e,t,n);return this.__wbg_ptr=r,mg.register(this,this.__wbg_ptr,this),this}set x(e){J.rawvector_set_x(this.__wbg_ptr,e)}set y(e){J.rawvector_set_y(this.__wbg_ptr,e)}set z(e){J.rawvector_set_z(this.__wbg_ptr,e)}get x(){return J.rawvector_x(this.__wbg_ptr)}xyz(){let t=J.rawvector_xyz(this.__wbg_ptr);return e.__wrap(t)}xzy(){let t=J.rawvector_xzy(this.__wbg_ptr);return e.__wrap(t)}get y(){return J.rawvector_y(this.__wbg_ptr)}yxz(){let t=J.rawvector_yxz(this.__wbg_ptr);return e.__wrap(t)}yzx(){let t=J.rawvector_yzx(this.__wbg_ptr);return e.__wrap(t)}get z(){return J.rawvector_z(this.__wbg_ptr)}static zero(){let t=J.rawvector_zero();return e.__wrap(t)}zxy(){let t=J.rawvector_zxy(this.__wbg_ptr);return e.__wrap(t)}zyx(){let t=J.rawvector_zyx(this.__wbg_ptr);return e.__wrap(t)}};Symbol.dispose&&(L.prototype[Symbol.dispose]=L.prototype.free);var dm=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawbroadphase_free(e,1))),fm=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawccdsolver_free(e,1))),pm=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawcharactercollision_free(e,1))),mm=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawcolliderset_free(e,1))),hm=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawcollidershapecasthit_free(e,1))),gm=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawcontactforceevent_free(e,1))),_m=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawcontactmanifold_free(e,1))),eh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawcontactpair_free(e,1))),th=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawconvexmeshdata_free(e,1))),nh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawdebugrenderpipeline_free(e,1))),rh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawdeserializedworld_free(e,1))),ih=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawdynamicraycastvehiclecontroller_free(e,1))),ah=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_raweventqueue_free(e,1))),oh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawgenericjoint_free(e,1))),sh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawimpulsejointset_free(e,1))),ch=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawintegrationparameters_free(e,1))),lh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawislandmanager_free(e,1))),uh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawkinematiccharactercontroller_free(e,1))),dh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawmultibodyjointset_free(e,1))),fh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawnarrowphase_free(e,1))),ph=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawphysicspipeline_free(e,1))),mh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawpidcontroller_free(e,1))),hh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawpointcolliderprojection_free(e,1))),gh=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawpointprojection_free(e,1))),_h=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawraycolliderhit_free(e,1))),eg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawraycolliderintersection_free(e,1))),tg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawrayintersection_free(e,1))),ng=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawrigidbodyset_free(e,1))),rg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawrotation_free(e,1)));typeof FinalizationRegistry>`u`||new FinalizationRegistry((e=>J.__wbg_rawsdpmatrix3_free(e,1)));var ig=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawserializationpipeline_free(e,1))),ag=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawshape_free(e,1))),og=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawshapecasthit_free(e,1))),sg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawshapecontact_free(e,1))),cg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawsoftbodybuilder_free(e,1))),lg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawsoftbodymaterial_free(e,1))),ug=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawsoftbodyset_free(e,1))),dg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawsoftbodytearevent_free(e,1))),fg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawsoftrecoverysettings_free(e,1))),pg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawvhacdparameters_free(e,1))),mg=typeof FinalizationRegistry>`u`?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((e=>J.__wbg_rawvector_free(e,1)));function R(e){f_===U.length&&U.push(U.length+1);let t=f_;return f_=U[t],U[t]=e,t}function z(e,t){if(!(e instanceof t))throw Error(`expected instance of ${t.name}`)}function B(e){if(q==1)throw Error(`out of js stack`);return U[--q]=e,q}function hg(e,t){return e>>>=0,r_().subarray(e/4,e/4+t)}function gg(e,t){return e>>>=0,(a_!==null&&a_.byteLength!==0||(a_=new Int32Array(J.memory.buffer)),a_).subarray(e/4,e/4+t)}function _g(e,t){return e>>>=0,c_().subarray(e/4,e/4+t)}function e_(e,t){return e>>>=0,u_().subarray(+e,+e+t)}var t_=null;function V(){return(t_===null||!0===t_.buffer.detached||t_.buffer.detached===void 0&&t_.buffer!==J.memory.buffer)&&(t_=new DataView(J.memory.buffer)),t_}var n_=null;function r_(){return n_!==null&&n_.byteLength!==0||(n_=new Float32Array(J.memory.buffer)),n_}var i_=null,a_=null;function o_(e,t){return function(e,t){return(h_+=t)>=0x7ff00000&&((m_=new TextDecoder(`utf-8`,{ignoreBOM:!0,fatal:!0})).decode(),h_=t),m_.decode(u_().subarray(e,e+t))}(e>>>0,t)}var s_=null;function c_(){return s_!==null&&s_.byteLength!==0||(s_=new Uint32Array(J.memory.buffer)),s_}var l_=null;function u_(){return l_!==null&&l_.byteLength!==0||(l_=new Uint8Array(J.memory.buffer)),l_}function H(e){return U[e]}function d_(e,t){try{return e.apply(this,t)}catch(e){J.__wbindgen_export(R(e))}}var U=Array(1024).fill(void 0);U.push(void 0,null,!0,!1);var f_=U.length;function W(e){return e==null}function G(e,t){let n=t(4*e.length,4)>>>0;return c_().set(e,n/4),Y=e.length,n}function K(e,t){let n=t(4*e.length,4)>>>0;return r_().set(e,n/4),Y=e.length,n}var q=1024;function p_(e){let t=H(e);return function(e){e<1028||(U[e]=f_,f_=e)}(e),t}var m_=new TextDecoder(`utf-8`,{ignoreBOM:!0,fatal:!0});m_.decode();var h_=0,J,Y=0;async function g_(e){if(J!==void 0)return J;e!==void 0&&(Object.getPrototypeOf(e)===Object.prototype?{module_or_path:e}=e:console.warn(`using deprecated parameters for the initialization function; pass a single object instead`)),e===void 0&&(e=new URL(`rapier_wasm3d_bg.wasm`,`<deleted>`));let t={__proto__:null,"./rapier_wasm3d_bg.js":{__proto__:null,__wbg___wbindgen_boolean_get_5b446f51afd21013:function(e){let t=H(e),n=typeof t==`boolean`?t:void 0;return W(n)?0xffffff:+!!n},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(e){return typeof H(e)==`function`},__wbg___wbindgen_is_undefined_8865fb403f8fe9d8:function(e){return H(e)===void 0},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(e,t){let n=H(t),r=typeof n==`number`?n:void 0;V().setFloat64(e+8,W(r)?0:r,!0),V().setInt32(e+0,!W(r),!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(e,t){throw Error(o_(e,t))},__wbg_bind_e7f12e49a3040c89:function(e,t,n,r){return R(H(e).bind(H(t),H(n),H(r)))},__wbg_call_1875a20c43a36133:function(){return d_((function(e,t,n,r){return R(H(e).call(H(t),H(n),H(r)))}),arguments)},__wbg_call_187d372bd5fdd4aa:function(){return d_((function(e,t,n){return R(H(e).call(H(t),H(n)))}),arguments)},__wbg_call_939a2607c4484b0b:function(){return d_((function(e,t,n,r,i){return R(H(e).call(H(t),H(n),H(r),H(i)))}),arguments)},__wbg_length_58572db4c38f3c3e:function(e){return H(e).length},__wbg_length_7f3c00c40364105e:function(e){return H(e).length},__wbg_new_from_slice_9a868026ffa4208a:function(e,t){return R(new Uint8Array(e_(e,t)))},__wbg_new_with_length_cc0362bfe8499e5a:function(e){return R(new Float32Array(e>>>0))},__wbg_now_e7c6795a7f81e10f:function(e){return H(e).now()},__wbg_performance_3fcf6e32a7e1ed0a:function(e){return R(H(e).performance)},__wbg_prototypesetcall_bc27214492979395:function(e,t,n){Uint8Array.prototype.set.call(e_(e,t),H(n))},__wbg_rawcontactforceevent_new:function(e){return R(mf.__wrap(e))},__wbg_rawraycolliderintersection_new:function(e){return R(em.__wrap(e))},__wbg_rawshape_unwrap:function(e){return F.__unwrap(H(e))},__wbg_rawsoftbodytearevent_new:function(e){return R(cm.__wrap(e))},__wbg_set_070bd465f1c195a4:function(e,t,n){H(e).set(hg(t,n))},__wbg_set_index_3a9fd81ba7ece0c0:function(e,t,n){H(e)[t>>>0]=n},__wbg_static_accessor_GLOBAL_266715b9d96ba635:function(){let e=typeof global>`u`?null:global;return W(e)?0:R(e)},__wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179:function(){let e=typeof globalThis>`u`?null:globalThis;return W(e)?0:R(e)},__wbg_static_accessor_SELF_0b583911f537483a:function(){let e=typeof self>`u`?null:self;return W(e)?0:R(e)},__wbg_static_accessor_WINDOW_d7f903d1508cbdc4:function(){let e=typeof window>`u`?null:window;return W(e)?0:R(e)},__wbindgen_generic_0000000000000001:function(e){return R(e)},__wbindgen_object_clone_ref:function(e){return R(H(e))},__wbindgen_object_drop_ref:function(e){p_(e)}}};(typeof e==`string`||typeof Request==`function`&&e instanceof Request||typeof URL==`function`&&e instanceof URL)&&(e=fetch(e));let{instance:n,module:r}=await async function(e,t){if(typeof Response==`function`&&e instanceof Response){if(!e.ok)throw Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);if(typeof WebAssembly.instantiateStreaming==`function`)try{return await WebAssembly.instantiateStreaming(e,t)}catch(t){if(!function(e){switch(e){case`basic`:case`cors`:case`default`:return!0}return!1}(e.type)||e.headers.get(`Content-Type`)===`application/wasm`)throw t;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",t)}let n=await e.arrayBuffer();return await WebAssembly.instantiate(n,t)}{let n=await WebAssembly.instantiate(e,t);return n instanceof WebAssembly.Instance?{instance:n,module:e}:n}}(await e,t);return function(e,t){return J=e.exports,l_=s_=a_=i_=n_=t_=null,J}(n)}var X=new Float32Array(16),__=class{constructor(e,t,n){this.x=e,this.y=t,this.z=n}},Z=class e{static new(e,t,n){return new __(e,t,n)}static intoRaw(e){return new L(e.x,e.y,e.z)}static zeros(){return e.new(0,0,0)}static fromBuffer(t,n){return t?(n??=e.zeros(),n.x=t[0],n.y=t[1],n.z=t[2],n):null}static fromRaw(t){if(!t)return null;let n=e.new(t.x,t.y,t.z);return t.free(),n}static copy(e,t){e.x=t.x,e.y=t.y,e.z=t.z}},e1=class{constructor(e,t,n,r){this.x=e,this.y=t,this.z=n,this.w=r}},Q=class e{static identity(){return new e1(0,0,0,1)}static fromBuffer(t,n){return t?(n??=e.identity(),n.x=t[0],n.y=t[1],n.z=t[2],n.w=t[3],n):null}static fromRaw(e){if(!e)return null;let t=new e1(e.x,e.y,e.z,e.w);return e.free(),t}static intoRaw(e){return new P(e.x,e.y,e.z,e.w)}static copy(e,t){e.x=t.x,e.y=t.y,e.z=t.z,e.w=t.w}},t1=class{constructor(e){this.elements=e}get m11(){return this.elements[0]}get m12(){return this.elements[1]}get m21(){return this.m12}get m13(){return this.elements[2]}get m31(){return this.m13}get m22(){return this.elements[3]}get m23(){return this.elements[4]}get m32(){return this.m23}get m33(){return this.elements[5]}},n1=class{static fromBuffer(e,t){return e?(t??=new t1(e),t.elements[0]=e[0],t.elements[1]=e[1],t.elements[2]=e[2],t.elements[3]=e[3],t.elements[4]=e[4],t.elements[5]=e[5],t):null}static fromRaw(e){let t=new t1(e.elements());return e.free(),t}},r1,i1,a1,o1,s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,e0,t0,n0,r0,i0,a0,o0,s0,c0;{let e=r1||={};e[e.Dynamic=0]=`Dynamic`,e[e.Fixed=1]=`Fixed`,e[e.KinematicPositionBased=2]=`KinematicPositionBased`,e[e.KinematicVelocityBased=3]=`KinematicVelocityBased`,e[e.SoftFrame=4]=`SoftFrame`}var l0=class{constructor(e,t,n){this.rawSet=e,this.colliderSet=t,this.handle=n}finalizeDeserialization(e){this.colliderSet=e}isValid(){return this.rawSet.contains(this.handle)}lockTranslations(e,t){return this.rawSet.rbLockTranslations(this.handle,e,t)}lockRotations(e,t){return this.rawSet.rbLockRotations(this.handle,e,t)}setEnabledTranslations(e,t,n,r){return this.rawSet.rbSetEnabledTranslations(this.handle,e,t,n,r)}restrictTranslations(e,t,n,r){this.setEnabledTranslations(e,t,n,r)}setEnabledRotations(e,t,n,r){return this.rawSet.rbSetEnabledRotations(this.handle,e,t,n,r)}restrictRotations(e,t,n,r){this.setEnabledRotations(e,t,n,r)}dominanceGroup(){return this.rawSet.rbDominanceGroup(this.handle)}setDominanceGroup(e){this.rawSet.rbSetDominanceGroup(this.handle,e)}additionalSolverIterations(){return this.rawSet.rbAdditionalSolverIterations(this.handle)}additionalPgsIterations(){return this.rawSet.rbAdditionalPgsIterations(this.handle)}setAdditionalPgsIterations(e){this.rawSet.rbSetAdditionalPgsIterations(this.handle,e)}isSoftFrame(){return this.rawSet.rbIsSoftFrame(this.handle)}softBody(){let e=this.rawSet.rbSoftBody(this.handle);return e===void 0?null:e}softCluster(){let e=this.rawSet.rbSoftCluster(this.handle);return e===void 0?null:e}setAdditionalSolverIterations(e){this.rawSet.rbSetAdditionalSolverIterations(this.handle,e)}enableCcd(e){this.rawSet.rbEnableCcd(this.handle,e)}setSoftCcdPrediction(e){this.rawSet.rbSetSoftCcdPrediction(this.handle,e)}softCcdPrediction(){return this.rawSet.rbSoftCcdPrediction(this.handle)}translation(e){return this.rawSet.rbTranslation(this.handle,X),Z.fromBuffer(X,e)}rotation(e){return this.rawSet.rbRotation(this.handle,X),Q.fromBuffer(X,e)}nextTranslation(e){return this.rawSet.rbNextTranslation(this.handle,X),Z.fromBuffer(X,e)}nextRotation(e){return this.rawSet.rbNextRotation(this.handle,X),Q.fromBuffer(X,e)}setTranslation(e,t){this.rawSet.rbSetTranslation(this.handle,e.x,e.y,e.z,t)}setLinvel(e,t){let n=Z.intoRaw(e);this.rawSet.rbSetLinvel(this.handle,n,t),n.free()}gravityScale(){return this.rawSet.rbGravityScale(this.handle)}setGravityScale(e,t){this.rawSet.rbSetGravityScale(this.handle,e,t)}setRotation(e,t){this.rawSet.rbSetRotation(this.handle,e.x,e.y,e.z,e.w,t)}setAngvel(e,t){let n=Z.intoRaw(e);this.rawSet.rbSetAngvel(this.handle,n,t),n.free()}setNextKinematicTranslation(e){this.rawSet.rbSetNextKinematicTranslation(this.handle,e.x,e.y,e.z)}setNextKinematicRotation(e){this.rawSet.rbSetNextKinematicRotation(this.handle,e.x,e.y,e.z,e.w)}linvel(e){return this.rawSet.rbLinvel(this.handle,X),Z.fromBuffer(X,e)}velocityAtPoint(e,t){let n=Z.intoRaw(e);return this.rawSet.rbVelocityAtPoint(this.handle,n,X),n.free(),Z.fromBuffer(X,t)}angvel(e){return this.rawSet.rbAngvel(this.handle,X),Z.fromBuffer(X,e)}mass(){return this.rawSet.rbMass(this.handle)}effectiveInvMass(e){return this.rawSet.rbEffectiveInvMass(this.handle,X),Z.fromBuffer(X,e)}invMass(){return this.rawSet.rbInvMass(this.handle)}localCom(e){return this.rawSet.rbLocalCom(this.handle,X),Z.fromBuffer(X,e)}worldCom(e){return this.rawSet.rbWorldCom(this.handle,X),Z.fromBuffer(X,e)}invPrincipalInertia(e){return this.rawSet.rbInvPrincipalInertia(this.handle,X),Z.fromBuffer(X,e)}principalInertia(e){return this.rawSet.rbPrincipalInertia(this.handle,X),Z.fromBuffer(X,e)}principalInertiaLocalFrame(e){return this.rawSet.rbPrincipalInertiaLocalFrame(this.handle,X),Q.fromBuffer(X,e)}effectiveWorldInvInertia(e){return this.rawSet.rbEffectiveWorldInvInertia(this.handle,X),n1.fromBuffer(X,e)}effectiveAngularInertia(e){return this.rawSet.rbEffectiveAngularInertia(this.handle,X),n1.fromBuffer(X,e)}sleep(){this.rawSet.rbSleep(this.handle)}wakeUp(){this.rawSet.rbWakeUp(this.handle)}isCcdEnabled(){return this.rawSet.rbIsCcdEnabled(this.handle)}numColliders(){return this.rawSet.rbNumColliders(this.handle)}collider(e){return this.colliderSet.get(this.rawSet.rbCollider(this.handle,e))}setEnabled(e){this.rawSet.rbSetEnabled(this.handle,e)}isEnabled(){return this.rawSet.rbIsEnabled(this.handle)}bodyType(){return this.rawSet.rbBodyType(this.handle)}setBodyType(e,t){return this.rawSet.rbSetBodyType(this.handle,e,t)}isSleeping(){return this.rawSet.rbIsSleeping(this.handle)}isMoving(){return this.rawSet.rbIsMoving(this.handle)}isFixed(){return this.rawSet.rbIsFixed(this.handle)}isKinematic(){return this.rawSet.rbIsKinematic(this.handle)}isDynamic(){return this.rawSet.rbIsDynamic(this.handle)}linearDamping(){return this.rawSet.rbLinearDamping(this.handle)}angularDamping(){return this.rawSet.rbAngularDamping(this.handle)}setLinearDamping(e){this.rawSet.rbSetLinearDamping(this.handle,e)}recomputeMassPropertiesFromColliders(){this.rawSet.rbRecomputeMassPropertiesFromColliders(this.handle,this.colliderSet.raw)}setAdditionalMass(e,t){this.rawSet.rbSetAdditionalMass(this.handle,e,t)}setAdditionalMassProperties(e,t,n,r,i){let a=Z.intoRaw(t),o=Z.intoRaw(n),s=Q.intoRaw(r);this.rawSet.rbSetAdditionalMassProperties(this.handle,e,a,o,s,i),a.free(),o.free(),s.free()}setAngularDamping(e){this.rawSet.rbSetAngularDamping(this.handle,e)}resetForces(e){this.rawSet.rbResetForces(this.handle,e)}resetTorques(e){this.rawSet.rbResetTorques(this.handle,e)}addForce(e,t){let n=Z.intoRaw(e);this.rawSet.rbAddForce(this.handle,n,t),n.free()}applyImpulse(e,t){let n=Z.intoRaw(e);this.rawSet.rbApplyImpulse(this.handle,n,t),n.free()}addTorque(e,t){let n=Z.intoRaw(e);this.rawSet.rbAddTorque(this.handle,n,t),n.free()}applyTorqueImpulse(e,t){let n=Z.intoRaw(e);this.rawSet.rbApplyTorqueImpulse(this.handle,n,t),n.free()}addForceAtPoint(e,t,n){let r=Z.intoRaw(e),i=Z.intoRaw(t);this.rawSet.rbAddForceAtPoint(this.handle,r,i,n),r.free(),i.free()}applyImpulseAtPoint(e,t,n){let r=Z.intoRaw(e),i=Z.intoRaw(t);this.rawSet.rbApplyImpulseAtPoint(this.handle,r,i,n),r.free(),i.free()}userForce(e){return this.rawSet.rbUserForce(this.handle,X),Z.fromBuffer(X,e)}userTorque(e){return this.rawSet.rbUserTorque(this.handle,X),Z.fromBuffer(X,e)}},u0=class e{constructor(e){this.enabled=!0,this.status=e,this.translation=Z.zeros(),this.rotation=Q.identity(),this.gravityScale=1,this.linvel=Z.zeros(),this.mass=0,this.massOnly=!1,this.centerOfMass=Z.zeros(),this.translationsEnabledX=!0,this.translationsEnabledY=!0,this.angvel=Z.zeros(),this.principalAngularInertia=Z.zeros(),this.angularInertiaLocalFrame=Q.identity(),this.translationsEnabledZ=!0,this.rotationsEnabledX=!0,this.rotationsEnabledY=!0,this.rotationsEnabledZ=!0,this.linearDamping=0,this.angularDamping=0,this.canSleep=!0,this.sleeping=!1,this.ccdEnabled=!1,this.softCcdPrediction=0,this.dominanceGroup=0,this.additionalSolverIterations=0,this.additionalPgsIterations=0}static dynamic(){return new e(r1.Dynamic)}static kinematicPositionBased(){return new e(r1.KinematicPositionBased)}static kinematicVelocityBased(){return new e(r1.KinematicVelocityBased)}static fixed(){return new e(r1.Fixed)}static newDynamic(){return new e(r1.Dynamic)}static newKinematicPositionBased(){return new e(r1.KinematicPositionBased)}static newKinematicVelocityBased(){return new e(r1.KinematicVelocityBased)}static newStatic(){return new e(r1.Fixed)}setDominanceGroup(e){return this.dominanceGroup=e,this}setAdditionalSolverIterations(e){return this.additionalSolverIterations=e,this}setAdditionalPgsIterations(e){return this.additionalPgsIterations=e,this}setEnabled(e){return this.enabled=e,this}setTranslation(e,t,n){if(typeof e!=`number`||typeof t!=`number`||typeof n!=`number`)throw TypeError(`The translation components must be numbers.`);return this.translation={x:e,y:t,z:n},this}setRotation(e){return Q.copy(this.rotation,e),this}setGravityScale(e){return this.gravityScale=e,this}setAdditionalMass(e){return this.mass=e,this.massOnly=!0,this}setLinvel(e,t,n){if(typeof e!=`number`||typeof t!=`number`||typeof n!=`number`)throw TypeError(`The linvel components must be numbers.`);return this.linvel={x:e,y:t,z:n},this}setAngvel(e){return Z.copy(this.angvel,e),this}setAdditionalMassProperties(e,t,n,r){return this.mass=e,Z.copy(this.centerOfMass,t),Z.copy(this.principalAngularInertia,n),Q.copy(this.angularInertiaLocalFrame,r),this.massOnly=!1,this}enabledTranslations(e,t,n){return this.translationsEnabledX=e,this.translationsEnabledY=t,this.translationsEnabledZ=n,this}restrictTranslations(e,t,n){return this.enabledTranslations(e,t,n)}lockTranslations(){return this.enabledTranslations(!1,!1,!1)}enabledRotations(e,t,n){return this.rotationsEnabledX=e,this.rotationsEnabledY=t,this.rotationsEnabledZ=n,this}restrictRotations(e,t,n){return this.enabledRotations(e,t,n)}lockRotations(){return this.restrictRotations(!1,!1,!1)}setLinearDamping(e){return this.linearDamping=e,this}setAngularDamping(e){return this.angularDamping=e,this}setCanSleep(e){return this.canSleep=e,this}setSleeping(e){return this.sleeping=e,this}setCcdEnabled(e){return this.ccdEnabled=e,this}setSoftCcdPrediction(e){return this.softCcdPrediction=e,this}setUserData(e){return this.userData=e,this}},d0=class{constructor(){this.fconv=new Float64Array(1),this.uconv=new Uint32Array(this.fconv.buffer),this.data=[],this.size=0}set(e,t){let n=this.index(e);for(;this.data.length<=n;)this.data.push(null);this.data[n]??(this.size+=1),this.data[n]=t}len(){return this.size}delete(e){let t=this.index(e);t<this.data.length&&(this.data[t]!=null&&--this.size,this.data[t]=null)}clear(){this.data=[]}get(e){let t=this.index(e);return t<this.data.length?this.data[t]:null}forEach(e){for(let t of this.data)t!=null&&e(t)}getAll(){return this.data.filter((e=>e!=null))}index(e){return this.fconv[0]=e,this.uconv[0]}},f0=class{constructor(e){this.raw=e||new N,this.map=new d0,e&&e.forEachRigidBodyHandle((t=>{this.map.set(t,new l0(e,null,t))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}finalizeDeserialization(e){this.map.forEach((t=>t.finalizeDeserialization(e)))}createRigidBody(e,t){let n=Z.intoRaw(t.translation),r=Q.intoRaw(t.rotation),i=Z.intoRaw(t.linvel),a=Z.intoRaw(t.centerOfMass),o=Z.intoRaw(t.angvel),s=Z.intoRaw(t.principalAngularInertia),c=Q.intoRaw(t.angularInertiaLocalFrame),l=this.raw.createRigidBody(t.enabled,n,r,t.gravityScale,t.mass,t.massOnly,a,i,o,s,c,t.translationsEnabledX,t.translationsEnabledY,t.translationsEnabledZ,t.rotationsEnabledX,t.rotationsEnabledY,t.rotationsEnabledZ,t.linearDamping,t.angularDamping,t.status,t.canSleep,t.sleeping,t.softCcdPrediction,t.ccdEnabled,t.dominanceGroup,t.additionalSolverIterations,t.additionalPgsIterations);n.free(),r.free(),i.free(),a.free(),o.free(),s.free(),c.free();let u=new l0(this.raw,e,l);return u.userData=t.userData,this.map.set(l,u),u}remove(e,t,n,r,i,a){for(let t=0;t<this.raw.rbNumColliders(e);t+=1)n.unmap(this.raw.rbCollider(e,t));i.forEachJointHandleAttachedToRigidBody(e,(e=>i.unmap(e))),a.forEachJointHandleAttachedToRigidBody(e,(e=>a.unmap(e))),this.raw.remove(e,t.raw,n.raw,r.raw,i.raw,a.raw),this.map.delete(e),n.unmapRemovedColliders()}mapNewBodies(e){this.raw.forEachRigidBodyHandle((t=>{this.map.get(t)||this.map.set(t,new l0(this.raw,e,t))}))}unmapRemovedBodies(){for(let e of this.map.getAll())this.raw.contains(e.handle)||this.map.delete(e.handle)}len(){return this.map.len()}contains(e){return this.get(e)!=null}get(e){return this.map.get(e)}forEach(e){this.map.forEach(e)}forEachActiveRigidBody(e,t){e.forEachActiveRigidBodyHandle((e=>{t(this.get(e))}))}getAll(){return this.map.getAll()}};{let e=i1||={};e[e.Vertex=0]=`Vertex`,e[e.Edge=1]=`Edge`,e[e.Face=2]=`Face`,e[e.Unknown=3]=`Unknown`}var p0=class{constructor(e,t){this.origin=e,this.dir=t}pointAt(e){return{x:this.origin.x+this.dir.x*e,y:this.origin.y+this.dir.y*e,z:this.origin.z+this.dir.z*e}}},m0=class e{constructor(e,t,n,r){this.featureType=i1.Unknown,this.featureId=void 0,this.timeOfImpact=e,this.normal=t,r!==void 0&&(this.featureId=r),n!==void 0&&(this.featureType=n)}static fromBuffer(t,n){return t?(t.normal(X),n??=new e(0,Z.zeros()),n.timeOfImpact=t.time_of_impact(),n.normal=Z.fromBuffer(X,n.normal),n.featureType=t.featureType(),n.featureId=t.featureId(),t.free(),n):null}},h0=class e{constructor(e,t,n,r,i){this.featureType=i1.Unknown,this.featureId=void 0,this.collider=e,this.timeOfImpact=t,this.normal=n,i!==void 0&&(this.featureId=i),r!==void 0&&(this.featureType=r)}static fromBuffer(t,n,r){return n?(n.normal(X),r??=new e(null,0,Z.zeros()),r.collider=t.get(n.colliderHandle()),r.timeOfImpact=n.time_of_impact(),r.normal=Z.fromBuffer(X,r.normal),r.featureType=n.featureType(),r.featureId=n.featureId(),n.free(),r):null}},g0=class e{constructor(e,t){this.collider=e,this.timeOfImpact=t}static fromRaw(t,n){if(!n)return null;let r=new e(t.get(n.colliderHandle()),n.timeOfImpact());return n.free(),r}},_0=class e{constructor(e,t){this.point=e,this.isInside=t}static fromBuffer(t,n){return t?(t.point(X),n??=new e(Z.zeros(),!1),n.point=Z.fromBuffer(X,n.point),n.isInside=t.isInside(),t.free(),n):null}},ev=class e{constructor(e,t,n,r,i){this.featureType=i1.Unknown,this.featureId=void 0,this.collider=e,this.point=t,this.isInside=n,i!==void 0&&(this.featureId=i),r!==void 0&&(this.featureType=r)}static fromBuffer(t,n,r){return n?(n.point(X),r??=new e(null,Z.zeros(),!1),r.collider=t.get(n.colliderHandle()),r.point=Z.fromBuffer(X,r.point),r.isInside=n.isInside(),r.featureType=n.featureType(),r.featureId=n.featureId(),n.free(),r):null}},tv=class e{constructor(e,t,n,r,i){this.time_of_impact=e,this.witness1=t,this.witness2=n,this.normal1=r,this.normal2=i}static fromBuffer(t,n,r){return n?(r??=new e(0,Z.zeros(),Z.zeros(),Z.zeros(),Z.zeros()),r.time_of_impact=n[0],r.witness1.x=n[1],r.witness1.y=n[2],r.witness1.z=n[3],r.witness2.x=n[4],r.witness2.y=n[5],r.witness2.z=n[6],r.normal1.x=n[7],r.normal1.y=n[8],r.normal1.z=n[9],r.normal2.x=n[10],r.normal2.y=n[11],r.normal2.z=n[12],r):null}},nv=class e extends tv{constructor(e,t,n,r,i,a){super(t,n,r,i,a),this.collider=e}static fromBuffer(t,n,r){return n?(r??=new e(null,0,Z.zeros(),Z.zeros(),Z.zeros(),Z.zeros()),r.collider=t,r.time_of_impact=n[0],r.witness1.x=n[1],r.witness1.y=n[2],r.witness1.z=n[3],r.witness2.x=n[4],r.witness2.y=n[5],r.witness2.z=n[6],r.normal1.x=n[7],r.normal1.y=n[8],r.normal1.z=n[9],r.normal2.x=n[10],r.normal2.y=n[11],r.normal2.z=n[12],r):null}},rv=class{constructor(e){this.raw=e||new uf}free(){this.raw&&this.raw.free(),this.raw=void 0}castRay(e,t,n,r,i,a,o,s,c,l,u){let d=Z.intoRaw(r.origin),f=Z.intoRaw(r.dir),p=g0.fromRaw(n,this.raw.castRay(e.raw,t.raw,n.raw,d,f,i,a,o,s,c,l,u));return d.free(),f.free(),p}castRayAndGetNormal(e,t,n,r,i,a,o,s,c,l,u,d){let f=Z.intoRaw(r.origin),p=Z.intoRaw(r.dir),m=h0.fromBuffer(n,this.raw.castRayAndGetNormal(e.raw,t.raw,n.raw,f,p,i,a,o,s,c,l,u),d);return f.free(),p.free(),m}intersectionsWithRay(e,t,n,r,i,a,o,s,c,l,u,d){let f=Z.intoRaw(r.origin),p=Z.intoRaw(r.dir);this.raw.intersectionsWithRay(e.raw,t.raw,n.raw,f,p,i,a,(e=>o(h0.fromBuffer(n,e))),s,c,l,u,d),f.free(),p.free()}intersectionWithShape(e,t,n,r,i,a,o,s,c,l,u){let d=Z.intoRaw(r),f=Q.intoRaw(i),p=a.intoRaw(),m=this.raw.intersectionWithShape(e.raw,t.raw,n.raw,d,f,p,o,s,c,l,u);return d.free(),f.free(),p.free(),m}projectPoint(e,t,n,r,i,a,o,s,c,l,u){let d=Z.intoRaw(r),f=ev.fromBuffer(n,this.raw.projectPoint(e.raw,t.raw,n.raw,d,i,a,o,s,c,l),u);return d.free(),f}projectPointAndGetFeature(e,t,n,r,i,a,o,s,c,l){let u=Z.intoRaw(r),d=ev.fromBuffer(n,this.raw.projectPointAndGetFeature(e.raw,t.raw,n.raw,u,i,a,o,s,c),l);return u.free(),d}intersectionsWithPoint(e,t,n,r,i,a,o,s,c,l){let u=Z.intoRaw(r);this.raw.intersectionsWithPoint(e.raw,t.raw,n.raw,u,i,a,o,s,c,l),u.free()}castShape(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=Z.intoRaw(r),_=Q.intoRaw(i),v=Z.intoRaw(a),y=o.intoRaw(),b=this.raw.castShape(e.raw,t.raw,n.raw,g,_,v,y,s,c,l,u,d,f,p,m),x=null;if(b){let e=b.colliderHandle();b.getComponents(X),x=nv.fromBuffer(n.get(e),X,h),b.free()}return g.free(),_.free(),v.free(),y.free(),x}intersectionsWithShape(e,t,n,r,i,a,o,s,c,l,u,d){let f=Z.intoRaw(r),p=Q.intoRaw(i),m=a.intoRaw();this.raw.intersectionsWithShape(e.raw,t.raw,n.raw,f,p,m,o,s,c,l,u,d),f.free(),p.free(),m.free()}collidersWithAabbIntersectingAabb(e,t,n,r,i,a){let o=Z.intoRaw(r),s=Z.intoRaw(i);this.raw.collidersWithAabbIntersectingAabb(e.raw,t.raw,n.raw,o,s,a),o.free(),s.free()}},iv=class{constructor(e){this.raw=e||new fp,this.tempManifold=new av(null)}free(){this.raw&&this.raw.free(),this.raw=void 0}contactPairsWith(e,t){this.raw.contact_pairs_with(e,t)}intersectionPairsWith(e,t){this.raw.intersection_pairs_with(e,t)}contactPair(e,t,n,r){let i=this.raw.contact_pair(e,t);if(i){let t=i.collider1()!=e,a=0;for(;a<i.numContactManifolds();++a)this.tempManifold.bodies=n,this.tempManifold.raw=i.contactManifold(a),this.tempManifold.raw&&r(this.tempManifold,t),this.tempManifold.free();i.free()}}intersectionPair(e,t){return this.raw.intersection_pair(e,t)}},av=class{constructor(e,t){this.raw=e,this.bodies=t}free(){this.raw&&this.raw.free(),this.raw=void 0}normal(e){return this.raw.normal(X),Z.fromBuffer(X,e)}localNormal1(e){return this.raw.local_n1(X),Z.fromBuffer(X,e)}localNormal2(e){return this.raw.local_n2(X),Z.fromBuffer(X,e)}subshape1(){return this.raw.subshape1()}subshape2(){return this.raw.subshape2()}numContacts(){return this.raw.num_contacts()}localContactPoint1(e,t){return this.raw.contact_local_p1(e,X)?Z.fromBuffer(X,t):null}localContactPoint2(e,t){return this.raw.contact_local_p2(e,X)?Z.fromBuffer(X,t):null}contactDist(e){return this.raw.contact_dist(e)}contactFid1(e){return this.raw.contact_fid1(e)}contactFid2(e){return this.raw.contact_fid2(e)}contactImpulse(e){return this.raw.contact_impulse(e)}contactTangentImpulseX(e){return this.raw.contact_tangent_impulse_x(e)}contactTangentImpulseY(e){return this.raw.contact_tangent_impulse_y(e)}numSolverContacts(){return this.raw.num_solver_contacts()}solverContactPoint(e,t){return this.raw.solver_contact_point(this.bodies.raw,e,X)?Z.fromBuffer(X,t):null}solverContactDist(e){return this.raw.solver_contact_dist(e)}friction(){return this.raw.friction()}restitution(){return this.raw.restitution()}solverContactTangentVelocity(e,t){return this.raw.solver_contact_tangent_velocity(e,X),Z.fromBuffer(X,t)}},ov=class e{constructor(e,t,n,r,i){this.distance=e,this.point1=t,this.point2=n,this.normal1=r,this.normal2=i}static fromBuffer(t,n){return t?(t.getComponents(X),t.free(),n??=new e(0,Z.zeros(),Z.zeros(),Z.zeros(),Z.zeros()),n.distance=X[0],n.point1.x=X[1],n.point1.y=X[2],n.point1.z=X[3],n.point2.x=X[4],n.point2.y=X[5],n.point2.z=X[6],n.normal1.x=X[7],n.normal1.y=X[8],n.normal1.z=X[9],n.normal2.x=X[10],n.normal2.y=X[11],n.normal2.z=X[12],n):null}},$=class{static fromRaw(e,t){let n=e.coShapeType(t),r,i,a,o,s,c;if(n===I.Compound)return _v.fromRawShape(e.coShape(t));switch(n){case I.Ball:return new sv(e.coRadius(t));case I.Cuboid:return e.coHalfExtents(t,X),new lv(X[0],X[1],X[2]);case I.RoundCuboid:return r=e.coRoundRadius(t),e.coHalfExtents(t,X),new uv(X[0],X[1],X[2],r);case I.Capsule:return o=e.coHalfHeight(t),s=e.coRadius(t),new dv(o,s);case I.Segment:return i=e.coVertices(t),new fv(Z.new(i[0],i[1],i[2]),Z.new(i[3],i[4],i[5]));case I.Polyline:return i=e.coVertices(t),a=e.coIndices(t),new hv(i,a,e.coPolylineFlags(t));case I.Triangle:return i=e.coVertices(t),new pv(Z.new(i[0],i[1],i[2]),Z.new(i[3],i[4],i[5]),Z.new(i[6],i[7],i[8]));case I.RoundTriangle:return i=e.coVertices(t),r=e.coRoundRadius(t),new mv(Z.new(i[0],i[1],i[2]),Z.new(i[3],i[4],i[5]),Z.new(i[6],i[7],i[8]),r);case I.HalfSpace:return e.coHalfspaceNormal(t,X),c=Z.fromBuffer(X),new cv(c);case I.Voxels:return new gv(e.coVoxelData(t),e.coVoxelSize(t));case I.TriMesh:i=e.coVertices(t),a=e.coIndices(t);let l=e.coTriMeshFlags(t);return new ey(i,a,l);case I.HeightField:let u=e.coHeightfieldHeights(t);e.coHeightfieldScale(t,X);let d={x:X[0],y:X[1],z:X[2]};return new ry(e.coHeightfieldNRows(t),e.coHeightfieldNCols(t),u,d,e.coHeightFieldFlags(t));case I.ConvexPolyhedron:return i=e.coVertices(t),a=e.coIndices(t),new ty(i,a);case I.RoundConvexPolyhedron:return i=e.coVertices(t),a=e.coIndices(t),r=e.coRoundRadius(t),new ny(i,a,r);case I.Cylinder:return o=e.coHalfHeight(t),s=e.coRadius(t),new iy(o,s);case I.RoundCylinder:return o=e.coHalfHeight(t),s=e.coRadius(t),r=e.coRoundRadius(t),new ay(o,s,r);case I.Cone:return o=e.coHalfHeight(t),s=e.coRadius(t),new oy(o,s);case I.RoundCone:return o=e.coHalfHeight(t),s=e.coRadius(t),r=e.coRoundRadius(t),new sy(o,s,r);default:throw Error(`unknown shape type: `+n)}}static fromRawShape(e){if(!e)return null;let t,n,r,i,a,o,s,c=e.shapeType();try{switch(c){case I.Ball:return new sv(e.radius());case I.Cuboid:return t=Z.fromRaw(e.halfExtents()),new lv(t.x,t.y,t.z);case I.RoundCuboid:return t=Z.fromRaw(e.halfExtents()),n=e.roundRadius(),new uv(t.x,t.y,t.z,n);case I.Capsule:return a=e.halfHeight(),o=e.radius(),new dv(a,o);case I.Segment:return r=e.vertices(),new fv(Z.new(r[0],r[1],r[2]),Z.new(r[3],r[4],r[5]));case I.Polyline:return r=e.vertices(),i=e.indices(),new hv(r,i,e.polylineFlags());case I.Triangle:return r=e.vertices(),new pv(Z.new(r[0],r[1],r[2]),Z.new(r[3],r[4],r[5]),Z.new(r[6],r[7],r[8]));case I.RoundTriangle:return r=e.vertices(),n=e.roundRadius(),new mv(Z.new(r[0],r[1],r[2]),Z.new(r[3],r[4],r[5]),Z.new(r[6],r[7],r[8]),n);case I.HalfSpace:return s=Z.fromRaw(e.halfspaceNormal()),new cv(s);case I.Voxels:return new gv(e.voxelData(),Z.fromRaw(e.voxelSize()));case I.TriMesh:r=e.vertices(),i=e.indices();let l=e.triMeshFlags();return new ey(r,i,l);case I.HeightField:let u=Z.fromRaw(e.heightfieldScale()),d=e.heightfieldHeights();return new ry(e.heightfieldNRows(),e.heightfieldNCols(),d,u,e.heightFieldFlags());case I.ConvexPolyhedron:{let t=e.convexMeshData();if(!t)throw Error(`Failed to compute the convex hull of a convex polyhedron shape.`);return r=t.vertices,i=t.indices,t.free(),new ty(r,i)}case I.RoundConvexPolyhedron:{let t=e.convexMeshData();if(!t)throw Error(`Failed to compute the convex hull of a convex polyhedron shape.`);return r=t.vertices,i=t.indices,t.free(),n=e.roundRadius(),new ny(r,i,n)}case I.Cylinder:return a=e.halfHeight(),o=e.radius(),new iy(a,o);case I.RoundCylinder:return a=e.halfHeight(),o=e.radius(),n=e.roundRadius(),new ay(a,o,n);case I.Cone:return a=e.halfHeight(),o=e.radius(),new oy(a,o);case I.RoundCone:return a=e.halfHeight(),o=e.radius(),n=e.roundRadius(),new sy(a,o,n);case I.Compound:return _v.fromRawShape(e);default:throw Error(`unknown shape type: `+c)}}finally{c!==I.Compound&&e.free()}}castShape(e,t,n,r,i,a,o,s,c,l,u){let d=Z.intoRaw(e),f=Q.intoRaw(t),p=Z.intoRaw(n),m=Z.intoRaw(i),h=Q.intoRaw(a),g=Z.intoRaw(o),_=this.intoRaw(),v=r.intoRaw(),y=_.castShape(d,f,p,v,m,h,g,s,c,l),b=null;return y&&(y.getComponents(X),b=tv.fromBuffer(null,X,u),y.free()),d.free(),f.free(),p.free(),m.free(),h.free(),g.free(),_.free(),v.free(),b}intersectsShape(e,t,n,r,i){let a=Z.intoRaw(e),o=Q.intoRaw(t),s=Z.intoRaw(r),c=Q.intoRaw(i),l=this.intoRaw(),u=n.intoRaw(),d=l.intersectsShape(a,o,u,s,c);return a.free(),o.free(),s.free(),c.free(),l.free(),u.free(),d}contactShape(e,t,n,r,i,a,o){let s=Z.intoRaw(e),c=Q.intoRaw(t),l=Z.intoRaw(r),u=Q.intoRaw(i),d=this.intoRaw(),f=n.intoRaw(),p=ov.fromBuffer(d.contactShape(s,c,f,l,u,a),o);return s.free(),c.free(),l.free(),u.free(),d.free(),f.free(),p}containsPoint(e,t,n){let r=Z.intoRaw(e),i=Q.intoRaw(t),a=Z.intoRaw(n),o=this.intoRaw(),s=o.containsPoint(r,i,a);return r.free(),i.free(),a.free(),o.free(),s}projectPoint(e,t,n,r,i){let a=Z.intoRaw(e),o=Q.intoRaw(t),s=Z.intoRaw(n),c=this.intoRaw(),l=_0.fromBuffer(c.projectPoint(a,o,s,r),i);return a.free(),o.free(),s.free(),c.free(),l}intersectsRay(e,t,n,r){let i=Z.intoRaw(t),a=Q.intoRaw(n),o=Z.intoRaw(e.origin),s=Z.intoRaw(e.dir),c=this.intoRaw(),l=c.intersectsRay(i,a,o,s,r);return i.free(),a.free(),o.free(),s.free(),c.free(),l}castRay(e,t,n,r,i){let a=Z.intoRaw(t),o=Q.intoRaw(n),s=Z.intoRaw(e.origin),c=Z.intoRaw(e.dir),l=this.intoRaw(),u=l.castRay(a,o,s,c,r,i);return a.free(),o.free(),s.free(),c.free(),l.free(),u}castRayAndGetNormal(e,t,n,r,i,a){let o=Z.intoRaw(t),s=Q.intoRaw(n),c=Z.intoRaw(e.origin),l=Z.intoRaw(e.dir),u=this.intoRaw(),d=m0.fromBuffer(u.castRayAndGetNormal(o,s,c,l,r,i),a);return o.free(),s.free(),c.free(),l.free(),u.free(),d}};(function(e){e[e.Ball=0]=`Ball`,e[e.Cuboid=1]=`Cuboid`,e[e.Capsule=2]=`Capsule`,e[e.Segment=3]=`Segment`,e[e.Polyline=4]=`Polyline`,e[e.Triangle=5]=`Triangle`,e[e.TriMesh=6]=`TriMesh`,e[e.HeightField=7]=`HeightField`,e[e.Compound=8]=`Compound`,e[e.ConvexPolyhedron=9]=`ConvexPolyhedron`,e[e.Cylinder=10]=`Cylinder`,e[e.Cone=11]=`Cone`,e[e.RoundCuboid=12]=`RoundCuboid`,e[e.RoundTriangle=13]=`RoundTriangle`,e[e.RoundCylinder=14]=`RoundCylinder`,e[e.RoundCone=15]=`RoundCone`,e[e.RoundConvexPolyhedron=16]=`RoundConvexPolyhedron`,e[e.HalfSpace=17]=`HalfSpace`,e[e.Voxels=18]=`Voxels`})(a1||={}),function(e){e[e.FIX_INTERNAL_EDGES=1]=`FIX_INTERNAL_EDGES`}(o1||={}),function(e){e[e.DEFORMABLE=2]=`DEFORMABLE`}(s1||={}),function(e){e[e.FIX_INTERNAL_EDGES=1]=`FIX_INTERNAL_EDGES`}(c1||={}),function(e){e[e.DELETE_BAD_TOPOLOGY_TRIANGLES=4]=`DELETE_BAD_TOPOLOGY_TRIANGLES`,e[e.ORIENTED=8]=`ORIENTED`,e[e.MERGE_DUPLICATE_VERTICES=16]=`MERGE_DUPLICATE_VERTICES`,e[e.DELETE_DEGENERATE_TRIANGLES=32]=`DELETE_DEGENERATE_TRIANGLES`,e[e.DELETE_DUPLICATE_TRIANGLES=64]=`DELETE_DUPLICATE_TRIANGLES`,e[e.FIX_INTERNAL_EDGES=144]=`FIX_INTERNAL_EDGES`,e[e.DEFORMABLE=256]=`DEFORMABLE`,e[e.FIX_INTERNAL_EDGES_TWO_SIDED=656]=`FIX_INTERNAL_EDGES_TWO_SIDED`}(l1||={});var sv=class extends ${constructor(e){super(),this.type=a1.Ball,this.radius=e}intoRaw(){return F.ball(this.radius)}},cv=class extends ${constructor(e){super(),this.type=a1.HalfSpace,this.normal=e}intoRaw(){let e=Z.intoRaw(this.normal),t=F.halfspace(e);return e.free(),t}},lv=class extends ${constructor(e,t,n){super(),this.type=a1.Cuboid,this.halfExtents=Z.new(e,t,n)}intoRaw(){return F.cuboid(this.halfExtents.x,this.halfExtents.y,this.halfExtents.z)}},uv=class extends ${constructor(e,t,n,r){super(),this.type=a1.RoundCuboid,this.halfExtents=Z.new(e,t,n),this.borderRadius=r}intoRaw(){return F.roundCuboid(this.halfExtents.x,this.halfExtents.y,this.halfExtents.z,this.borderRadius)}},dv=class extends ${constructor(e,t){super(),this.type=a1.Capsule,this.halfHeight=e,this.radius=t}intoRaw(){return F.capsule(this.halfHeight,this.radius)}},fv=class extends ${constructor(e,t){super(),this.type=a1.Segment,this.a=e,this.b=t}intoRaw(){let e=Z.intoRaw(this.a),t=Z.intoRaw(this.b),n=F.segment(e,t);return e.free(),t.free(),n}},pv=class extends ${constructor(e,t,n){super(),this.type=a1.Triangle,this.a=e,this.b=t,this.c=n}intoRaw(){let e=Z.intoRaw(this.a),t=Z.intoRaw(this.b),n=Z.intoRaw(this.c),r=F.triangle(e,t,n);return e.free(),t.free(),n.free(),r}},mv=class extends ${constructor(e,t,n,r){super(),this.type=a1.RoundTriangle,this.a=e,this.b=t,this.c=n,this.borderRadius=r}intoRaw(){let e=Z.intoRaw(this.a),t=Z.intoRaw(this.b),n=Z.intoRaw(this.c),r=F.roundTriangle(e,t,n,this.borderRadius);return e.free(),t.free(),n.free(),r}},hv=class extends ${constructor(e,t,n){super(),this.type=a1.Polyline,this.vertices=e,this.indices=t??new Uint32Array,this.flags=n??0}intoRaw(){return F.polyline(this.vertices,this.indices,this.flags)}},gv=class extends ${constructor(e,t){super(),this.type=a1.Voxels,this.data=e,this.voxelSize=t}intoRaw(){let e,t=Z.intoRaw(this.voxelSize);return e=this.data instanceof Int32Array?F.voxels(t,this.data):F.voxelsFromPoints(t,this.data),t.free(),e}},_v=class e extends ${constructor(e,t,n,r){if(super(),this.type=a1.Compound,e.length!==t.length||e.length!==n.length)throw Error(`shapes, positions, and rotations arrays must have the same length`);if(e.length===0)throw Error(`a compound shape must contain at least one shape`);if(e.some((e=>e.type===a1.Compound)))throw Error(`nested compound shapes are not allowed`);this.shapes=e,this.positions=t,this.rotations=n,this.flags=r??0}static fromRawShape(t){try{let n=t.compoundLen();if(n==null)throw Error(`Expected a raw compound shape.`);let r=Array(n),i=Array(n),a=Array(n);for(let e=0;e<n;e++)r[e]=$.fromRawShape(t.compoundShape(e)),i[e]=Z.fromRaw(t.compoundTranslation(e)),a[e]=Q.fromRaw(t.compoundRotation(e));return new e(r,i,a,t.compoundFlags())}finally{t.free()}}intoRaw(){let e=this.shapes.map((e=>e.intoRaw())),t=new Float32Array(3*this.positions.length);this.positions.forEach(((e,n)=>{t[3*n]=e.x,t[3*n+1]=e.y,t[3*n+2]=e.z}));let n=new Float32Array(4*this.rotations.length);return this.rotations.forEach(((e,t)=>{n[4*t]=e.x,n[4*t+1]=e.y,n[4*t+2]=e.z,n[4*t+3]=e.w})),F.compound(e,t,n,this.flags)}},ey=class extends ${constructor(e,t,n){super(),this.type=a1.TriMesh,this.vertices=e,this.indices=t,this.flags=n}intoRaw(){return F.trimesh(this.vertices,this.indices,this.flags)}},ty=class extends ${constructor(e,t){super(),this.type=a1.ConvexPolyhedron,this.vertices=e,this.indices=t}intoRaw(){return this.indices?F.convexMesh(this.vertices,this.indices):F.convexHull(this.vertices)}},ny=class extends ${constructor(e,t,n){super(),this.type=a1.RoundConvexPolyhedron,this.vertices=e,this.indices=t,this.borderRadius=n}intoRaw(){return this.indices?F.roundConvexMesh(this.vertices,this.indices,this.borderRadius):F.roundConvexHull(this.vertices,this.borderRadius)}},ry=class extends ${constructor(e,t,n,r,i){super(),this.type=a1.HeightField,this.nrows=e,this.ncols=t,this.heights=n,this.scale=r,this.flags=i}intoRaw(){let e=Z.intoRaw(this.scale),t=F.heightfield(this.nrows,this.ncols,this.heights,e,this.flags);return e.free(),t}},iy=class extends ${constructor(e,t){super(),this.type=a1.Cylinder,this.halfHeight=e,this.radius=t}intoRaw(){return F.cylinder(this.halfHeight,this.radius)}},ay=class extends ${constructor(e,t,n){super(),this.type=a1.RoundCylinder,this.borderRadius=n,this.halfHeight=e,this.radius=t}intoRaw(){return F.roundCylinder(this.halfHeight,this.radius,this.borderRadius)}},oy=class extends ${constructor(e,t){super(),this.type=a1.Cone,this.halfHeight=e,this.radius=t}intoRaw(){return F.cone(this.halfHeight,this.radius)}},sy=class extends ${constructor(e,t,n){super(),this.type=a1.RoundCone,this.halfHeight=e,this.radius=t,this.borderRadius=n}intoRaw(){return F.roundCone(this.halfHeight,this.radius,this.borderRadius)}},cy=class{constructor(e){this.raw=e||new pp}free(){this.raw&&this.raw.free(),this.raw=void 0}step(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=Z.intoRaw(e);d?this.raw.stepWithEvents(p,t.raw,n.raw,r.raw,i.raw,a.raw,o.raw,s.raw,c.raw,l.raw,u.raw,d.raw,f,f?f.filterContactPair:null,f?f.filterIntersectionPair:null):this.raw.step(p,t.raw,n.raw,r.raw,i.raw,a.raw,o.raw,s.raw,c.raw,l.raw,u.raw),p.free()}},ly=class{constructor(e){this.raw=e||new nm}free(){this.raw&&this.raw.free(),this.raw=void 0}serializeAll(e,t,n,r,i,a,o,s,c,l){let u=Z.intoRaw(e),d=this.raw.serializeAll(u,t.raw,n.raw,r.raw,i.raw,a.raw,o.raw,s.raw,c.raw,l.raw);return u.free(),d}deserializeAll(e){return gy.fromRaw(this.raw.deserializeAll(e))}},uy=class{constructor(e,t){this.vertices=e,this.colors=t}},dy=class{constructor(e){this.raw=e||new ep}free(){this.raw&&this.raw.free(),this.raw=void 0,this.vertices=void 0,this.colors=void 0}render(e,t,n,r,i,a,o,s){this.raw.render(e.raw,t.raw,n.raw,r.raw,i.raw,a.raw,o,t.castClosure(s)),this.vertices=this.raw.vertices(),this.colors=this.raw.colors()}},fy=class{},py=class{constructor(e,t,n,r,i,a){this.params=t,this.bodies=i,this.colliders=a,this.broadPhase=n,this.narrowPhase=r,this.raw=new up(e),this.rawCharacterCollision=new ff,this._applyImpulsesToDynamicBodies=!1,this._characterMass=null}free(){this.raw&&(this.raw.free(),this.rawCharacterCollision.free()),this.raw=void 0,this.rawCharacterCollision=void 0}up(){return this.raw.up()}setUp(e){let t=Z.intoRaw(e);return this.raw.setUp(t)}applyImpulsesToDynamicBodies(){return this._applyImpulsesToDynamicBodies}setApplyImpulsesToDynamicBodies(e){this._applyImpulsesToDynamicBodies=e}characterMass(){return this._characterMass}setCharacterMass(e){this._characterMass=e}offset(){return this.raw.offset()}setOffset(e){this.raw.setOffset(e)}normalNudgeFactor(){return this.raw.normalNudgeFactor()}setNormalNudgeFactor(e){this.raw.setNormalNudgeFactor(e)}slideEnabled(){return this.raw.slideEnabled()}setSlideEnabled(e){this.raw.setSlideEnabled(e)}autostepMaxHeight(){return this.raw.autostepMaxHeight()}autostepMinWidth(){return this.raw.autostepMinWidth()}autostepIncludesDynamicBodies(){return this.raw.autostepIncludesDynamicBodies()}autostepEnabled(){return this.raw.autostepEnabled()}enableAutostep(e,t,n){this.raw.enableAutostep(e,t,n)}disableAutostep(){return this.raw.disableAutostep()}maxSlopeClimbAngle(){return this.raw.maxSlopeClimbAngle()}setMaxSlopeClimbAngle(e){this.raw.setMaxSlopeClimbAngle(e)}minSlopeSlideAngle(){return this.raw.minSlopeSlideAngle()}setMinSlopeSlideAngle(e){this.raw.setMinSlopeSlideAngle(e)}snapToGroundDistance(){return this.raw.snapToGroundDistance()}enableSnapToGround(e){this.raw.enableSnapToGround(e)}disableSnapToGround(){this.raw.disableSnapToGround()}snapToGroundEnabled(){return this.raw.snapToGroundEnabled()}computeColliderMovement(e,t,n,r,i){let a=Z.intoRaw(t);this.raw.computeColliderMovement(this.params.dt,this.broadPhase.raw,this.narrowPhase.raw,this.bodies.raw,this.colliders.raw,e.handle,a,this._applyImpulsesToDynamicBodies,this._characterMass,n,r,this.colliders.castClosure(i)),a.free()}computedMovement(e){return this.raw.computedMovement(X),Z.fromBuffer(X,e)}computedGrounded(){return this.raw.computedGrounded()}numComputedCollisions(){return this.raw.numComputedCollisions()}computedCollision(e,t){if(this.raw.computedCollision(e,this.rawCharacterCollision)){let e=this.rawCharacterCollision;return t??=new fy,e.translationDeltaApplied(X),t.translationDeltaApplied=Z.fromBuffer(X,t.translationDeltaApplied),e.translationDeltaRemaining(X),t.translationDeltaRemaining=Z.fromBuffer(X,t.translationDeltaRemaining),t.toi=e.toi(),e.worldWitness1(X),t.witness1=Z.fromBuffer(X,t.witness1),e.worldWitness2(X),t.witness2=Z.fromBuffer(X,t.witness2),e.worldNormal1(X),t.normal1=Z.fromBuffer(X,t.normal1),e.worldNormal2(X),t.normal2=Z.fromBuffer(X,t.normal2),t.collider=this.colliders.get(e.handle()),t}return null}};{let e=u1||={};e[e.None=0]=`None`,e[e.LinX=1]=`LinX`,e[e.LinY=2]=`LinY`,e[e.LinZ=4]=`LinZ`,e[e.AngX=8]=`AngX`,e[e.AngY=16]=`AngY`,e[e.AngZ=32]=`AngZ`,e[e.AllLin=7]=`AllLin`,e[e.AllAng=56]=`AllAng`,e[e.All=63]=`All`}var my=class{constructor(e,t,n,r,i,a){this.params=e,this.bodies=t,this.raw=new mp(n,r,i,a)}free(){this.raw&&this.raw.free(),this.raw=void 0}setKp(e,t){this.raw.set_kp(e,t)}setKi(e,t){this.raw.set_kp(e,t)}setKd(e,t){this.raw.set_kp(e,t)}setAxes(e){this.raw.set_axes_mask(e)}resetIntegrals(){this.raw.reset_integrals()}applyLinearCorrection(e,t,n){let r=Z.intoRaw(t),i=Z.intoRaw(n);this.raw.apply_linear_correction(this.params.dt,this.bodies.raw,e.handle,r,i),r.free(),i.free()}applyAngularCorrection(e,t,n){let r=Q.intoRaw(t),i=Z.intoRaw(n);this.raw.apply_angular_correction(this.params.dt,this.bodies.raw,e.handle,r,i),r.free(),i.free()}linearCorrection(e,t,n,r){let i=Z.intoRaw(t),a=Z.intoRaw(n);return this.raw.linear_correction(this.params.dt,this.bodies.raw,e.handle,i,a,X),i.free(),a.free(),Z.fromBuffer(X,r)}angularCorrection(e,t,n,r){let i=Q.intoRaw(t),a=Z.intoRaw(n);return this.raw.angular_correction(this.params.dt,this.bodies.raw,e.handle,i,a,X),i.free(),a.free(),Z.fromBuffer(X,r)}},hy=class{constructor(e,t,n,r,i){this.raw=new np(e.handle),this.broadPhase=t,this.narrowPhase=n,this.bodies=r,this.colliders=i,this._chassis=e}free(){this.raw&&this.raw.free(),this.raw=void 0}updateVehicle(e,t,n,r){this.raw.update_vehicle(e,this.broadPhase.raw,this.narrowPhase.raw,this.bodies.raw,this.colliders.raw,t,n,this.colliders.castClosure(r))}currentVehicleSpeed(){return this.raw.current_vehicle_speed()}chassis(){return this._chassis}get indexUpAxis(){return this.raw.index_up_axis()}set indexUpAxis(e){this.raw.set_index_up_axis(e)}get indexForwardAxis(){return this.raw.index_forward_axis()}set setIndexForwardAxis(e){this.raw.set_index_forward_axis(e)}addWheel(e,t,n,r,i){let a=Z.intoRaw(e),o=Z.intoRaw(t),s=Z.intoRaw(n);this.raw.add_wheel(a,o,s,r,i),a.free(),o.free(),s.free()}numWheels(){return this.raw.num_wheels()}wheelChassisConnectionPointCs(e,t){return this.raw.wheel_chassis_connection_point_cs(e,X)?Z.fromBuffer(X,t):null}setWheelChassisConnectionPointCs(e,t){let n=Z.intoRaw(t);this.raw.set_wheel_chassis_connection_point_cs(e,n),n.free()}wheelSuspensionRestLength(e){return this.raw.wheel_suspension_rest_length(e)}setWheelSuspensionRestLength(e,t){this.raw.set_wheel_suspension_rest_length(e,t)}wheelMaxSuspensionTravel(e){return this.raw.wheel_max_suspension_travel(e)}setWheelMaxSuspensionTravel(e,t){this.raw.set_wheel_max_suspension_travel(e,t)}wheelRadius(e){return this.raw.wheel_radius(e)}setWheelRadius(e,t){this.raw.set_wheel_radius(e,t)}wheelSuspensionStiffness(e){return this.raw.wheel_suspension_stiffness(e)}setWheelSuspensionStiffness(e,t){this.raw.set_wheel_suspension_stiffness(e,t)}wheelSuspensionCompression(e){return this.raw.wheel_suspension_compression(e)}setWheelSuspensionCompression(e,t){this.raw.set_wheel_suspension_compression(e,t)}wheelSuspensionRelaxation(e){return this.raw.wheel_suspension_relaxation(e)}setWheelSuspensionRelaxation(e,t){this.raw.set_wheel_suspension_relaxation(e,t)}wheelMaxSuspensionForce(e){return this.raw.wheel_max_suspension_force(e)}setWheelMaxSuspensionForce(e,t){this.raw.set_wheel_max_suspension_force(e,t)}wheelBrake(e){return this.raw.wheel_brake(e)}setWheelBrake(e,t){this.raw.set_wheel_brake(e,t)}wheelSteering(e){return this.raw.wheel_steering(e)}setWheelSteering(e,t){this.raw.set_wheel_steering(e,t)}wheelEngineForce(e){return this.raw.wheel_engine_force(e)}setWheelEngineForce(e,t){this.raw.set_wheel_engine_force(e,t)}wheelDirectionCs(e,t){return this.raw.wheel_direction_cs(e,X)?Z.fromBuffer(X,t):null}setWheelDirectionCs(e,t){let n=Z.intoRaw(t);this.raw.set_wheel_direction_cs(e,n),n.free()}wheelAxleCs(e,t){return this.raw.wheel_axle_cs(e,X)?Z.fromBuffer(X,t):null}setWheelAxleCs(e,t){let n=Z.intoRaw(t);this.raw.set_wheel_axle_cs(e,n),n.free()}wheelFrictionSlip(e){return this.raw.wheel_friction_slip(e)}setWheelFrictionSlip(e,t){this.raw.set_wheel_friction_slip(e,t)}wheelSideFrictionStiffness(e){return this.raw.wheel_side_friction_stiffness(e)}setWheelSideFrictionStiffness(e,t){this.raw.set_wheel_side_friction_stiffness(e,t)}wheelRotation(e){return this.raw.wheel_rotation(e)}wheelForwardImpulse(e){return this.raw.wheel_forward_impulse(e)}wheelSideImpulse(e){return this.raw.wheel_side_impulse(e)}wheelSuspensionForce(e){return this.raw.wheel_suspension_force(e)}wheelContactNormal(e,t){return this.raw.wheel_contact_normal_ws(e,X)?Z.fromBuffer(X,t):null}wheelContactPoint(e,t){return this.raw.wheel_contact_point_ws(e,X)?Z.fromBuffer(X,t):null}wheelSuspensionLength(e){return this.raw.wheel_suspension_length(e)}wheelHardPoint(e,t){return this.raw.wheel_hard_point_ws(e,X)?Z.fromBuffer(X,t):null}wheelIsInContact(e){return this.raw.wheel_is_in_contact(e)}wheelGroundObject(e){return this.colliders.get(this.raw.wheel_ground_object(e))}},gy=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p){this.gravity=e,this.integrationParameters=new u2(t),this.islands=new f4(n),this.broadPhase=new rv(r),this.narrowPhase=new iv(i),this.bodies=new f0(a),this.colliders=new r2(o),this.impulseJoints=new r4(c),this.multibodyJoints=new u4(l),this.softBodies=new p4(s),this.ccdSolver=new d4(u),this.physicsPipeline=new cy(d),this.serializationPipeline=new ly(f),this.debugRenderPipeline=new dy(p),this.characterControllers=new Set,this.pidControllers=new Set,this.vehicleControllers=new Set,this.impulseJoints.finalizeDeserialization(this.bodies),this.bodies.finalizeDeserialization(this.colliders),this.colliders.finalizeDeserialization(this.bodies),this.softBodies.finalizeDeserialization(this.bodies,this.colliders)}free(){this.integrationParameters.free(),this.islands.free(),this.broadPhase.free(),this.narrowPhase.free(),this.bodies.free(),this.colliders.free(),this.impulseJoints.free(),this.multibodyJoints.free(),this.softBodies.free(),this.ccdSolver.free(),this.physicsPipeline.free(),this.serializationPipeline.free(),this.debugRenderPipeline.free(),this.characterControllers.forEach((e=>e.free())),this.pidControllers.forEach((e=>e.free())),this.vehicleControllers.forEach((e=>e.free())),this.integrationParameters=void 0,this.islands=void 0,this.broadPhase=void 0,this.narrowPhase=void 0,this.bodies=void 0,this.colliders=void 0,this.ccdSolver=void 0,this.impulseJoints=void 0,this.multibodyJoints=void 0,this.softBodies=void 0,this.physicsPipeline=void 0,this.serializationPipeline=void 0,this.debugRenderPipeline=void 0,this.characterControllers=void 0,this.pidControllers=void 0,this.vehicleControllers=void 0}static fromRaw(t){return t?new e(Z.fromRaw(t.takeGravity()),t.takeIntegrationParameters(),t.takeIslandManager(),t.takeBroadPhase(),t.takeNarrowPhase(),t.takeBodies(),t.takeColliders(),t.takeSoftBodies(),t.takeImpulseJoints(),t.takeMultibodyJoints()):null}takeSnapshot(){return this.serializationPipeline.serializeAll(this.gravity,this.integrationParameters,this.islands,this.broadPhase,this.narrowPhase,this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints)}static restoreSnapshot(e){return new ly().deserializeAll(e)}debugRender(e,t){return this.debugRenderPipeline.render(this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints,this.narrowPhase,e,t),new uy(this.debugRenderPipeline.vertices,this.debugRenderPipeline.colors)}step(e,t){this.physicsPipeline.step(this.gravity,this.integrationParameters,this.islands,this.broadPhase,this.narrowPhase,this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints,this.ccdSolver,e,t),this.mapNewSoftBodies()}mapNewSoftBodies(){this.softBodies.mapNewSoftBodies(this.bodies,this.colliders),this.bodies.mapNewBodies(this.colliders),this.colliders.mapNewColliders(this.bodies),this.bodies.unmapRemovedBodies(),this.colliders.unmapRemovedColliders(),this.impulseJoints.unmapRemovedJoints(),this.multibodyJoints.unmapRemovedJoints()}propagateModifiedBodyPositionsToColliders(){this.bodies.raw.propagateModifiedBodyPositionsToColliders(this.colliders.raw)}get timestep(){return this.integrationParameters.dt}set timestep(e){this.integrationParameters.dt=e}get lengthUnit(){return this.integrationParameters.lengthUnit}set lengthUnit(e){this.integrationParameters.lengthUnit=e}get numSolverIterations(){return this.integrationParameters.numSolverIterations}set numSolverIterations(e){this.integrationParameters.numSolverIterations=e}get numInternalPgsIterations(){return this.integrationParameters.numInternalPgsIterations}set numInternalPgsIterations(e){this.integrationParameters.numInternalPgsIterations=e}get maxCcdSubsteps(){return this.integrationParameters.maxCcdSubsteps}set maxCcdSubsteps(e){this.integrationParameters.maxCcdSubsteps=e}createRigidBody(e){return this.bodies.createRigidBody(this.colliders,e)}createCharacterController(e){let t=new py(e,this.integrationParameters,this.broadPhase,this.narrowPhase,this.bodies,this.colliders);return this.characterControllers.add(t),t}removeCharacterController(e){this.characterControllers.delete(e),e.free()}createPidController(e,t,n,r){let i=new my(this.integrationParameters,this.bodies,e,t,n,r);return this.pidControllers.add(i),i}removePidController(e){this.pidControllers.delete(e),e.free()}createVehicleController(e){let t=new hy(e,this.broadPhase,this.narrowPhase,this.bodies,this.colliders);return this.vehicleControllers.add(t),t}removeVehicleController(e){this.vehicleControllers.delete(e),e.free()}createCollider(e,t){let n=t?t.handle:void 0;return this.colliders.createCollider(this.bodies,e,n)}createSoftBody(e){return this.softBodies.createSoftBody(this.bodies,this.colliders,e)}createDeformableCollider(e,t,n){return this.colliders.createDeformableCollider(this.bodies,this.softBodies,e,t,n.handle)}addSoftBodyCluster(e,t){return this.softBodies.addCluster(e.handle,t,this.bodies,this.colliders)}removeSoftBodyCluster(e,t){return this.softBodies.removeCluster(e.handle,t,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}tearSoftBody(e,t,n){return this.softBodies.tear(e.handle,t,n,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}cutSoftBody(e,t){return this.softBodies.cut(e.handle,t,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}wakeUpSoftBody(e,t){this.softBodies.wakeUp(e.handle,this.bodies,t)}createImpulseJoint(e,t,n,r){return this.impulseJoints.createJoint(this.bodies,e,t.handle,n.handle,r)}createMultibodyJoint(e,t,n,r){return this.multibodyJoints.createJoint(e,t.handle,n.handle,r)}getRigidBody(e){return this.bodies.get(e)}getCollider(e){return this.colliders.get(e)}getImpulseJoint(e){return this.impulseJoints.get(e)}getMultibodyJoint(e){return this.multibodyJoints.get(e)}getSoftBody(e){return this.softBodies.get(e)}removeRigidBody(e){this.bodies&&this.bodies.remove(e.handle,this.islands,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints)}removeSoftBody(e){this.softBodies&&this.softBodies.remove(e.handle,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}removeCollider(e,t){this.colliders&&this.colliders.remove(e.handle,this.islands,this.bodies,this.softBodies,t)}removeImpulseJoint(e,t){this.impulseJoints&&this.impulseJoints.remove(e.handle,t)}removeMultibodyJoint(e,t){this.impulseJoints&&this.multibodyJoints.remove(e.handle,t)}forEachCollider(e){this.colliders.forEach(e)}forEachRigidBody(e){this.bodies.forEach(e)}forEachActiveRigidBody(e){this.bodies.forEachActiveRigidBody(this.islands,e)}forEachSoftBody(e){this.softBodies.forEach(e)}castRay(e,t,n,r,i,a,o,s){return this.broadPhase.castRay(this.narrowPhase,this.bodies,this.colliders,e,t,n,r,i,a?a.handle:null,o?o.handle:null,this.colliders.castClosure(s))}castRayAndGetNormal(e,t,n,r,i,a,o,s){return this.broadPhase.castRayAndGetNormal(this.narrowPhase,this.bodies,this.colliders,e,t,n,r,i,a?a.handle:null,o?o.handle:null,this.colliders.castClosure(s))}intersectionsWithRay(e,t,n,r,i,a,o,s,c){this.broadPhase.intersectionsWithRay(this.narrowPhase,this.bodies,this.colliders,e,t,n,r,i,a,o?o.handle:null,s?s.handle:null,this.colliders.castClosure(c))}intersectionWithShape(e,t,n,r,i,a,o,s){let c=this.broadPhase.intersectionWithShape(this.narrowPhase,this.bodies,this.colliders,e,t,n,r,i,a?a.handle:null,o?o.handle:null,this.colliders.castClosure(s));return c==null?null:this.colliders.get(c)}projectPoint(e,t,n,r,i,a,o){return this.broadPhase.projectPoint(this.narrowPhase,this.bodies,this.colliders,e,t,n,r,i?i.handle:null,a?a.handle:null,this.colliders.castClosure(o))}projectPointAndGetFeature(e,t,n,r,i,a){return this.broadPhase.projectPointAndGetFeature(this.narrowPhase,this.bodies,this.colliders,e,t,n,r?r.handle:null,i?i.handle:null,this.colliders.castClosure(a))}intersectionsWithPoint(e,t,n,r,i,a,o){this.broadPhase.intersectionsWithPoint(this.narrowPhase,this.bodies,this.colliders,e,this.colliders.castClosure(t),n,r,i?i.handle:null,a?a.handle:null,this.colliders.castClosure(o))}castShape(e,t,n,r,i,a,o,s,c,l,u,d){return this.broadPhase.castShape(this.narrowPhase,this.bodies,this.colliders,e,t,n,r,i,a,o,s,c,l?l.handle:null,u?u.handle:null,this.colliders.castClosure(d))}intersectionsWithShape(e,t,n,r,i,a,o,s,c){this.broadPhase.intersectionsWithShape(this.narrowPhase,this.bodies,this.colliders,e,t,n,this.colliders.castClosure(r),i,a,o?o.handle:null,s?s.handle:null,this.colliders.castClosure(c))}collidersWithAabbIntersectingAabb(e,t,n){this.broadPhase.collidersWithAabbIntersectingAabb(this.narrowPhase,this.bodies,this.colliders,e,t,this.colliders.castClosure(n))}contactPairsWith(e,t){this.narrowPhase.contactPairsWith(e.handle,this.colliders.castClosure(t))}intersectionPairsWith(e,t){this.narrowPhase.intersectionPairsWith(e.handle,this.colliders.castClosure(t))}contactPair(e,t,n){this.narrowPhase.contactPair(e.handle,t.handle,this.bodies,n)}intersectionPair(e,t){return this.narrowPhase.intersectionPair(e.handle,t.handle)}set profilerEnabled(e){this.physicsPipeline.raw.set_profiler_enabled(e)}get profilerEnabled(){return this.physicsPipeline.raw.is_profiler_enabled()}timingStep(){return this.physicsPipeline.raw.timing_step()}timingCollisionDetection(){return this.physicsPipeline.raw.timing_collision_detection()}timingBroadPhase(){return this.physicsPipeline.raw.timing_broad_phase()}timingNarrowPhase(){return this.physicsPipeline.raw.timing_narrow_phase()}timingSolver(){return this.physicsPipeline.raw.timing_solver()}timingVelocityAssembly(){return this.physicsPipeline.raw.timing_velocity_assembly()}timingVelocityResolution(){return this.physicsPipeline.raw.timing_velocity_resolution()}timingVelocityUpdate(){return this.physicsPipeline.raw.timing_velocity_update()}timingVelocityWriteback(){return this.physicsPipeline.raw.timing_velocity_writeback()}timingCcd(){return this.physicsPipeline.raw.timing_ccd()}timingCcdToiComputation(){return this.physicsPipeline.raw.timing_ccd_toi_computation()}timingCcdBroadPhase(){return this.physicsPipeline.raw.timing_ccd_broad_phase()}timingCcdNarrowPhase(){return this.physicsPipeline.raw.timing_ccd_narrow_phase()}timingCcdSolver(){return this.physicsPipeline.raw.timing_ccd_solver()}timingIslandConstruction(){return this.physicsPipeline.raw.timing_island_construction()}timingUserChanges(){return this.physicsPipeline.raw.timing_user_changes()}};{let e=d1||={};e[e.NONE=0]=`NONE`,e[e.COLLISION_EVENTS=1]=`COLLISION_EVENTS`,e[e.CONTACT_FORCE_EVENTS=2]=`CONTACT_FORCE_EVENTS`}var _y=class{free(){this.raw&&this.raw.free(),this.raw=void 0}collider1(){return this.raw.collider1()}collider2(){return this.raw.collider2()}totalForce(e){return this.raw.total_force(X),Z.fromBuffer(X,e)}totalForceMagnitude(){return this.raw.total_force_magnitude()}maxForceDirection(e){return this.raw.max_force_direction(X),Z.fromBuffer(X,e)}maxForceMagnitude(){return this.raw.max_force_magnitude()}},e2=class{constructor(e,t){this.raw=t||new rp(e)}free(){this.raw&&this.raw.free(),this.raw=void 0}drainCollisionEvents(e){this.raw.drainCollisionEvents(e)}drainContactForceEvents(e){let t=new _y;this.raw.drainContactForceEvents((n=>{t.raw=n,e(t),t.free()}))}drainSoftBodyTearEvents(e){let t=new l2;this.raw.drainSoftBodyTearEvents((n=>{t.raw=n,e(t),t.free()}))}clear(){this.raw.clear()}};(function(e){e[e.NONE=0]=`NONE`,e[e.FILTER_CONTACT_PAIRS=1]=`FILTER_CONTACT_PAIRS`,e[e.FILTER_INTERSECTION_PAIRS=2]=`FILTER_INTERSECTION_PAIRS`})(f1||={}),function(e){e[e.EMPTY=0]=`EMPTY`,e[e.COMPUTE_IMPULSE=1]=`COMPUTE_IMPULSE`}(p1||={}),function(e){e[e.EXCLUDE_FIXED=1]=`EXCLUDE_FIXED`,e[e.EXCLUDE_KINEMATIC=2]=`EXCLUDE_KINEMATIC`,e[e.EXCLUDE_DYNAMIC=4]=`EXCLUDE_DYNAMIC`,e[e.EXCLUDE_SENSORS=8]=`EXCLUDE_SENSORS`,e[e.EXCLUDE_SOLIDS=16]=`EXCLUDE_SOLIDS`,e[e.ONLY_DYNAMIC=3]=`ONLY_DYNAMIC`,e[e.ONLY_KINEMATIC=5]=`ONLY_KINEMATIC`,e[e.ONLY_FIXED=6]=`ONLY_FIXED`}(m1||={}),function(e){e[e.DYNAMIC_DYNAMIC=1]=`DYNAMIC_DYNAMIC`,e[e.DYNAMIC_KINEMATIC=12]=`DYNAMIC_KINEMATIC`,e[e.DYNAMIC_FIXED=2]=`DYNAMIC_FIXED`,e[e.KINEMATIC_KINEMATIC=52224]=`KINEMATIC_KINEMATIC`,e[e.KINEMATIC_FIXED=8704]=`KINEMATIC_FIXED`,e[e.FIXED_FIXED=32]=`FIXED_FIXED`,e[e.DEFAULT=15]=`DEFAULT`,e[e.ALL=60943]=`ALL`}(h1||={});var t2=class{constructor(e,t,n,r){this.colliderSet=e,this.handle=t,this._parent=n,this._shape=r}finalizeDeserialization(e){this.handle!=null&&(this._parent=e.get(this.colliderSet.raw.coParent(this.handle)))}ensureShapeIsCached(){this._shape||=$.fromRaw(this.colliderSet.raw,this.handle)}get shape(){return this.ensureShapeIsCached(),this._shape}clearShapeCache(){this._shape=null}isValid(){return this.colliderSet.raw.contains(this.handle)}translation(e){return this.colliderSet.raw.coTranslation(this.handle,X),Z.fromBuffer(X,e)}translationWrtParent(e){return this.colliderSet.raw.coTranslationWrtParent(this.handle,X)?Z.fromBuffer(X,e):null}rotation(e){return this.colliderSet.raw.coRotation(this.handle,X),Q.fromBuffer(X,e)}rotationWrtParent(e){return this.colliderSet.raw.coRotationWrtParent(this.handle,X)?Q.fromBuffer(X,e):null}isSensor(){return this.colliderSet.raw.coIsSensor(this.handle)}setSensor(e){this.colliderSet.raw.coSetSensor(this.handle,e)}setShape(e){let t=e.intoRaw();this.colliderSet.raw.coSetShape(this.handle,t),t.free(),this._shape=e}setEnabled(e){this.colliderSet.raw.coSetEnabled(this.handle,e)}isEnabled(){return this.colliderSet.raw.coIsEnabled(this.handle)}setRestitution(e){this.colliderSet.raw.coSetRestitution(this.handle,e)}setFriction(e){this.colliderSet.raw.coSetFriction(this.handle,e)}frictionCombineRule(){return this.colliderSet.raw.coFrictionCombineRule(this.handle)}setFrictionCombineRule(e){this.colliderSet.raw.coSetFrictionCombineRule(this.handle,e)}restitutionCombineRule(){return this.colliderSet.raw.coRestitutionCombineRule(this.handle)}setRestitutionCombineRule(e){this.colliderSet.raw.coSetRestitutionCombineRule(this.handle,e)}setCollisionGroups(e){this.colliderSet.raw.coSetCollisionGroups(this.handle,e)}setSolverGroups(e){this.colliderSet.raw.coSetSolverGroups(this.handle,e)}contactSkin(){return this.colliderSet.raw.coContactSkin(this.handle)}setContactSkin(e){return this.colliderSet.raw.coSetContactSkin(this.handle,e)}activeHooks(){return this.colliderSet.raw.coActiveHooks(this.handle)}setActiveHooks(e){this.colliderSet.raw.coSetActiveHooks(this.handle,e)}activeEvents(){return this.colliderSet.raw.coActiveEvents(this.handle)}setActiveEvents(e){this.colliderSet.raw.coSetActiveEvents(this.handle,e)}activeCollisionTypes(){return this.colliderSet.raw.coActiveCollisionTypes(this.handle)}setContactForceEventThreshold(e){return this.colliderSet.raw.coSetContactForceEventThreshold(this.handle,e)}contactForceEventThreshold(){return this.colliderSet.raw.coContactForceEventThreshold(this.handle)}setActiveCollisionTypes(e){this.colliderSet.raw.coSetActiveCollisionTypes(this.handle,e)}setDensity(e){this.colliderSet.raw.coSetDensity(this.handle,e)}setMass(e){this.colliderSet.raw.coSetMass(this.handle,e)}setMassProperties(e,t,n,r){let i=Z.intoRaw(t),a=Z.intoRaw(n),o=Q.intoRaw(r);this.colliderSet.raw.coSetMassProperties(this.handle,e,i,a,o),i.free(),a.free(),o.free()}setTranslation(e){this.colliderSet.raw.coSetTranslation(this.handle,e.x,e.y,e.z)}setTranslationWrtParent(e){this.colliderSet.raw.coSetTranslationWrtParent(this.handle,e.x,e.y,e.z)}setRotation(e){this.colliderSet.raw.coSetRotation(this.handle,e.x,e.y,e.z,e.w)}setRotationWrtParent(e){this.colliderSet.raw.coSetRotationWrtParent(this.handle,e.x,e.y,e.z,e.w)}shapeType(){return this.colliderSet.raw.coShapeType(this.handle)}halfExtents(e){return this.colliderSet.raw.coHalfExtents(this.handle,X)?Z.fromBuffer(X,e):null}setHalfExtents(e){let t=Z.intoRaw(e);this.colliderSet.raw.coSetHalfExtents(this.handle,t)}radius(){return this.colliderSet.raw.coRadius(this.handle)}setRadius(e){this.colliderSet.raw.coSetRadius(this.handle,e)}roundRadius(){return this.colliderSet.raw.coRoundRadius(this.handle)}setRoundRadius(e){this.colliderSet.raw.coSetRoundRadius(this.handle,e)}halfHeight(){return this.colliderSet.raw.coHalfHeight(this.handle)}setHalfHeight(e){this.colliderSet.raw.coSetHalfHeight(this.handle,e)}setVoxel(e,t,n,r){this.colliderSet.raw.coSetVoxel(this.handle,e,t,n,r),this._shape=null}propagateVoxelChange(e,t,n,r,i,a,o){this.colliderSet.raw.coPropagateVoxelChange(this.handle,e.handle,t,n,r,i,a,o),this._shape=null}combineVoxelStates(e,t,n,r){this.colliderSet.raw.coCombineVoxelStates(this.handle,e.handle,t,n,r),this._shape=null}vertices(){return this.colliderSet.raw.coVertices(this.handle)}indices(){return this.colliderSet.raw.coIndices(this.handle)}heightfieldHeights(){return this.colliderSet.raw.coHeightfieldHeights(this.handle)}heightfieldScale(e){return this.colliderSet.raw.coHeightfieldScale(this.handle,X)?Z.fromBuffer(X,e):null}heightfieldNRows(){return this.colliderSet.raw.coHeightfieldNRows(this.handle)}heightfieldNCols(){return this.colliderSet.raw.coHeightfieldNCols(this.handle)}parent(){return this._parent}softBody(){let e=this.colliderSet.raw.coSoftBody(this.handle);return e===void 0?null:e}isDeformable(){return this.colliderSet.raw.coIsDeformable(this.handle)}friction(){return this.colliderSet.raw.coFriction(this.handle)}restitution(){return this.colliderSet.raw.coRestitution(this.handle)}density(){return this.colliderSet.raw.coDensity(this.handle)}mass(){return this.colliderSet.raw.coMass(this.handle)}volume(){return this.colliderSet.raw.coVolume(this.handle)}collisionGroups(){return this.colliderSet.raw.coCollisionGroups(this.handle)}solverGroups(){return this.colliderSet.raw.coSolverGroups(this.handle)}containsPoint(e){let t=Z.intoRaw(e),n=this.colliderSet.raw.coContainsPoint(this.handle,t);return t.free(),n}projectPoint(e,t,n){let r=Z.intoRaw(e),i=_0.fromBuffer(this.colliderSet.raw.coProjectPoint(this.handle,r,t),n);return r.free(),i}intersectsRay(e,t){let n=Z.intoRaw(e.origin),r=Z.intoRaw(e.dir),i=this.colliderSet.raw.coIntersectsRay(this.handle,n,r,t);return n.free(),r.free(),i}castShape(e,t,n,r,i,a,o,s,c){let l=Z.intoRaw(e),u=Z.intoRaw(n),d=Q.intoRaw(r),f=Z.intoRaw(i),p=t.intoRaw(),m=this.colliderSet.raw.coCastShape(this.handle,l,p,u,d,f,a,o,s),h=null;return m&&(m.getComponents(X),h=tv.fromBuffer(null,X,c),m.free()),l.free(),u.free(),d.free(),f.free(),p.free(),h}castCollider(e,t,n,r,i,a,o){let s=Z.intoRaw(e),c=Z.intoRaw(n),l=this.colliderSet.raw.coCastCollider(this.handle,s,t.handle,c,r,i,a),u=null;if(l){let e=l.colliderHandle();l.getComponents(X),u=nv.fromBuffer(this.colliderSet.get(e),X,o),l.free()}return s.free(),c.free(),u}intersectsShape(e,t,n){let r=Z.intoRaw(t),i=Q.intoRaw(n),a=e.intoRaw(),o=this.colliderSet.raw.coIntersectsShape(this.handle,a,r,i);return r.free(),i.free(),a.free(),o}contactShape(e,t,n,r,i){let a=Z.intoRaw(t),o=Q.intoRaw(n),s=e.intoRaw(),c=ov.fromBuffer(this.colliderSet.raw.coContactShape(this.handle,s,a,o,r),i);return a.free(),o.free(),s.free(),c}contactCollider(e,t,n){return ov.fromBuffer(this.colliderSet.raw.coContactCollider(this.handle,e.handle,t),n)}castRay(e,t,n){let r=Z.intoRaw(e.origin),i=Z.intoRaw(e.dir),a=this.colliderSet.raw.coCastRay(this.handle,r,i,t,n);return r.free(),i.free(),a}castRayAndGetNormal(e,t,n,r){let i=Z.intoRaw(e.origin),a=Z.intoRaw(e.dir),o=m0.fromBuffer(this.colliderSet.raw.coCastRayAndGetNormal(this.handle,i,a,t,n),r);return i.free(),a.free(),o}};{let e=g1||={};e[e.Density=0]=`Density`,e[e.Mass=1]=`Mass`,e[e.MassProps=2]=`MassProps`}var n2=class e{constructor(e){this.enabled=!0,this.shape=e,this.massPropsMode=g1.Density,this.density=1,this.friction=.5,this.restitution=0,this.rotation=Q.identity(),this.translation=Z.zeros(),this.isSensor=!1,this.collisionGroups=0xffffffff,this.solverGroups=0xffffffff,this.frictionCombineRule=c0.Average,this.restitutionCombineRule=c0.Average,this.activeCollisionTypes=h1.DEFAULT,this.activeEvents=d1.NONE,this.activeHooks=f1.NONE,this.mass=0,this.centerOfMass=Z.zeros(),this.contactForceEventThreshold=0,this.contactSkin=0,this.principalAngularInertia=Z.zeros(),this.angularInertiaLocalFrame=Q.identity()}static ball(t){let n=new sv(t);return new e(n)}static capsule(t,n){let r=new dv(t,n);return new e(r)}static segment(t,n){let r=new fv(t,n);return new e(r)}static triangle(t,n,r){let i=new pv(t,n,r);return new e(i)}static roundTriangle(t,n,r,i){let a=new mv(t,n,r,i);return new e(a)}static polyline(t,n,r){let i=new hv(t,n,r);return new e(i)}static voxels(t,n){let r=new gv(t,n);return new e(r)}static trimesh(t,n,r){let i=new ey(t,n,r);return new e(i)}static cuboid(t,n,r){let i=new lv(t,n,r);return new e(i)}static roundCuboid(t,n,r,i){let a=new uv(t,n,r,i);return new e(a)}static heightfield(t,n,r,i,a){let o=new ry(t,n,r,i,a);return new e(o)}static cylinder(t,n){let r=new iy(t,n);return new e(r)}static roundCylinder(t,n,r){let i=new ay(t,n,r);return new e(i)}static cone(t,n){let r=new oy(t,n);return new e(r)}static roundCone(t,n,r){let i=new sy(t,n,r);return new e(i)}static convexHull(t){let n=new ty(t,null);return new e(n)}static convexMesh(t,n){let r=new ty(t,n);return new e(r)}static roundConvexHull(t,n){let r=new ny(t,null,n);return new e(r)}static roundConvexMesh(t,n,r){let i=new ny(t,n,r);return new e(i)}static compound(t,n,r,i){let a=new _v(t,n,r,i);return new e(a)}static convexDecomposition(t,n,r,i){let a,o=i??0;if(r){let e=new um;r.alpha!==void 0&&(e.alpha=r.alpha),r.beta!==void 0&&(e.beta=r.beta),r.concavity!==void 0&&(e.concavity=r.concavity),r.planeDownsampling!==void 0&&(e.plane_downsampling=r.planeDownsampling),r.convexHullDownsampling!==void 0&&(e.convex_hull_downsampling=r.convexHullDownsampling),r.maxConvexHulls!==void 0&&(e.max_convex_hulls=r.maxConvexHulls),r.resolution!==void 0&&(e.resolution=r.resolution),r.convexHullApproximation!==void 0&&(e.convex_hull_approximation=r.convexHullApproximation),a=F.convexDecompositionWithParams(t,n,e,o),e.free()}else a=F.convexDecomposition(t,n,o);if(!a)return null;let s=$.fromRawShape(a);return new e(s)}setTranslation(e,t,n){if(typeof e!=`number`||typeof t!=`number`||typeof n!=`number`)throw TypeError(`The translation components must be numbers.`);return this.translation={x:e,y:t,z:n},this}setRotation(e){return Q.copy(this.rotation,e),this}setSensor(e){return this.isSensor=e,this}setEnabled(e){return this.enabled=e,this}setContactSkin(e){return this.contactSkin=e,this}setDensity(e){return this.massPropsMode=g1.Density,this.density=e,this}setMass(e){return this.massPropsMode=g1.Mass,this.mass=e,this}setMassProperties(e,t,n,r){return this.massPropsMode=g1.MassProps,this.mass=e,Z.copy(this.centerOfMass,t),Z.copy(this.principalAngularInertia,n),Q.copy(this.angularInertiaLocalFrame,r),this}setRestitution(e){return this.restitution=e,this}setFriction(e){return this.friction=e,this}setFrictionCombineRule(e){return this.frictionCombineRule=e,this}setRestitutionCombineRule(e){return this.restitutionCombineRule=e,this}setCollisionGroups(e){return this.collisionGroups=e,this}setSolverGroups(e){return this.solverGroups=e,this}setActiveHooks(e){return this.activeHooks=e,this}setActiveEvents(e){return this.activeEvents=e,this}setActiveCollisionTypes(e){return this.activeCollisionTypes=e,this}setContactForceEventThreshold(e){return this.contactForceEventThreshold=e,this}},r2=class{constructor(e){this.raw=e||new M,this.map=new d0,e&&e.forEachColliderHandle((e=>{this.map.set(e,new t2(this,e,null))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}castClosure(e){return t=>e?e(this.get(t)):void 0}finalizeDeserialization(e){this.map.forEach((t=>t.finalizeDeserialization(e)))}createCollider(e,t,n){let r=n!=null&&n!=null;if(r&&isNaN(n))throw Error(`Cannot create a collider with a parent rigid-body handle that is not a number.`);let i=t.shape.intoRaw(),a=Z.intoRaw(t.translation),o=Q.intoRaw(t.rotation),s=Z.intoRaw(t.centerOfMass),c=Z.intoRaw(t.principalAngularInertia),l=Q.intoRaw(t.angularInertiaLocalFrame),u=this.raw.createCollider(t.enabled,i,a,o,t.massPropsMode,t.mass,s,c,l,t.density,t.friction,t.restitution,t.frictionCombineRule,t.restitutionCombineRule,t.isSensor,t.collisionGroups,t.solverGroups,t.activeCollisionTypes,t.activeHooks,t.activeEvents,t.contactForceEventThreshold,t.contactSkin,r,r?n:0,e.raw);i.free(),a.free(),o.free(),s.free(),c.free(),l.free();let d=r?e.get(n):null,f=new t2(this,u,d,t.shape);return this.map.set(u,f),f}createDeformableCollider(e,t,n,r,i){let a=n.shape.intoRaw(),o=Z.intoRaw(n.translation),s=Q.intoRaw(n.rotation),c=Z.intoRaw(n.centerOfMass),l=Z.intoRaw(n.principalAngularInertia),u=Q.intoRaw(n.angularInertiaLocalFrame),d=this.raw.createDeformableCollider(n.enabled,a,o,s,n.massPropsMode,n.mass,c,l,u,n.density,n.friction,n.restitution,n.frictionCombineRule,n.restitutionCombineRule,n.isSensor,n.collisionGroups,n.solverGroups,n.activeCollisionTypes,n.activeHooks,n.activeEvents,n.contactForceEventThreshold,n.contactSkin,r.rawMode(),r.particles,r.eps,r.selfContacts,i,e.raw,t.raw);if(a.free(),o.free(),s.free(),c.free(),l.free(),u.free(),d===void 0)return null;let f=e.get(i),p=new t2(this,d,f,n.shape);return this.map.set(d,p),p}mapNewColliders(e){this.raw.forEachColliderHandle((t=>{if(!this.map.get(t)){let n=this.raw.coParent(t),r=n===void 0?null:e.get(n);this.map.set(t,new t2(this,t,r))}}))}unmapRemovedColliders(){for(let e of this.map.getAll())this.raw.contains(e.handle)||this.map.delete(e.handle)}remove(e,t,n,r,i){this.raw.remove(e,t.raw,n.raw,r.raw,i),this.unmap(e)}unmap(e){this.map.delete(e)}get(e){return this.map.get(e)}len(){return this.map.len()}contains(e){return this.get(e)!=null}forEach(e){this.map.forEach(e)}getAll(){return this.map.getAll()}};(function(e){e[e.Volume=0]=`Volume`,e[e.Corotational=1]=`Corotational`,e[e.NeoHookean=2]=`NeoHookean`})(_1||={}),function(e){e[e.Both=0]=`Both`,e[e.Compression=1]=`Compression`,e[e.Tension=2]=`Tension`}(e0||={}),function(e){e[e.Constraints=0]=`Constraints`,e[e.Fem=1]=`Fem`}(t0||={}),function(e){e[e.Keep=0]=`Keep`,e[e.StandDown=1]=`StandDown`,e[e.AlongNormal=2]=`AlongNormal`}(n0||={});var i2=class e{constructor(){e.copyFromRaw(this,new lm,!0)}static fromRaw(t){let n=new e;return e.copyFromRaw(n,t,!0),n}static copyFromRaw(e,t,n){e.authoredVelocityMargin=t.authoredVelocityMargin,e.edgeSpeculation=t.edgeSpeculation,e.invertedCellDetection=t.invertedCellDetection,e.selfCrossingDetection=t.selfCrossingDetection,e.detectionMotionGating=t.detectionMotionGating,e.crossBodyDetection=t.crossBodyDetection,e.selfStandDown=t.selfStandDown,e.crossBodyExpelGate=t.crossBodyExpelGate,e.edgeStandDown=t.edgeStandDown,e.crossingRepulsion=t.crossingRepulsion,e.crossingRepulsionGuide=t.crossingRepulsionGuide,e.crossingRepulsionSelfGuide=t.crossingRepulsionSelfGuide,e.overlapConstraints=t.overlapConstraints,e.overlapRigid=t.overlapRigid,e.overlapSkipSelfTangled=t.overlapSkipSelfTangled,e.overlapEdgeStandDown=t.overlapEdgeStandDown,e.overlapSkinVolume=t.overlapSkinVolume,e.overlapSelfRegions=t.overlapSelfRegions,e.overlapNormalPush=t.overlapNormalPush,e.overlapMultiVolume=t.overlapMultiVolume,e.recoveryPace=t.recoveryPace,e.overlapConstraintPace=t.overlapConstraintPace,e.overlapKeptDepth=t.overlapKeptDepth,e.overlapProgressMargin=t.overlapProgressMargin,e.overlapSplit=t.overlapSplit,e.overlapPatience=t.overlapPatience,e.overlapPatchConstraints=t.overlapPatchConstraints,n&&t.free()}intoRaw(){let e=new lm;return e.authoredVelocityMargin=this.authoredVelocityMargin,e.edgeSpeculation=this.edgeSpeculation,e.invertedCellDetection=this.invertedCellDetection,e.selfCrossingDetection=this.selfCrossingDetection,e.detectionMotionGating=this.detectionMotionGating,e.crossBodyDetection=this.crossBodyDetection,e.selfStandDown=this.selfStandDown,e.crossBodyExpelGate=this.crossBodyExpelGate,e.edgeStandDown=this.edgeStandDown,e.crossingRepulsion=this.crossingRepulsion,e.crossingRepulsionGuide=this.crossingRepulsionGuide,e.crossingRepulsionSelfGuide=this.crossingRepulsionSelfGuide,e.overlapConstraints=this.overlapConstraints,e.overlapRigid=this.overlapRigid,e.overlapSkipSelfTangled=this.overlapSkipSelfTangled,e.overlapEdgeStandDown=this.overlapEdgeStandDown,e.overlapSkinVolume=this.overlapSkinVolume,e.overlapSelfRegions=this.overlapSelfRegions,e.overlapNormalPush=this.overlapNormalPush,e.overlapMultiVolume=this.overlapMultiVolume,e.recoveryPace=this.recoveryPace,e.overlapConstraintPace=this.overlapConstraintPace,e.overlapKeptDepth=this.overlapKeptDepth,e.overlapProgressMargin=this.overlapProgressMargin,e.overlapSplit=this.overlapSplit,e.overlapPatience=this.overlapPatience,e.overlapPatchConstraints=this.overlapPatchConstraints,e}};{let e=r0||={};e[e.Direct=0]=`Direct`,e[e.DirectByPosition=1]=`DirectByPosition`,e[e.Skinned=2]=`Skinned`}var a2=class e{constructor(e){this.mode=e,this.particles=new Uint32Array,this.eps=0,this.selfContacts=!1}static direct(t){let n=new e(r0.Direct);return n.particles=Uint32Array.from(t),n}static directByPosition(t){let n=new e(r0.DirectByPosition);return n.eps=t,n}static skinned(){return new e(r0.Skinned)}setSelfContacts(e){return this.selfContacts=e,this}rawMode(){return this.mode}},o2=class e{constructor(){e.copyFromRaw(this,new om,!0)}static uniform(t,n){let r=new e,i=om.uniform(t,n);return e.copyFromRaw(r,i,!0),r}static fromRaw(t){let n=new e;return e.copyFromRaw(n,t,!0),n}static copyFromRaw(e,t,n){e.edgeSoftness={naturalFrequency:t.edgeFrequency,dampingRatio:t.edgeDampingRatio},e.bendSoftness={naturalFrequency:t.bendFrequency,dampingRatio:t.bendDampingRatio},e.volumeSoftness={naturalFrequency:t.volumeFrequency,dampingRatio:t.volumeDampingRatio},e.shapeMatchingSoftness={naturalFrequency:t.shapeMatchingFrequency,dampingRatio:t.shapeMatchingDampingRatio},e.youngModulus=t.youngModulus,e.poissonRatio=t.poissonRatio,e.elasticDampingRatio=t.elasticDampingRatio,e.plasticYield=t.plasticYield,e.plasticCreep=t.plasticCreep,e.plasticMax=t.plasticMax,e.deformationDamping=t.deformationDamping,e.edgePlasticYield=t.edgePlasticYield,e.edgePlasticCreep=t.edgePlasticCreep,e.edgePlasticMax=t.edgePlasticMax,e.edgePlasticFlow=t.edgePlasticFlow,e.tearStrain=t.tearStrain??null,e.tearForce=t.tearForce??null,e.tearSmoothing=t.tearSmoothing,e.interiorStrength=t.interiorStrength,e.maxTearsPerStep=t.maxTearsPerStep,e.minPiece=t.minPiece??null,n&&t.free()}intoRaw(){let e=new om;return e.edgeFrequency=this.edgeSoftness.naturalFrequency,e.edgeDampingRatio=this.edgeSoftness.dampingRatio,e.bendFrequency=this.bendSoftness.naturalFrequency,e.bendDampingRatio=this.bendSoftness.dampingRatio,e.volumeFrequency=this.volumeSoftness.naturalFrequency,e.volumeDampingRatio=this.volumeSoftness.dampingRatio,e.shapeMatchingFrequency=this.shapeMatchingSoftness.naturalFrequency,e.shapeMatchingDampingRatio=this.shapeMatchingSoftness.dampingRatio,e.youngModulus=this.youngModulus,e.poissonRatio=this.poissonRatio,e.elasticDampingRatio=this.elasticDampingRatio,e.plasticYield=this.plasticYield,e.plasticCreep=this.plasticCreep,e.plasticMax=this.plasticMax,e.deformationDamping=this.deformationDamping,e.edgePlasticYield=this.edgePlasticYield,e.edgePlasticCreep=this.edgePlasticCreep,e.edgePlasticMax=this.edgePlasticMax,e.edgePlasticFlow=this.edgePlasticFlow,e.tearStrain=this.tearStrain??void 0,e.tearForce=this.tearForce??void 0,e.tearSmoothing=this.tearSmoothing,e.interiorStrength=this.interiorStrength,e.maxTearsPerStep=this.maxTearsPerStep,e.minPiece=this.minPiece??void 0,e}},s2=class{constructor(e,t,n,r){this.rawSet=e,this.bodies=t,this.colliders=n,this.handle=r}finalizeDeserialization(e,t){this.bodies=e,this.colliders=t}isValid(){return this.rawSet.contains(this.handle)}topologyVersion(){return this.rawSet.sbTopologyVersion(this.handle)}numParticles(){return this.rawSet.sbNumParticles(this.handle)}particlePosition(e,t){return this.rawSet.sbParticlePosition(this.handle,e,X),Z.fromBuffer(X,t)}particlePositions(){return this.rawSet.sbParticlePositions(this.handle)}particleVelocity(e,t){return this.rawSet.sbParticleVelocity(this.handle,e,X),Z.fromBuffer(X,t)}particleVelocities(){return this.rawSet.sbParticleVelocities(this.handle)}particleRestPosition(e,t){return this.rawSet.sbParticleRestPosition(this.handle,e,X),Z.fromBuffer(X,t)}particleMass(e){return this.rawSet.sbParticleMass(this.handle,e)}isParticlePinned(e){return this.rawSet.sbIsParticlePinned(this.handle,e)}isParticleOnSurface(e){return this.rawSet.sbIsParticleOnSurface(this.handle,e)}isParticleDamaged(e){return this.rawSet.sbIsParticleDamaged(this.handle,e)}setParticlePosition(e,t){let n=Z.intoRaw(t);this.rawSet.sbSetParticlePosition(this.handle,e,n),n.free()}setParticleVelocity(e,t){let n=Z.intoRaw(t);this.rawSet.sbSetParticleVelocity(this.handle,e,n),n.free()}setParticleKinematicTarget(e,t){let n=Z.intoRaw(t);this.rawSet.sbSetParticleKinematicTarget(this.handle,e,n),n.free()}setParticlePinned(e,t){this.rawSet.sbSetParticlePinned(this.handle,e,t)}attachParticle(e,t){this.rawSet.sbAttachParticle(this.handle,e,t.handle,this.bodies.raw)}detachParticle(e){return this.rawSet.sbDetachParticle(this.handle,e)}numAttachments(){return this.rawSet.sbNumAttachments(this.handle)}attachmentParticle(e){return this.rawSet.sbAttachmentParticle(this.handle,e)}attachmentBody(e){return this.bodies.get(this.rawSet.sbAttachmentBody(this.handle,e))}numEdges(){return this.rawSet.sbNumEdges(this.handle)}edges(){return this.rawSet.sbEdges(this.handle)}edgeRestLength(e){return this.rawSet.sbEdgeRestLength(this.handle,e)}isEdgeBend(e){return this.rawSet.sbEdgeIsBend(this.handle,e)}edgeImpulse(e){return this.rawSet.sbEdgeImpulse(this.handle,e)}edgeStress(e){return this.rawSet.sbEdgeStress(this.handle,e)}edgePlasticStrain(e){return this.rawSet.sbEdgePlasticStrain(this.handle,e)}edgeTearResistance(e){return this.rawSet.sbEdgeTearResistance(this.handle,e)}numCells(){return this.rawSet.sbNumCells(this.handle)}cells(){return this.rawSet.sbCells(this.handle)}cellRestVolume(e){return this.rawSet.sbCellRestVolume(this.handle,e)}cellStress(e){return this.rawSet.sbCellStress(this.handle,e)}cellStiffnessScale(e){return this.rawSet.sbCellStiffnessScale(this.handle,e)}cellTearResistance(e){return this.rawSet.sbCellTearResistance(this.handle,e)}numDihedrals(){return this.rawSet.sbNumDihedrals(this.handle)}dihedrals(){return this.rawSet.sbDihedrals(this.handle)}dihedralRestAngle(e){return this.rawSet.sbDihedralRestAngle(this.handle,e)}boundary(){return this.rawSet.sbBoundary(this.handle)}material(){return o2.fromRaw(this.rawSet.sbMaterial(this.handle))}setMaterial(e){let t=e.intoRaw();this.rawSet.sbSetMaterial(this.handle,t),t.free()}cellModel(){return this.rawSet.sbCellModel(this.handle)}solver(){return this.rawSet.sbSolver(this.handle)}setSolver(e){this.rawSet.sbSetSolver(this.handle,e)}volumePreservationEnabled(){return this.rawSet.sbVolumePreservationEnabled(this.handle)}enableVolumePreservation(e){this.rawSet.sbEnableVolumePreservation(this.handle,e)}restVolume(){return this.rawSet.sbRestVolume(this.handle)}volume(){return this.rawSet.sbVolume(this.handle)}volumeFactor(){return this.rawSet.sbVolumeFactor(this.handle)}setVolumeFactor(e){this.rawSet.sbSetVolumeFactor(this.handle,e)}particleRadius(){return this.rawSet.sbParticleRadius(this.handle)}resetPlasticity(){this.rawSet.sbResetPlasticity(this.handle)}rootBody(){return this.bodies.get(this.rawSet.sbRootBody(this.handle))}origin(){let e=this.rawSet.sbOrigin(this.handle);return e===void 0?null:e}pieces(){return Array.from(this.rawSet.sbPieces(this.handle))}centerOfMass(e){return this.rawSet.sbCenterOfMass(this.handle,X),Z.fromBuffer(X,e)}mass(){return this.rawSet.sbMass(this.handle)}isSleeping(){return this.rawSet.sbIsSleeping(this.handle)}wakeUp(){this.rawSet.sbWakeUp(this.handle)}isEnabled(){return this.rawSet.sbIsEnabled(this.handle)}setEnabled(e){this.rawSet.sbSetEnabled(this.handle,e)}setAdditionalPgsIterations(e){this.rawSet.sbSetAdditionalPgsIterations(this.handle,e)}linearDamping(){return this.rawSet.sbLinearDamping(this.handle)}gravityScale(){return this.rawSet.sbGravityScale(this.handle)}addForce(e,t){let n=Z.intoRaw(e);this.rawSet.sbAddForce(this.handle,n,t),n.free()}addParticleForce(e,t,n){let r=Z.intoRaw(t);this.rawSet.sbAddParticleForce(this.handle,e,r,n),r.free()}resetForces(e){this.rawSet.sbResetForces(this.handle,e)}applyImpulse(e,t){let n=Z.intoRaw(e);this.rawSet.sbApplyImpulse(this.handle,n,t),n.free()}applyParticleImpulse(e,t,n){let r=Z.intoRaw(t);this.rawSet.sbApplyParticleImpulse(this.handle,e,r,n),r.free()}applyImpulseAtPoint(e,t,n,r){let i=Z.intoRaw(e),a=Z.intoRaw(t);this.rawSet.sbApplyImpulseAtPoint(this.handle,i,a,n,r),i.free(),a.free()}applyRadialImpulse(e,t,n,r){let i=Z.intoRaw(e);this.rawSet.sbApplyRadialImpulse(this.handle,i,t,n,r),i.free()}tearEdge(e){this.rawSet.sbTearEdge(this.handle,e)}tearCell(e){this.rawSet.sbTearCell(this.handle,e)}hasPendingTears(){return this.rawSet.sbHasPendingTears(this.handle)}numClusters(){return this.rawSet.sbNumClusters(this.handle)}isClusterLive(e){return this.rawSet.sbIsClusterLive(this.handle,e)}clusterProxy(e){let t=this.rawSet.sbClusterProxy(this.handle,e);return t===void 0?null:this.bodies.get(t)}clusterParticles(e){return this.rawSet.sbClusterParticles(this.handle,e)}clusterShapeMatchingEnabled(e){return this.rawSet.sbClusterShapeMatchingEnabled(this.handle,e)}enableClusterShapeMatching(e,t){this.rawSet.sbEnableClusterShapeMatching(this.handle,e,t)}setClusterStiffnessScale(e,t){this.rawSet.sbSetClusterStiffnessScale(this.handle,e,t)}setClusterEdgeSoftness(e,t){this.rawSet.sbSetClusterEdgeSoftness(this.handle,e,t?t.naturalFrequency:void 0,t?t.dampingRatio:void 0)}setClusterTearResistance(e,t){this.rawSet.sbSetClusterTearResistance(this.handle,e,t)}setClusterPinned(e,t){this.rawSet.sbSetClusterPinned(this.handle,e,t)}setClusterKinematicTarget(e,t,n){let r=Z.intoRaw(t),i=Q.intoRaw(n);this.rawSet.sbSetClusterKinematicTarget(this.handle,e,r,i),r.free(),i.free()}numMeshes(){return this.rawSet.sbNumMeshes(this.handle)}meshCluster(e){let t=this.rawSet.sbMeshCluster(this.handle,e);return t===void 0?null:t}meshCollider(e){let t=this.rawSet.sbMeshCollider(this.handle,e);return t===void 0?null:this.colliders.get(t)}isMeshSkinned(e){return this.rawSet.sbMeshIsSkinned(this.handle,e)}meshCollisionEnabled(e){return this.rawSet.sbMeshCollisionEnabled(this.handle,e)}isMeshOriented(e){return this.rawSet.sbMeshIsOriented(this.handle,e)}meshVertices(e){return this.rawSet.sbMeshVertices(this.handle,e)}meshIndices(e){return this.rawSet.sbMeshIndices(this.handle,e)}meshOfCollider(e){let t=this.rawSet.sbMeshOfCollider(this.handle,e.handle);return t===void 0?null:t}},c2=class e{constructor(e){let t=e?Float32Array.from(e):new Float32Array;this.generator=()=>new am(t),this.setters=[],this.material=null,this.softness=null,this.particleMass=1,this.mass=null,this.masses=null,this.pinnedParticles=new Uint32Array,this.cellModel=_1.Volume,this.solver=t0.Constraints,this.volumePreservation=null,this.volumeFactor=1,this.shapeMatching=null,this.selfContacts=!1,this.oriented=null,this.particleRadius=null,this.surfaceCollider=n2.ball(.05),this.skinCollision=!1,this.translation=null,this.linearDamping=0,this.gravityScale=1,this.additionalSolverIterations=0,this.additionalPgsIterations=3,this.canSleep=!0,this.dominanceGroup=0}static withGenerator(t){let n=t();if(!n)return null;n.free();let r=new e;return r.generator=t,r}static rope(t,n,r){return e.withGenerator((()=>{let e=Z.intoRaw(t),i=Z.intoRaw(n),a=am.rope(e,i,r);return e.free(),i.free(),a}))}static volumetric(t,n,r,i=!1){return e.withGenerator((()=>am.volumetric(t,n,r,i)))}static trimesh(t,n){return e.withGenerator((()=>am.trimesh(t,n)))}static cloth(t,n,r,i,a){return e.withGenerator((()=>{let e=Z.intoRaw(t),o=Z.intoRaw(n),s=Z.intoRaw(r),c=am.cloth(e,o,s,i,a);return e.free(),o.free(),s.free(),c}))}static clothTube(t,n,r,i,a,o){return e.withGenerator((()=>{let e=Z.intoRaw(t),s=Z.intoRaw(n),c=am.clothTube(e,s,r,i,a,o);return e.free(),s.free(),c}))}static clothAnisotropic(t,n,r,i,a,o,s,c){return e.withGenerator((()=>{let e=Z.intoRaw(t),l=Z.intoRaw(n),u=Z.intoRaw(r),d=am.clothAnisotropic(e,l,u,i,a,o.naturalFrequency,o.dampingRatio,s.naturalFrequency,s.dampingRatio,c.naturalFrequency,c.dampingRatio);return e.free(),l.free(),u.free(),d}))}static cuboid(t,n,r,i,a){return e.withGenerator((()=>{let e=Z.intoRaw(t),o=Z.intoRaw(n),s=am.cuboid(e,o,r,i,a);return e.free(),o.free(),s}))}static sphere(t,n,r){return e.withGenerator((()=>{let e=Z.intoRaw(t),i=am.sphere(e,n,r);return e.free(),i}))}setMaterial(e){return this.material=e,this}setSoftness(e,t){return this.softness={naturalFrequency:e,dampingRatio:t},this}setParticleMass(e){return this.particleMass=e,this.masses=null,this}setMass(e){return this.mass=e,this}setMasses(e){return this.masses=Float32Array.from(e),this}setPinnedParticles(e){return this.pinnedParticles=Uint32Array.from(e),this}setEdges(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.setEdges(t))),this}addEdges(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.addEdges(t))),this}setBendEdges(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.setBendEdges(t))),this}setTensionOnly(){return this.setters.push((e=>e.setTensionOnly())),this}setDihedrals(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.setDihedrals(t))),this}setWire(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.setWire(t))),this}setCells(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.setCells(t))),this}setSurface(e){let t=Uint32Array.from(e);return this.setters.push((e=>e.setSurface(t))),this}setSkin(e,t){let n=Float32Array.from(e),r=Uint32Array.from(t);return this.setters.push((e=>e.setSkin(n,r))),this}setSkinCollision(e){return this.skinCollision=e,this}setEdgeSoftness(e,t){let n=Uint32Array.from(e),r=Float32Array.from(t.map((e=>e.naturalFrequency))),i=Float32Array.from(t.map((e=>e.dampingRatio)));return this.setters.push((e=>e.setEdgeSoftness(n,r,i))),this}setEdgeTearResistance(e,t){let n=Uint32Array.from(e),r=Float32Array.from(t);return this.setters.push((e=>e.setEdgeTearResistance(n,r))),this}setCellModel(e){return this.cellModel=e,this}setSolver(e){return this.solver=e,this}setVolumePreservation(e){return this.volumePreservation=e,this}setVolumeFactor(e){return this.volumeFactor=e,this.volumePreservation=!0,this}setShapeMatching(e){return this.shapeMatching=e,this}setSelfContacts(e){return this.selfContacts=e,this}setOriented(e){return this.oriented=e,this}setParticleRadius(e){return this.particleRadius=e,this}setSurfaceCollider(e){return this.surfaceCollider=e,this}setNoSurfaceCollider(){return this.surfaceCollider=null,this}setTranslation(e){return this.translation=e,this}setLinearDamping(e){return this.linearDamping=e,this}setGravityScale(e){return this.gravityScale=e,this}setAdditionalSolverIterations(e){return this.additionalSolverIterations=e,this}setAdditionalPgsIterations(e){return this.additionalPgsIterations=e,this}setCanSleep(e){return this.canSleep=e,this}setDominanceGroup(e){return this.dominanceGroup=e,this}setUserData(e){return this.userData=e,this}append(e){return this.setters.push((t=>{let n=e.intoRaw();t.append(n),n.free()})),this}intoRaw(){let e=this.generator();for(let t of this.setters)t(e);if(this.material){let t=this.material.intoRaw();e.setMaterial(t),t.free()}if(this.softness&&e.setSoftness(this.softness.naturalFrequency,this.softness.dampingRatio),this.masses?e.setMasses(this.masses):e.setParticleMass(this.particleMass),this.mass!==null&&e.setMass(this.mass),e.setPinnedParticles(this.pinnedParticles),e.setCellModel(this.cellModel),e.setSolver(this.solver),this.volumePreservation!==null&&e.setVolumePreservation(this.volumePreservation),e.setVolumeFactor(this.volumeFactor),this.shapeMatching!==null&&e.setShapeMatching(this.shapeMatching),e.setSelfContacts(this.selfContacts),this.oriented!==null&&e.setOriented(this.oriented),this.particleRadius!==null&&e.setParticleRadius(this.particleRadius),e.setSkinCollision(this.skinCollision),this.surfaceCollider){let t=this.surfaceCollider;e.setSurfaceCollider(t.friction,t.restitution,t.frictionCombineRule,t.restitutionCombineRule,t.isSensor,t.collisionGroups,t.solverGroups,t.activeCollisionTypes,t.activeHooks,t.activeEvents,t.contactForceEventThreshold,t.contactSkin)}else e.setNoSurfaceCollider();if(this.translation){let t=Z.intoRaw(this.translation);e.translated(t),t.free()}return e.setLinearDamping(this.linearDamping),e.setGravityScale(this.gravityScale),e.setAdditionalSolverIterations(this.additionalSolverIterations),e.setAdditionalPgsIterations(this.additionalPgsIterations),e.setCanSleep(this.canSleep),e.setDominanceGroup(this.dominanceGroup),e}numParticles(){let e=this.intoRaw(),t=e.numParticles();return e.free(),t}particlePositions(){let e=this.intoRaw(),t=e.particlePositions();return e.free(),t}},l2=class{constructor(e){this.raw=e}free(){this.raw&&this.raw.free(),this.raw=void 0}softBody(){return this.raw.softBody()}tornEdges(){return this.raw.tornEdges()}tornCells(){return this.raw.tornCells()}removedEdges(){return this.raw.removedEdges()}splitParticles(){return this.raw.splitParticles()}insertedParticles(){return this.raw.insertedParticles()}seeds(){return this.raw.seeds()}numPieces(){return this.raw.numPieces()}pieceSoftBody(e){return this.raw.pieceSoftBody(e)}pieceParticles(e){return this.raw.pieceParticles(e)}pieceClusters(e){return this.raw.pieceClusters(e)}numClusterSplits(){return this.raw.numClusterSplits()}clusterSplitSource(e){return this.raw.clusterSplitSource(e)}clusterSplitSoftBody(e){return this.raw.clusterSplitSoftBody(e)}clusterSplitCluster(e){return this.raw.clusterSplitCluster(e)}clusterSplitProxy(e){return this.raw.clusterSplitProxy(e)}clusterSplitKeepsProxy(e){return this.raw.clusterSplitKeepsProxy(e)}numMovedJoints(){return this.raw.numMovedJoints()}movedJoint(e){return this.raw.movedJoint(e)}movedJointFrom(e){return this.raw.movedJointFrom(e)}movedJointTo(e){return this.raw.movedJointTo(e)}particleDestination(e){let t=this.raw.particleDestinationBody(e),n=this.raw.particleDestinationIndex(e);return t===void 0||n===void 0?null:{softBody:t,particle:n}}},u2=class{constructor(e){this.raw=e||new op}free(){this.raw&&this.raw.free(),this.raw=void 0}get dt(){return this.raw.dt}get contact_erp(){return this.raw.contact_erp}get lengthUnit(){return this.raw.lengthUnit}get normalizedAllowedLinearError(){return this.raw.normalizedAllowedLinearError}get normalizedPredictionDistance(){return this.raw.normalizedPredictionDistance}get numSolverIterations(){return this.raw.numSolverIterations}get numInternalPgsIterations(){return this.raw.numInternalPgsIterations}get maxCcdSubsteps(){return this.raw.maxCcdSubsteps}get softBodiesResweepStrain(){return this.raw.softBodiesResweepStrain}get softBodiesMaxExtraSubsteps(){return this.raw.softBodiesMaxExtraSubsteps}get softBodiesContactStiffening(){return this.raw.softBodiesContactStiffening}get softBodiesRecovery(){return i2.fromRaw(this.raw.softBodiesRecovery)}get softBodiesFemLinearTolerance(){return this.raw.softBodiesFemLinearTolerance}get softBodiesFemMaxLinearIterations(){return this.raw.softBodiesFemMaxLinearIterations}get softBodiesFemMaxDenseDofs(){return this.raw.softBodiesFemMaxDenseDofs}set dt(e){this.raw.dt=e}set softBodiesResweepStrain(e){this.raw.softBodiesResweepStrain=e}set softBodiesMaxExtraSubsteps(e){this.raw.softBodiesMaxExtraSubsteps=e}set softBodiesContactStiffening(e){this.raw.softBodiesContactStiffening=e}set softBodiesRecovery(e){let t=e.intoRaw();this.raw.softBodiesRecovery=t,t.free()}set softBodiesFemLinearTolerance(e){this.raw.softBodiesFemLinearTolerance=e}set softBodiesFemMaxLinearIterations(e){this.raw.softBodiesFemMaxLinearIterations=e}set softBodiesFemMaxDenseDofs(e){this.raw.softBodiesFemMaxDenseDofs=e}set contact_natural_frequency(e){this.raw.contact_natural_frequency=e}set lengthUnit(e){this.raw.lengthUnit=e}set normalizedAllowedLinearError(e){this.raw.normalizedAllowedLinearError=e}set normalizedPredictionDistance(e){this.raw.normalizedPredictionDistance=e}set numSolverIterations(e){this.raw.numSolverIterations=e}set numInternalPgsIterations(e){this.raw.numInternalPgsIterations=e}set maxCcdSubsteps(e){this.raw.maxCcdSubsteps=e}};(function(e){e[e.Revolute=0]=`Revolute`,e[e.Fixed=1]=`Fixed`,e[e.Prismatic=2]=`Prismatic`,e[e.Rope=3]=`Rope`,e[e.Spring=4]=`Spring`,e[e.Spherical=5]=`Spherical`,e[e.Generic=6]=`Generic`})(i0||={}),function(e){e[e.AccelerationBased=0]=`AccelerationBased`,e[e.ForceBased=1]=`ForceBased`}(a0||={}),function(e){e[e.LinX=0]=`LinX`,e[e.LinY=1]=`LinY`,e[e.LinZ=2]=`LinZ`,e[e.AngX=3]=`AngX`,e[e.AngY=4]=`AngY`,e[e.AngZ=5]=`AngZ`}(o0||={}),function(e){e[e.LinX=1]=`LinX`,e[e.LinY=2]=`LinY`,e[e.LinZ=4]=`LinZ`,e[e.AngX=8]=`AngX`,e[e.AngY=16]=`AngY`,e[e.AngZ=32]=`AngZ`}(s0||={});var d2=class e{constructor(e,t,n){this.rawSet=e,this.bodySet=t,this.handle=n}static newTyped(t,n,r){switch(t.jointType(r)){case lp.Revolute:return new _2(t,n,r);case lp.Prismatic:return new g2(t,n,r);case lp.Fixed:return new p2(t,n,r);case lp.Spring:return new h2(t,n,r);case lp.Rope:return new m2(t,n,r);case lp.Spherical:return new t4(t,n,r);case lp.Generic:return new e4(t,n,r);default:return new e(t,n,r)}}finalizeDeserialization(e){this.bodySet=e}isValid(){return this.rawSet.contains(this.handle)}body1(){return this.bodySet.get(this.rawSet.jointBodyHandle1(this.handle))}body2(){return this.bodySet.get(this.rawSet.jointBodyHandle2(this.handle))}type(){return this.rawSet.jointType(this.handle)}frameX1(e){return this.rawSet.jointFrameX1(this.handle,X),Q.fromBuffer(X,e)}frameX2(e){return this.rawSet.jointFrameX2(this.handle,X),Q.fromBuffer(X,e)}anchor1(e){return this.rawSet.jointAnchor1(this.handle,X),Z.fromBuffer(X,e)}anchor2(e){return this.rawSet.jointAnchor2(this.handle,X),Z.fromBuffer(X,e)}setAnchor1(e){let t=Z.intoRaw(e);this.rawSet.jointSetAnchor1(this.handle,t),t.free()}setAnchor2(e){let t=Z.intoRaw(e);this.rawSet.jointSetAnchor2(this.handle,t),t.free()}setFrameX1(e){let t=Q.intoRaw(e);this.rawSet.jointSetFrameX1(this.handle,t),t.free()}setFrameX2(e){let t=Q.intoRaw(e);this.rawSet.jointSetFrameX2(this.handle,t),t.free()}setLocalFrame1(e,t){let n=Z.intoRaw(e),r=Q.intoRaw(t);this.rawSet.jointSetLocalFrame1(this.handle,n,r),n.free(),r.free()}setLocalFrame2(e,t){let n=Z.intoRaw(e),r=Q.intoRaw(t);this.rawSet.jointSetLocalFrame2(this.handle,n,r),n.free(),r.free()}setContactsEnabled(e){this.rawSet.jointSetContactsEnabled(this.handle,e)}contactsEnabled(){return this.rawSet.jointContactsEnabled(this.handle)}},f2=class extends d2{limitsEnabled(){return this.rawSet.jointLimitsEnabled(this.handle,this.rawAxis())}limitsMin(){return this.rawSet.jointLimitsMin(this.handle,this.rawAxis())}limitsMax(){return this.rawSet.jointLimitsMax(this.handle,this.rawAxis())}setLimits(e,t){this.rawSet.jointSetLimits(this.handle,this.rawAxis(),e,t)}configureMotorModel(e){this.rawSet.jointConfigureMotorModel(this.handle,this.rawAxis(),e)}setMotorMaxForce(e){this.rawSet.jointSetMotorMaxForce(this.handle,this.rawAxis(),e)}configureMotorVelocity(e,t){this.rawSet.jointConfigureMotorVelocity(this.handle,this.rawAxis(),e,t)}configureMotorPosition(e,t,n){this.rawSet.jointConfigureMotorPosition(this.handle,this.rawAxis(),e,t,n)}configureMotor(e,t,n,r){this.rawSet.jointConfigureMotor(this.handle,this.rawAxis(),e,t,n,r)}},p2=class extends d2{},m2=class extends d2{},h2=class extends d2{},g2=class extends f2{rawAxis(){return cp.LinX}},_2=class extends f2{rawAxis(){return cp.AngX}},e4=class extends d2{},t4=class extends d2{configureMotorModel(e,t){this.rawSet.jointConfigureMotorModel(this.handle,e,t)}setMotorMaxForce(e,t){this.rawSet.jointSetMotorMaxForce(this.handle,e,t)}configureMotorVelocity(e,t,n){this.rawSet.jointConfigureMotorVelocity(this.handle,e,t,n)}configureMotorPosition(e,t,n,r){this.rawSet.jointConfigureMotorPosition(this.handle,e,t,n,r)}configureMotor(e,t,n,r,i){this.rawSet.jointConfigureMotor(this.handle,e,t,n,r,i)}},n4=class e{constructor(){}static fixed(t,n,r,i){let a=new e;return a.anchor1=t,a.anchor2=r,a.frame1=n,a.frame2=i,a.jointType=i0.Fixed,a}static spring(t,n,r,i,a){let o=new e;return o.anchor1=i,o.anchor2=a,o.length=t,o.stiffness=n,o.damping=r,o.jointType=i0.Spring,o}static rope(t,n,r){let i=new e;return i.anchor1=n,i.anchor2=r,i.length=t,i.jointType=i0.Rope,i}static generic(t,n,r,i){let a=new e;return a.anchor1=t,a.anchor2=n,a.axis=r,a.axesMask=i,a.jointType=i0.Generic,a}static spherical(t,n){let r=new e;return r.anchor1=t,r.anchor2=n,r.jointType=i0.Spherical,r}static prismatic(t,n,r){let i=new e;return i.anchor1=t,i.anchor2=n,i.axis=r,i.jointType=i0.Prismatic,i}static revolute(t,n,r){let i=new e;return i.anchor1=t,i.anchor2=n,i.axis=r,i.jointType=i0.Revolute,i}static revoluteWithAxes(t,n,r,i){let a=new e;return a.anchor1=t,a.anchor2=n,a.axis=r,a.axis1=r,a.axis2=i,a.jointType=i0.Revolute,a}intoRaw(){let e,t,n=Z.intoRaw(this.anchor1),r=Z.intoRaw(this.anchor2),i=!1,a=0,o=0;switch(this.jointType){case i0.Fixed:let s=Q.intoRaw(this.frame1),c=Q.intoRaw(this.frame2);t=ip.fixed(n,s,r,c),s.free(),c.free();break;case i0.Spring:t=ip.spring(this.length,this.stiffness,this.damping,n,r);break;case i0.Rope:t=ip.rope(this.length,n,r);break;case i0.Prismatic:e=Z.intoRaw(this.axis),this.limitsEnabled&&(i=!0,a=this.limits[0],o=this.limits[1]),t=ip.prismatic(n,r,e,i,a,o),e.free();break;case i0.Generic:e=Z.intoRaw(this.axis);let l=this.axesMask;t=ip.generic(n,r,e,l);break;case i0.Spherical:t=ip.spherical(n,r);break;case i0.Revolute:if(this.axis1&&this.axis2){let e=Z.intoRaw(this.axis1),i=Z.intoRaw(this.axis2);t=ip.revoluteWithAxes(n,r,e,i),e.free(),i.free()}else e=Z.intoRaw(this.axis),t=ip.revolute(n,r,e),e.free()}return n.free(),r.free(),t}},r4=class{constructor(e){this.raw=e||new ap,this.map=new d0,e&&e.forEachJointHandle((t=>{this.map.set(t,d2.newTyped(e,null,t))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}finalizeDeserialization(e){this.map.forEach((t=>t.finalizeDeserialization(e)))}createJoint(e,t,n,r,i){let a=t.intoRaw(),o=this.raw.createJoint(a,n,r,i);a.free();let s=d2.newTyped(this.raw,e,o);return this.map.set(o,s),s}remove(e,t){this.raw.remove(e,t),this.unmap(e)}forEachJointHandleAttachedToRigidBody(e,t){this.raw.forEachJointAttachedToRigidBody(e,t)}unmap(e){this.map.delete(e)}unmapRemovedJoints(){for(let e of this.map.getAll())this.raw.contains(e.handle)||this.map.delete(e.handle)}len(){return this.map.len()}contains(e){return this.get(e)!=null}get(e){return this.map.get(e)}forEach(e){this.map.forEach(e)}getAll(){return this.map.getAll()}},i4=class e{constructor(e,t){this.rawSet=e,this.handle=t}static newTyped(t,n){switch(t.jointType(n)){case lp.Revolute:return new c4(t,n);case lp.Prismatic:return new s4(t,n);case lp.Fixed:return new o4(t,n);case lp.Spherical:return new l4(t,n);default:return new e(t,n)}}isValid(){return this.rawSet.contains(this.handle)}setContactsEnabled(e){this.rawSet.jointSetContactsEnabled(this.handle,e)}contactsEnabled(){return this.rawSet.jointContactsEnabled(this.handle)}},a4=class extends i4{},o4=class extends i4{},s4=class extends a4{rawAxis(){return cp.LinX}},c4=class extends a4{rawAxis(){return cp.AngX}},l4=class extends i4{},u4=class{constructor(e){this.raw=e||new dp,this.map=new d0,e&&e.forEachJointHandle((e=>{this.map.set(e,i4.newTyped(this.raw,e))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}createJoint(e,t,n,r){let i=e.intoRaw(),a=this.raw.createJoint(i,t,n,r);i.free();let o=i4.newTyped(this.raw,a);return this.map.set(a,o),o}remove(e,t){this.raw.remove(e,t),this.map.delete(e)}unmap(e){this.map.delete(e)}unmapRemovedJoints(){for(let e of this.map.getAll())this.raw.contains(e.handle)||this.map.delete(e.handle)}len(){return this.map.len()}contains(e){return this.get(e)!=null}get(e){return this.map.get(e)}forEach(e){this.map.forEach(e)}forEachJointHandleAttachedToRigidBody(e,t){this.raw.forEachJointAttachedToRigidBody(e,t)}getAll(){return this.map.getAll()}};{let e=c0||={};e[e.Average=0]=`Average`,e[e.Min=1]=`Min`,e[e.Multiply=2]=`Multiply`,e[e.Max=3]=`Max`}var d4=class{constructor(e){this.raw=e||new df}free(){this.raw&&this.raw.free(),this.raw=void 0}},f4=class{constructor(e){this.raw=e||new sp}free(){this.raw&&this.raw.free(),this.raw=void 0}forEachActiveRigidBodyHandle(e){this.raw.forEachActiveRigidBodyHandle(e)}},p4=class{constructor(e){this.raw=e||new sm,this.map=new d0,e&&e.forEachSoftBodyHandle((t=>{this.map.set(t,new s2(e,null,null,t))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}finalizeDeserialization(e,t){this.map.forEach((n=>n.finalizeDeserialization(e,t)))}createSoftBody(e,t,n){let r=n.intoRaw(),i=this.raw.insert(r,e.raw,t.raw);r.free(),e.mapNewBodies(t),t.mapNewColliders(e);let a=new s2(this.raw,e,t,i);return a.userData=n.userData,this.map.set(i,a),a}remove(e,t,n,r,i,a){this.raw.remove(e,t.raw,n.raw,r.raw,i.raw,a.raw),this.map.delete(e),n.unmapRemovedBodies(),r.unmapRemovedColliders(),i.unmapRemovedJoints(),a.unmapRemovedJoints()}addCluster(e,t,n,r){let i=this.raw.addCluster(e,Uint32Array.from(t),n.raw,r.raw);return n.mapNewBodies(r),i===void 0?null:i}removeCluster(e,t,n,r,i,a,o){let s=this.raw.removeCluster(e,t,n.raw,r.raw,i.raw,a.raw,o.raw);return r.unmapRemovedBodies(),i.unmapRemovedColliders(),a.unmapRemovedJoints(),o.unmapRemovedJoints(),s}tear(e,t,n,r,i,a,o,s){let c=this.raw.tear(e,Uint32Array.from(t),Uint32Array.from(n),r.raw,i.raw,a.raw,o.raw,s.raw);return this.finishTopologyChange(c,i,a,o,s)}cut(e,t,n,r,i,a,o){let s=[];for(let e of t)s.push(e.x,e.y),s.push(e.z);let c=this.raw.cut(e,Float32Array.from(s),n.raw,r.raw,i.raw,a.raw,o.raw);return this.finishTopologyChange(c,r,i,a,o)}finishTopologyChange(e,t,n,r,i){return e?(this.mapNewSoftBodies(t,n),t.mapNewBodies(n),n.mapNewColliders(t),t.unmapRemovedBodies(),n.unmapRemovedColliders(),r.unmapRemovedJoints(),i.unmapRemovedJoints(),new l2(e)):null}mapNewSoftBodies(e,t){this.raw.forEachSoftBodyHandle((n=>{this.map.get(n)||this.map.set(n,new s2(this.raw,e,t,n))}))}wakeUp(e,t,n){this.raw.wakeUp(e,t.raw,n)}len(){return this.map.len()}contains(e){return this.get(e)!=null}get(e){return this.map.get(e)}forEach(e){this.map.forEach(e)}getAll(){return this.map.getAll()}};function m4(e,t,n,r){return new(n||=Promise)((function(i,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){var t;e.done?i(e.value):((t=e.value)instanceof n?t:new n((function(e){e(t)}))).then(o,s)}c((r=r.apply(e,t||[])).next())}))}for(var h4=[],g4=[],_4=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,e3=0,t3=_4.length;e3<t3;++e3)h4[e3]=_4[e3],g4[_4.charCodeAt(e3)]=e3;g4[45]=62,g4[95]=63;var n3=Object.freeze({__proto__:null,version:function(){return function(){let e,t;try{let i=J.__wbindgen_add_to_stack_pointer(-16);J.version(i);var n=V().getInt32(i+0,!0),r=V().getInt32(i+4,!0);return e=n,t=r,o_(n,r)}finally{J.__wbindgen_add_to_stack_pointer(16),J.__wbindgen_export2(e,t,1)}}()},reserveMemory:function(e){var t=e;J.reserve_memory(t)},scratchBuffer:X,Vector3:__,VectorOps:Z,Quaternion:e1,RotationOps:Q,SdpMatrix3:t1,SdpMatrix3Ops:n1,get RigidBodyType(){return r1},RigidBody:l0,RigidBodyDesc:u0,RigidBodySet:f0,IntegrationParameters:u2,get JointType(){return i0},get MotorModel(){return a0},get JointAxis(){return o0},get JointAxesMask(){return s0},ImpulseJoint:d2,UnitImpulseJoint:f2,FixedImpulseJoint:p2,RopeImpulseJoint:m2,SpringImpulseJoint:h2,PrismaticImpulseJoint:g2,RevoluteImpulseJoint:_2,GenericImpulseJoint:e4,SphericalImpulseJoint:t4,JointData:n4,ImpulseJointSet:r4,MultibodyJoint:i4,UnitMultibodyJoint:a4,FixedMultibodyJoint:o4,PrismaticMultibodyJoint:s4,RevoluteMultibodyJoint:c4,SphericalMultibodyJoint:l4,MultibodyJointSet:u4,get CoefficientCombineRule(){return c0},CCDSolver:d4,IslandManager:f4,get SoftBodyCellModel(){return _1},get SoftEdgePlasticFlow(){return e0},get SoftBodySolver(){return t0},get SoftPatchConstraints(){return n0},SoftRecoverySettings:i2,get SoftMeshBindingMode(){return r0},SoftMeshBinding:a2,SoftBodyMaterial:o2,SoftBody:s2,SoftBodyDesc:c2,SoftBodyTearEvent:l2,SoftBodySet:p4,BroadPhase:rv,NarrowPhase:iv,TempContactManifold:av,Shape:$,get ShapeType(){return a1},get HeightFieldFlags(){return o1},get PolylineFlags(){return s1},get CompoundFlags(){return c1},get TriMeshFlags(){return l1},Ball:sv,HalfSpace:cv,Cuboid:lv,RoundCuboid:uv,Capsule:dv,Segment:fv,Triangle:pv,RoundTriangle:mv,Polyline:hv,Voxels:gv,Compound:_v,TriMesh:ey,ConvexPolyhedron:ty,RoundConvexPolyhedron:ny,Heightfield:ry,Cylinder:iy,RoundCylinder:ay,Cone:oy,RoundCone:sy,get ActiveCollisionTypes(){return h1},Collider:t2,get MassPropsMode(){return g1},ColliderDesc:n2,ColliderSet:r2,get FeatureType(){return i1},Ray:p0,RayIntersection:m0,RayColliderIntersection:h0,RayColliderHit:g0,PointProjection:_0,PointColliderProjection:ev,ShapeCastHit:tv,ColliderShapeCastHit:nv,ShapeContact:ov,World:gy,PhysicsPipeline:cy,SerializationPipeline:ly,get ActiveEvents(){return d1},TempContactForceEvent:_y,EventQueue:e2,get ActiveHooks(){return f1},get SolverFlags(){return p1},DebugRenderBuffers:uy,DebugRenderPipeline:dy,get QueryFilterFlags(){return m1},init:function(){return m4(this,void 0,void 0,(function*(){yield g_({module_or_path:lf.buffer})}))},CharacterCollision:fy,KinematicCharacterController:py,get PidAxesMask(){return u1},PidController:my,DynamicRayCastVehicleController:hy}),r3=n3.init(),i3=.9,a3=.3,o3=Math.SQRT1_2,s3={x:0,y:0,z:1},c3={x:0,y:0,z:-1},l3={x:0,y:0,z:0,w:1},u3=n3.QueryFilterFlags.EXCLUDE_SENSORS,d3=.258,f3=.1,p3=.011,m3=.004,h3=.6,g3=.002,_3=Array.from({length:8},(e,t)=>{let n=t*Math.PI/4;return[Math.cos(n)*f3,Math.sin(n)*f3]}),e6=e=>e.x*e.x+e.y*e.y;async function t6(e,t,n,r){await r3;let i=new n3.World({x:0,y:0,z:0});i.timestep=.05;let a=[],o=0,s=0,c=performance.now()+16;for(let[l,u,d]of n){let n=e.subarray(o,o+l*3),f=t.subarray(s,s+u),p=i.createCollider(n3.ColliderDesc.trimesh(n,f));d&&a.push([d,p]),o+=l*3,s+=u,r&&performance.now()>=c&&(await r(s/3),c=performance.now()+16)}let l=i.createCollider(n3.ColliderDesc.cuboid(a3,a3,i3).setSensor(!0));i.step();let u=i.createCharacterController(m3);u.setUp(s3),u.setSlideEnabled(!0),u.setMaxSlopeClimbAngle(Math.PI/4),u.setMinSlopeSlideAngle(Math.PI/4);let d=new j,f=new j,p=new j,m=new j,h=new j,g=new n3.Ray(new j,c3);function _(e,t){let n=1/0;if(t.witness1.z+2*p3>=e.z+h3){g.origin.copy(e),g.origin.z+=i3;let t=y(g.origin,c3,p3*2,g3);if(!t||t.normal1.z<o3)return!1;n=t.witness1.z+h3+1e-5}let r=!1,a=!1;for(let e=0;e<_3.length;e++){let[o,s]=_3[e];g.origin.copy(t.witness1),g.origin.x+=o,g.origin.y+=s,g.origin.z+=p3;let c=i.castRay(g,p3*2,!1,u3),l=c&&g.origin.z-c.timeOfImpact<=n;if(l&&a)return!0;e||(r=l),a=l}return r&&a}let v=new n3.Cuboid(.284,.284,i3);function y(e,t,n,r=p3,a=l.shape){return i.castShape(e,l3,t,a,r,n,!1,u3)}function b(e,t,n,r,i){if(!n)return 0;let a=y(e,t,n,r,i);return a?Math.max(0,a.time_of_impact):n}function x(e,t){l.setTranslation(e),u.computeColliderMovement(l,f,u3),u.computedMovement(t);let n=t.z;return t.z=0,n}function S(e,t,n=!1){if(d.z+=t,x(d,m),m.dot(f)>.85*e6(f)&&e6(m)>e6(p)+1e-6&&m.dot(f)>p.dot(f)+.001*e6(f)){h.copy(f).normalize();let r=m.dot(h)-p.dot(h);m.add(d);let i=y(m,c3,t+d3);if(i&&i.normal1.z>=o3){m.z-=Math.max(0,i.time_of_impact);let t=r<f3&&y(m,h,f3-r,g3);if((!n&&m.z-i3-e.z<=d3||_(e,i))&&(!t||t.normal1.z>=o3))return e.copy(m),e.z-=i3,!0}}return d.z-=t,!1}return{visibility(e){let t=!1;for(let[n,r]of a){let i=!e.includes(n);r.isEnabled()!==i&&(r.setEnabled(i),t=!0)}t&&i.step()},placement(e){if(d.copy(e),d.z+=i3,e.z<-2.2||i.intersectionWithShape(d,l3,l.shape,u3))return`blocked`;if(b(d,c3,.09,g3)<.09)return`floor`;let t=y(d,c3,g3);if(!t||t.normal1.z<o3)return`air`;let n=t.collider.contactShape(l.shape,d,l3,.013);return n&&Math.abs(n.distance-p3)<=g3&&n.normal1.z>=o3?`floor`:`air`},move(e,t,n){let r=Math.max(1,Math.ceil(t.length()/(n?.24:1.2)));f.set(t.x/r,t.y/r,0);let i=e.z+Math.max(h3,Math.sqrt(e6(t))),a=!1;for(let o=0;o<r;o++){d.copy(e),d.z+=i3;let o=t.z/r;if(!n){let e=b(d,o>0?s3:c3,Math.abs(o),p3,v);a=o<0&&e<-o,d.z+=Math.sign(o)*e}if(e6(f)>1e-12){let t=x(d,p);if(n&&e6(p)+1e-6<e6(f)){let t=Math.min(h3,Math.max(0,i-e.z)),n=b(d,s3,t);if(n<.004&&(n=b(d,s3,t,g3)),S(e,n)||n>.22&&S(e,.22,!0)||n>.08&&S(e,.08)){a=!0;continue}}n&&t>0&&t*t<=e6(p)&&(d.z+=t),d.add(p)}if(n){let e=y(d,c3,d3),t=e?Math.max(0,e.time_of_impact):d3;if(e&&e.normal1.z<o3){let e=y(d,c3,d3,g3);t=e?Math.max(0,e.time_of_impact-.009):d3}a=t<d3,d.z-=a?t:-o}e.copy(d),e.z-=i3}return a}}}function n6(e,t,n,r){let i=n.length===3,a=r.byteLength/n[1]/(n[2]??1),o={1:`r8unorm`,2:`rg8unorm`,4:`rgba8unorm`}[a/n[0]],s=e.createTexture({label:t,size:n,dimension:i?`3d`:`2d`,format:o,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING});return e.queue.writeTexture({texture:s},r,{bytesPerRow:a,rowsPerImage:n[1]},n),s.createView()}function r6(){return new Promise(e=>{globalThis.scheduler?scheduler.postTask(e):setTimeout(e,0)})}async function i6(e,t,n,r){let i=n.get(`world.bin`),a=i?null:new f;await Promise.all([b.ready,a?.init()]);let o=gl(t),c=hl(t),{signs:l}=o,u={chart:GPUBufferUsage.VERTEX,indices:GPUBufferUsage.INDEX|(l.length?GPUBufferUsage.COPY_DST:0),matrices:GPUBufferUsage.STORAGE},d={basins:nu(e,new Float32Array(t.basins),GPUBufferUsage.STORAGE),plants:nu(e,v(t),GPUBufferUsage.STORAGE),scans:nu(e,new Float32Array(t.scanMaterials),GPUBufferUsage.STORAGE),facades:nu(e,new Float32Array(t.facadeMaterials),GPUBufferUsage.STORAGE),floors:nu(e,new Float32Array(t.floorMaterials),GPUBufferUsage.STORAGE),bands:nu(e,new Float32Array(t.brickBands),GPUBufferUsage.STORAGE),indexStarts:o.first,wide:o.wide},p=0,m=performance.now()+17,h=fl(t,ml);for(let[s,{size:f,stride:g,segments:_,base:v=0}]of h){let h=s===`indices`?o:null,y=u[s]&&e.createBuffer({label:s,size:h?.size??f,usage:u[s],mappedAtCreation:!0}),x=s===`geometry`?c.staging:y?.getMappedRange()??new ArrayBuffer(f),S=h?.writer(x),C=S?new ArrayBuffer(Math.max(..._.map(e=>e[3]))):x,w=s===`indices`||s===`contact`?b.decodeIndexBuffer:b.decodeVertexBuffer;for(let[e,t,o,s,c,l]of _){let u=a?a.decode(new Uint8Array(n.get(e)),t):new Uint8Array(i,e,t);if(u.byteLength!==t)throw Error(`损坏的场景分块 `+e);let d=S?0:o;c===`original`?rf(u,C,d,g,l):c===`delta`?af(u,new Uint32Array(C,d,s/4),l):w(new Uint8Array(C,d,s),s/g,g,u),S&&S(o/4,new Uint32Array(C,0,s/4)),p++,r&&performance.now()>=m&&(r.chunk(p),await r6(),m=performance.now()+17)}s===`matrices`&&(d.variants=new hc(t,new Float32Array(x))),s===`indices`&&l.length&&(d.signs=new _c(l,new Uint32Array(x),(t,n)=>e.queue.writeBuffer(y,t,n))),y?.unmap(),s===`geometry`?c.upload(e,v,f):d[s]=y||x}d.geometry=c.finish(e),r?.chunk(p);let g=new Float32Array(d.collision),_=new Uint32Array(d.contact);for(let e of n.keys())e.endsWith(`.bin`)&&n.delete(e);d.cover=n6(e,`分区草量`,t.coverSize,d.cover),d.grade=n6(e,t.daylight.view,[40,40,40],d.grade);let y=of(new Uint8Array(d.irradiance),t.chunks.irradiance.tile,!0),x=Promise.all([dd(y),eu(new URL(new URL(`ground-CrFzn0-P.zst`,import.meta.url).href,``+import.meta.url))]),S=r&&(e=>(r.collision(_.length/3,e),r6()));r&&(r.collision(_.length/3),await s());let[[C,w],T]=await Promise.all([x,t6(g,_,t.colliders,S)]);return d.body=T,d.ground=n6(e,`地表间接光与标高`,[fd.size,fd.size],w),d.groundField=[1/fd.span,fd.base,fd.height,fd.span/fd.size],d.irradiance=n6(e,`漫反射与天空可见度`,[320,320,C.depth],C.bytes),d.regions=nu(e,C.regions,GPUBufferUsage.STORAGE),r?.built(),delete d.collision,delete d.contact,d}var a6={asphalt:2048,sky:2048,wood:1024,dense:1024,sparse:1024,tangent:1024};async function o6(e){let t=new Worker(new URL(new URL(`bitmap-worker-D2e7-yfq.js`,import.meta.url).href,``+import.meta.url),{type:`module`});function n(e,n){return new Promise((r,i)=>{t.onmessage=({data:e})=>e.error?i(Error(e.error)):r(e),t.onerror=e=>i(Error(e.message)),t.postMessage([e,n])})}try{await e(n)}finally{t.terminate()}}async function s6(e,{images:t,texturePages:n,nursery:i},a,o,s){let c=e.createSampler({minFilter:`linear`,magFilter:`linear`}),l=_u(e),u={},d=new Set([`roof`,`landingField`,`trimPool`,`trimClass`,`trimLibrary`]);for(let e of i)d.add(e.normal),e.kind===`树皮`&&d.add(e.color);let f=new Map,p=[];function h(t,n,r,i=1){let a=e.createTexture({label:t,size:[n,r,i],mipLevelCount:1+Math.floor(Math.log2(Math.max(n,r))),format:`rgba8unorm`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.STORAGE_BINDING});return p.push(a),a}function g(t,n){let r=e.createCommandEncoder(),i=r.beginComputePass({label:`分层贴图`});i.setPipeline(b);for(let r of t){let t=n===void 0?r.depthOrArrayLayers:1,a=e=>r.createView({baseMipLevel:e,mipLevelCount:1,dimension:`2d-array`,baseArrayLayer:n??0,arrayLayerCount:t}),o=a(0);for(let n=1;n<r.mipLevelCount;n++){let s=a(n);i.setBindGroup(0,su(e,b,[c,o,s])),i.dispatchWorkgroups(Math.ceil(Math.max(1,r.width>>n)/8),Math.ceil(Math.max(1,r.height>>n)/8),t),o=s}}i.end(),e.queue.submit([r.finish()])}let _=r?.5:1;for(let[e,r]of n.entries()){let{keys:n}=r,i=r.width*_,a=r.height*_,o=h(m[e],i,a,n.length);u[m[e]]=o.createView({dimension:`2d-array`});for(let[e,r]of n.entries()){if(!t[r])throw Error(`校模纹理缺失 `+r);f.set(r,{texture:o,slot:e,width:i,height:a})}}let v=Object.entries(t).filter(([e])=>e!==`iron`);async function y(n){for(;v.length;){let[i,o]=v.pop(),c=f.get(i),l=c?.slot??0,p=c?.width??(r?a6[i]:void 0),m=!d.has(i),_=await n(a.get(o),{premultiplyAlpha:m?`premultiply`:`none`,colorSpaceConversion:`none`,resizeWidth:p,resizeHeight:c?.height,resizeQuality:`high`}),y=i===`gate`&&t.iron?await n(a.get(t.iron),{premultiplyAlpha:`premultiply`,colorSpaceConversion:`none`}):null,b=Math.max(_.width,y?.width??0),x=_.height+(y?y.height+16:0),S=c?.texture??h(i,b,x);if(e.queue.copyExternalImageToTexture({source:_,flipY:!0},{texture:S,origin:[0,0,l],premultipliedAlpha:m},[_.width,_.height]),y&&(u.gateUV=[_.width/b,_.height/x,y.width/b,y.height/x],e.queue.copyExternalImageToTexture({source:y,flipY:!0},{texture:S,origin:[0,x-y.height,0],premultipliedAlpha:!0},[y.width,y.height]),y.close()),_.close(),i===`meet`){let t=x/6,n;function r(r,i,a){return o=>{a!==o&&((n??=new OffscreenCanvas(b,t).getContext(`2d`,{alpha:!1})).clearRect(0,0,b,t),i(n,o),e.queue.copyExternalImageToTexture({source:n.canvas,flipY:!0},{texture:S,origin:[0,r,l]},[b,t]),g([S],l),a=o)}}u.printEdition=r(x-t,te,82),u.printYear=r(0,(e,t)=>E(e,t,C))}c||(u[i]=S.createView()),s?.texture(y?2:1)}}await Promise.all(Array.from({length:r?2:4},()=>o6(y)));let{mip:b}=await o;return g(p),{...u,...await l}}var c6=Math.PI/180,l6=(e,t,n)=>e+(t-e)*n;function u6(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function d6(e,t,n,r,i,a,o,s,c=0){let l=Math.min(a*1.49,i*1.52),u=52*c6+c,d=n.yaw-u,f=u+Math.atan2(Math.sin(d),Math.cos(d))*u6(.04,1,s),p=l6(-54*c6,n.pitch,u6(.25,1,s)),m=a*420/l,h=Math.tan(.5*r*c6),g=l6(.002,h,u6(.03,.74,s)),_=m*(14*h/m)**u6(0,1,s),v=(.14-l/a/30)*(1-u6(0,.47,s)),y=u6(0,.74,s),{x:b,y:x,z:S}=n.eye,C=14*Math.cos(n.pitch),w=(b+Math.sin(n.yaw)*C)*y,T=(x+Math.cos(n.yaw)*C)*y,E=(S+Math.sin(n.pitch)*14)*y,D=Math.cos(f),O=Math.sin(f),ee=Math.sin(p),k=Math.cos(p),te=_/g,ne=Math.max(0,te-14)*.73,re=ne*(1-u6(.52,.82,s)),ie=u6(.39,.72,s),{eye:ae}=t,oe=.18*re,se=.27*re;ae.set(l6(w-O*k*te,b-O*oe-D*se,ie),l6(T-D*k*te,x-D*oe+O*se,ie),l6(Math.max(S,E-ee*te),S+ne,ie)),Object.assign(t,{yaw:f,pitch:p,fov:2*Math.atan(g)/c6,anchor:n.anchor,speed:n.speed}),e.set([D,-O,0,i/a,-O*ee,-D*ee,k,v,O*k,D*k,ee,g,ae.x+O*k*te,ae.y+D*k*te,ae.z+ee*te,_,i,a,o,s])}var f6=16,p6=49;function m6(e,t,n,r){let i=new nc(-t,t,t,-t,.2,1470);i.coordinateSystem=rt,i.position.copy(n).addScaledVector(e,715),i.lookAt(n),i.updateMatrixWorld(),i.updateProjectionMatrix();let a=new nr().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse);for(let e of[12,13])a.elements[e]=2*Math.round(a.elements[e]*r*.5)/r;return{eye:i.position,vp:a,size:[r,r],pixelsPerMeter:r/(2*t)}}function h6(e,t){let n=15*t,r=new nr;return e?r.set(0,-1,0,0,f6,0,0,-n,0,0,1,0,0,0,0,1):(r.elements[5]=f6,r.elements[13]=n,r)}var g6=class{vp=new nr;projection=new j;uv=new Float32Array(4);update(e,t,n){let r=this.projection.copy(t).applyMatrix4(this.vp),i=r.x*.5,a=-r.y*.5,o=Math.abs(i)>Math.abs(a),s=(o?i:a)*f6,c=this.uv;if(!this.camera||Math.abs(s)>2||r.z<.15||r.z>.85)return this.camera=m6(e,p6,t,n),this.vp.copy(this.camera.vp),c.set([0,0,.5,.5]),{camera:this.camera};if(c[2]=.5+i,c[3]=.5+a,Math.abs(s)<.75)return;let l=Math.sign(s),u=+!o,d=l/f6;c[u]=(1+c[u]+d)%1,c[u+2]-=d,this.vp.elements[12+u]+=(o?-2:2)*d;let f=[c[0]*n,c[1]*n];return l>0&&(f[u]=(f[u]+n-n/f6)%n),{camera:{...this.camera,vp:h6(o,l).multiply(this.vp)},column:o,start:f}}},_6=class{window=new g6;constructor(e,t,n,r){this.size=r,this.map=ru(e,`近景日影`,n,r,r),this.view=this.map.createView(),r!==1&&(this.band=ru(e,`日影增量`,n,r,r/f6),this.bandView=this.band.createView(),this.start=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.group=su(e,t,[this.bandView,this.start]))}draw(e,t,n){let{sun:r,gpu:i,pipes:a,close:o}=e,s=this.window.update(r,n,this.size);if(!s)return;let{camera:c,column:l,start:u}=s;if(e.draw(t,o,c,u?this.bandView:this.view,null,1),!u)return;i.queue.writeBuffer(this.start,0,new Uint32Array([...u,Number(l),0]));let d=t.beginRenderPass({label:`写回近景日影`,colorAttachments:[],depthStencilAttachment:{view:this.view,depthLoadOp:`load`,depthStoreOp:`store`}}),f=this.size;l?d.setScissorRect(u[0],0,f/f6,f):d.setScissorRect(0,u[1],f,f/f6),d.setPipeline(a.sunStrip),d.setBindGroup(0,this.group),d.draw(3),d.end()}destroy(){this.start?.destroy(),this.band?.destroy(),this.map.destroy()}};async function eb(e){let t=Uint8Array.fromBase64?Uint8Array.fromBase64(e):Uint8Array.from(atob(e),e=>e.charCodeAt(0)),n=new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`));return new Response(n).arrayBuffer()}var{wires:tb,faces:nb}=await async function(e,t,n,r){let i=new Uint8Array(await eb(e)),a=new Int16Array(i.buffer,0,t),o=new Uint16Array(i.buffer,a.byteLength);for(let e=3;e<a.length;e++)a[e]+=a[e-3];for(let e=1;e<o.length;e++)o[e]+=o[e-1];let s=[-78,-210,0],c=0,[l,u,d,f]=r.map(function(e){let t=new Float32Array(e*3);for(let e=0;e<t.length;e+=3){let r=o[c++]*3;for(let i=0;i<3;i++)t[e+i]=r<n?a[r+i]/40:s[i]+a[r+i]/500}return t});return{wires:[l,u,d],faces:f}}(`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`,42957,27084,[6400,14600,6712,41559]),rb=`// 在目标平面建投影，宽高、朝向与漫游相机使用相同的米制坐标。
// 起始近似正交，抬头过程中逐步过渡到玩家的实际垂直视野。
struct Flight {
  right: vec4f, // w 是画面宽高比
  up: vec4f, // w 是线稿中心的屏幕纵向偏移
  forward: vec4f, // w 为视野半角正切
  focus: vec4f, // w 为焦平面半高
  screen: vec4f, // 分辨率、像素比、动画进度
}
@group(0) @binding(0) var<uniform> camera: Flight;

fn project(p:vec3f) -> vec4f {
  let q = p - camera.focus.xyz;
  let w = camera.focus.w + dot(q,camera.forward.xyz)*camera.forward.w;
  return vec4f(dot(q,camera.right.xyz)/camera.right.w,
               dot(q,camera.up.xyz)+camera.up.w*w,
               .06*camera.forward.w,w);
}

@vertex fn cover(@location(0) point:vec3f) -> @builtin(position) vec4f {
  return project(point);
}

struct Stroke {
  @builtin(position) clip:vec4f,
  @location(0) @interpolate(linear) offset:f32,
  @location(1) @interpolate(flat) ink:vec4f,
}

@vertex fn edge(@location(0) a:vec3f,@location(1) b:vec3f,@builtin(vertex_index) id:u32) -> Stroke {
  var p=project(a);
  var q=project(b);
  // 投影除法之前先把越过相机近面的线段裁掉。
  if (p.w<p.z && q.w<q.z) {
    return Stroke(vec4f(0.,0.,2.,1.),0.,vec4f(0.));
  }
  if (p.w<p.z) { p=mix(p,q,(p.z-p.w)/(q.w-p.w)); }
  if (q.w<q.z) { q=mix(q,p,(q.z-q.w)/(p.w-q.w)); }
  let direction = (q.xy/q.w-p.xy/p.w)*camera.screen.xy;
  let normal = vec2f(-direction.y,direction.x)/max(length(direction),.0001);
  let color = array<vec4f,3>(vec4f(.635,.718,.839,1.),
                              vec4f(.545,.651,.824,.825),
                              vec4f(.961,.969,1.,1.325))[id/6u];
  // 与画布的 3360 单位底图同宽。线段两端没有圆帽，补偿细线的像素覆盖。
  let plan=min(camera.screen.y*1.49,camera.screen.x*1.52);
  let unit=max(plan/3360.,.32*camera.screen.z);
  let halfWidth = color.w*unit*(1.10+smoothstep(.5,.95,camera.screen.w)*.27);
  let corner = array<vec2f,6>(vec2f(0.,-1.),vec2f(1.,-1.),vec2f(0.,1.),
                              vec2f(0.,1.),vec2f(1.,-1.),vec2f(1.,1.))[id%6u];
  var point=mix(p,q,corner.x);
  let offset = (halfWidth+.8)*corner.y;
  let delta = normal*offset*2./camera.screen.xy;
  point=vec4f(point.xy+delta*point.w,point.zw);
  return Stroke(point,offset,vec4f(color.rgb,halfWidth));
}

@fragment fn stroke(s:Stroke) -> @location(0) vec4f {
  let t=camera.screen.w;
  let width=camera.screen.x;
  let height=camera.screen.y;
  let plan=min(height*1.49,width*1.52);
  let radius=length((s.clip.xy-camera.screen.xy*vec2f(.5,.43))/vec2f(min(width*.51,plan*.50),plan*.30));
  let border=mix(1.-smoothstep(.26,1.,radius),1.,smoothstep(.04,.38,t));
  let distance=1./(s.clip.w*camera.forward.w);
  let haze=1.-.8*smoothstep(55.,290.,distance)*smoothstep(.63,.94,t);
  let opacity=clamp(s.ink.w+.5-abs(s.offset),0.,1.)*border*haze;
  return vec4f(s.ink.rgb*opacity,opacity);
}
`;async function ib(e,t){let n=iu(e,rb,`校园线稿进场`),r=[{shaderLocation:0,offset:0,format:`float32x3`}],i={format:`depth32float`,depthCompare:`greater-equal`},a={operation:`add`,srcFactor:`one`,dstFactor:`one-minus-src-alpha`},[o,s]=await Promise.all([e.createRenderPipelineAsync({label:`线稿遮挡面`,layout:`auto`,vertex:{module:n,entryPoint:`cover`,buffers:[{arrayStride:12,attributes:r}]},depthStencil:{...i,depthWriteEnabled:!0,depthBias:-4,depthBiasSlopeScale:-1.5}}),e.createRenderPipelineAsync({label:`线稿轮廓`,layout:`auto`,vertex:{module:n,entryPoint:`edge`,buffers:[{arrayStride:24,stepMode:`instance`,attributes:[...r,{shaderLocation:1,offset:12,format:`float32x3`}]}]},fragment:{module:n,entryPoint:`stroke`,targets:[{format:t,blend:{color:a,alpha:a}}]},depthStencil:{...i,depthWriteEnabled:!1}})]);return{walls:o,lines:s,format:t}}function ab(e,t,{walls:n,lines:r,format:i}){let a=t.getContext(`webgpu`);a.configure({device:e,format:i,alphaMode:`premultiplied`});let o=new Float32Array(20),s={eye:new j},c=e.createBuffer({size:o.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),l=nu(e,nb,GPUBufferUsage.VERTEX),u=tb.map(t=>nu(e,t,GPUBufferUsage.VERTEX)),d=su(e,n,[c]),f=su(e,r,[c]),p,m,h=0;function g(i,g,_){let v=Math.min(devicePixelRatio,Math.sqrt(46e5/(innerWidth*innerHeight))),y=Math.max(2,Math.round(innerWidth*v)),b=Math.max(2,Math.round(innerHeight*v));p&&t.width===y&&t.height===b||(t.width=y,t.height=b,p?.destroy(),p=e.createTexture({size:[y,b],format:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT}),m=p.createView()),d6(o,s,i,g,y,b,v,_,h),e.queue.writeBuffer(c,0,o);let x=e.createCommandEncoder(),S=x.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:m,depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`}});S.setPipeline(n),S.setBindGroup(0,d),S.setVertexBuffer(0,l),S.draw(nb.length/3),S.end();let C=x.beginRenderPass({colorAttachments:[{view:a.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`,clearValue:[0,0,0,0]}],depthStencilAttachment:{view:m,depthLoadOp:`load`,depthStoreOp:`discard`}});return C.setPipeline(r),C.setBindGroup(0,f),u.forEach((e,t)=>{C.setVertexBuffer(0,e),C.draw(6,e.size/24,6*t)}),C.end(),e.queue.submit([x.finish()]),s}return{render:g,turn:function(e,t){let n,r=performance.now();function i(a){let o=a-r;document.hidden?r=a:o>=1e3/30-1&&(h=(h+Math.min(65,o)*Math.PI/12e4)%(2*Math.PI),g(e,t,0),r=a),n=requestAnimationFrame(i)}return n=requestAnimationFrame(i),()=>cancelAnimationFrame(n)},dispose(){for(let e of[c,l,...u])e.destroy();p?.destroy(),a.unconfigure()}}}var ob=[[-287,-257],[-245,-318],[-176,-340],[138,-333],[225,-310],[278,-249],[288,-38],[285,166],[247,296],[200,372],[90,372],[-169,280],[-244,251],[-286,210],[-293,77]],sb=-28.75*Math.PI/180,cb=Math.cos(sb),lb=Math.sin(sb),ub=ob.map(([e,t],n)=>{let[r,i]=ob[(n+1)%ob.length],a=Math.hypot(r-e,i-t),o=(i-t)/a,s=(e-r)/a;return{x:cb*o-lb*s,y:lb*o+cb*s,end:o*e+s*t}});function db(e,t,n){for(let{x:r,y:i,end:a}of ub){let o=a-r*e.x-i*e.y;if(o>=40)continue;let s=Math.min(1,1-o/40),c=s*s*(3-2*s),l=t.x*r+t.y*i,u=Math.min(.18,.083*Math.sqrt(n))*c*c,d=Math.max(0,Math.min(0,l)+u)+c*Math.max(0,l);t.x-=d*r,t.y-=d*i}}function fb(e,t,n,r){let i=e.position,a=e.ladder;if(!a&&(Math.abs(t)<.15||!(a=e.ladders.find(([e,a,o,s,c,l])=>{if(i.z<o-.12||i.z>s+.13||n*c+r*l<.64)return!1;let u=Math.abs((i.x-e)*l-(i.y-a)*c),d=(e-i.x)*c+(a-i.y)*l;return u>(t<0&&i.z>=s-.1?.5:.31)||d>.66||d<-.19?!1:t>0?i.z<s-.02:i.z>o+.12}))))return!1;let[o,s,c,l,u,d,f]=a,p=(o-i.x)*u+(s-i.y)*d;if(t<.1&&i.z<=c+.03||p<-.48)return e.ladder=null,!1;let m=(o-i.x)*d-(s-i.y)*u,h=Math.max(.035,Math.min(.21,.135*e.speed)),g=e.motion;if(e.previous.copy(i),e.velocity.set(0,0,0),e.grounded=e.settled=!1,e.ladder=a,Math.abs(t)<.1)return!0;if(t>0&&i.z>=l+.025)g.set(u*h,d*h,0);else{let e=p-f;g.set(u*e+d*m,d*e-u*m,0).clampLength(0,h),Math.abs(m)<.04&&Math.abs(e)<.075&&(g.z=Math.min(l+.036-i.z,Math.max(c+.016-i.z,t*h)))}return e.body.move(i,g,!1),i.distanceToSquared(e.previous)<1e-8?(e.ladder=null,!1):!0}var pb=[-90.757404,-221.11221,.07],mb=.05,hb=350,gb=1.57,_b=.2,e8=12,t8=(e,t,n)=>Math.min(n,Math.max(t,e)),n8=.003,r8=class{constructor(e,t=[]){this.body=e,this.ladders=t,this.keys=new Set,this.position=new j,this.velocity=new j,this.eye=new j,this.previous=new j,this.motion=new j,this.actual=new j,this.height=1.62,this.mode=`roam`,this.reset()}get paused(){return this.mode!==`roam`}get inspecting(){return this.mode===`inspect`}setMode(e){this.clearInput(),this.mode=e,this.stop()}clearInput(){this.keys.clear(),this.steer(0,0),this.steering=!1,this.onClearInput?.(),this.lastLook=null,this.jump=this.sprinting=this.toggle=!1,this.lastSpace=this.lastForward=-1/0}stop(){this.ladder=null,this.velocity.set(0,0,0),this.previous.copy(this.position),this.remainder=0,this.view()}reset(){this.clearInput(),this.anchor=null,this.speed=1,this.flight=!1,this.grounded=!0,this.teleport(pb,[-84.103024,-207.535258,4.35])}get noclip(){return this.anchor!==null}teleport([e,t,n],[r,i,a]){this.lastLook=null,this.position.set(e,t,n),this.settled=!1,this.yaw=Math.atan2(r-e,i-t),this.pitch=Math.atan2(a-n-this.height,Math.hypot(r-e,i-t)),this.stop()}pose(){let{x:e,y:t,z:n}=this.position,{yaw:r,pitch:i,flight:a,noclip:o,speed:s}=this;return{x:e,y:t,z:n,yaw:r,pitch:i,flight:a,noclip:o,speed:s}}restore(e){if(!e)return;let{x:t,y:n,z:r,yaw:i,pitch:a,speed:o}=e;if(![t,n,r,i,a,o].every(Number.isFinite)||Math.abs(t)>745||Math.abs(n)>745||r<-9||r>460||Math.abs(a)>gb||o<_b||o>e8)return;this.clearInput();let s=this.anchor??this.pose();this.teleport([t,n,r],[t,n+1,r+this.height]);let c=!!e.noclip||this.body.placement(this.position)===`blocked`;this.anchor=c?s:null;let l=c||!!e.flight;return Object.assign(this,{yaw:i,pitch:a,speed:o,flight:l,grounded:!l}),!0}toggleCamera(){if(this.clearInput(),this.anchor){let{x:e,y:t,z:n,yaw:r,pitch:i,speed:a,flight:o,grounded:s}=this.anchor;this.teleport([e,t,n],[e,t+1,n+this.height]),Object.assign(this,{yaw:r,pitch:i,speed:a,flight:o,grounded:s??!o}),this.anchor=null}else this.anchor={...this.pose(),grounded:this.grounded},this.flight=!0,this.grounded=!1,this.stop()}view(e=1){this.eye.lerpVectors(this.previous,this.position,e),this.eye.z+=this.height}steer(e,t){this.strafe=e,this.forward=t}press(e,t){if(!this.keys.has(e)){if(this.keys.add(e),e===`KeyW`)this.sprinting=t-this.lastForward<hb,this.lastForward=t;else if(e===`Space`||e===`TouchUp`){let e=!this.noclip&&t-this.lastSpace<hb;this.toggle=e,this.jump=!e,this.lastSpace=e?-1/0:t}}}release(e){this.keys.delete(e),e===`KeyW`&&(this.sprinting=!1)}look(e,t,n,r=performance.now()){let i=n/100*.00215,a=Math.hypot(e,t);if(!Number.isFinite(a)||!Number.isFinite(r)){this.lastLook=null;return}if(!a)return;let o=this.lastLook,s=a*i>Math.PI/4,c=o&&r>=o.time&&r-o.time<=36&&a<=3*o.length&&o.length<=3*a&&e*o.dx+t*o.dy>.75*a*o.length;c&&o.held&&this.turn(o.dx*i,o.dy*i);let l=s&&!c,u=c?r-o.time:0,d=u>0&&u<=13&&a*i<.045?o.span?o.span*.75+u*.25:u:0,f=this.pitch;l||this.turn(e*i,t*i),this.lastLook={dx:e,dy:t,length:a,time:r,held:l,span:d,horizontal:e*i,vertical:this.pitch-f}}facing(e){let t=this.lastLook;if(!t?.span)return this;let n=(Math.min(8,t.span)-Math.max(0,e-t.time))/t.span;return n<=0?this:{yaw:this.yaw-n*t.horizontal,pitch:this.pitch-n*t.vertical}}turn(e,t){this.yaw+=e,Math.abs(this.yaw)>Math.PI&&(this.yaw=Math.atan2(Math.sin(this.yaw),Math.cos(this.yaw))),this.pitch=t8(this.pitch-t,-1.57,gb)}adjustSpeed(e){this.setSpeed(this.speed*Math.exp(-t8(e,-180,180)*.0021))}setSpeed(e){this.speed=t8(e,_b,e8)}tick(){let e=e=>Number(this.keys.has(e)),t=this.forward+e(`KeyW`)-e(`KeyS`),n=this.strafe+e(`KeyD`)-e(`KeyA`),r=e(`Space`)||e(`TouchUp`),i=e(`ShiftLeft`)||e(`ShiftRight`)||e(`TouchDown`);this.toggle&&=(this.flight=!this.flight,this.flight&&(this.velocity.z=0,this.grounded=this.settled=this.jump=!1,this.onFly?.()),!1),this.steering=!!(t||n||r||this.flight&&i);let a=t>0&&(this.forward>.9||this.sprinting||e(`ControlLeft`)||e(`ControlRight`)),o=Math.sin(this.yaw),s=Math.cos(this.yaw);if(this.flight||this.jump||Math.abs(n)>.5)this.ladder=null;else if(fb(this,t,o,s))return;let c=this.velocity,l=this.grounded&&!this.flight;Math.hypot(c.x,c.y)<n8&&(c.x=0,c.y=0),Math.abs(c.z)<n8&&(c.z=0);let u=l&&(this.jump||r);u?(c.z=.42,a&&(c.x+=.2*o,c.y+=.2*s)):this.flight&&(c.z+=(r-i)*.15),this.jump=!1;let d=.98*(this.flight?a?.1:.05:(l?.1:.02)*(a?1.3:1))/Math.max(1,Math.hypot(t,n));c.x+=(t*o+n*s)*d,c.y+=(t*s-n*o)*d;let f=l?.546:.91,p=this.position;this.previous.copy(p);let m=this.motion.set(c.x*this.speed,c.y*this.speed,this.flight?c.z*this.speed:c.z);if(this.noclip){p.add(m),p.z=t8(p.z,-8.9,460),p.x=t8(p.x,-745,745),p.y=t8(p.y,-745,745),c.x*=.84,c.y*=.84,c.z*=.6;return}if(db(p,m,this.speed),l&&!u&&this.settled&&Math.hypot(m.x,m.y)<2e-4)return;l&&!u&&(m.z=-.0784);let h=this.body.move(p,m,l&&!u),g=this.actual.subVectors(p,this.previous);h&&m.z<0&&(this.flight=!1),this.grounded=h&&!this.flight&&!u,this.settled=this.grounded,Math.abs(g.x-c.x*this.speed)>.001&&(c.x=g.x/this.speed),Math.abs(g.y-c.y*this.speed)>.001&&(c.y=g.y/this.speed),c.x*=f,c.y*=f,c.z=this.grounded||m.z>.001&&g.z<m.z-.001?0:this.flight?.6*c.z:(c.z-.08)*.98,(p.z<-9||Math.abs(p.x)>745||Math.abs(p.y)>745)&&this.reset(),p.z>460&&(p.z=460,c.z=Math.min(0,c.z))}move(e){if(!this.paused){for(this.remainder+=t8(e,0,.15);this.remainder>=mb;)this.remainder-=mb,this.tick();this.view(this.remainder/mb)}}},i8=`
  @group(0) @binding(0) var<uniform> vp:mat4x4f;
  struct Surface {
    @builtin(position) clip:vec4f,
    @location(0) color:vec4f,
    @location(1) world:vec3f,
  }
  @vertex fn plan(@location(0) p:vec3f,@location(1) c:vec4f)->Surface{
    let pos=vec3f(p.xy,p.z*.58);
    return Surface(vp*vec4f(pos,1.),c,pos);
  }
  @fragment fn ink(i:Surface)->@location(0) vec4f{
    let n=normalize(cross(dpdx(i.world),dpdy(i.world)));
    let sun=vec3f(-.67,.54,.5);
    let shade=.86+.12*dot(sun,n)+.12*abs(n.z);
    let detail=mix(1.,shade,i.color.a);
    let c=i.color.rgb*detail;
    let mist=smoothstep(70.,210.,1./max(i.clip.w,.00001));
    return vec4f(mix(c,vec3f(.64,.644,.657),mist*.19),1.);
  }`;function a8(e,t,n,r){let i=t.getContext(`webgpu`),a=navigator.gpu.getPreferredCanvasFormat();i.configure({device:e,format:a,alphaMode:`opaque`});let o=e.createTexture({size:[t.width,t.height],format:`depth24plus`,usage:GPUTextureUsage.RENDER_ATTACHMENT}).createView(),s=e.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),c=su(e,r,[s]),l=new nr,u=new tc(36,t.width/t.height,.4,1500);u.coordinateSystem=rt,u.up.set(0,0,1),u.updateProjectionMatrix();let d=document.querySelector(`#north`),f=document.querySelector(`#origin`),p=document.querySelector(`#readout`),m=new j(...pb),h=new j,g=new j,_=new j,v=1/0,y=1/0,b=1/0,x=-1/0,S,C=1,w=new Float32Array(16);return(a,T)=>{let{x:E,y:D,z:O}=T.eye,{yaw:ee}=T;if(Math.abs(E-v)+Math.abs(D-y)+Math.abs(O-b)<.015&&Math.abs(x-ee)<55e-5&&S===T.anchor&&C===T.speed)return;S=T.anchor;let k=S?h.set(S.x,S.y,0):m;v=E,y=D,b=O,x=ee,C=T.speed;let te=1+Math.max(0,O-5)/62+.042*Math.max(0,T.speed-1),ne=Math.sin(ee),re=Math.cos(ee),ie=.83+Math.min(.67,Math.max(0,O-6)*.009),ae=93*te,oe=ae*Math.tan(18*Math.PI/180)*.607/Math.sin(ie),se=ae*Math.cos(ie);u.position.set(E-ne*se,D-re*se,ae*Math.sin(ie)),_.set(E+ne*oe,D+re*oe,0),u.lookAt(_),u.updateMatrixWorld(),l.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),e.queue.writeBuffer(s,0,l.toArray(w));let ce=a.beginRenderPass({colorAttachments:[{view:i.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`,clearValue:[.44,.51,.47,1]}],depthStencilAttachment:{view:o,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}});ce.setPipeline(r),ce.setBindGroup(0,c),ce.setVertexBuffer(0,n),ce.draw(n.size/16),ce.end();let le=(1-g.set(E,D,0).project(u).y)*.5;t.parentElement.style.setProperty(`--player-y`,le*100+`%`);function ue(e,t,n,r,i){let a=(t*re-n*ne)*.5625,o=-(t*ne+n*re)*Math.sin(ie),s=Math.min(.5/Math.max(1e-6,Math.abs(a)),(o<0?le:1-le)/Math.max(1e-6,Math.abs(o))),c=.5+a*s,l=le+o*s;if(!r){let e=g.copy(k).project(u);e.z<1&&e.z>0&&Math.abs(e.x)<.985&&Math.abs(e.y)<.985&&(c=.5+.5*e.x,l=.5-.5*e.y)}return i&&Math.hypot(c-i.left,(l-i.top)*.5625)<.063&&(Math.abs(l-.5)>.46?c+=c>.5?-.069:.069:l+=l>.5?-.12:.12),e.style.left=100*c+`%`,e.style.top=100*l+`%`,{left:c,top:l}}let de=ue(d,0,1,!0),fe=Math.hypot(k.x-E,k.y-D),pe=S?3:12;f.hidden=fe<pe,f.hidden||ue(f,k.x-E,k.y-D,!1,de);let me=fe>=pe?Math.round(fe)+` m`:C===1?``:`×`+Number(C.toFixed(2));p.textContent!==me&&(p.textContent=me)}}var o8=`struct Scene {
  vp:mat4x4f,
  inv:mat4x4f,
  previous:mat4x4f,
  closeLight:mat4x4f,
  sunLight:mat4x4f,
  eye:vec4f,
  sun:vec4f,
  screen:vec4f,
  planes:array<vec4f,6>,
  fade:vec4f,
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
  weather:vec4f, // 大气档位、帧间秒数、停步过渡进度
  groundField:vec4f,
  wind:vec4f, // 沿地面风向、当前相位、上一帧相位
  shadowWindow:vec4f, // 循环图原点、眼点在局部日影中的位置
}
@group(0) @binding(0) var<uniform> scene:Scene;
fn sat(x:f32) -> f32 { return clamp(x,0.,1.); }
fn brightness(c:vec3f) -> f32 {return dot(c,vec3f(.2126,.7152,.0722));}

fn noise21(p:vec2f) -> f32 {
  var v=fract(vec3f(p.xyx)*.1031);
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}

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

// GTAO 在半分辨率运行。半径同时供采样和漫射光合成使用。
const AO_RADIUS = 4.;
const AO_MAX_PIXELS = 48.;
fn horizonRadius(pixelWidth: f32) -> f32 {
  return min(AO_RADIUS, AO_MAX_PIXELS * pixelWidth);
}
`,s8=o8+`
@vertex fn occluder(@location(0) pos:vec3f) -> @builtin(position) vec4f {
  return scene.vp * vec4f(pos,1.);
}`;async function c8(e){let t=[0,1,2].map(t=>e.createTexture({size:[512>>t*2,288>>t*2],format:t?`r32float`:`depth32float`,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}).createView()),[n,...r]=await Promise.all([e.createRenderPipelineAsync({label:`建筑遮挡`,layout:`auto`,vertex:{module:e.createShaderModule({code:s8}),entryPoint:`occluder`,buffers:[{arrayStride:16,attributes:[{format:`float32x3`,offset:0,shaderLocation:0}]}]},primitive:{cullMode:`none`},depthStencil:{format:`depth32float`,depthWriteEnabled:!0,depthCompare:`greater`}}),...[!0,!1].map(t=>au(e,e.createShaderModule({code:tu+`
  @group(0) @binding(0) var source:${t?`texture_depth_2d`:`texture_2d<f32>`};
  @fragment fn reduce(i:Quad) -> @location(0) f32 {
    let corner=vec2i(i.clip.xy)*4;
    var z=1.;
    for(var y=0;y<4;y++){
      for(var x=0;x<4;x++){
        z=min(z,textureLoad(source,corner+vec2i(x,y),0)${t?``:`.x`});
      }
    }
    return z;
  }`}),`reduce`,`r32float`))]),i=r.map((n,r)=>su(e,n,[t[r]]));return{levels:t.slice(1),setup(a,o){let s=su(e,n,[a]);return e=>{let a=e.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:t[0],depthClearValue:0,depthLoadOp:`clear`,depthStoreOp:`store`}});a.setPipeline(n),a.setBindGroup(0,s),a.setVertexBuffer(0,o),a.draw(o.size/16),a.end(),r.forEach((n,r)=>{ou(e,n,i[r],t[r+1])})}}}}function l8(e,t,{scene:n,sampler:r,depth:i,materialData:a,size:o,allocate:s}){let c=Math.min(3,1+Math.floor(Math.log2(Math.max(...o)))),l=s(`半分辨率线性视深`,o,`r32float`,c),u=Array.from({length:c},(e,t)=>l.createView({baseMipLevel:t,mipLevelCount:1})),d=e=>s(e,o).createView(),f=[d(`遮蔽历史 A`),d(`遮蔽历史 B`)],p=d(`地平线遮蔽`),m=(t,n,r)=>[t,su(e,t,n),r],h=[m(t.aoPrefilter,{2:i},u[0])];for(let e=1;e<c;e++)h.push(m(t.aoReduce,{5:u[e-1]},u[e]));h.push(m(t.aoMain,{0:n,5:l.createView(),16:a},p));let g=f.map((e,i)=>{let a=f[1-i];return[m(t.aoTemporal,{0:n,1:r,3:a,4:p},e),m(t.aoDenoise,{4:e},a),m(t.aoDenoiseFinal,{4:a},p)]}),_=0;return{visibility:p,draw(e){for(let t of h)ou(e,...t);for(let t of g[_])ou(e,...t);_=1-_}}}var u8=`struct Instance { model:mat4x4f, bounds:vec4f }
struct Draw { count:u32, activeCount:atomic<u32>, first:u32, base:i32, firstInstance:u32, start:u32 }
struct Level {
  mediumBatch:u32, farBatch:u32,
  mediumFeature:f32, farFeature:f32,
  nearShadow:u32, farShadow:u32, kind:u32,
}
const SOLID=0u;
const CANOPY=1u;
const TURF=2u;
const LITTER=3u;
const SPRIG=4u;
const GLASS=5u;
struct Transition { blend:f32, stamp:u32 }
@group(0) @binding(1) var<storage,read> objects:array<Instance>;
@group(0) @binding(2) var<storage,read_write> draws:array<Draw>;
@group(0) @binding(3) var<storage,read_write> visible:array<mat4x4f>;
@group(0) @binding(4) var<storage,read> levels:array<Level>;
@group(0) @binding(5) var<storage,read_write> states:array<Transition>;
@group(0) @binding(6) var medium:texture_2d<f32>;
@group(0) @binding(7) var coarse:texture_2d<f32>;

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

// 中层格覆盖 4×4 个原始样本。补齐半个采样间距后，再留一圈保护窄缝。
const MASK_PAD=1.5/4.;
const CELL_BUDGET=64;
fn cellCount(lo:vec2i,hi:vec2i)->i32{
  let span=hi-lo+1;
  return span.x*span.y;
}

// 只查与视口相交的部分。按实际覆盖格数选层，任一格露空或深度相等都保留。
fn hidden(b:vec4f,clip:vec4f)->bool{
  let front=clip.w-b.w-.6;
  if(front<3.){return false;}
  let rect=sphereRect(clip,b.w+.28);
  let size=vec2i(textureDimensions(medium));
  let lo=clamp(vec2i(rect.xy*vec2f(size)-MASK_PAD),vec2i(0),size-1);
  let hi=clamp(vec2i(rect.zw*vec2f(size)+MASK_PAD),vec2i(0),size-1);
  let small=cellCount(lo,hi)<=CELL_BUDGET;
  let first=select(lo/4,lo,small);
  let last=select(hi/4,hi,small);
  if(cellCount(first,last)>CELL_BUDGET){return false;}
  // 主相机是有限远平面反向 Z。远处采样间距随距离增大，再向相机留 1%。
  let limit=.99*front;
  let depth=CLIP_NEAR*(CLIP_FAR-limit)/(limit*(CLIP_FAR-CLIP_NEAR));
  for(var y=first.y;y<=last.y;y++){
    for(var x=first.x;x<=last.x;x++){
      if(small){
        if(textureLoad(medium,vec2i(x,y),0).x<=depth){return false;}
      }else if(textureLoad(coarse,vec2i(x,y),0).x<=depth){return false;}
    }
  }
  return true;
}

fn emit(batch:u32,model:mat4x4f,fade:f32){
  var m=model;

  m[2].w=fade;
  let offset=atomicAdd(&draws[batch].activeCount,1u);
  visible[draws[batch].start+offset]=m;
}

@compute @workgroup_size(128)
fn cull(@builtin(global_invocation_id) tid:vec3u){
  let i=tid.x;
  if(i>=arrayLength(&objects)){return;}
  var model=objects[i].model;
  // 源物体编号在主视图、拾取及两级阴影中一致。
  let id=model[3].w;
  if(scene.detail.z>0. && id>0.){
    if(id>=scene.hiddenRange.x && id<=scene.hiddenRange.y){return;}
    if(id>=scene.hiddenRange.z && id<=scene.hiddenRange.w){return;}
    if(any(scene.hiddenA==vec4f(id))||any(scene.hiddenB==vec4f(id))){return;}
  }
  let batch=u32(model[2].w);
  let level=levels[batch];
  let turf=level.kind==TURF;
  let shadow=scene.eye.w!=0.;
  if(shadow && (turf || level.kind==SPRIG || level.kind==GLASS)){return;}
  if(turf || level.kind==SPRIG){
    model[0].w*=select(scene.detail.x,scene.lawn.y,turf);
    if(model[0].w==0. || distance(scene.eye.xyz,model[3].xyz)>model[0].w){return;}
    // 同一根在四档共享固定次序。画布剔除的根点不在这一列表里。
    if(turf && scene.lawn.x<1. && noise21(model[3].xy)>scene.lawn.x){return;}
  }
  // 把草簇标志随可见矩阵传给叶片着色器。叶色系数始终为正，负号可区分共用材质的绿篱。
  if(turf){model[1].w=-model[1].w;}
  let b=objects[i].bounds;
  for(var j=0u;j<6u;j++){
    if(dot(scene.planes[j],vec4f(b.xyz,1.)) < -b.w){return;}
  }

  // 阴影相机正交投影，screen.w 是每米纹素数。主视图为当前输入分辨率的像素焦距。
  if(shadow){
    if(b.w*scene.screen.w<.65){return;}
    emit(select(level.nearShadow,level.farShadow,scene.eye.w==2.),model,0.);
    return;
  }
  let clip=scene.vp*vec4f(b.xyz,1.);
  let front=max(clip.w-b.w,.001);
  if(b.w*scene.screen.w<front*.7){return;}
  if(scene.fade.z>0. && hidden(b,clip)){return;}
  if(turf && scene.lawn.w>0.){
    let d=distance(b.xyz,scene.eye.xyz);
    // 极高只在原来的根点做第二层低矮分蘖，按簇中心旋转、退缩，不平移到相邻路面。
    let variation=noise21(model[3].yx+vec2f(17.,.37));
    let falloff=scene.lawn.w*(.63+.37*variation);
    if(d<falloff){
      var second=model;
      let scale=.67+.14*variation;
      second[0]=vec4f(model[1].xyz*scale,min(model[0].w,falloff));
      second[1]=vec4f(-model[0].xyz*scale,model[1].w*(.85+.31*variation));
      second[2]=vec4f(model[2].xyz*(.72+.32*variation),model[2].w);
      emit(batch,second,0.);
    }
  }
  if(level.mediumBatch==0u){emit(batch,model,0.);return;}
  // 取实例最长轴，避免非等比缩放的栏杆或枝条过早丢失细节。
  let x=model[0].xyz;
  let y=model[1].xyz;
  let z=model[2].xyz;
  let scale=sqrt(max(dot(x,x),max(dot(y,y),dot(z,z))));
  var feature=vec2f(level.mediumFeature,level.farFeature)*scale;
  if(level.kind==CANOPY){
    // 阔叶还受整冠像素半径限制。小树不必为零散叶卡维持整树高细节。
    feature=min(feature,b.w/vec2f(96.,46.))*scene.detail.y;
  }
  if(turf){feature*=scene.lawn.z;}
  if(level.kind==LITTER){feature.x*=scene.ground.y;}
  let pixels=feature*(scene.screen.w/front);
  let state=states[i];
  let frame=u32(scene.fade.w);
  let last=state.stamp>>2u;
  let old=state.stamp&3u;
  let initial=old==0u || scene.fade.y>0. || ((frame+16384u-last)%16384u)>6u;
  // 两条换档边界独立滞回。换镜头或重新进入视野才直接定位到目标档。
  let bias=select(.055,0.,initial);
  let mediumLimit=1.+select(-bias,bias,old>=2u);
  let farLimit=1.+select(-bias,bias,old==3u);
  var destination=1u;
  if(pixels.x<mediumLimit){destination=2u;}
  if(level.farBatch!=0u && pixels.y<farLimit){destination=3u;}
  let goal=f32(destination-1u);
  let blend=select(state.blend+clamp(goal-state.blend,-scene.fade.x,scene.fade.x),goal,initial || level.kind==SOLID);
  states[i]=Transition(blend,(frame<<2u)|destination);
  let fraction=smoothstep(0.,1.,fract(blend));
  let current=select(batch,select(level.mediumBatch,level.farBatch,blend>=2.),blend>=1.);
  if(fraction<=0.){emit(current,model,0.);return;}
  emit(current,model,-fraction);
  emit(select(level.mediumBatch,level.farBatch,blend>=1.),model,fraction);
}
`,d8=`// 漫反射颜色与 AO 占 4 字节。着色法线供高光和反射，几何法线独立用于投影偏移与烘焙图定位。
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

const FOLIAGE_GRASS = 128u;
const FOLIAGE_TREE = 129u;
const FOLIAGE_HEDGE = 130u;
const FOLIAGE_PALM = 131u;
const leafTransmission = .28;
const hedgeTransmission = .16;
const grassBackDiffuse = .18;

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
// 线性光照的 A 通道用 0 标记动态牌面，1 标记实体，负值记录叶片运动。
const paneLayer = 2.;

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
`,f8=`fn fifth(x: f32) -> f32 {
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
`,p8=`@group(0) @binding(6) var irradiance:texture_3d<f32>;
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
`,m8=`// 世界坐标查楼栋，楼栋坐标查当前格的表面图。
struct IrradianceBounds {
  lower: vec3f,
  @size(16) scale: vec3f,
}

struct ProbeGrid {
  first: vec3f,
  bias: f32,
  step: vec3f,
  page: f32,
  size: vec3f,
  columns: f32,
  fade: vec3f,
  row: f32,
  ceiling: vec4f,
}

struct IrradianceChart {
  axis: f32,
  facing: f32,
  plane: f32,
  page: f32,
  bounds: vec4f,
  rect: vec4f,
}

struct IrradianceRegion {
  origin: vec3f,
  axes: mat3x3f,
  grid: ProbeGrid,
  bounds: IrradianceBounds,
  offsets: array<u32, 513>,
}

struct LocalIrradiance {
  bounds: IrradianceBounds,
  cells: array<u32, 8192>,
  regions: array<IrradianceRegion, 32>,
  charts: array<IrradianceChart>,
}

@group(0) @binding(28) var<storage,read> localLight: LocalIrradiance;

fn sampleCampusPages(uv: vec3f, first: f32, mip: f32) -> vec4f {
  let depth = f32(textureDimensions(irradiance).z);
  let z = (first + clamp(uv.z * 16., .5, 15.5)) / depth;
  return textureSampleLevel(irradiance, probeSampler, vec3f(uv.xy, z), mip);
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

fn regionPage(uv: vec2f, page: f32) -> vec4f {
  let depth = f32(textureDimensions(irradiance).z);
  return textureSampleLevel(irradiance, probeSampler, vec3f(uv, (page + .5) / depth), 0.);
}

fn irradianceCell(p: vec3f, bounds: IrradianceBounds, side: u32) -> i32 {
  let c = (p - bounds.lower) * bounds.scale;
  if (any(c < vec3f(0.)) || any(c >= vec3f(vec2f(f32(side)), 8.))) { return -1; }
  let cell = vec3u(c);
  return i32((cell.z * side + cell.y) * side + cell.x);
}

fn decodeIrradiance(value: vec3f) -> vec3f {
  let square = value * value;
  return square / (1. - square);
}

// RGB 为漫射光，W 为表面图的纹素宽度（米）。三维光场不包含接触细节，宽度为零。
fn readIrradianceChart(index: u32, pos: vec3f, normal: vec3f) -> vec4f {
  let region = &localLight.regions[index];
  let cell = irradianceCell(pos, (*region).bounds, 8u);
  if (cell < 0) { return vec4f(0.); }
  let end = (*region).offsets[cell + 1];
  let face = normal * (*region).axes;
  for (var i = (*region).offsets[cell]; i < end; i++) {
    let chart = localLight.charts[i];
    let axis = u32(chart.axis);
    if (abs(pos[axis] - chart.plane) >= .008 ||
        face[axis] * chart.facing <= .88) { continue; }
    // 三个投影面分别取 yz、xz、xy，保持烘焙 UV 顺序。
    let point = select(select(pos.xz, pos.yz, axis == 0u), pos.xy, axis == 2u);
    let low = chart.bounds.xy;
    let high = chart.bounds.zw;
    if (any(point < low) || any(point > high)) { continue; }
    let pitch = (high - low) / chart.rect.zw;
    let uv = (chart.rect.xy + (point - low) / pitch) / 320.;
    let packed = regionPage(uv, chart.page).rgb;
    return vec4f(decodeIrradiance(packed), max(pitch.x, pitch.y));
  }
  return vec4f(0.);
}

fn readProbeSlab(grid: ProbeGrid, cell: vec2f, slab: u32, n: vec3f) -> vec3f {
  let columns = u32(grid.columns);
  let tile = vec2u(slab % columns, slab / columns);
  let uv = (vec2f(tile) * grid.size.xy + cell + vec2f(.5, grid.row + .5)) / 320.;
  // 每轴只需要朝向法线的那一面。按余弦平方混合，三轴权重和为一。
  let page = grid.page + vec3f(0., 2., 4.) + select(vec3f(0.), vec3f(1.), n < vec3f(0.));
  let x = decodeIrradiance(regionPage(uv, page.x).rgb);
  let y = decodeIrradiance(regionPage(uv, page.y).rgb);
  let z = decodeIrradiance(regionPage(uv, page.z).rgb);
  return mat3x3f(x, y, z) * (n * n);
}

fn readRegionProbes(grid: ProbeGrid, offset: vec3f, n: vec3f) -> vec3f {
  // 渐变区可超出格心。三轴都钳到边缘格心，避免串到下一块切片。
  let cell = clamp(offset / grid.step, vec3f(0.), grid.size - 1.);
  let slab = u32(cell.z);
  let a = readProbeSlab(grid, cell.xy, slab, n);
  let t = fract(cell.z);
  if (t == 0.) { return max(vec3f(0.), a); }
  let b = readProbeSlab(grid, cell.xy, slab + 1u, n);
  return max(vec3f(0.), mix(a, b, t));
}

fn irradianceRegionWeight(grid: ProbeGrid, offset: vec3f) -> f32 {
  let span = (grid.size - 1.) * grid.step;
  let edge = smoothstep(vec3f(-.12), grid.fade, min(offset, span - offset));
  return min(min(edge.x, edge.y), edge.z);
}

fn indirectField(p: vec3f, n: vec3f, face: vec3f, plant: bool) -> vec4f {
  let cell = irradianceCell(p, localLight.bounds, 32u);
  var regions = 0u;
  if (cell >= 0) { regions = localLight.cells[cell]; }
  var weight = 0.;
  var best = 0u;
  var probe = vec3f(0.);
  while (regions != 0u) {
    let index = firstTrailingBit(regions);
    regions &= regions - 1u;
    let region = &localLight.regions[index];
    let pos = (p - (*region).origin) * (*region).axes;
    if (!plant) {
      let sample = readIrradianceChart(index, pos, face);
      if (sample.w > 0.) { return sample; }
    }
    // 重叠时后续楼栋仍可能命中表面图，探针只在权重更大时替换。
    if (weight == 1.) { continue; }
    let grid = (*region).grid;
    // 先按斜楼板分出上下层，再向法线方向查光，避免前排座位采到楼下的灯。
    let roof = grid.ceiling;
    if (any(roof.xy != vec2f(0.)) && pos.z > max(dot(roof.xy, pos.xy) + roof.z, roof.w)) { continue; }
    // 格点和边距沿室内轴定义，六向光照仍按世界法线求值。
    let bias = select(grid.bias, 0., plant);
    let offset = pos + (n * (*region).axes) * bias - grid.first;
    let w = irradianceRegionWeight(grid, offset);
    if (w > weight) {
      weight = w;
      best = index;
      probe = offset;
    }
  }
  var light = vec3f(0.);
  if (weight > 0.) {
    light = readRegionProbes(localLight.regions[best].grid, probe, n);
  }
  if (weight < 1.) {
    light = mix(campusBounce(p, n, face, plant), light, weight);
  }
  return vec4f(light, 0.);
}
`,h8=`@group(0) @binding(13) var compare: sampler_comparison;
@group(0) @binding(14) var nearMap: texture_depth_2d;
@group(0) @binding(15) var farMap: texture_depth_2d;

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
  let center = vec2i(uv * size);
  let spacing = select(1, 2, ultra);
  let count = select(4u, 5u, ultra);
  var gap = 0.0;
  var blockers = 0.0;
  for (var i = 0u; i < count; i++) {
    let texel = center + SHADOW_BLOCKER_OFFSETS[i] * spacing;
    // 深度比较采样器会循环寻址，整点读取则需显式绕回。
    let side = vec2i(size);
    let cell = select(texel, texel + side, texel < vec2i(0));
    let wrapped = select(cell, cell - side, cell >= side);
    let distance = (receiver - textureLoad(nearMap, wrapped, 0)) * SHADOW_DEPTH_RANGE;
    if (distance > 0.021) {
      gap += min(distance, 44.0);
      blockers += 1.0;
    }
  }
  return gap / max(blockers, 1.0);
}

fn nearShadowDisk(uv: vec2f, size: vec2f, receiver: f32, radius: f32, count: u32) -> f32 {
  var direction = vec2f(1.0, 0.0);
  // 行进时样本固定在光源平面上。停稳累积时再改变相位。
  if (scene.screen.z < 0.0) {
    let angle = scene.sun.w * 2.4;
    direction = vec2f(cos(angle), sin(angle));
  }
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
  let receiver = p.z - select(0.000012 + slope * 0.000017, 0.0000045 + slope * 0.000008, ultra);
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
`,g8=`const leafScatter = .64;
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

// V 指向相机，N 是朝相机一侧的单位法线。底色来自已经裁剪的校模材质。
fn foliageLight(s: Surface, p: vec3f, V: vec3f, dist: f32, ao: f32, strength: f32) -> vec3f {
  let kind = s.tag;
  // 叶脉和折痕参与受光，几何法线只负责阴影偏移。
  let N = s.material.normal;
  let albedo = s.material.color;
  let L = scene.sun.xyz;
  let normalToLight = dot(N, L);
  // 按来光侧取阴影偏移，双面叶背仍从光源方向接收同一份可见度。
  let shadowNormal = select(-s.face, s.face, dot(s.face, L) >= 0.);
  let sun = scene.daylight.rgb * lighting(p, shadowNormal, dist, true);
  // 两种遮蔽都能看到同一片邻叶，取较强的一项。
  let visibility = min(s.material.ao, ao);
  let front = surfaceBounce(kind, p, N, N).rgb * visibility;

  // 草簇法线已向上收拢。细叶只加宽漫反射，保持草地的远近色调连续。
  if (kind == FOLIAGE_GRASS) {
    let diffuse = sat(normalToLight) + strength * sat(-normalToLight);
    return albedo * (front + sun * diffuse);
  }

  let hedge = kind == FOLIAGE_HEDGE;
  let wrap = select(leafDiffuseWrap, hedgeDiffuseWrap, hedge);
  let limit = select(leafTransmissionLimit, hedgeTransmissionLimit, hedge);
  // 叶片厚度未单独贴图，透射沿用线性底色，限制高亮叶片的最大透射量。
  let peak = max(albedo.r, max(albedo.g, albedo.b));
  let distanceFade = 1. - smoothstep(transmissionFadeNear, transmissionFadeFar, dist);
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
  return ambient + sun * (diffuse + directThrough + spec);
}
`,_8=`// 只看本组占用的负编号。墙砖、坐席等材质各自已有 normal.w 的含义。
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
    let soil=linearize(atlas(sparse,i.uv,dx,dy))*vec3f(1.48,1.82,4.71);
    let field=original(p_sparseNormal,i.uv,dx,dy)*2.-1.;
    let normal=relief(N,px,py,dx,dy,field.xy*1.33/max(.2,field.z));
    return dielectric(soil,normal,.68);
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
`,ex=`// 石阶专用 UV 与台阶实体分缝对齐。顺序见 step_maps.LABELS。
// 两张「平台嵌带」黑白原图恰好由这些不相交的像素矩形构成。
// 用取样范围与矩形的交叠面积抗锯齿，保留原图的半像素边缘。
const stepInlays=array<vec4f,11>(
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
  vec4f(594.,189.,601.,242.)
);
fn stepInlay(index:i32,uv:vec2f,dx:vec2f,dy:vec2f)->f32{
  let court=index==2;
  let size=select(vec2f(798.,928.),vec2f(1413.,433.),court);
  let p=uv*size;
  let span=max((abs(dx)+abs(dy))*size,vec2f(1.));
  var area=0.;
  for(var j=select(8u,0u,court);j<select(11u,8u,court);j++){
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
  if(index==2 || index==15){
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
    if(index==16 && N.z<.35){
      // 高中部南门立面每 6.7 毫米一道水平凿纹；超过分辨率时渐隐。
      let visible=1.-smoothstep(.001,.00335,max(abs(px.z),abs(py.z)));
      let phase=i.world.z*937.78888+fbm2(q*64.);
      color*=1.+.128*sin(phase)*visible;
      dh+=.00029*.69*visible*(sin(phase+vec2f(px.z,py.z)*937.78888)-sin(phase));
    }
    let gx=cross(py,N);
    let gy=cross(N,px);
    let det=dot(px,gx);
    if(abs(det)>1e-10){normal=normalize(N-(gx*dh.x+gy*dh.y)*(close/det));}
  }
  return dielectric(color,normal,rough);
}
`,tx=`// 只扰动30米磨损层。偏移随垂直方向慢变，导数同走形变，斜看时 mip 仍按实际脚印选择。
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
    case 8u,14u,29u,38u,43u,44u,45u,51u,52u,57u,80u,81u,84u,94u,95u,104u,121u,122u: {return true;}
    default: {return false;}
  }
}

fn scanCoat(i:Pixel,color:vec3f,px:vec3f,py:vec3f,dx:vec2f,dy:vec2f,
            N:vec3f,scanX:vec3f,scanY:vec3f)->Material{
  var sample=i;
  sample.base=color;
  return scanSurface(sample,px,py,dx,dy,N,scanX,scanY);
}

// 温室遮阳网保留原有透光率和开放度校正，仅叠加布料的方向光与宽高光。
fn scanNet(i:Pixel,N:vec3f,V:vec3f,open:f32,px:vec3f,py:vec3f,
           scanX:vec3f,scanY:vec3f)->vec4f{
  let cloth=scanCoat(i,i.base,px,py,vec2f(0.),vec2f(0.),N,scanX,scanY);
  let L=scene.sun.xyz;
  let light=1.+.42*(abs(dot(cloth.normal,L))-abs(dot(N,L)));
  let sheen=.04*ggx(sat(dot(cloth.normal,normalize(V+L))),sat(dot(cloth.normal,V)),sat(dot(cloth.normal,L)),cloth.roughness);
  return vec4f(cloth.color*(.47+.53*open)*light+scene.daylight.rgb*open*sheen,.69);
}
`,nx=`// 行管中心石材投影。原节点绕 Z 转 0.25 弧度，水平图幅 2.4 米，竖向 1 米。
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
      let seam=smoothstep(.002,.0033,i.band.w*.004);
      color=mix(vec3f(.20,.147,.091),color*gain,seam)*stone.r*mix(.835,1.,seam);
      rough=mix(.91,stone.b,seam);
      normal=detailNormal(normal,px,py,p_curbMineral,1u,strip,stripX,stripY,stone.g,.65*.00165*seam);
    }else{
      color*=gain;
    }
  }
  return pbr(color,normal,rough,metal,1.);
}
`,rx=`// 高中绿带的 100×28 米区域图只取一次，扫描草皮按 2 米平铺。
// 与 shrubs.lawn_surface 的校色、法线、扰动和区域原点一致。
fn turfSample(uv:vec2f,dx:vec2f,dy:vec2f)->GroundSample{
  let extent=vec2f(100.,28.);
  let root=original(p_turfBed,(uv+vec2f(54.,23.))/extent,dx/extent,dy/extent);
  let noise=vec2f(fbm2(uv*.79),fbm2(uv.yx*.79+12.1));
  let tile=(uv+noise*.27)*.5;
  let grass=linearize(original(p_turfColor,tile,dx*.5,dy*.5));
  let field=original(p_turfField,tile,dx*.5,dy*.5);
  let color=root*mix(vec3f(1.),grass*vec3f(3.26,4.48,7.66),.92);
  return GroundSample(color,(field.xy*2.-1.)*1.12,field.b);
}

// 短草交叉面按 botany.blades 向上收拢，避免把整面草簇当作一片竖直的叶子。
fn tuftNormal(uv:vec2f,dx:vec2f,dy:vec2f,N:vec3f,px:vec3f,py:vec3f)->vec3f{
  let xy=page(leafSampler,p_tuftField,uv,dx,dy).rg;
  let blade=cardNormal(N,xy,.72,px,py,dx,dy);
  return normalize(blade+vec3f(0.,0.,.86));
}

// 复用 lawnSample 中已扰动的米制坐标和草量。林下土占用短草页空余的蓝通道。
fn lawnRough(v:vec2f,dx:vec2f,dy:vec2f,cover:f32)->f32{
  let turf=original(p_denseRough,v/1.4,dx/1.4,dy/1.4).r;
  let grass=sat(turf*.68+.60);
  if(cover>=1.){return grass;}
  let earth=original(p_tuftField,v*.5,dx*.5,dy*.5).b;
  return mix(earth,grass,cover);
}
`,ix=`// 扫描表前三项依次是檐口、木蜡油和浅花岗岩，见 scan_maps.prepare。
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
`,ax=`// 原图高度对屏幕两轴的变化量，近看才追加邻点采样。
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

// 主模银杏纵裂的四段线性色带，与法线共用烘出的高度。
fn ginkgoColor(h:f32)->vec3f{
  let dark=mix(vec3f(.048,.034,.022),vec3f(.108,.083,.053),sat((h-.310)/.118));
  let pale=mix(dark,vec3f(.21,.164,.114),sat((h-.428)/.073));
  return mix(pale,vec3f(.311,.245,.194),sat((h-.501)/.239));
}

fn barkSurface(i:Pixel,n:vec3f,px:vec3f,py:vec3f,sx:vec3f,sy:vec3f)->BarkResult{
  let z=i.uv.x;
  let seed=i.uv.y;
  let axis=abs(cross(sx,sy));
  if(i.variant==4){
    // 银杏在竖干两侧按原型法线混合。横枝朝上的部分改用俯投影。
    let top=smoothstep(.67,1.33,axis.z/max(max(axis.x,axis.y),1.e-14));
    let side=smoothstep(.34,.66,i.band.w);
    let weights=vec3f((1.-top)*side,(1.-top)*(1.-side),top);
    var color=vec3f(0.);
    var normal=vec3f(0.);
    for(var j=0;j<3;j++){
      if(weights[j]<=0.){continue;}
      let a=select(0,1,j==0);
      let b=select(2,1,j==2);
      let uv=vec2f(i.band[a],i.band[b])/1.536+vec2f(seed,seed*.73);
      let dx=vec2f(sx[a],sx[b])/1.536;
      let dy=vec2f(sy[a],sy[b])/1.536;
      let h=original(p_ginkgoBark,uv,dx,dy).r;
      let rough=original(p_ginkgoBark,uv*2.87+.29,dx*2.87,dy*2.87).r;
      color+=weights[j]*ginkgoColor(mix(h,rough,.28));
      normal+=weights[j]*detailNormal(n,px,py,p_ginkgoBark,0u,uv,dx,dy,h,.0055);
    }
    return BarkResult(color*mix(.73,1.,smoothstep(.0,.68,z)),normalize(normal));
  }
  // 行道树保留源图坐标和刷白分界，不把漆刷到银杏上。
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
  var gap=level-original(p_asphaltHeight,offset,dx,dy).r;
  let step=.056;
  for(var j=0;j<6;j++){
    if(gap<=0.){break;}
    level-=step;
    let next=offset-ray*step;
    let remaining=level-original(p_asphaltHeight,next,dx,dy).r;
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
  let fineX=dx*.78;
  let fineY=dy*.78;
  if(!marking && scene.ground.x>=2. && near>0.){
    let tangent=(dot(view,du)*dx+dot(view,dv)*dy)*inv;
    let distance=select(.0074,.010,scene.ground.x>2.);
    let parallax=tangent*(near*distance/max(.18,dot(view,N)));
    uv=roadParallax(uv,parallax,fineX,fineY);
  }
  let grain=roadLinear(atlas(road,uv,fineX,fineY));
  let roughMap=original(p_asphaltRough,uv,fineX,fineY).r;
  var rough=mix(.494,.879,sat((roughMap-.885)/.037));
  var normal=N;
  var cavity=1.;
  if(size<.018){
    // 中心差分让凸部两侧都有坡度，真实凹孔削弱环境光。倾斜时保留短轴方向的细节。
    let d=vec2f(max(1./1536.,min(length(dx),length(dy))*.68),0.);
    let l=original(p_asphaltHeight,uv-d,fineX,fineY).r;
    let r=original(p_asphaltHeight,uv+d,fineX,fineY).r;
    let b=original(p_asphaltHeight,uv-d.yx,fineX,fineY).r;
    let t=original(p_asphaltHeight,uv+d.yx,fineX,fineY).r;
    let strength=select(.0105,.00058,marking)*(1.-smoothstep(.007,.018,size));
    let slope=vec2f(r-l,t-b)*(.5*strength/d.x);
    normal=normalize(N-(dot(slope,dx)*du+dot(slope,dy)*dv)*inv);
    if(!marking && near>0.){
      let height=original(p_asphaltHeight,uv,fineX,fineY).r;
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
`,ox=`@group(0) @binding(1) var linearWrap:sampler;
@group(0) @binding(2) var leaves:texture_2d<f32>;
@group(0) @binding(3) var aspen:texture_2d<f32>;
@group(0) @binding(4) var hedge:texture_2d<f32>;
@group(0) @binding(5) var tuft:texture_2d<f32>;
@group(0) @binding(7) var grassCover:texture_2d<f32>;
@group(0) @binding(8) var dense:texture_2d<f32>;
@group(0) @binding(9) var sparse:texture_2d<f32>;
@group(0) @binding(10) var normals:texture_2d<f32>;

@group(0) @binding(17) var road:texture_2d<f32>;
@group(0) @binding(18) var leafSampler:sampler;
@group(0) @binding(20) var<storage,read> courses:array<vec4f>;
@group(0) @binding(21) var signs:texture_2d<f32>;
@group(0) @binding(22) var gate:texture_2d<f32>;
@group(0) @binding(24) var wood:texture_2d<f32>;

// 贴图名由导出清单转为常量，静态材质编译时即可选定分层图。
fn page(s:sampler,layer:i32,uv:vec2f,dx:vec2f,dy:vec2f)->vec4f{
  if(layer<128){return textureSampleGrad(smallPages,s,uv,layer,dx,dy);}
  if(layer<256){return textureSampleGrad(mediumPages,s,uv,layer-128,dx,dy);}
  if(layer<384){return textureSampleGrad(pages,s,uv,layer-256,dx,dy);}
  return textureSampleGrad(widePages,s,uv,layer-384,dx,dy);
}
fn original(layer:i32,uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  return page(linearWrap,layer,uv,dx,dy).rgb;
}
// 读取校模「铺地 · 转角排向」的坐标系，纹理微分与每条斜带一同旋转。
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
struct Corner {
  @location(0) local:vec3f,
  @location(1) normal:vec4f,
  @location(2) color:vec4f,
  @location(3) uv:vec2f,
  @location(4) a:vec4f,
  @location(5) b:vec4f,
  @location(6) c:vec4f,
  @location(7) d:vec4f
}
struct Pixel {
  @builtin(position) clip:vec4f,
  @location(0) world:vec3f,
  @location(1) normal:vec3f,
  @location(2) base:vec3f,
  @location(3) uv:vec2f,
  @location(4) @interpolate(flat) tag:u32,
  @location(5) @interpolate(flat) fade:f32,
  @location(6) band:vec4f,
  @location(7) @interpolate(flat) variant:i32
}

@vertex fn caster(v:Corner)->@builtin(position) vec4f{
  let p=v.d.xyz+mat3x3f(v.a.xyz,v.b.xyz,v.c.xyz)*v.local;
  return scene.vp*vec4f(p,1.);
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
  if (tag == 4u || tag == 11u || isLeafCutout(tag)) {
    // 微风位移小于近景阴影图的一个高档纹素，缓存日影沿用静止几何。
    var delta = 0.;
    if (scene.eye.w == 0. && any(scene.wind.xy != vec2f(0.))) {
      let tip = select(select(1., v.color.g, v.normal.w < 0.), 0., tag == 11u);
      let offset = breeze(p, root, tag == 4u, tip);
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
    uv,tag,v.c.w,band,i32(round(v.normal.w*127.)));
}
@vertex fn vertex(v:Corner)->Pixel{
  var pixel=transformCorner(v);
  // 苗木叶片的 R、B 是正反两面线性开敞度，G 用于枝端风摆。
  if (pixel.variant < 0 && pixel.tag == 1u) { pixel.base = v.color.rgb; }
  // 树干、温室遮阳网和西廊天窗用局部坐标，叶卡和草只需草色系数。
  if (pixel.tag == 36u) {
    pixel.band = vec4f(normalize(v.a.xy), 0., 0.);
  } else if(pixel.tag!=11u && pixel.tag!=52u && pixel.tag!=85u){
    let delta = select(0., pixel.band.z, pixel.tag == 4u || isLeafCutout(pixel.tag));
    pixel.band = vec4f(0., select(0., abs(v.b.w), pixel.tag==4u || v.b.w<0.), delta, 0.);
  }
  return pixel;
}
@vertex fn building(v:Corner)->Pixel{
  var pixel=transformCorner(v);
  let tag=pixel.tag;
  // 扫描材质、校道和路缘共用局部坐标，只有另作编码的构件需要改写。
  if(tag==70u||tag==6u||tag==30u){pixel.band.x=v.normal.w;}
  if(tag==124u||tag==125u){pixel.uv=vec2f(noise21(v.d.xy),0.);}
  if(tag==127u){pixel.band=trimBand(v);}
  if(tag==65u || tag==70u){pixel.uv=v.local.xy/.716+.5;}
  if(tag==98u){pixel.band=vec4f(v.local.xy,v.normal.w,atan2(v.a.y,v.a.x));}
  if(tag==105u||tag==106u){pixel.band=vec4f(v.uv,v.normal.w,0.);}
  if(tag==63u){
    let bytes=round(v.color.rgb*255.);
    let yHigh=round(v.normal.w*127.)+127.;
    pixel.band=vec4f((vec2f(bytes.x+256.*bytes.y,bytes.z+256.*yHigh)-32700.)*.01,0.,0.);
  }
  // 同一张座板按阵列逐席读取主模型晒褪值。胶盖内壁保持原色。
  let seat=v.a.w==0. && v.b.w>=2.;
  if(seat){pixel.base=v.color.rgb*v.color.rgb;}
  if(tag==82u || tag==83u){
    pixel.band=select(vec4f(0.),vec4f(sat(v.b.w-2.),0.,v.local.xy),seat);
  }else if(tag==88u || tag==89u){
    pixel.band.x=v.normal.w*1.27;
  }else if(tag==62u || tag==27u || tag==16u){
    pixel.band=vec4f(v.local.xy,v.a.xy);
    if(tag==16u){pixel.band.z=v.normal.w;}
    if(tag==62u){pixel.uv=v.local.xy/vec2f(178.,100.)+.5;}
  }else if(tag>=128u){
    let key=((tag-128u)%64u)*255u+u32(round(v.normal.w*127.)+127.);
    pixel.band=courses[key];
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
// 球台网板沿物体 XZ 错列冲孔，直接复原校模的二值重复单元。孔径小于像素时渐收。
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
@fragment fn depthOnly(i:Pixel) {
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
// 现场座面、看台立板和压顶共用的积灰衰减，距离由校模按凹面和滴水边写入。
fn runoff(uv:vec2f,meters:f32,reach:f32,limits:vec4f)->f32{
  let noise=.56*fbm2(uv)+.27*fbm2(uv*2.13)+.17*fbm2(uv*4.31);
  return sat(1.-meters/reach)*mix(limits.z,limits.w,sat((noise-limits.x)/(limits.y-limits.x)));
}
fn atlas(tex:texture_2d<f32>,uv:vec2f,dx:vec2f,dy:vec2f)->vec3f{
  return textureSampleGrad(tex,linearWrap,uv,dx,dy).rgb;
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
    // 棕榈裂片的折面和中脉直接来自校模。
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
@fragment fn surface(i: Pixel) -> GBuffer {
  return materialAt(i, gradients(i));
}

@fragment fn cutout(i: Pixel) -> GBuffer {
  let g = gradients(i);
  fading(i);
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
  return Pane(vec4f(through, paneLayer), response, light);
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
@fragment fn windowPane(i: Pixel) -> Pane {
  let p = i.world;
  let v = normalize(scene.eye.xyz - p);
  let px = dpdx(p);
  let py = dpdy(p);
  let lx = dpdx(i.band.xyz);
  let ly = dpdy(i.band.xyz);
  let water = i.tag == 86u;
  let span = max(abs(dpdx(i.uv)) + abs(dpdy(i.uv)), vec2f(.0004));
  let face = normalize(i.normal) * select(-1., 1., dot(i.normal, v) >= 0.);
  let ambient = indirect(p, face, face, false);
  if (i.tag == 36u && face.z > 0.) { return poolSurface(i, v, span, ambient); }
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
`,sx=`// 每个反射区从拍摄点、影响范围和该点的漫射亮度恢复局部反光。
// invRange 为零的是室内有向盒，其余为室外球形区域。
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
  let s = textureSampleLevel(environments, probeSampler, .5 + .4 * oct, layer, mip).rgb;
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
    cursor++;
    let probe = reflections.probes[slot];
    let relative = pos - probe.center;
    var direction = ray;
    var fade: f32;
    if (probe.invRange == 0.) {
      let basis = mat2x2f(probe.axisX, -probe.axisY, probe.axisY, probe.axisX);
      let q = vec3f(basis * relative.xy, relative.z);
      let margin = probe.extent - abs(q);
      if (any(margin <= vec3f(0.))) { continue; }
      fade = smoothstep(0., .12, min(min(margin.x, margin.y), margin.z));
      direction = boxRay(probe, pos, ray, basis, q);
    } else {
      fade = sat((probe.extent.x * probe.extent.x - dot(relative, relative)) * probe.invRange);
      if (fade == 0.) { continue; }
    }
    let strength = exposureRatio(probe.lighting, n, brightnessHere);
    let occupied = remaining * fade;
    sum += radiance(slot + 1u, direction, mip) * (occupied * strength);
    remaining -= occupied;
  }
  if (remaining > .01) {
    let strength = exposureRatio(reflections.sky, n, brightnessHere);
    sum += radiance(0u, ray, mip) * (remaining * strength);
  }
  return sum;
}
`,cx=`// 材质表中的图层对应本次导出的贴图页。树皮、叶片和草使用同一套叶面参数。
struct Plant {
  maps: vec4f,   // 底色层、法线层、透明阈值、法线强度
  tint: vec4f,   // 线性调色与粗糙度
  light: vec4f,  // 透射率、法线图 A 是否标记木质枝条、灰度混合
}

@group(0) @binding(30) var<storage, read> plants: array<Plant>;

fn plantCutout(k: u32, variant: i32) -> bool {
  return (k == 1u || k == 4u) && variant < 0;
}

fn plantColor(s: sampler, plant: Plant, uv: vec2f, dx: vec2f, dy: vec2f) -> vec3f {
  let c = page(s, i32(plant.maps.x), uv, dx, dy);
  if (plant.maps.z == 0.) { return c.rgb; }
  if (c.a <= plant.maps.z) { discard; }
  return c.rgb / c.a;
}

// 正交化 UV 切线。叶簇的平滑法线沿树冠收拢，穿过接缝仍保留镜像方向。
fn cardNormal(n: vec3f, rg: vec2f, strength: f32, px: vec3f, py: vec3f, dx: vec2f, dy: vec2f) -> vec3f {
  let mirror = sign(dx.x * dy.y - dx.y * dy.x);
  let u = (px * dy.y - py * dx.y) * mirror;
  let v = (py * dx.x - px * dy.x) * mirror;
  let t = u - n * dot(u, n);
  let tangent = t * inverseSqrt(max(1.e-20, dot(t, t)));
  let binormal = cross(n, tangent);
  let slope = rg * 2. - 1.;
  let detail = tangent * slope.x + binormal * (slope.y * sign(dot(binormal, v)));
  let z = sqrt(max(.0001, 1. - dot(slope, slope)));
  return normalize(n * z + strength * detail);
}

fn plantMaterial(i: Pixel, face: vec3f, px: vec3f, py: vec3f, dx: vec2f, dy: vec2f) -> GBuffer {
  let plant = plants[u32(-1 - i.variant)];
  let rgb = plantColor(leafSampler, plant, i.uv, dx, dy);
  let base = linearize(rgb) * plant.tint.rgb;
  let albedo = mix(base, vec3f(brightness(base)), plant.light.z);
  let detail = page(leafSampler, i32(plant.maps.y), i.uv, dx, dy);
  let normal = cardNormal(face, detail.rg, plant.maps.w, px, py, dx, dy);
  if (i.tag == 11u) {
    return writeSurface(dielectric(albedo, normal, plant.tint.a), face, i.tag);
  }
  let kind = select(FOLIAGE_TREE, FOLIAGE_GRASS, i.tag == 4u);
  let tint = select(1., i.band.y, i.tag == 4u);
  // A 只调节透射，卡片轮廓仍由底色的透明度决定。
  let wood = plant.light.y * smoothstep(.88, .99, detail.a);
  let through = plant.light.x * (1. - wood);
  let visible = select(i.base.br, i.base.rb, dot(face, i.normal) >= 0.);
  let sky = select(mix(visible.x, visible.y, through), 1., kind == FOLIAGE_GRASS);
  return writeLeaf(albedo * tint, normal, face, kind, plant.tint.a, through, sky, i.band.z);
}

struct Branch {
  scale: f32,
  transmission: f32,
  cutoff: f32,
  shadow: f32,
}

fn isBranch(tag: u32) -> bool {
  return tag == 1u || tag == 2u;
}

fn isLeafCutout(tag: u32) -> bool {
  return isBranch(tag) || tag == 3u || tag == 74u || tag == 75u;
}

// 同一张枝梢图集可供不同树种使用，裁剪和透射参数跟随 Blender 材质。
fn crownColor(s: sampler, tag: u32, variant: i32, uv: vec2f, dx: vec2f, dy: vec2f) -> vec3f {
  var tex: vec4f;
  var cutoff: f32;
  var scale = 1.;
  switch tag {
    case 1u, 2u: {
      let branch = branches[variant];
      cutoff = branch.cutoff;
      scale = branch.scale * (1. - branch.transmission);
      if (tag == 1u) {
        tex = textureSampleGrad(leaves, s, uv, dx, dy);
      } else {
        tex = textureSampleGrad(aspen, s, uv, dx, dy);
      }
    }
    case 3u: {
      tex = textureSampleGrad(hedge, s, uv, dx, dy);
      cutoff = .36;
      scale = 4.; // 修剪绿篱的顶点色以四倍范围编码。
    }
    case 74u: {
      let vein = page(s, p_foldedLeaves, uv, dx, dy).rg;
      if (vein.g < .35) { discard; }
      return vein.rrr;
    }
    default: {
      tex = page(s, p_ginkgoLeaves, uv, dx, dy);
      cutoff = .29;
      scale = 1.15;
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
    _ = plantColor(linearWrap, plants[u32(-1 - i.variant)], i.uv, base, base);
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

@fragment fn foliage(i: Pixel) -> GBuffer {
  let dx = dpdx(i.uv) * .8;
  let dy = dpdy(i.uv) * .8;
  let sx = dpdx(i.band.xyz);
  let sy = dpdy(i.band.xyz);
  let px = dpdx(i.world);
  let py = dpdy(i.world);
  fading(i);
  let toEye = scene.eye.xyz - i.world;
  let face = normalize(select(-i.normal, i.normal, dot(i.normal, toEye) >= 0.));
  let k = i.tag;
  if (i.variant < 0 && (k == 1u || k == 4u || k == 11u)) {
    return plantMaterial(i, face, px, py, dx, dy);
  }
  if (k == 11u || k == 0u) { return bark(i, face, px, py, sx, sy); }
  if (k == 4u) {
    let mask = page(leafSampler, p_cut, i.uv, dx, dy).r;
    if (mask < .34) { discard; }
    let blade = textureSampleGrad(tuft, leafSampler, i.uv, dx, dy).rgb / max(.55, mask);
    let grass = linearize(blade) * vec3f(1.31, 1.19, 1.48);
    let albedo = mix(grass, vec3f(brightness(grass)), .18) * (.58 + .56 * i.band.y);
    let normal = tuftNormal(i.uv, dx, dy, face, px, py);
    return writeLeaf(albedo, normal, face, FOLIAGE_GRASS, .75, grassBackDiffuse, 1., i.band.z);
  }

  var albedo = i.base;
  if (isLeafCutout(k)) { albedo *= crownColor(leafSampler, k, i.variant, i.uv, dx, dy); }
  var kind = FOLIAGE_TREE;
  var through = leafTransmission;
  if (isBranch(k)) {
    through = branches[i.variant].transmission;
  } else if (k == 3u || k == 5u) {
    let grass = k == 5u && i.band.y > 0.;
    kind = select(FOLIAGE_HEDGE, FOLIAGE_GRASS, grass);
    through = select(hedgeTransmission, grassBackDiffuse, grass);
  }
  return writeLeaf(albedo, face, face, kind, .75, through, 1., i.band.z);
}
`,lx=`// 规则池体可以直接从折射方向确定落点。池壁、底砖和岸上材质共用同一张光照图集。
struct Basin {
  size: vec4f,       // 水面长宽、实模深度、折射率
  origin: vec4f,     // 对象局部的水面原点
  lanes: vec4f,      // 首道中心、道距、道数、纵线半宽
  ends: vec4f,       // 横线的内外缘与半长
  optics: vec4f,     // 每米消光和正入射反射率
  tiles: vec4f,      // 底砖、泳道线、池壁
}

@group(0) @binding(31) var<storage, read> pools: array<Basin>;

fn waterTiles(slot: f32, position: vec2f, footprint: vec2f) -> vec3f {
  let mat = floors[u32(slot)];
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

fn laneMark(pool: Basin, point: vec2f, span: vec2f) -> f32 {
  let lanes = pool.lanes;
  if (lanes.z == 0.) { return 0.; }
  let row = clamp(round((point.y - lanes.x) / lanes.y), 0., lanes.z - 1.);
  let y = abs(point.y - lanes.x - row * lanes.y);
  let x = min(point.x, pool.size.x - point.x);
  let joint = pool.ends;
  let lengthwise = smoothstep(joint.y - span.x, joint.y + span.x, x);
  let bar = smoothstep(joint.x - span.x, joint.x + span.x, x) - lengthwise;
  return bar * (1. - smoothstep(joint.z - span.y, joint.z + span.y, y)) +
    lengthwise * (1. - smoothstep(lanes.w - span.y, lanes.w + span.y, y));
}

fn poolSurface(i: Pixel, v: vec3f, span: vec2f, ambient: vec3f) -> Pane {
  let pool = pools[u32(i.variant)];
  let axis = i.band.xy;
  let basis = mat2x2f(axis, vec2f(-axis.y, axis.x));
  // 缓波决定池底的轻微位移，细波主要打散屋架和窗列的反射。
  let uv = i.uv * vec2f(.94, 1.31) * 4.12;
  let swell = vec2f(fbm2(uv), fbm2(uv.yx - 9.1)) - .5;
  let detail = vec2f(fbm2(uv * 2.11), fbm2(uv.yx * 2.26 - 12.1)) - .5;
  let fine = 1. - smoothstep(.024, .21, max(span.x, span.y));
  let lens = normalize(vec3f(basis * swell * .019, 1.));
  let surface = normalize(vec3f(basis * (.15 * swell + fine * .095 * detail), 1.));
  let eta = 1. / pool.size.w;
  let direction = refract(-v, lens, eta);
  let d = vec3f(direction.xy * basis, direction.z);
  let toEdge = select(i.uv, pool.size.xy - i.uv, d.xy > vec2f(0.));
  let travel = vec3f(toEdge, pool.size.z) / max(abs(d), vec3f(.00001));
  let path = min(travel.z, min(travel.x, travel.y));
  let local = vec3f(i.uv, 0.) + path * d;
  let world = i.world + path * direction;
  let samplePoint = local + pool.origin.xyz;
  var normal = vec3f(0., 0., 1.);
  var base: vec3f;
  if (path == travel.z) {
    let line = laneMark(pool, local.xy, span * .5);
    let floorTile = waterTiles(pool.tiles.x, samplePoint.xy, span);
    let stripe = waterTiles(pool.tiles.y, samplePoint.xy, span);
    base = mix(floorTile, stripe, line);
  } else {
    let side = select(basis[1] * -sign(d.y), basis[0] * -sign(d.x), travel.x < travel.y);
    normal = vec3f(side, 0.);
    base = waterTiles(pool.tiles.z, vec2f(samplePoint.x + samplePoint.y, samplePoint.z), span);
  }

  let bottom = base * indirect(world, normal, normal, false);
  let through = exp(-pool.optics.rgb * path);
  let scattering = ambient * vec3f(.007, .15, .23);
  // 烘焙给出水下表面辐亮度。向空气出射时 L/n² 守恒。
  let transmitted = mix(scattering, bottom, through) * (eta * eta);
  let f = mix(pool.optics.w, 1., fifth(1. - sat(dot(surface, v))));
  // 反射由 SSR 与盒投影探针统一合成，透射路径只计算一次。
  return transparent(vec3f(0.), (1. - f) * transmitted, surface, .075, vec3f(f), ambient);
}
`,ux=`// 涂层用两端底色，玻璃用透射与反射色。末行共用密度、起伏斜率与粗糙度范围。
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

// 与 fbm2 相同的插值，同时求高度梯度，法线和粗糙度不必分别采样。
fn facadeGrain(p: vec3f, face: vec3f, slope: f32) -> vec4f {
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
  let vertical = select(vec3f(0., grad), vec3f(grad.x, 0., grad.y), abs(face.y) > abs(face.x));
  let g = select(vertical, vec3f(grad, 0.), abs(face.z) > .72);
  return vec4f(g - face * dot(g, face), mix(x, y, t.y));
}

fn facadeMetal(i: Pixel, n: vec3f, scanX: vec3f, scanY: vec3f) -> Material {
  let m = finishes.facade[u32(-1 - i.variant)];
  let field = wallPlane(i.band.xyz, normalize(cross(scanX, scanY)));
  let color = mix(m.base.rgb, m.coat.rgb, fbm2(field * m.coat.w));
  let f = m.finish;
  let size = max(length(scanX), length(scanY)) * f.x;
  var grain = vec4f(0., 0., 0., .5);
  if (size < 1.) {
    let near = facadeGrain(i.world * f.x, n, f.y);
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
    let wave = facadeGrain(i.world * f.x, face, f.y);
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
`,dx=`// 以局部米制坐标算胶毯接缝。像素比缝宽时按覆盖率衰减。
fn matJoint(xy: vec2f, span: f32, line: vec4f, profile: vec2f) -> f32 {
  let d = abs(xy - line.xy);
  let radius = max(profile.x, span);
  let fade = sat((line.w - d.x) / (line.w - line.z));
  return profile.y * fade * sat(1. - d.y / radius) * profile.x / radius;
}

// 池岸的顶点 UV 采样校模湿度，砖缝、胶毯接缝都按局部米制坐标定位。
fn deckMaterial(i: Pixel, n: vec3f, g: Gradients) -> Material {
  let data = floors[u32(i.variant - 1)];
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
    let lines = floors[u32(-data.tile.x) - 1u];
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
`,fx=`// 错缝墙砖与板砖共享 Floor 表。paint.z 为两道嵌带之间的皮数，w 区分墙、柱、旧砖和压顶。
fn bondSurface(i: Pixel, N0: vec3f, g: Gradients) -> Material {
  let data = floors[u32(-1 - i.variant)];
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
    // 校模将第一道嵌带的下沿写在 V=0。负 V 的山墙下部和弧梁都沿同一砖网延伸。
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
`,px=`// 同一份 Blender 板砖表供木板、漆线、抛光砖和拼石读取。所有宽度按米记录。
struct Floor {
  first: vec4f,  // 底色和最小粗糙度
  second: vec4f, // 底色和最大粗糙度
  grout: vec4f,  // 缝色和清漆合并后的 F0
  tile: vec4f,   // 长、宽、半缝宽、起伏
  paint: vec4f,  // 漆覆盖率、磨耗
}

@group(0) @binding(29) var<storage, read> floors: array<Floor>;

// 周期方波的积分。斜视时一个像素可覆盖多条板缝，直接算出它在两轴的覆盖比例。
fn lineIntegral(p: vec2f, width: vec2f) -> vec2f {
  return floor(p) * width + min(fract(p), width);
}

// 磨石原色由细粒和拼缝相乘，再让共享斑点石扫描决定粗糙度与法线。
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
    // 各倍频分别按像素足迹衰减。0.62 将值噪声的标准差对齐校模归一化 Perlin。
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
  let data = floors[u32(-1 - i.variant)];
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
`,mx=`struct Gradients {
  dx:vec2f, dy:vec2f,
  px:vec3f, py:vec3f,
  scanX:vec3f, scanY:vec3f,
  footprint:f32,
}

fn wallPlane(p:vec3f,N:vec3f)->vec2f{
  return select(select(p.yz,p.xz,abs(N.y)>abs(N.x)),p.xy,abs(N.z)>.72);
}

// 四格覆盖图共用一个纹理页。上、下以校模的 UV 原点为准。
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
  let dust=runoff(plane*47.,uv.x,.11,vec4f(.392,.642,.03,.44));
  let ring=abs(length(i.band.zw-vec2f(0.,.086))-.0374);
  let groove=(1.-smoothstep(.0005,.0023+g.footprint,ring))*.0019/(.0019+g.footprint);
  let scuff=smoothstep(.65,.9,fbm2(plane*vec2f(52.,395.)))*near*flatness;
  var color=mix(select(blue,yellow,k==83u),vec3f(.124,.108,.086),dust);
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
    // 红格在原图里按 109 mm 整砖排布。近处按砖心取色，远处与各向异性滤波平滑交接。
    let cell=(floor(uv/.109)+.5+vec2f(320.,70.))/vec2f(920.,360.);
    var center=parquet;
    if(g.footprint<.084){center=original(p_forecourt,cell,vec2f(0.),vec2f(0.));}
    let mask=mix(smoothstep(.26,.49,center.r),parquet.r,smoothstep(.016,.084,g.footprint));
    let wear=mix(center.g,parquet.g,smoothstep(.01,.063,g.footprint));
    color=mix(color,vec3f(.386,.142,.101),mask)*(wear/.84)*stone.r*1.46;
    let joints=abs(fract(uv/.109)-.5);
    let bevel=smoothstep(.463,.50,max(joints.x,joints.y))*(1.-smoothstep(.005,.031,g.footprint));
    color*=1.-.17*bevel;
  }else{
    let age=.88;
    color=mix(color,vec3f(.363,.231,.235),parquet.r)*parquet.g*age*stone.r*1.81;
    color*=.69+.31*smoothstep(.18,.69,stone.g);
  }
  return dielectric(color,N,.81);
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
  let gain=mix(.42,1.55,smoothstep(.047,.48,mineral));
  color*=mix(1.,gain,sand);
  let dust=weather.r*.7344*(1.+.07*smoothstep(.485,.94,weather.r));
  color*=mix(vec3f(1.),vec3f(.315,.271,.213),dust);
  color=mix(color,vec3f(.493,.444,.376),weather.b*.14256);
  let rough=sat(mix(.8,.285,stone.g)+dust*.17-weather.g*.06336);
  let fine=1.-smoothstep(.003,.025,g.footprint);
  if(fine>0.){
    let shift=vec2f(1./512.,0.);
    let slope=vec2f(original(p_landingStone,uv+shift,g.dx,g.dy).b,original(p_landingStone,uv+shift.yx,g.dx,g.dy).b)-stone.b;
    N=normalize(N+vec3f(slope*relief*fine*.28,0.));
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
  // 翻新跑道 H。白线和黄线延续相邻红胶的颗粒。旧道的横脊不参与。
  let pt=i.band.xy;
  let worn=sportsMap(vec2f(0.),uv,g.dx,g.dy);
  let paint=color.r>.6;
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
  let mainField=uv.x>0.;
  let worn=select(vec3f(0.,0.,.49),sportsMap(vec2f(1.,0.),uv,g.dx,g.dy),mainField);
  let white=color.r>.6;
  let baseGreen=mix(vec3f(.032,.123,.055),vec3f(.07,.219,.054),smoothstep(.035,.21,brightness(color)));
  let tow=pt*vec2f(.91,1.16);
  let fibres=clamp(dot(atlas(dense,tow,g.px.xy,g.py.xy),vec3f(.32,1.02,.24)),.22,.97);
  let join=abs(fract(pt.x/3.7+.5)-.5);
  let fade=1.-smoothstep(.02,.18,g.footprint);
  let comb=1.-.12*fade*(1.-smoothstep(.001,.004+.23*g.footprint,join));
  let grass=mix(baseGreen,vec3f(.026,.049,.013),.58*worn.r)*(.80+.41*worn.b);
  color=mix(grass*comb*vec3f(1.016,1.052,1.011),color,select(0.,1.-.77*worn.g,white));
  color*=.56+.83*fibres;
  N=normalize(N+.36*fade*vec3f(atlas(normals,tow,g.px.xy,g.py.xy).xy-.5,0.));
  let close=.5*(1.-smoothstep(.72,8.,dist))*(1.-smoothstep(.002,.011,g.footprint));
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
      let dirt=runoff(streaks,uv.x,.45,vec4f(.37,.698,.12,.81))*flow;
      color=mix(color,vec3f(.16,.115,.079),dirt);
      return dielectric(color,N,.8);
    }
    case 6u: {
      let sample=lawnSample(uv,dx,dy,i.band.x*(127./84.));
      color=sample.color;
      let n=relief(N,px,py,dx,dy,sample.slope);
      return dielectric(color,n,sample.rough);
    }
    case 126u: {
      let sample=turfSample(uv,dx,dy);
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
      let id=select(select(p_tiles,p_blocks,k==24u),p_score,k==23u);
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
      if(k==106u){color=mix(color*vec3f(1.2492,.733,.4037),vec3f(.285,.126,.051),.64);}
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
`,hx=`@group(0) @binding(5) var baseColor: texture_2d<f32>;
@group(0) @binding(16) var materialData: texture_2d<u32>;

@group(0) @binding(20) var groundLight: texture_2d<f32>;

// 草坪、沥青和广场铺地接收自己的近场图。齐平的井盖、树篦和路缘本身是遮挡物。
fn groundReceiver(k: u32) -> bool {
  return k == 6u || k == 9u || k == 22u || k == 26u || (k >= 67u && k <= 69u);
}

// 地表图只记录最高一层。A 表示这次查询可用的权重，草尖到一个纹素高时
// 过渡到三维光照场，硬质路面的容差由标高量化步长决定。
fn groundSample(p: vec3f, grass: bool) -> vec4f {
  let field = scene.groundField;
  let uv = p.xy * field.x + .5;
  if (any(uv < vec2f(0.)) || any(uv > vec2f(1.))) { return vec4f(0.); }
  let texel = textureSampleLevel(groundLight, probeSampler, uv, 0.);
  if (texel.a == 0.) { return vec4f(0.); }
  let dz = abs(p.z - (field.y + field.z * texel.a));
  let step = field.z / 255.;
  let reach = select(2. * step, field.w, grass);
  return vec4f(decodeIrradiance(texel.rgb), 1. - smoothstep(step, reach, dz));
}

fn surfaceBounce(tag: u32, p: vec3f, n: vec3f, face: vec3f) -> vec4f {
  let grass = tag == FOLIAGE_GRASS;
  var baked = vec4f(0.);
  if (grass || groundReceiver(tag)) {
    baked = groundSample(p, grass);
    // 贴图烘在水平面，斜面按可见上半球的余弦权重接光。
    baked = vec4f(baked.rgb * (.5 + .5 * n.z), baked.a);
    if (baked.a == 1.) { return vec4f(baked.rgb, scene.groundField.w); }
  }
  let field = indirectField(p, n, face, tag >= FOLIAGE_GRASS);
  return vec4f(mix(field.rgb, baked.rgb, baked.a), field.w);
}

fn shadeMaterial(s: Surface, world: vec4f, v: vec3f, dist: f32, ao: f32, contactFactor: f32) -> LitSurface {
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
  let bounce = field.rgb;
  var ambientAO = vec3f(m.ao);
  var specularAO = m.ao;
  if (scene.effects.z > 0.) {
    // 表面图已有大尺度遮挡，漫射项只补纹素以内的接触。镜面仍用完整视野。
    let radius = horizonRadius(2. * world.w / scene.screen.w);
    let detail = select(1., sat(field.w / radius), field.w > 0.);
    ambientAO = diffuseOcclusion(m.color, min(m.ao, mix(1., ao, detail)));
    specularAO = specularOcclusion(nv, rough, min(m.ao, ao));
  }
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
    let visibility = lighting(p, s.face, dist, false);
    let sun = scene.daylight.rgb * (visibility * facing * contactFactor);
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

  // 动态牌面不复用上一帧颜色。
  return LitSurface(vec4f(result, select(1., 0., s.tag == 72u)), reflection);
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
  if (scene.effects.z > 0. && world.w < 88.) {
    ao = mix(ambientVisibility(ip, world.w), 1., smoothstep(44., 88., world.w));
  }
  if (k >= FOLIAGE_GRASS) {
    let leaf = foliageLight(s, world.xyz, v, dist, ao, base.a);
    var result = lit(leaf);
    // 负 A 标记会随风移动的叶片。0 留给动态牌面，正值仍由普通表面和玻璃使用。
    result.color.a = -f32(packed.x >> 24u);
    return result;
  }
  var contactFactor = 1.;
  if (scene.effects.y > 2.5 && world.w < 27. && dot(s.face, scene.sun.xyz) > 0.) {
    let ray = vec3f((i.clip.xy - .5 * scene.screen.xy) * vec2f(1., -1.) / scene.screen.w, -1.);
    contactFactor = contact(ray, world.w, viewNormal(s.face));
  }
  return shadeMaterial(s, world, v, dist, ao, contactFactor);
}
`,gx=`// 校模中的卷叶、扇叶和阔叶保留原弯曲。以下横坐标从中脉展开，纵坐标从叶根指向叶尖。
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
`,_x=`// 由米制坐标和世界位置的屏幕微分恢复切线。折角、镜像铺装与旋转后的草地共用。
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

// 根盘图 R、G 分别控制稀草比例与明度。草叶的逆光透射由光照阶段计算。
fn lawnSample(uv: vec2f, dx: vec2f, dy: vec2f, dust: f32) -> GroundSample {
  let fieldSize = vec2f(400., 504.);
  let field = clamp((uv + vec2f(200., 296.)) / fieldSize, vec2f(.001), vec2f(.999));
  let bed = original(p_soil, field, dx / fieldSize, dy / fieldSize);
  let paint = (uv + vec2f(512., 560.)) / 1024.;
  let cover = textureSampleLevel(grassCover, probeSampler, paint, 0.).r;
  let bend = vec2f(fbm2(uv * .79), fbm2(uv.yx * .79 + 12.1));
  let v = uv + .28 * bend + .023 * sin(uv.yx * 4.6);
  let bare = bed.r;
  let grass = linearize(atlas(dense, v / 1.4, dx / 1.4, dy / 1.4)) * vec3f(.77, .93, 1.09);
  let soil = linearize(atlas(sparse, v * .5, dx * .5, dy * .5)) * vec3f(1.47, 1.87, 5.09);
  var color = mix(grass, soil, bare) * bed.g;
  color += vec3f(.267, .215, .177) * dust;

  var normal = atlas(normals, v / 1.4, dx / 1.4, dy / 1.4);
  if (bare > 0.) {
    normal = mix(normal, original(p_sparseNormal, v * .5, dx * .5, dy * .5), bare);
  }
  if (cover < 1.) {
    color = mix(linearize(original(p_earth, v * .5, dx * .5, dy * .5)), color, cover);
    normal = mix(original(p_earthNormal, v * .5, dx * .5, dy * .5), normal, cover);
  }
  return GroundSample(color, (normal.xy - .5) * 1.85, lawnRough(v, dx, dy, cover));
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
`,e5=`@group(0) @binding(1) var linearClamp:sampler;
@group(0) @binding(2) var rawColor:texture_2d<f32>;
@group(0) @binding(3) var depth:texture_depth_2d;
@group(0) @binding(4) var clouds:texture_2d<f32>;
@group(0) @binding(7) var scattering: texture_3d<f32>;
@group(0) @binding(8) var ambientMap: texture_2d<f32>;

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

@fragment fn currentAir(i: Quad) -> @location(0) vec4f {
  let ip = vec2i(i.clip.xy);
  let raw = textureLoad(rawColor, ip, 0);
  let z = textureLoad(depth, ip, 0);
  if (z <= 0.) { return vec4f(raw.rgb, 0.); }
  let world = worldAt(i.uv, z);
  let delta = world.xyz - scene.eye.xyz;
  let distance = length(delta);
  let dir = delta / distance;
  var c = surfaceLight(ip, raw);
  if (scene.effects.w > 0.) { c += indirectSpecular(ip, world, dir); }
  return vec4f(aerialPerspective(c, i.uv, world, dir, distance), world.w);
}
`,t5=`// 深度沿视锥按对数分层。历史记录的是局部散射，积分量只用于当前镜头。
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
`,n5=`// 竖向矩形采光面，法线指向室内。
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
`,r5=`fn viewNormal(n: vec3f) -> vec3f {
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
  let advance=select(.5,fract(scene.sun.w*.618034),scene.screen.z<0.);
  for(var k=0;k<16;k++){
    let a=f32(k)+advance;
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


// 返回反射命中的屏幕坐标和置信度。屏幕外、遮挡断层及未命中的方向保留探针。
fn traceReflection(origin: vec3f, dir: vec3f, jitter: f32, fine: bool) -> vec3f {
  let pixels = scene.screen.xy;
  let lens = vec2f(1., -1.) * scene.screen.w;
  let steps = select(16, 28, fine);
  let stride = max(.078, -.007 * origin.z);
  let divisor = 16. / f32(steps);
  var lo = 0.;
  for (var k = 0; k < steps; k++) {
    let i = (f32(k) + .5 + .5 * jitter) * divisor;
    var hi = stride * i * (1. + .006 * i * i * i);
    if (hi > 46.) { break; }
    let q = origin + dir * hi;
    let xy = -q.xy / q.z * lens + .5 * pixels;
    if (q.z >= -.07 || any(xy < vec2f(1.)) || any(xy >= pixels - 1.)) { break; }
    var gap = -q.z - viewDepth(textureLoad(depth, vec2i(xy), 0));
    if (gap <= 0.) {
      lo = hi;
      continue;
    }

    // 保留跨越前后的两端，最后在交点处复核厚度。
    var uv = xy / pixels;
    for (var j = 0; j < 5; j++) {
      let t = .5 * (lo + hi);
      let p = origin + dir * t;
      let at = -p.xy / p.z * lens + .5 * pixels;
      let difference = -p.z - viewDepth(textureLoad(depth, vec2i(at), 0));
      if (difference < 0.) {
        lo = t;
      } else {
        hi = t;
        uv = at / pixels;
        gap = difference;
      }
    }
    let thickness = .045 + .012 * hi - .002 * origin.z;
    let edge = min(uv, 1. - uv);
    let hit = (1. - smoothstep(.25 * thickness, thickness, gap))
            * smoothstep(.007, .09, min(edge.x, edge.y)) * (1. - smoothstep(19., 44., hi));
    return vec3f(uv, hit);
  }
  return vec3f(0.);
}

@group(0) @binding(17) var specularMap: texture_2d<u32>;

fn indirectSpecular(ip: vec2i, world: vec4f, dir: vec3f) -> vec3f {
  let packed = textureLoad(specularMap, ip, 0).xy;
  if (packed.y == 0u) { return vec3f(0.); }
  let n = shadingNormal(packed.x);
  let rough = f32(packed.x >> 24u) / 255.;
  let response = unpack4x8unorm(packed.y);
  let weight = response.rgb * response.rgb;
  let ambient = 2. * response.a * response.a;
  let reflected = reflect(dir, n);
  let probe = localReflection(world.xyz, n, reflected, rough, ambient);

  let fine = scene.effects.w > 2.5;
  let reach = select(36., 64., fine);
  let limit = select(.30, .46, fine);
  if (scene.effects.w < 1.5 || rough >= limit || world.w >= reach) { return probe * weight; }

  // 玻璃和池水用各自的着色法线。时序采样的锥角随粗糙度平方展开。
  let random = noise21(vec2f(ip));
  let jitter = fract(random + .618034 * scene.fade.w);
  let phase = 6.283185 * jitter;
  let spread = .34 * rough * rough * sqrt(random);
  let ray = normalize(viewNormal(reflected) + vec3f(cos(phase), sin(phase), 0.) * spread);
  let origin = viewNormal(world.xyz - scene.eye.xyz) + viewNormal(n) * max(.01, world.w * .0016);
  let screen = traceReflection(origin, ray, jitter, fine);
  let confidence = screen.z * (1. - smoothstep(.65 * reach, reach, world.w))
                 * (1. - smoothstep(.66 * limit, limit, rough));
  if (confidence == 0.) { return probe * weight; }
  let hit = floor(screen.xy * scene.screen.xy);
  let z = textureLoad(depth, vec2i(hit), 0);
  let point = worldAt((hit + .5) / scene.screen.xy, z);
  let incident = surfaceLight(vec2i(hit), textureSampleLevel(rawColor, linearClamp, screen.xy, 0.));
  let source = windowRadiance(world.xyz, n, rough, point.xyz);
  return mix(probe, incident + source, confidence) * weight;
}
`,i5=`@group(0) @binding(1) var meterSampler: sampler;
@group(0) @binding(2) var radiance: texture_2d<f32>;
@group(0) @binding(3) var<storage, read_write> exposure: f32;
@group(0) @binding(4) var reflectance: texture_2d<f32>;

// 在时序重建后的线性颜色上测光。16个对数亮度桶，像素按小数部分分给相邻两桶。
var<workgroup> histogram: array<atomic<u32>, 16>;
var<workgroup> surfaceEV: atomic<i32>;
const DARK_EV = -11.;
const WEIGHT = 128u;
const COUNT = 64u * 64u * WEIGHT;

@compute @workgroup_size(16, 16)
fn meter(@builtin(local_invocation_id) id: vec3u) {
  var albedoEV = 0.;
  for (var y = id.y; y < 64u; y += 16u) {
    for (var x = id.x; x < 64u; x += 16u) {
      let uv = (vec2f(f32(x), f32(y)) + .5) / 64.;
      let rgb = textureSampleLevel(radiance, meterSampler, uv, 0.).rgb;
      // 白墙、浅色地砖不应该被测光压成中灰。用建材底色估计平均反射率。
      let packed = textureSampleLevel(reflectance, meterSampler, uv, 0.).rgb;
      let albedo = brightness(2. * packed * packed);
      albedoEV += select(0., clamp(log2(max(.01, albedo) / .18), -1., 2.), albedo > .001);
      let ev = clamp(log2(max(brightness(rgb), .0001)) - DARK_EV, 0., 15.);
      let i = u32(ev);
      let upper = u32(round(fract(ev) * f32(WEIGHT)));
      atomicAdd(&histogram[i], WEIGHT - upper);
      atomicAdd(&histogram[min(i + 1u, 15u)], upper);
    }
  }
  atomicAdd(&surfaceEV, i32(round(albedoEV * f32(WEIGHT))));
  workgroupBarrier();
  if (any(id.xy != vec2u(0))) { return; }

  // 去掉深黑缝隙与天空最亮部分，计算区间平均 EV。
  let low = f32(COUNT) * .10;
  let high = f32(COUNT) * .88;
  var sum = 0.;
  var start = 0.;
  var bright = 0.;
  for (var i = 0u; i < 16u; i++) {
    let count = f32(atomicLoad(&histogram[i]));
    let end = start + count;
    if (DARK_EV + f32(i) >= 0.) { bright += count; }
    let weight = max(0., min(end, high) - max(start, low));
    sum += weight * (DARK_EV + f32(i));
    start = end;
  }
  let average = sum / (high - low);
  let compensation = max(0., f32(atomicLoad(&surfaceEV)) / f32(COUNT));
  // 画面已有大面积受光面时，收回亮材质补偿，给高光留出余量。
  let headroom = sat(1. - 4. * bright / f32(COUNT));
  let goal = clamp((log2(.18) - average) * .66 + headroom * compensation, -.85, 2.5);
  // 视角固定后，在暂停绘制前完成适应。关闭抗锯齿时同样按时间收敛。
  let speed = mix(select(3., 5.5, goal < exposure), 32., scene.weather.z);
  let adapt = 1. - exp(-speed * scene.weather.y);
  exposure = select(mix(exposure, goal, adapt), goal, scene.fade.y > 0.);
}
`,a5=`@group(0) @binding(1) var aoLinear: sampler;
@group(0) @binding(2) var aoFullDepth: texture_depth_2d;
@group(0) @binding(3) var aoHistory: texture_2d<f32>;
@group(0) @binding(4) var aoInput: texture_2d<f32>;
@group(0) @binding(5) var aoMips: texture_2d<f32>;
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
// 用视深尾数最低两位保留 2×2 内的位置，88 米内误差小于 0.024 毫米。
@fragment fn aoPrefilter(i: Quad) -> @location(0) f32 {
  let a = 2 * vec2i(i.clip.xy);
  let b = min(a + 1, vec2i(textureDimensions(aoFullDepth)) - 1);
  let z = vec4f(
    textureLoad(aoFullDepth, a, 0), textureLoad(aoFullDepth, vec2i(b.x, a.y), 0),
    textureLoad(aoFullDepth, vec2i(a.x, b.y), 0), textureLoad(aoFullDepth, b, 0),
  );
  let top = max(z.x, z.y);
  let bottom = max(z.z, z.w);
  let corner = select(select(0u, 1u, z.y > z.x), select(2u, 3u, z.w > z.z), bottom > top);
  let depth = viewDepth(max(top, bottom));
  return bitcast<f32>((bitcast<u32>(depth) & ~3u) | corner);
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

fn aoNoise(pixel: vec2u, frame: u32) -> vec2f {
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
  return fract(0.5 + vec2f(0.7548776865, 0.5698403120) * f32(index + 288u * (frame % 64u)));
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

// 半分辨率保存可见度、视深（米）、四向边缘权重和历史混合量。
// 中、高、极高分别为 2×1、2×2、3×3 切片和步数，每步同时查两侧。
@fragment fn aoMain(i: Quad) -> @location(0) vec4f {
  let pixel = vec2i(i.clip.xy);
  let dim = vec2i(textureDimensions(aoMips, 0));
  let z = textureLoad(aoMips, pixel, 0).x;
  if (z >= AO_LIMIT) {
    return vec4f(1., CLIP_FAR, 0., 0.);
  }

  let neighbor = vec4f(
    aoDepthAt(pixel + vec2i(-1, 0), dim), aoDepthAt(pixel + vec2i(1, 0), dim),
    aoDepthAt(pixel + vec2i(0, -1), dim), aoDepthAt(pixel + vec2i(0, 1), dim),
  );
  let edge = aoEdges(z, neighbor - z);
  let focal = max(scene.screen.w, 1.);
  let halfPixelSize = 2. / focal;
  let rayXY = (2. * i.clip.xy - 0.5 * scene.screen.xy) * vec2f(1., -1.) / focal;
  let ray = vec3f(rayXY, 1.);
  // 法线与视深必须来自同一个片元。GTAO 使用朝前为正的 Z 轴。
  let bits = bitcast<u32>(z);
  let corner = vec2i(vec2u(bits, bits >> 1u) & vec2u(1u));
  let word = textureLoad(aoMaterialData, 2 * pixel + corner, 0).x;
  let clip = scene.vp * vec4f(shadingNormal(word), 0.);
  let normal = vec3f(clip.xy * scene.screen.xy * (.5 / focal), clip.w);
  let view = -normalize(ray);
  let center = z * 0.99999;
  let pixelWidth = center * halfPixelSize;
  let radius = horizonRadius(pixelWidth);
  let radiusPx = radius / pixelWidth;
  let surface = AoSurface(pixel, ray, view, normal, center, halfPixelSize, radius);
  let noise = aoNoise(vec2u(pixel), u32(scene.fade.w));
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
  return vec4f(max(.03, value), z, aoPackEdges(edge), 0.);
}

fn aoInputAt(pixel: vec2i, dim: vec2i) -> vec4f {
  return textureLoad(aoInput, clamp(pixel, vec2i(0), dim - 1), 0);
}

@fragment fn aoTemporal(i: Quad) -> @location(0) vec4f {
  let pixel = vec2i(i.clip.xy);
  let current = textureLoad(aoInput, pixel, 0);
  let dim = vec2i(textureDimensions(aoInput));
  if (scene.fade.y > 0. || current.y >= AO_LIMIT) { return current; }

  // 用当前视深还原裁剪坐标。这样 previous 投影后的 w 就是同一个点的前帧视深。
  let fullUV = 2. * i.clip.xy / scene.screen.xy;
  let ndc = fullUV * vec2f(2., -2.) + vec2f(-1., 1.);
  let clipZ = CLIP_NEAR * (CLIP_FAR - current.y) / (CLIP_FAR - CLIP_NEAR);
  let world = scene.inv * vec4f(ndc * current.y, clipZ, current.y);
  let oldClip = scene.previous * world;
  if (oldClip.w < CLIP_NEAR || oldClip.w >= AO_LIMIT) { return current; }
  let uv = oldClip.xy / oldClip.w * vec2f(.5, -.5) + .5;
  if (any(uv < vec2f(0.)) || any(uv >= vec2f(1.))) { return current; }

  // 先剔除不在同一面的历史样本，再按亚像素位置合并。先插值深度会在栏杆边产生假表面。
  let oldPixel = uv * (.5 * scene.screen.xy);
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
  return vec4f(mix(current.x, clipped, historyWeight), current.yz, historyWeight);
}

fn aoDenoiseAt(p: vec2i, centerWeight: f32) -> vec4f {
  let dim = vec2i(textureDimensions(aoInput));
  let c = textureLoad(aoInput, p, 0);
  if (c.y >= AO_LIMIT) { return c; }
  let l = aoInputAt(p + vec2i(-1, 0), dim);
  let r = aoInputAt(p + vec2i(1, 0), dim);
  let t = aoInputAt(p + vec2i(0, -1), dim);
  let b = aoInputAt(p + vec2i(0, 1), dim);
  let edge = aoUnpackEdges(c.z);
  let le = aoUnpackEdges(l.z);
  let re = aoUnpackEdges(r.z);
  let te = aoUnpackEdges(t.z);
  let be = aoUnpackEdges(b.z);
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
  let sum = centerWeight * c.x + dot(axial, vec4f(l.x, r.x, t.x, b.x)) + dot(diagonal, corner);
  return vec4f(sum / (centerWeight + dot(axial + diagonal, vec4f(1.))), c.yzw);
}

@fragment fn aoDenoise(i: Quad) -> @location(0) vec4f {
  return aoDenoiseAt(vec2i(i.clip.xy), 0.2 * AO_DENOISE_BETA);
}

@fragment fn aoDenoiseFinal(i: Quad) -> @location(0) vec4f {
  return aoDenoiseAt(vec2i(i.clip.xy), AO_DENOISE_BETA);
}
`,o5=`@group(0) @binding(1) var temporalSampler: sampler;
@group(0) @binding(2) var currentColor: texture_2d<f32>;
@group(0) @binding(3) var currentDepth: texture_depth_2d;
@group(0) @binding(4) var surfaceColor: texture_2d<f32>;
@group(0) @binding(5) var previousColor: texture_2d<f32>;

fn temporalWorld(uv: vec2f, z: f32) -> vec4f {
  return scene.inv * vec4f(uv * vec2f(2., -2.) + vec2f(-1., 1.), z, 1.);
}

fn temporalUv(clip: vec4f) -> vec2f {
  return clip.xy / clip.w * vec2f(.5, -.5) + .5;
}

// 投影抖动会把当前矩阵的 X、Y 行沿 W 行平移。相机的朝向不影响这两个量。
fn temporalJitter(vp: mat4x4f) -> vec2f {
  let w = vec3f(vp[0].w, vp[1].w, vp[2].w);
  let x = vec3f(vp[0].x, vp[1].x, vp[2].x);
  let y = vec3f(vp[0].y, vp[1].y, vp[2].y);
  return vec2f(dot(x, w), dot(y, w)) * vec2f(.5, -.5) / dot(w, w);
}

// 历史纹理的负瓣滤波先压缩高光，避免单个亮点在暗背景留下彩边。
fn historyTap(pixel: vec2f, texel: vec2f) -> vec3f {
  let rgb = textureSampleLevel(previousColor, temporalSampler, pixel * texel, 0.).rgb;
  return rgb / (1. + brightness(rgb));
}

// Catmull-Rom 的两个正权重合并为一次双线性采样，舍去四角并重新归一化。
fn historyColor(pixel: vec2f, texel: vec2f) -> vec3f {
  let base = floor(pixel - .5) + .5;
  let t = pixel - base;
  let left = -.5 * t * (1. - t) * (1. - t);
  let right = -.5 * t * t * (1. - t);
  let middle = 1. - left - right;
  let innerRight = t * (.5 + t * (2. - 1.5 * t));
  let p = base + innerRight / middle;
  let a = left / middle;
  let b = right / middle;
  let sum = historyTap(p, texel)
    + a.x * historyTap(vec2f(base.x - 1., p.y), texel)
    + b.x * historyTap(vec2f(base.x + 2., p.y), texel)
    + a.y * historyTap(vec2f(p.x, base.y - 1.), texel)
    + b.y * historyTap(vec2f(p.x, base.y + 2.), texel);
  let linear = textureSampleLevel(previousColor, temporalSampler, pixel * texel, 0.).rgb;
  let rgb = sum / max(1. + a.x + b.x + a.y + b.y - brightness(sum), .001);
  return clamp(rgb, .2 * linear, 1.8 * linear);
}

fn ycocg(c: vec3f) -> vec3f {
  return vec3f(c.r + 2. * c.g + c.b, 2. * (c.r - c.b), 2. * c.g - c.r - c.b);
}

fn linearRgb(c: vec3f) -> vec3f {
  let rgb = vec3f(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z);
  return max(rgb * .25, vec3f(0.));
}

struct Neighborhood {
  mean: vec3f,
  radius: vec3f,
  filtered: vec3f,
  nearest: vec2i,
  depth: f32,
  detail: bool,
}

// 中心与邻点同亮度时标记对应位。能拼成任意 2×2 同色块就属于面。
fn isolated(bits: u32) -> bool {
  return (bits & 27u) != 27u && (bits & 54u) != 54u &&
         (bits & 216u) != 216u && (bits & 432u) != 432u;
}

fn neighborhood(p: vec2i, size: vec2i, center: vec3f, depth: f32) -> Neighborhood {
  var nearest = p;
  var closest = depth;
  var sum = center;
  var squares = center * center;
  var filtered = center;
  var similar = 16u;
  var brighter = false;
  var darker = false;
  for (var k = 0; k < 9; k++) {
    if (k == 4) { continue; }
    let delta = vec2i(k % 3, k / 3) - 1;
    let q = clamp(p + delta, vec2i(0), size - 1);
    let tap = textureLoad(currentColor, q, 0);
    // 线性深度最小的物面对应反向 Z 最大值。沿用已有 alpha，省掉九次深度读。
    if (tap.a > 0. && (closest == 0. || tap.a < closest)) {
      nearest = q;
      closest = tap.a;
    }
    let c = ycocg(tap.rgb);
    sum += c;
    squares += c * c;
    // σ=1，边与角分别为 exp(-.5)、exp(-1)。
    filtered += c * select(.36787944, .60653066, any(delta == vec2i(0)));
    if (max(c.x, center.x) <= 1.9 * min(c.x, center.x)) {
      similar |= 1u << u32(k);
    } else {
      brighter = brighter || c.x > center.x;
      darker = darker || c.x < center.x;
    }
  }
  let mean = sum / 9.;
  let sigma = sqrt(abs(squares / 9. - mean * mean));
  let radius = sigma * (1.25 - .7 * smoothstep(vec3f(20.), vec3f(40.), sigma));
  return Neighborhood(mean, radius, filtered / 4.8976404, nearest, closest,
                      isolated(similar) && !(brighter && darker));
}

@fragment fn resolveTemporal(i: Quad) -> @location(0) vec4f {
  let size = vec2i(textureDimensions(currentColor));
  let outputSize = vec2f(textureDimensions(previousColor));
  let uv = i.clip.xy / outputSize;
  let jitter = temporalJitter(scene.vp);
  let raster = (uv + jitter) * vec2f(size);
  let p = clamp(vec2i(raster), vec2i(0), size - 1);
  let weight = scene.screen.z;
  let now = textureLoad(currentColor, p, 0);
  let flag = textureLoad(surfaceColor, p, 0).a;
  if (weight == 0. || flag == 0.) { return now; }
  let blowing = scene.wind.z != scene.wind.w;

  // 原生尺寸下抖动小于半像素，取整始终命中本像素，不再插值抵消采样偏移。
  // 相机已经停下、LOD 还在过渡时直接复用同一个屏幕像素，
  // 避免在树枝和窗框的前后景深度之间来回拒收历史。
  if (weight < 0. || (scene.weather.z > 0. && (!blowing || flag > 0.))) {
    let old = textureLoad(previousColor, vec2i(i.clip.xy), 0);
    if (weight == -1.) { return old; }
    // 负深度记录上一帧的动态叶面。只在它移开时加快背景恢复，
    // 避免把静止窗框两侧的深度跳变误当成运动。
    let retained = select(weight, .45, old.a < 0.);
    let history = select(retained, -weight, weight < 0.);
    return vec4f(mix(now.rgb, old.rgb, history), now.a);
  }

  let center = ycocg(now.rgb);
  let n = neighborhood(p, size, center, now.a);
  let sampleUv = (vec2f(n.nearest) + .5) / vec2f(size);
  let z = textureLoad(currentDepth, n.nearest, 0);
  var world = temporalWorld(sampleUv, z);
  if (blowing) {
    // 与深度扩张使用同一前景样本。齐次坐标中加回前帧位移，再投到上一帧屏幕。
    let motionCode = textureLoad(surfaceColor, n.nearest, 0).a;
    let travel = select(0., (-motionCode - 128.) / 8192., motionCode < 0.);
    world += vec4f(scene.wind.xy * (travel * world.w), 0., 0.);
  }
  let direction = vec4f(world.xyz - scene.eye.xyz * world.w, 0.);
  let clip = scene.previous * select(direction, world, z > 0.);
  let historyDepth = select(n.depth, -n.depth, blowing && flag < 0.);
  let fresh = vec4f(linearRgb(n.filtered), historyDepth);
  if (clip.w <= 0.) { return fresh; }

  // 静态物体只需相机运动。历史已在显示网格上，前后两帧都要去掉投影抖动。
  let motion = (temporalUv(clip) - temporalJitter(scene.previous)) - (sampleUv - jitter);
  let pixel = (uv + motion) * outputSize;
  if (any(pixel < vec2f(1.)) || any(pixel > outputSize - 1.)) { return fresh; }
  let previousDepth = abs(textureLoad(previousColor, vec2i(pixel), 0).a);
  let expected = select(0., clip.w * n.depth, z > 0.);
  let gap = abs(previousDepth - expected) / max(expected, .1);
  if (gap > .055) { return fresh; }

  let speed = length(motion * outputSize);
  let phase = abs(fract(pixel) - .5) * 2.;
  var blend = mix(weight, .62, smoothstep(.5, 8., speed));
  blend = mix(blend, .82, max(phase.x, phase.y));
  var history = ycocg(historyColor(pixel, 1. / outputSize));
  if (n.detail && gap < .009 && speed < 2.) {
    blend = .9;
  } else {
    history = clamp(history, min(center, n.mean - n.radius), max(center, n.mean + n.radius));
  }
  let trust = 1. - smoothstep(.009, .055, gap);
  let current = mix(n.filtered, center, trust);
  let result = mix(current / (1. + current.x), history / (1. + history.x), blend * trust);
  return vec4f(linearRgb(result) / max(1. - result.x, .001), historyDepth);
}
`,s5=`// 风向以校园平面为准。一次算出今、前两帧的沿风位移，根点和枝相位均用未形变的坐标。
fn breeze(p: vec3f, root: vec3f, grass: bool, tip: f32) -> vec2f {
  let h = max(0., p.z - root.z);
  // 约 2 厘米的枝摆投影小于 1/4 像素便停止求值，以屏幕焦距自动适配分辨率。
  let eye = p - scene.eye.xyz;
  let range = scene.screen.w * .08;
  let radius2 = dot(eye, eye) / (range * range);
  if (h <= 0. || radius2 >= 1.) { return vec2f(0.); }
  let fade = 1. - smoothstep(.25, 1., radius2);
  let clock = scene.wind.zw;
  let travel = dot(p.xy, scene.wind.xy);
  // 用连续的世界坐标代替滚动噪声贴图，近邻枝叶共享长波，相隔数米后局部相位分开。
  let seed = 1.41 * p.z + dot(p.xy, vec2f(.53, -.91));
  let gust = 7. * clock - .94 * travel + .83 * sin(seed);
  let phase = select(gust, 2. * gust, grass);
  let ripple = .48 * sin(phase) + .28 * sin(.5 * phase) +
               .16 * sin(.25 * phase) + .08 * sin(.125 * phase);
  if (grass) {
    return fade * ripple * min(.025, .19 * h) * smoothstep(0., .045, h);
  }

  // 小角度下主干水平偏移近似与离根高度成正比。树皮和叶片共享主干项。
  let trunk = 2.5 * clock + 6.283185 * dot(root, vec3f(.08, .08, -.03));
  let sway = .5 * sin(trunk) + .25 * cos(.5 * trunk);
  let branch = .014 * tip * tip * smoothstep(.07, 1., h);
  return fade * (sway * (.0023 * min(h, 14.)) + ripple * branch);
}
`,c5=`@group(0) @binding(1) var bilinear: sampler;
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

// 只在邻域允许的范围内恢复对比度，避免天空和窗框交界产生白边。
fn sharpen(uv: vec2f) -> vec3f {
  let size = vec2f(textureDimensions(hdr));
  let px = 1. / size;
  let c = readHDR(uv);
  let e = readHDR(uv + vec2f(px.x, 0.));
  let w = readHDR(uv - vec2f(px.x, 0.));
  let n = readHDR(uv + vec2f(0., px.y));
  let s = readHDR(uv - vec2f(0., px.y));
  let lo = min(min(e, w), min(n, s));
  let hi = max(max(e, w), max(n, s));
  let contrast = brightness(hi - lo) / (.02 + brightness(hi + lo));
  let strength = mix(.52, .33, smoothstep(1920., 3840., size.x));
  let detail = (c - .25 * (e + w + n + s)) * strength * (1. - contrast);
  return clamp(c + detail, min(lo, c), max(hi, c));
}

// Blender AgX 使用同一张对数 RGB 查找表，分级前完成 HDR 合成。
@fragment fn film(i: Quad) -> @location(0) vec4f {
  let light = textureSampleLevel(bloom, bilinear, i.uv, 0.).rgb;
  let edge = 2. * i.uv - 1.;
  let vignette = 1. - scene.detail.w * .105 * smoothstep(.15, 2., dot(edge, edge));
  let color = (sharpen(i.uv) * exp2(exposure) + .052 * light) * vignette;
  let uv = log2(1. + 255. * max(color, vec3f(0.))) / 14.;
  let mapped = textureSampleLevel(display, bilinear, uv * .975 + .0125, 0.).rgb;
  let dither = (noise21(i.clip.xy) - .5) / 255.;
  return vec4f(mapped + dither, 1.);
}
`,l5=`// 将鼠标下的单个物理像素扩成整个裁剪空间，沿用当帧可见实例与 LOD。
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
}

@vertex fn pickVertex(v:Corner)->Pick {
  let item=transformCorner(v);
  let q=item.clip;
  let center=(2.*cursor-scene.screen.xy)*vec2f(1.,-1.);
  let xy=q.xy*scene.screen.xy-center*q.w;
  return Pick(vec4f(xy,q.zw),item.world,item.uv,v.d.w,item.tag,item.fade,item.variant);
}

@fragment fn pickAt(i:Pick)->@location(0) vec4f{
  let dx=dpdx(i.uv)*.8;
  let dy=dpdy(i.uv)*.8;
  fadeAt(cursor,i.fade);
  if(i.tag==59u){_ = paintCoverage(i.uv,dx/.8,dy/.8);}
  if(i.tag==97u){_ = ironMask(i.uv,dx,dy);}
  if(netHole(i.tag,i.uv,dx/.8,dy/.8)){discard;}
  if(isLitter(i.tag) && !litterVisible(i.tag,i.uv,i.world)){discard;}
  if(plantCutout(i.tag,i.variant)){
    _ = plantColor(leafSampler, plants[u32(-1 - i.variant)], i.uv, dx, dy);
  }else if(isLeafCutout(i.tag)){
    _ = crownColor(leafSampler, i.tag, i.variant, i.uv, dx, dy);
  }else if(i.tag==4u && page(leafSampler,p_cut,i.uv,dx,dy).r<.34){
    discard;
  }
  return vec4f(i.world,i.id);
}
`,u5=`rgba16float`,d5=`depth32float`,f5=[u5,`rg32uint`],p5=[`rgba8unorm`,`rg32uint`],m5=[...f5,p5[1]],h5=[{arrayStride:20,attributes:[`float32x3`,`snorm8x4`,`unorm8x4`].map((e,t)=>({shaderLocation:t,format:e,offset:[0,12,16][t]}))},{arrayStride:64,stepMode:`instance`,attributes:[0,1,2,3].map(e=>({shaderLocation:e+4,format:`float32x4`,offset:e*16}))},{arrayStride:8,attributes:[{shaderLocation:3,format:`float32x2`,offset:0}]}];async function g5(e,t,n,r,{texturePages:i,branches:a}){let o=iu(e,o8+u8,`实例可见性`),s=o8+d8+f8+p8+m8+sx,c=s+h8+g8+hx,l=iu(e,y(i)+function(e){return`const branches = array(${e.map(({scale:e,transmission:t,cutoff:n,shadow:r})=>`Branch(${e}, ${t}, ${n}, ${r})`).join(`, `)});
`}(a)+s+gx+_x+s5+ox+cx+px+ux+fx+dx+lx+mx+_8+ex+tx+ax+nx+rx+ix+l5,`校园表面`),u=iu(e,tu+c+t5+n5+r5+e5,`空气与屏幕空间光照`),d=iu(e,o8+i5,`曝光`),f=iu(e,tu+o8+d8+a5,`环境遮蔽`),p=iu(e,tu+o8+o5,`时序升采样`),m=iu(e,tu+o8+c5,`镜头`),h={color:{operation:`add`,srcFactor:`zero`,dstFactor:`src`},alpha:{operation:`add`,srcFactor:`one`,dstFactor:`zero`}};function g(t,n,r,i=`greater`){let a=i===`less`,o=a?[]:r===`windowPane`?m5.map((e,t)=>t===0?{format:e,blend:h}:{format:e}):p5.map(e=>({format:e}));return e.createRenderPipelineAsync({label:t,layout:`auto`,vertex:{module:l,entryPoint:n,buffers:h5},fragment:r?{module:l,entryPoint:r,targets:o}:void 0,depthStencil:{format:d5,depthWriteEnabled:!0,depthCompare:i,depthBias:a?2:0,depthBiasSlopeScale:a?1.28:0}})}let _={sunStrip:function(e,t){let n=iu(e,tu+`
    @group(0) @binding(0) var strip: texture_depth_2d;
    @group(0) @binding(1) var<uniform> writeAt: vec4u;
    @fragment fn copyBand(i: Quad) -> @builtin(frag_depth) f32 {
      let size = textureDimensions(strip);
      let p = vec2u(i.clip.xy) + size.x - writeAt.xy;
      let xy = select(p, p - size.x, p >= vec2u(size.x));
      let uv = select(xy, vec2u(xy.y, size.y - 1u - xy.x), writeAt.z != 0u);
      return textureLoad(strip, uv, 0);
    }`,`日影分带写入`);return e.createRenderPipelineAsync({label:`日影分带写入`,layout:`auto`,vertex:{module:n,entryPoint:`quad`},fragment:{module:n,entryPoint:`copyBand`,targets:[]},depthStencil:{format:t,depthWriteEnabled:!0,depthCompare:`always`}})}(e,d5),cull:e.createComputePipelineAsync({layout:`auto`,compute:{module:o,entryPoint:`cull`}}),main:g(`实体建材`,`building`,`surface`),cutout:g(`铁艺与镂空件`,`building`,`cutout`),shade:g(`投影`,`vertex`,`depthOnly`,`less`),solidDepth:g(`实体投影`,`caster`,null,`less`),illuminate:au(e,u,`illuminate`,...f5),glazing:g(`透光窗`,`vertex`,`windowPane`),plants:g(`树木与草篱`,`vertex`,`foliage`),...function(e,t){let n=(n,r=`rgba16float`)=>au(e,t,n,r);return{aoPrefilter:n(`aoPrefilter`,`r32float`),aoReduce:n(`aoReduce`,`r32float`),aoMain:n(`aoMain`),aoTemporal:n(`aoTemporal`),aoDenoise:n(`aoDenoise`),aoDenoiseFinal:n(`aoDenoiseFinal`)}}(e,f),scatterSun:e.createComputePipelineAsync({layout:`auto`,compute:{module:u,entryPoint:`scatterSun`}}),meter:e.createComputePipelineAsync({layout:`auto`,compute:{module:d,entryPoint:`meter`}}),currentAir:au(e,u,`currentAir`,u5),resolve:au(e,p,`resolveTemporal`,u5),bloom:au(e,m,`lights`,u5),spread:au(e,m,`spread`,u5),finish:au(e,m,`film`,t),masks:c8(e),mip:e.createComputePipelineAsync({label:`生成贴图缩略层`,layout:`auto`,compute:{module:iu(e,`
    @group(0) @binding(0) var s: sampler;
    @group(0) @binding(1) var src: texture_2d_array<f32>;
    @group(0) @binding(2) var dst: texture_storage_2d_array<rgba8unorm,write>;
    @compute @workgroup_size(8,8)
    fn reduce(@builtin(global_invocation_id) id:vec3u) {
      let size=textureDimensions(dst);
      if (any(id.xy>=size)) {return;}
      let uv=(vec2f(id.xy)+.5)/vec2f(size);
      textureStore(dst,id.xy,id.z,textureSampleLevel(src,s,uv,id.z,0.));
    }`,`贴图缩略层`),entryPoint:`reduce`}}),map:function(e,t){let n=e.createShaderModule({code:i8});return e.createRenderPipelineAsync({label:`校园小地图`,layout:`auto`,vertex:{module:n,entryPoint:`plan`,buffers:[{arrayStride:16,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`unorm8x4`}]}]},fragment:{module:n,entryPoint:`ink`,targets:[{format:t}]},depthStencil:{format:`depth24plus`,depthCompare:`less`,depthWriteEnabled:!0}})}(e,t)};n&&(_.flight=ib(e,t));let v=Object.entries(_),b=0,x=()=>r({stage:`compile`,done:b,count:v.length});x();let S=await Promise.all(v.map(async([e,t])=>{let n=await t;return b++,x(),[e,n]}));return{surface:l,...Object.fromEntries(S)}}function _5(e,t){let{world:n,first:r,visible:i,commands:a,rows:o,vertexStreams:s}=e,c,l;return r&&t.setVertexBuffer(1,i),e=>{let u=n.wide[e]?`uint32`:`uint16`;l!==u&&(l=u,t.setIndexBuffer(n.indices,l)),c!==s[e]&&(c=s[e],t.setVertexBuffer(0,c.buffer,c.start),c.uv?t.setVertexBuffer(2,c.buffer,c.uv):t.setVertexBuffer(2,n.geometry.zeroUV)),r||t.setVertexBuffer(1,i,o[e][3]*64),t.drawIndexedIndirect(a,e*24)}}function e7(e,t){let{gpu:n,world:r,pipes:i}=e,a=n.createBuffer({label:t,size:e.uniforms.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return{uniform:a,visibility:su(n,i.cull,[a,r.matrices,e.commands,e.visible,e.lod,e.lodTransitions,...i.masks.levels])}}function t7(e,t,n,r){let{gpu:i}=e,a=i.createRenderBundleEncoder({label:t,colorFormats:n,depthStencilFormat:d5}),o=_5(e,a);for(let[e,t,n]of r){a.setPipeline(e),a.setBindGroup(0,su(i,e,t));for(let e of n)o(e)}return a.finish()}function n7(e){let{pipes:t,world:n,scene:r,rows:i,maps:a,cutouts:o,repeat:s,foliage:c}=e,l=e7(e,`主相机`),u=l.uniform,d=new Set(r.panes),f=[],p=[],m=[],h=_({},a),g={2:a.leaves,3:a.aspen,4:a.hedge,30:n.plants},v={...h,0:u,1:s,7:n.cover,8:a.dense,9:a.sparse,10:a.tangent,17:a.asphalt,19:e.bilinear,20:n.bands,21:a.signs,22:a.gate,24:a.wood,29:n.floors,32:n.facades,33:n.scans},y={...h,...g,0:u,1:s,5:a.tuft,18:c},b={...h,0:u,1:s,6:n.irradiance,19:e.probeSampler,24:a.wood,28:n.regions,29:n.floors,31:n.basins,32:n.facades,33:n.scans},x=e=>i[e][5]||i[e][6];for(let e=0;e<i.length;e++)d.has(e)||(x(e)?m.push(e):o.has(e)?p.push(e):f.push(e));l.bundle=t7(e,`校园材质`,p5,[[t.main,v,f],[t.cutout,v,p],[t.plants,y,m]]);let S=t7(e,`透光件`,m5,[[t.glazing,b,d]]);function C(n,r){let s=e7(e,n),l=[],u=[];for(let e of r)d.has(e)||i[e][6]||(x(e)||o.has(e)?u.push(e):l.push(e));let f={...h,...g,0:s.uniform,1:c,22:a.gate};return s.bundle=t7(e,n,[],[[t.solidDepth,[s.uniform],l],[t.shade,f,u]]),s}let[w,T]=e.shadowLOD;return{view:l,glass:S,close:C(`近景投影`,w),wide:C(`全校投影`,T)}}function r7(e,t=innerWidth,n=innerHeight,a=devicePixelRatio,o=r){let s=i(e.scale,t,n,a,o),c=e.aa>0,l=!o&&e.scale<2&&c;return{input:s,output:l?i(2,t,n,a,o):s,upscale:l,temporal:c,gtao:e.occlusion>0}}function i7(e,t,n){return Array.from({length:e},(r,i)=>[(i*t%e+.5)/e,((i*n+Math.floor(e/2))%e+.5)/e])}var a7=[.5,.5],o7=[[a7],i7(3,1,2),i7(8,3,1),i7(16,7,3)],s7=o7.at(-1),c7=o7.map(e=>e.length);function l7(e,t,n){return e?t?o7[e][t-1]:n?s7[(n-1)%s7.length]:a7:a7}function u7(e,t,n,r,i,a){return Math.cos(r-e)<.8||Math.abs(i-t)>.6||Math.abs(a-n)>4}var d7=class{time=-1/0;lastMove=-1/0;phase=0;rest=0;idle=!1;constructor(e){this.graphics=e}get samples(){return c7[this.graphics.aa]}get present(){return!this.rest||this.rest===this.samples}advance(e,{still:t,playing:n,cut:r,refresh:i,notice:a}){t||(this.lastMove=e),this.stationary=Math.min(1,(e-this.lastMove)/.19);let o=this.graphics.wind&&n,s=!o&&this.stationary===1,c=s&&this.rest===this.samples&&!i;if(this.idle=c&&!a,this.idle)return!1;let l=e-this.time;return o&&this.stationary===1&&l+45e-5<1/30?!1:(this.time=e,this.delta=Math.min(.1,l),this.previousPhase=this.phase,o&&(this.phase+=this.delta*.24),this.rest=s?Math.min(this.samples,this.rest+1):0,this.weight=r||!this.graphics.aa?0:c?-1:s?1/this.rest-1:this.stationary===1?1-1/this.samples:.9,!0)}};function f7(e,t,n){let{gpu:r,pipes:i,graphics:a,world:o}=e;if(a.atmosphere<2)return;let s=a.atmosphere===3,c=s?12:16,l=s?48:32,[u,d]=t.map(e=>Math.ceil(e/c)),f=(e,t=l)=>n(e,[u,d,t]).createView(),p=[f(`空气入射光 A`),f(`空气入射光 B`)],m=f(`视锥内的散射与透射`,l+1),h=p.map((t,n)=>su(r,i.scatterSun,{0:e.view.uniform,1:e.bilinear,6:o.irradiance,9:p[1-n],10:t,11:m,13:e.compare,14:e.near.view,15:e.farDepth,19:e.bilinear})),g=0;return{integrated:m,draw(e){let t=e.beginComputePass({label:`空气散射`});t.setPipeline(i.scatterSun),t.setBindGroup(0,h[g]),t.dispatchWorkgroups(Math.ceil(u/8),Math.ceil(d/8)),t.end(),g=1-g}}}function p7(e,t){let{gpu:n,pipes:r,maps:i,world:a,bilinear:o}=e,{input:s,output:c,temporal:l,gtao:u}=t,d=e.view.uniform,f=[];function p(e,t,r=`rgba16float`,i=1){let a=t.length===3,o=a?GPUTextureUsage.STORAGE_BINDING:GPUTextureUsage.RENDER_ATTACHMENT,s=n.createTexture({label:e,size:t,format:r,dimension:a?`3d`:`2d`,mipLevelCount:i,usage:o|GPUTextureUsage.TEXTURE_BINDING});return f.push(s),s}let m=p5.map((e,t)=>({view:p([`底色与遮蔽`,`法线与材质`][t],s,e).createView(),loadOp:`clear`,storeOp:`store`})),[h,g]=f5.map((e,t)=>p([`线性材质光照`,`镜面响应`][t],s,e).createView()),_=p(`反向深度`,s,`depth32float`).createView(),v=p(`场景颜色与线性视深`,s).createView(),y=u?l8(n,r,{scene:d,sampler:o,depth:_,materialData:m[1].view,size:s.map(e=>Math.ceil(e/2)),allocate:p}):null,b=f7(e,s,p),x=su(n,r.illuminate,{0:d,1:o,3:_,4:i.sky,5:m[0].view,6:a.irradiance,8:y?.visibility??m[0].view,13:e.compare,14:e.near.view,15:e.farDepth,16:m[1].view,20:a.ground,19:e.probeSampler,28:a.regions}),S=su(n,r.currentAir,{0:d,1:o,2:h,3:_,4:i.sky,7:b?.integrated??a.irradiance,12:i.reflections,16:m[1].view,17:g,19:e.probeSampler,27:i.reflectionTable,34:i.windows,35:i.ltc}),C=e=>[h,g].map(t=>({view:t,loadOp:e,storeOp:`store`})),w={label:`延迟光照`,colorAttachments:C(`clear`)},T={label:`透光件`,colorAttachments:[...C(`load`),m[1]],depthStencilAttachment:{view:_,depthLoadOp:`load`,depthStoreOp:`store`}},E=l?[`时序历史 A`,`时序历史 B`].map(e=>p(e,c).createView()):[v],D=n.createBuffer({label:`曝光 EV`,size:4,usage:GPUBufferUsage.STORAGE}),O=c.map(e=>Math.ceil(e/6)),ee=p(`高光`,O).createView(),k=p(`柔光`,O).createView(),te=su(n,r.spread,{1:o,2:ee}),ne=E.map((e,t)=>({image:e,resolve:l&&su(n,r.resolve,[d,o,v,_,h,E[1-t]]),meter:su(n,r.meter,[d,o,e,D,m[0].view]),lights:su(n,r.bloom,{1:o,2:e,5:D}),film:su(n,r.finish,[d,o,e,k,a.grade,D])}));return{...t,atmosphere:e.graphics.atmosphere,surfaces:m,depth:_,draw(t,n){let i=ne[n%ne.length];y?.draw(t),b?.draw(t);let a=t.beginRenderPass(w);a.setPipeline(r.illuminate),a.setBindGroup(0,x),a.draw(3),a.end();let o=t.beginRenderPass(T);o.executeBundles([e.glass]),o.end(),ou(t,r.currentAir,S,v),l&&ou(t,r.resolve,i.resolve,i.image);let s=t.beginComputePass({label:`直方图测光`});s.setPipeline(r.meter),s.setBindGroup(0,i.meter),s.dispatchWorkgroups(1),s.end(),e.history.present&&(ou(t,r.bloom,i.lights,ee),ou(t,r.spread,te,k),ou(t,r.finish,i.film,e.ctx.getCurrentTexture().createView()))},destroy(){for(let e of f)e.destroy();D.destroy()}}}var m7=(e,t=new nr)=>t.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);function h7(e){let t=e.projectionMatrix.elements;for(let e=2;e<16;e+=4)t[e]=t[e+1]-t[e]}var g7=class{constructor(e,t,n,i){this.pipes=i,this.gpu=e,this.canvas=t,this.ctx=t.getContext(`webgpu`);let a=navigator.gpu.getPreferredCanvasFormat();this.ctx.configure({device:e,format:a,alphaMode:`opaque`}),this.scene=n,this.graphics=l(),this.camera=new tc(this.graphics.fov,1,.044,1650),this.hiddenParts=[],this.hiddenRange=[],this.hiddenSigns=[],this.signFrame=0,this.refreshShadows=!1,this.nextFrame=0,this.frame=0,this.history=new d7(this.graphics),this.pending=0,this.prevEye=new j(1/0,0,0),this.prevYaw=this.prevPitch=NaN,this.previous=new nr,this.sun=new j(...n.daylight.sun).normalize();let o=r?2048:4096;this.far=m6(this.sun,415,new j(0,-20,9),o),this.farDepth=ru(e,`全校日影`,d5,o,o).createView(),this.setShadowSize(),this.bilinear=e.createSampler({minFilter:`linear`,magFilter:`linear`}),this.probeSampler=e.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`}),this.repeat=e.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,maxAnisotropy:8}),this.foliage=e.createSampler({minFilter:`linear`,magFilter:`linear`,mipmapFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),this.compare=e.createSampler({compare:`less-equal`,minFilter:`linear`,magFilter:`linear`}),this.first=e.features.has(`indirect-first-instance`);let{rows:s,lod:c,end:u,cutouts:d,shadowLOD:f}=ul(n);this.count=n.chunks.matrices.size/80,this.lodTransitions=e.createBuffer({label:`实例 LOD 过渡`,size:this.count*8,usage:GPUBufferUsage.STORAGE}),this.rows=s,this.cutouts=d,this.shadowLOD=f,this.lod=nu(e,c,GPUBufferUsage.STORAGE),this.visible=e.createBuffer({size:u*64,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX}),this.frustum=new co,this.viewProjection=new nr,this.inverse=new nr,this.uniforms=new Float32Array(220)}start(e,t,n){let{gpu:r,pipes:i}=this;this.world=e,this.maps=t;let{commands:a,streams:o}=pl(this.rows,e.geometry,this.first,e.indexStarts);this.vertexStreams=o,this.template=nu(r,a,GPUBufferUsage.COPY_SRC),this.commands=r.createBuffer({size:a.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST});let s=this.uniforms;this.sun.toArray(s,84),s.set(this.scene.plaza,120),this.scene.landing&&s.set(this.scene.landing,160),s.set(this.scene.daylight.energy,144),s.set(this.scene.daylight.skySH,192),s[147]=this.scene.daylight.diameter,s.set(this.scene.wearFrame,172),s.set(this.scene.plazaSouth,180),s.set(t.gateUV,188),s.set(e.groundField,208),Object.assign(this,n7(this)),this.depthMask=i.masks.setup(this.view.uniform,e.chart),this.refreshShadows=!0,this.mini=a8(r,n,e.chart,i.map)}invalidate(e=!0){this.nextFrame=0,e&&(this.frame=this.history.rest=0)}hideParts(e,t=[],n=[]){this.hiddenParts=e,this.hiddenRange=t,this.hiddenSigns=n,this.world.body.visibility(e.concat(t,n)),this.invalidate(),this.refreshShadows=!0}setShadowSize(){let e=[1,3072,3072,6144][this.graphics.shadows];return this.near?.size!==e&&(this.near?.destroy(),this.near=new _6(this.gpu,this.pipes.sunStrip,d5,e),!0)}draw(e,t,n,r,i,a,o=0){let{gpu:s}=this,{vp:c,eye:l}=n,u=this.frustum.setFromProjectionMatrix(c,rt);if(a===0){this.world.signs?.observe(u,l),this.world.variants.observe(this,u,l);let e=this.world.variants.notices;e&&(this.history.rest||e.observe(l,u),this.signFrame=e.frame(this.history.time))}let d=this.uniforms;c.toArray(d,0),this.inverse.copy(c).invert().toArray(d,16),this.previous.toArray(d,32),this.near.window.vp.toArray(d,48),d.set(this.near.window.uv,216),this.far.vp.toArray(d,64),l.toArray(d,80),d[83]=a,d[87]=o,d.set([...n.size??this.post.input,this.history.weight,n.pixelsPerMeter??this.post.input[1]*.5*this.camera.projectionMatrix.elements[5]],88),u.planes.forEach((e,t)=>{e.normal.toArray(d,92+4*t),d[95+4*t]=e.constant}),d.set([Math.min(1,this.history.delta/.18),+!!this.cut,+!!this.occlude,this.frame%16384],116);let{shadows:f,occlusion:p,reflections:m,plants:h}=this.graphics;d.set([this.scene.pitch,f,p,m],140),d.set([[0,.51,1,1.35][h],[.42,.7,1,1.28][h],this.hiddenParts.length+this.hiddenRange.length+this.hiddenSigns.length,Number(this.graphics.vignette)],148),d.fill(0,152,160),d.fill(0,184,188),d.set(this.hiddenParts,152);let g=this.graphics.ground;d.set([g,[5,14,38,96][g],[3,11,32,84][g],this.signFrame],168),d.set(el[h],176),d.set([this.graphics.atmosphere,this.history.delta,this.history.stationary],204),this.hiddenRange.length&&(d[184]=this.hiddenRange[0],d[185]=this.hiddenRange.at(-1)),d.set(this.hiddenSigns,186),s.queue.writeBuffer(t.uniform,0,d),!a&&this.occlude&&this.depthMask(e),e.copyBufferToBuffer(this.template,0,this.commands,0,this.commands.size);let _=e.beginComputePass();_.setPipeline(this.pipes.cull),_.setBindGroup(0,t.visibility),_.dispatchWorkgroups(Math.ceil(this.count/128)),_.end();let v=e.beginRenderPass({label:[`校园材质`,`近景日影`,`全校日影`][a],colorAttachments:i??[],depthStencilAttachment:{view:r,depthClearValue:+!i,depthLoadOp:`clear`,depthStoreOp:`store`}});v.executeBundles([t.bundle]),v.end()}async createPicker(){let{gpu:e,maps:t}=this,n=this.pipes.surface,r=`rgba32float`,i=await e.createRenderPipelineAsync({label:`物体选取`,layout:`auto`,vertex:{module:n,entryPoint:`pickVertex`,buffers:h5},fragment:{module:n,entryPoint:`pickAt`,targets:[{format:r}]},depthStencil:{format:d5,depthWriteEnabled:!0,depthCompare:`greater`}}),a=e.createBuffer({size:8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),o={0:this.view.uniform,2:t.leaves,3:t.aspen,4:t.hedge};_(o,t),o[18]=this.foliage,o[1]=this.repeat,o[22]=t.gate,o[26]=a,o[30]=this.world.plants;let s=e.createRenderBundleEncoder({colorFormats:[r],depthStencilFormat:d5});s.setPipeline(i),s.setBindGroup(0,su(e,i,o));let c=_5(this,s);for(let e=0;e<this.rows.length;e++)c(e);return{cursor:a,bundle:s.finish(),color:ru(e,`点击位置`,r,1,1,GPUTextureUsage.COPY_SRC),z:ru(e,`点击深度`,d5,1,1).createView()}}async pick(e,t){if(e<0||t<0||e>=1||t>=1||this.frame===0)return;let{gpu:n}=this,r=this.hiddenParts;this.picker??=this.createPicker();let{cursor:i,bundle:a,color:o,z:s}=await this.picker,[c,l]=this.post.input,u=[Math.floor(e*c)+.5,Math.floor(t*l)+.5];n.queue.writeBuffer(i,0,new Float32Array(u));let d=n.createCommandEncoder(),f=d.beginRenderPass({colorAttachments:[{view:o.createView(),loadOp:`clear`,storeOp:`store`}],depthStencilAttachment:{view:s,depthLoadOp:`clear`,depthClearValue:0,depthStoreOp:`discard`}});f.executeBundles([a]),f.end();let p=n.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{if(d.copyTextureToBuffer({texture:o},{buffer:p},[1,1,1]),n.queue.submit([d.finish()]),await p.mapAsync(GPUMapMode.READ),!this.frame||r!==this.hiddenParts)return;let[e,t,i,a]=new Float32Array(p.getMappedRange()),s=this.scene.labels[a-1];if(s)return{name:s,point:[e,t,i].map(e=>+e.toFixed(3))}}finally{p.destroy()}}resize(){let{canvas:e,post:t}=this,n=r7(this.graphics),[r,i]=n.output;(this.setShadowSize()||!t||t.input[0]!==n.input[0]||t.input[1]!==n.input[1]||t.gtao!==n.gtao||t.temporal!==n.temporal||t.atmosphere!==this.graphics.atmosphere||e.width!==r||e.height!==i)&&(e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),this.camera.aspect=r/i,t?.destroy(),this.post=p7(this,n),this.invalidate())}render(e,t,n=!1){let{cap:r,aa:i,shadows:a}=this.graphics;if(this.pending>=2||r&&t+45e-5<this.nextFrame)return!1;this.resize();let{gpu:o,camera:s}=this,{eye:c}=e,{yaw:l,pitch:u}=e.facing?.(performance.now())??e,d=e.fov??this.graphics.fov,f=!e.steering&&this.frame>0&&this.prevEye.distanceToSquared(c)<1e-12&&l===this.prevYaw&&u===this.prevPitch&&d===s.fov&&this.prevSpeed===e.speed;this.cut=this.frame===0||c.distanceToSquared(this.prevEye)>144||u7(this.prevYaw,this.prevPitch,s.fov,l,u,d),this.occlude=c.z<60;let p=this.history,m=this.world.variants.notices?.frame(t)??0;if(!p.advance(t,{still:f,playing:n&&!e.paused,cut:this.cut,refresh:this.refreshShadows,notice:m!==this.signFrame}))return!1;let h=this.graphics.wind?[.8,.6,p.phase,p.previousPhase]:[0,0,0,0];if(this.uniforms.set(h,212),r){let e=1/r;this.nextFrame=(t-this.nextFrame>=e?t:this.nextFrame)+e}let g=o.createCommandEncoder();this.prevEye.copy(c),this.prevYaw=l,this.prevPitch=u,this.prevSpeed=e.speed,this.refreshShadows&&=(this.draw(g,this.wide,this.far,this.farDepth,null,2),this.near.window.camera=null,!1),a&&c.z<95&&this.near.draw(this,g,c),s.coordinateSystem=rt,s.position.copy(c),s.fov=d,s.quaternion.identity(),s.rotateZ(-l),s.rotateX(Math.PI/2+u),s.updateMatrixWorld(),s.updateProjectionMatrix(),h7(s);let{input:_,depth:v,surfaces:y}=this.post,[b,x]=l7(i,p.rest,this.cut?0:this.frame);s.projectionMatrix.elements[8]+=(b*2-1)/_[0],s.projectionMatrix.elements[9]+=(x*2-1)/_[1];let S=m7(s,this.viewProjection);return this.draw(g,this.view,{vp:S,eye:c},v,y,0,p.rest||t),this.previous.copy(S),this.post.draw(g,this.frame),this.mini(g,e),o.queue.submit([g.finish()]),this.pending++,o.queue.onSubmittedWorkDone().then(()=>this.pending--),this.frame++,!0}},_7=e=>document.getElementById(e),e9=()=>document.documentElement.hasAttribute(`data-touch`);function t9(e,t,n,r){let i;function a(t){if(i===void 0||t&&i!==t.pointerId)return;let n=i;i=void 0,e.hasPointerCapture(n)&&e.releasePointerCapture(n),e.classList.remove(`held`),r?.()}e.addEventListener(`pointerdown`,n=>{i===void 0&&n.pointerType!==`mouse`&&t(n)!==!1&&(n.preventDefault(),i=n.pointerId,e.setPointerCapture(i),e.classList.add(`held`))}),e.addEventListener(`pointermove`,e=>{i===e.pointerId&&n?.(e)});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,a);return a}function n9(e){let t=_7(`stick`),n=t.querySelector(`i`),r,i,a;function o(o){let[s,c]=function(e,t,n){let r=Math.hypot(e,t),i=Math.min(1,Math.max(0,(r/n-.13)/.87));return i?[e/r*i,-t/r*i]:[0,0]}(o.clientX-r,o.clientY-i,a);e.steer(s,c),n.style.translate=s*a+`px `+-c*a+`px`,t.classList.toggle(`sprinting`,c>.9)}return t9(t,e=>{let n=t.getBoundingClientRect();r=n.left+n.width/2,i=n.top+n.height/2,a=n.width*.34,o(e)},o,()=>{e.steer(0,0),n.style.removeProperty(`translate`),t.classList.remove(`sprinting`)})}function r9(e,{canvas:t,graphics:n}){let r,i,a;return t9(t,o=>{if(!t.dataset.ready||e.paused)return!1;r=o.clientX,i=o.clientY,a=Math.PI*n.sensitivity/(100*Math.min(innerWidth,innerHeight)),e.lastLook=null},t=>{e.turn((t.clientX-r)*a,(t.clientY-i)*a),r=t.clientX,i=t.clientY})}function i9(e,t){let{canvas:n}=t,i=_7(`menu`),s=_7(`dock`),c=_7(`jump`),l=_7(`descend`),u=_7(`speed`),d=_7(`touch-guide`),f=n.getAttribute(`aria-label`);d.hidden=a(`touch-guide`)===`done`;let p,m,h;function g(e){i.ariaExpanded=String(e)}function _(t){t!==e9()&&(e.clearInput(),t&&document.pointerLockElement===n&&document.exitPointerLock(),document.documentElement.toggleAttribute(`data-touch`,t),n.setAttribute(`aria-label`,t?`NEYC Online。左手摇杆移动，滑动画面转向，双击跳跃切换飞行。`:f),t&&b())}document.addEventListener(`pointerdown`,e=>{(e.target===n||e.target.closest(`#enter`))&&_(e.pointerType!==`mouse`),i.ariaExpanded===`true`&&!i.contains(e.target)&&!s.contains(e.target)&&g(!1)},!0),i.onclick=()=>g(i.ariaExpanded!==`true`),s.addEventListener(`click`,()=>g(!1)),_7(`slower`).onclick=()=>e.setSpeed(e.speed/1.25),_7(`faster`).onclick=()=>e.setSpeed(e.speed*1.25),u.onclick=()=>e.setSpeed(1);function v(t,n){return t9(t,t=>e.press(n,t.timeStamp),null,()=>e.release(n))}let y=[n9(e),r9(e,t),v(c,`TouchUp`),v(l,`TouchDown`)];e.onClearInput=()=>{for(let e of y)e();g(!1)},window.addEventListener(`resize`,()=>{e9()&&e.clearInput()});function b(){e9()&&(p!==e.speed&&(p=e.speed,u.textContent=Number(p.toFixed(2))+`×`),!d.hidden&&!h&&(e.forward||e.strafe)&&(h=setTimeout(()=>d.hidden=!0,6e3)),m!==e.flight&&(m=e.flight,l.hidden=!m,c.querySelector(`span`).textContent=m?`上升`:`跳跃`,m&&!e.noclip&&(d.hidden=!0,o(`touch-guide`,`done`))))}return _(r),b}function a9(e){let t=[e.x,e.y,e.z,e.yaw,e.pitch].map(e=>+e.toFixed(5)),n=e.noclip?`clip`:e.flight?`fly`:`walk`,r=new URL(location.pathname,location.origin);return r.hash=`view=`+[...t,n].join(`,`),r.href}function o9(e){if(!location.hash.startsWith(`#view=`)||e.inspecting)return!1;let t=location.hash.slice(6).split(`,`),n=t.pop();if(![`walk`,`fly`,`clip`].includes(n)||t.length!==5||t.some(e=>!e.trim()))return!1;let[r,i,a,o,s]=t.map(Number);return e.restore({x:r,y:i,z:a,yaw:o,pitch:s,flight:n!==`walk`,noclip:n===`clip`,speed:1})?(history.replaceState(history.state,``,location.pathname+location.search),!0):!1}function s9(e,t){let n=o9(e);if(window.addEventListener(`hashchange`,()=>o9(e)),document.addEventListener(`inspectionend`,()=>o9(e)),!n)try{let t=JSON.parse(a(`resume`));t?.anchor&&e.restore(t.anchor),e.restore(t)}catch{}function r(){o(`resume`,JSON.stringify({...e.pose(),anchor:e.anchor}))}if(window.addEventListener(`pagehide`,r),document.addEventListener(`visibilitychange`,()=>{document.hidden&&r()}),!t)return;let i=!1,s=!1;function c(){s&&!document.hidden&&(e.inspecting||(document.pointerLockElement?document.getElementById(`refresh`).hidden=!1:(r(),location.reload())))}async function l(){if(!(document.hidden||i)){if(s)return c();i=!0;try{let e=await fetch(t.url,{method:`HEAD`,cache:`no-store`}),n=e.headers.get(`last-modified`);e.ok&&n&&n!==t.stamp&&e.headers.get(`X-Campus`)===`neyc-hunnan-webgpu`&&(s=!0,c())}catch{}finally{i=!1}}}document.addEventListener(`pointerlockchange`,c),document.addEventListener(`inspectionend`,c),document.addEventListener(`visibilitychange`,l),setInterval(l,8e3)}var c9=e=>Number((e*180/Math.PI).toFixed(2)),l9=e=>e.map(e=>+e.toFixed(3)).join(`, `)+` m`;async function u9(e,t){if(e){let e=await fetch(`/__marks`,{method:t?`POST`:`GET`,cache:`no-store`,headers:{"X-Campus":`neyc-hunnan-webgpu`,"Content-Type":`application/json`},body:t&&JSON.stringify(t)});if(!e.ok)throw Error(`标记服务未就绪`);return e.json()}let n=`neyc:marks:`+location.pathname,r=JSON.parse(localStorage.getItem(n)||`[]`);return t&&(r=r.filter(e=>e.id!==(t.remove??t.id)),t.remove||r.unshift(t),localStorage.setItem(n,JSON.stringify(r))),r}function d9(e){return e.map(({name:t,point:n,pose:r,note:i,version:a,build:o,camera:s},c)=>{let l=(c9(r.yaw)%360+360)%360,u=e.length>1?`${c+1}. ${t}`:t,d=s?` · 垂直视野 ${s.fov}°`:``;return[u,i,`点击位置 XYZ  `+l9(n),s?`相机位置 XYZ  `+l9(s.eye):`站位 XYZ  `+l9([r.x,r.y,r.z]),`朝向 ${+l.toFixed(2)}°（北起顺时针） · 俯仰 ${c9(r.pitch)}°${d}`,[a,o].filter(Boolean).join(` · `),a9(r)].filter(Boolean).join(`
`)}).join(`

`)}var f9=e=>document.getElementById(e);function p9(e,t,n){let{scene:r,canvas:i}=t,a=!!r.live,o=f9(`tools`),s=f9(`inspect`),c=f9(`pin`),l=f9(`annotation`),u=f9(`note`),d=f9(`tip`),f=f9(`saved`),p=f9(`mark-list`),m=f9(`mark-mode`),h=f9(`delete-mark`),g=f9(`copy-fallback`),_=f9(`feedback-text`),v=[],y=null,b=null,x=!1,S=!1,C=0,w=0,T=!1,E=new j,D=document.querySelector(`meta[name="neyc-release"]`)?.content;f9(`version`).textContent=[D,r.version].filter(Boolean).join(` · `),f9(`destination`).textContent=a?`保存在项目的「现场反馈」里。`:`仅存在此浏览器。攒几条后可一起复制。`;let O=window.visualViewport;function ee(){if(!e.inspecting||!e9())return;let t=innerHeight-O.height>80;s.classList.toggle(`typing`,t),t&&(s.style.setProperty(`--visible-top`,O.offsetTop+`px`),s.style.setProperty(`--visible-height`,O.height+`px`),u===document.activeElement&&u.offsetTop+u.offsetHeight>s.scrollTop+s.clientHeight&&(s.scrollTop=u.offsetTop-8))}O?.addEventListener(`resize`,ee),O?.addEventListener(`scroll`,ee);function k(i){v=i,f9(`feedback-list`).hidden=!v.length,f.querySelector(`summary`).textContent=`已存反馈（`+v.length+`）`,p.replaceChildren();for(let i of v){let a=document.createElement(`button`),o=document.createElement(`small`);a.type=`button`,a.textContent=i.name,o.textContent=(i.version===r.version?``:`其他版本 · `)+(i.note||i.point.join(`  `)),a.append(o),a.onclick=()=>{if(!T&&re()){if(C++,!e.restore(i.pose))return n(`这条反馈的视角无法恢复`);t.invalidate(),ne(i,!0),f.open=!1}},p.append(a)}}function te(){if(!b||!e.inspecting)return;let n=E.fromArray(b.point).applyMatrix4(t.previous);c.hidden=n.z<=0||n.z>1||Math.abs(n.x)>1||Math.abs(n.y)>1,c.style.left=(n.x*.5+.5)*100+`%`,c.style.top=(.5-n.y*.5)*100+`%`,s.classList.toggle(`opposite`,n.x>0),s.classList.toggle(`above`,n.y<0)}function ne(e,t){b=e,y=null,g.hidden=!0,_.value=``,x=t,S=!1,l.hidden=!e,c.hidden=!e,h.hidden=!x,h.textContent=`删除`,u.value=e?.note||``,s.scrollTop=0;let n=e&&e.version!==r.version;d.hidden=!!e&&!n,d.textContent=n?`记录时为 `+e.version+`，当前模型可能已变化。`:`点击画面中的物体，记录位置和视角。`,e?(f9(`picked`).textContent=e.name,f9(`location`).textContent=`XYZ   `+e.point.join(`   ·   `)+` m`,f9(`save-mark`).textContent=x?`更新反馈`:`保存反馈`,te()):s.classList.remove(`opposite`,`above`,`typing`)}function re(){return!b||u.value.trim()===y||u.value.trim()===(x&&b.note||``)||window.confirm(`放弃尚未保存的修改？`)}async function ie(){if(T||!re())return;C++,m.blur(),e.setMode(e.inspecting?`roam`:`inspect`);let t=e.inspecting;if(o.classList.toggle(`marking`,t),m.setAttribute(`aria-pressed`,String(t)),i.toggleAttribute(`data-inspect`,t),s.hidden=!t,ne(null,!1),!t){u.blur(),document.dispatchEvent(new Event(`inspectionend`));return}let r=++w;document.pointerLockElement===i&&document.exitPointerLock();try{let e=await u9(a);r===w&&k(e)}catch{n(`无法读取已存反馈，仍可点选和复制`)}}async function ae(e){if(!T){w++,T=u.readOnly=!0,C++;try{k(await u9(a,e)),ne(e.remove?null:e,!e.remove),n(e.remove?`反馈已删除`:a?`已保存到现场反馈 · 可继续点选`:`已保存 · 可继续点选`)}catch{n(`保存失败，请用「复制本条」保留内容`)}finally{T=u.readOnly=!1}}}i.addEventListener(`click`,async o=>{if(!e.inspecting||T||!re())return;let s=++C,c=i.getBoundingClientRect(),l=e.pose(),d={eye:t.prevEye.toArray(),fov:t.camera.fov};try{let e=await t.pick((o.clientX-c.left)/c.width,(o.clientY-c.top)/c.height);if(s!==C)return;if(!e){n(`没有点到物体，再试一下`);return}f.open=!1,ne({...e,pose:l,...!a&&{camera:d},id:crypto.randomUUID(),time:new Date().toISOString(),version:r.version,build:D||r.live?.stamp||document.querySelector(`meta[name="neyc-manifest"]`)?.content||``,note:``},!1),e9()||u.focus({preventScroll:!0})}catch{n(`没能读取所选物体，请再试一次`)}});let oe=()=>({...b,note:u.value.trim()});l.onsubmit=e=>{e.preventDefault(),b&&ae(oe())},h.onclick=()=>{if(S&&b)return ae({remove:b.id});S=!0,h.textContent=`确认删除`};async function se(e,t=!1){if(!e.length||T)return;let r=d9(e),i=C;try{if(await navigator.clipboard.writeText(r),i!==C)return;t&&(y=e[0].note),g.hidden=!0,n(`已复制 `+e.length+` 条反馈，含位置和视角`)}catch{if(i!==C)return;g.hidden=!1,_.value=r,_.focus(),_.select()}}return f9(`copy-mark`).onclick=()=>b&&se([oe()],!0),f9(`copy-all`).onclick=()=>se(v.toReversed()),u.oninput=()=>{g.hidden=!0},u.onkeydown=e=>{e.code===`Enter`&&(e.ctrlKey||e.metaKey)&&!e.isComposing&&!e.repeat&&(e.preventDefault(),l.requestSubmit())},f9(`close-mark`).onclick=ie,{toggle:ie,place:te}}async function m9(e){try{await e.requestPointerLock?.({unadjustedMovement:!0})}catch(t){if(t?.name!==`NotSupportedError`)return;try{await e.requestPointerLock()}catch{}}}var h9=1.5;function g9(e,t,n){let r=document.createElement(`span`);r.className=`settings-pointer`,r.setAttribute(`aria-hidden`,`true`);let i,a,o,s,c,l;function u(){let t=document.elementFromPoint(a,o)?.closest(`button, input[type="range"]`);if(t&&e.contains(t))return t;let n=e.getBoundingClientRect();if(a<n.left||a>=n.right||o<n.top||o>=n.bottom)return e}function d(e){e!==s&&(s?.classList.remove(`aimed`),s=e,s?.classList.add(`aimed`))}function f({movementX:e=0,movementY:t=0}){a=Math.max(0,Math.min(innerWidth-1,a+e*h9)),o=Math.max(0,Math.min(innerHeight-1,o+t*h9)),r.style.translate=a+`px `+o+`px`,l?l(a):d(u())}function p(t){if(t.preventDefault(),t.button!==0||(e.classList.add(`using-pointer`),c=u(),c?.focus({preventScroll:!0}),c?.type!==`range`))return;let n=c,{left:r,width:i}=n.getBoundingClientRect(),o=getComputedStyle(n),s=parseFloat(o.fontSize)*parseFloat(o.getPropertyValue(`--thumb`)),d=r+s/2,f=Math.max(1,i-s),p=+n.min,m=(+n.max-p)/f,h=a-d-(n.valueAsNumber-p)/m,g=d+(Math.abs(h)<=s/2?h:0);l=e=>{let t=n.value;n.valueAsNumber=p+(e-g)*m,n.value!==t&&n.dispatchEvent(new Event(`input`,{bubbles:!0}))},l(a)}function m(){l&&c.dispatchEvent(new Event(`change`,{bubbles:!0})),l=c=void 0,d()}function h(t){if(t.button!==0)return;let r=u(),i=c&&c===r&&!l;m(),d(r),i&&(r===e?n():r.click())}function g(t){if(t.preventDefault(),l)return;let n=e.querySelector(`:scope > div:not([hidden])`),r=t.deltaMode===0?1:t.deltaMode===1?26:n.clientHeight;n.scrollTop+=t.deltaY*r,d(u())}function _(){e.classList.remove(`using-pointer`)}return function(){if(m(),!e.open||document.pointerLockElement!==t)_(),i?.abort(),i=void 0,r.remove();else{if(!i){i=new AbortController;let{signal:n}=i;e.append(r);let s=e.getBoundingClientRect();a=s.left+s.width*.35,o=s.top+s.height*.3,e.addEventListener(`keydown`,_,{signal:n}),t.addEventListener(`mousemove`,f,{signal:n}),t.addEventListener(`mousedown`,p,{signal:n}),t.addEventListener(`mouseup`,h,{signal:n}),document.addEventListener(`wheel`,g,{signal:n,passive:!1}),window.addEventListener(`blur`,m,{signal:n}),window.addEventListener(`resize`,f,{signal:n})}f({})}}}function _9(e,t,n){let r=document.createElement(`div`);r.className=`option`;let i=document.createElement(`span`);i.textContent=t,r.append(i,n),e.append(r)}function eS(e,t,n,r){let i=document.createElement(`button`);i.type=`button`,i.className=`switch`,i.setAttribute(`role`,`switch`),i.setAttribute(`aria-label`,t),i.setAttribute(`aria-checked`,String(n)),i.onclick=()=>{n=!n,i.setAttribute(`aria-checked`,String(n)),r(n)},_9(e,t,i)}function tS(e,t,r,i){let{title:a,min:o,max:s,unit:c}=n[t],l=document.createElement(`div`);l.className=`slider`;let u=document.createElement(`input`);Object.assign(u,{type:`range`,min:o,max:s,step:1,value:r,name:t}),u.setAttribute(`aria-label`,a);let d=document.createElement(`output`),f=()=>{let e=u.valueAsNumber;d.value=e+c,u.setAttribute(`aria-valuetext`,d.value),u.style.setProperty(`--progress`,(e-o)/(s-o))};u.oninput=()=>{f(),i(u.valueAsNumber)},f(),l.append(u,d),_9(e,a,l)}function nS(e,t){let n=e.world.variants;eS(t,`量子力学`,n.quantum,t=>{o(`sign-egg`,t?`show`:`hide`),n.configure(e,t,n.sports)}),n.notices&&eS(t,`施工提示牌`,n.notices.visible,t=>{o(`work-signs`,t?`show`:`hide`),n.notices.visible=t,n.apply(e)}),n.meet.length&&eS(t,`校运会`,n.sports,t=>{o(`school-meet`,t?`show`:`hide`),n.configure(e,n.quantum,t)})}function rS(r,i){let{graphics:a}=r,s=document.querySelector(`#graphics`),l=g9(s,r.canvas,i),u=s.querySelector(`#quality`),f=s.querySelector(`#versions`),m=s.querySelectorAll(`nav [aria-controls]`),h=new Map;function g(e,t,n){let r=document.createElement(`div`);r.className=`capsule`,r.setAttribute(`role`,`group`),r.setAttribute(`aria-label`,t);for(let[t,i]of n.entries()){let n=document.createElement(`button`);n.type=`button`,n.textContent=i,n.onclick=()=>y(e,e===`cap`?d[t]:t),r.append(n)}_9(u,t,r),h.set(e,r)}for(let e of Object.keys(n))tS(u,e,a[e],t=>y(e,t));g(`cap`,`帧率上限`,d.map(e=>e||`不限`)),g(`preset`,`画质预设`,e);for(let[e,[n,r]]of Object.entries(t))g(e,n,r);h.get(`aa`).title=`移动时连续重建，帧数表示停下后累计的采样数`,eS(u,`林间微风`,a.wind,e=>y(`wind`,e)),eS(u,`暗角`,a.vignette,e=>y(`vignette`,e)),s.style.setProperty(`--option-count`,u.childElementCount),nS(r,f);function _(){let e={...a,cap:d.indexOf(a.cap),preset:c(a)};for(let[t,n]of h)for(let[r,i]of Array.from(n.children).entries())i.setAttribute(`aria-pressed`,String(r===e[t]))}let v=()=>o(`graphics`,JSON.stringify(a));function y(e,t){e===`preset`?p(a,t):a[e]=t,(e===`ground`||e===`preset`)&&(r.refreshShadows=!0),e!==`sensitivity`&&r.invalidate(e!==`cap`),h.has(e)&&_(),e in n||v()}u.onchange=v,_();function b(e){u.hidden=e!==u.id,f.hidden=e!==f.id;for(let t of m)t.setAttribute(`aria-pressed`,String(t.getAttribute(`aria-controls`)===e))}for(let e of m)e.onclick=()=>{b(e.getAttribute(`aria-controls`)),l()};return s.querySelector(`.close`).onclick=i,s.oncancel=e=>{e.preventDefault(),i()},s.onclick=e=>{if(e.target!==s)return;let{left:t,right:n,top:r,bottom:a}=s.getBoundingClientRect();(e.clientX<t||e.clientX>n||e.clientY<r||e.clientY>a)&&i()},{syncPointer:l,toggle(e){if(s.open&&!s.querySelector(`#`+e).hidden)return i();b(e),s.open||s.showModal(),s.focus({preventScroll:!0}),l()},close(){v(),s.close(),l()}}}var iS=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`]),aS=new Set([...iS,`Space`,`ControlLeft`,`ControlRight`,`ShiftLeft`,`ShiftRight`]);function oS(e){let t=document.getElementById(`guide`),n=a(`tutorial`);t.hidden=n===`done`;function r(e){t.hidden||n===e||(n=n?`done`:e,t.hidden=n===`done`,o(`tutorial`,n))}return e.onFly=()=>r(`flight`),()=>r(`move`)}function sS(e,{canvas:t,graphics:n},r){let i=oS(e),a=()=>document.pointerLockElement===t;t.addEventListener(`click`,r.enter);let o=`onpointerrawupdate`in window?`pointerrawupdate`:window.PointerEvent?.prototype.getCoalescedEvents?`pointermove`:`mousemove`;function s(t){e.look(t.movementX,t.movementY,n.sensitivity,t.timeStamp)}document.addEventListener(o,n=>{if(!t.dataset.ready||!a()||e.paused||document.hidden||!document.hasFocus()||n.pointerType&&n.pointerType!==`mouse`)return;let r=n.getCoalescedEvents?.();if(r?.length>1)for(let e of r)s(e);else s(n)}),t.addEventListener(`wheel`,n=>{if(!t.dataset.ready||e.paused)return;n.preventDefault();let r=n.deltaMode===0?1:n.deltaMode===1?26:200;e.adjustSpeed(n.deltaY*r)},{passive:!1}),document.addEventListener(`keyup`,t=>e.release(t.code)),document.addEventListener(`keydown`,n=>{if(!t.dataset.ready||n.isComposing||n.altKey||n.metaKey||n.defaultPrevented)return;let{code:o}=n;if(o===`Escape`){if(e.inspecting)r.feedback();else if(e.paused)return;else if(a())document.exitPointerLock();else return;n.preventDefault()}else if(!n.target.closest?.(`input:not([type=range]), textarea, [contenteditable]`)){if(!e.paused&&aS.has(o)){if(n.target.closest?.(`button`)||(n.preventDefault(),n.repeat))return;e.press(o,performance.now()),iS.has(o)&&i()}else if(!(n.ctrlKey||n.repeat)){if(o===`KeyM`&&e.mode!==`settings`)r.feedback();else if(o===`KeyT`)r.settings(`quality`);else if(o===`KeyP`)r.settings(`versions`);else if(o===`KeyR`&&!e.paused)r.camera();else if(o===`Home`&&!e.paused)r.home();else return;n.preventDefault()}}})}function cS(e,t){let{canvas:n}=t,r=document.getElementById(`tools`),i=document.getElementById(`resume`),a=document.getElementById(`clip-mode`),o=document.getElementById(`settings-mode`),s=document.getElementById(`notice`),c=p9(e,t,f),l=rS(t,function(){l.close(),e.setMode(`roam`),u()?n.focus({preventScroll:!0}):o.blur()}),u=()=>document.pointerLockElement===n;n.tabIndex=-1;let d;function f(e){clearTimeout(d),s.replaceChildren();for(let[t,n]of e.split(/\[([^\]]+)\]/).entries())if(t%2){let e=document.createElement(`kbd`);e.textContent=n,n.length===1&&(e.className=`single`),s.append(e)}else s.append(n);s.hidden=!1,d=setTimeout(()=>s.hidden=!0,2850)}let p={enter:function(){e9()||e.paused||u()||m9(n)},settings:function(t){e.inspecting||(e.paused||(e.setMode(`settings`),s.hidden=!0),l.toggle(t))},feedback:c.toggle,camera:function(){a.blur(),e.toggleCamera(),t.invalidate();let n=e9()?`已进入自由镜头 · 菜单中可回到原位`:`[空格] 上升　[Shift] 下降　[R] 回到原位`;f(e.noclip?n:`已回到原位`)},home:()=>e.reset()};sS(e,t,p);let m=i9(e,t);document.getElementById(`home`).onclick=p.home,document.getElementById(`mark-mode`).onclick=p.feedback,i.onclick=()=>{i.blur(),p.enter()},o.onclick=()=>p.settings(`quality`),a.onclick=p.camera,document.addEventListener(`pointerlockchange`,()=>{e.clearInput(),l.syncPointer(),r.classList.toggle(`locked`,u()),u()&&(i.querySelector(`span`).textContent=`继续漫游`)}),window.addEventListener(`blur`,()=>e.clearInput()),document.addEventListener(`visibilitychange`,()=>e.clearInput());let h;return{enter:p.enter,afterDraw:function(){m(),e.inspecting&&c.place(),e.noclip!==h&&(h=e.noclip,a.querySelector(`span`).textContent=h?`回到原位`:`灵魂出窍`,a.setAttribute(`aria-pressed`,String(h)),n.dataset.noclip=h?`on`:`off`)}}}function lS(e){let t,n=0,r=e.textContent;function i(t){t!==r&&(r=e.textContent=t)}function a(e=`— FPS`){t=void 0,n=0,i(e)}return{reset:a,sample(e,o,s){if(s){r!==`FPS · 静止`&&a(`FPS · 静止`);return}if(t===void 0){if(!o)return;i(`— FPS`),t=e;return}o&&n++;let c=e-t;c<400||(i(Math.round(n*1e3/c)+` FPS`),t=e,n=0)}}}function uS(e,t,n){let r=lS(document.getElementById(`fps`)),i=performance.now();document.addEventListener(`visibilitychange`,()=>{i=performance.now(),r.reset()});function a(o){let s=Math.max(0,Math.min(.075,(o-i)/1e3));i=o,e.move(s);let c=t.render(e,o/1e3,!0);c&&n(),r.sample(o,c,t.history.idle),requestAnimationFrame(a)}requestAnimationFrame(a)}async function dS({scene:e,gpu:t,assets:n},r){let i=navigator.gpu.getPreferredCanvasFormat(),o=!matchMedia(`(prefers-reduced-motion: reduce)`).matches,c=u(e,r.update),l=g5(t,i,o,c.compile,e),[d,f,p]=await Promise.all([l,s().then(()=>i6(t,e,n,c)),s6(t,e,n,l,c)]);n.clear();let m=document.getElementById(`world`),h=new g7(t,m,e,d),g=new r8(f.body,e.ladders);h.start(f,p,document.getElementById(`map`)),f.variants.notices&&(f.variants.notices.visible=a(`work-signs`)!==`hide`),f.variants.configure(h,a(`sign-egg`)!==`hide`,a(`school-meet`)===`show`&&!!e.meet?.length),s9(g,e.live);let{enter:_,afterDraw:v}=cS(g,h),y=o&&ab(t,r.descent,d.flight);async function b(e){y&&y.render(g,h.graphics.fov,0);do{let t=await new Promise(requestAnimationFrame);h.render(g,t/1e3)&&(v(),e?.(h.history.rest,h.history.samples))}while(h.history.rest<h.history.samples);await t.queue.onSubmittedWorkDone()}await r.enter(b);let x;function S(){x||=b().finally(()=>{x=null})}window.addEventListener(`resize`,S),window.addEventListener(`hashchange`,S);let C=y&&y.turn(g,h.graphics.fov),w=await r.invite(_);if(y&&C(),window.removeEventListener(`resize`,S),window.removeEventListener(`hashchange`,S),w){if(await x,y){let e=await new Promise(requestAnimationFrame)+210,t=0;for(;t<1;){let n=await new Promise(requestAnimationFrame);t=Math.max(0,Math.min(1,(n-e)/2360));let i=t*(.83+.17*t**2),a=y.render(g,h.graphics.fov,i);i>=.49&&h.render(a,n/1e3)&&r.reveal(u6(.575,.985,i))}}return await t.queue.onSubmittedWorkDone(),h.prevEye.distanceToSquared(g.eye)>1e-8&&(h.invalidate(),h.render(g,performance.now()/1e3),await t.queue.onSubmittedWorkDone()),r.finish(),y&&y.dispose(),Object.assign(m.dataset,{version:e.version,objects:e.objects,ready:`true`}),()=>uS(g,h,v)}}export{dS as start};