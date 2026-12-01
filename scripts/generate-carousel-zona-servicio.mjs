import sharp from "sharp";
const slides=[["¿Hasta dónde llega tu servicio?","Tu web puede aclarar la cobertura antes del primer mensaje.","COBERTURA"],["Evita decir «toda la zona»","Sin nombres concretos, el cliente no sabe si puedes atenderlo.","DUDA"],["Separa las modalidades","Distingue visitas a domicilio, atención en local y servicio remoto.","MODALIDAD"],["Da un ejemplo concreto","Ejemplo: visitas en Mérida; asesoría en línea desde cualquier ciudad.","EJEMPLO"],["Deja clara tu cobertura","Una línea junto a cada servicio evita preguntas repetidas.","ACCIÓN"]];
const logo=await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(210).png().toBuffer();
function lines(s,n){const a=[""];for(const w of s.split(" ")){if((a.at(-1)+" "+w).length>n)a.push(w);else a[a.length-1]=(a.at(-1)+" "+w).trim()}return a}
for(const [i,[title,body,label]] of slides.entries()){
 const ink=i%2?"#c0b3ff":"#78c6ff";
 const tx=(v,y,z,c,w)=>`<text x="92" y="${y}" font-family="Segoe UI" font-size="${z}" fill="${c}" font-weight="${w}">${v}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080">
 <defs><radialGradient id="g" cx=".85" cy=".1" r=".95"><stop stop-color="#293369"/><stop offset="1" stop-color="#080f25"/></radialGradient></defs>
 <rect width="1080" height="1080" fill="url(#g)"/>
 <g fill="none" stroke="${ink}" opacity=".18" stroke-width="2">${[80,128,176,224].map(r=>`<circle cx="${i%2?910:790}" cy="270" r="${r}"/>`).join("")}</g>
 <path d="M92 168H988 M92 914H988" stroke="#65749a" opacity=".62"/>
 ${tx(`0${i+1} / 05    ·    ${label}`,355,26,ink,700)}
 ${lines(title,23).map((v,j)=>tx(v,480+j*88,73,"#fff",800)).join("")}
 ${lines(body,43).map((v,j)=>tx(v,720+j*54,37,"#e1ebff",400)).join("")}
 ${i===4?tx("Escríbenos por WhatsApp  ·  aionsite.com.mx",976,30,ink,700):tx("GUÍA PRÁCTICA  /  AIONSITE",976,23,ink,700)}
 </svg>`;
 const r=await sharp(Buffer.from(svg)).composite([{input:logo,left:92,top:72}]).png().toFile(`public/social/cobertura-por-servicio-0${i+1}.png`);
 if(r.width!==1080||r.height!==1080)throw new Error("Invalid dimensions");
}
