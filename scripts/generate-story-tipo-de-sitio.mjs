import sharp from "sharp";
const logo=await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(220).png().toBuffer();
for(const [n,h,j,a,b,c] of [
 ["ig","¿Landing o","sitio completo?","Una landing concentra una oferta;","un sitio organiza varias.","Escríbenos por WhatsApp"],
 ["fb","Elige el formato","para tu negocio","Una campaña y un negocio con varios","servicios necesitan estructuras distintas.","Consulta por WhatsApp"],
]){
 const t=(x,y,s,v,f="#fff",w=400)=>`<text x="${x}" y="${y}" font-family="Segoe UI" font-size="${s}" fill="${f}" font-weight="${w}">${v}</text>`;
 const card=(x,label,variant)=>`<rect x="${x+10}" y="634" width="390" height="485" rx="32" fill="#05081b"/><rect x="${x}" y="620" width="390" height="485" rx="32" fill="#e6efff"/>${t(x+28,685,29,label,"#142950",800)}<rect x="${x+28}" y="720" width="334" height="148" rx="16" fill="${variant?"#6953c7":"#1563cd"}"/>${variant?[0,1,2].map(i=>`<rect x="${x+28+i*115}" y="898" width="104" height="115" rx="12" fill="#b5c4e7"/>`).join(""):`<rect x="${x+28}" y="908" width="210" height="40" rx="12" fill="#1563cd"/><rect x="${x+28}" y="979" width="280" height="18" rx="8" fill="#b5c4e7"/>`}</svg>`.replace("</svg>","");
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><defs><radialGradient id="g"><stop stop-color="#302968"/><stop offset="1" stop-color="#080e23"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#g)"/>
 ${t(124,421,75,h,"#fff",800)}${t(124,510,75,j,"#88cbff",800)}
 ${card(124,"Una oferta",false)}${card(548,"Varios servicios",true)}
 ${t(124,1228,36,a)}${t(124,1278,36,b)}
 <rect x="124" y="1370" width="485" height="86" rx="22" fill="#165bd5"/>${t(152,1424,30,c,"#fff",700)}${t(124,1530,29,"aionsite.com.mx/#paquetes","#bed7ff")}</svg>`;
 await sharp(Buffer.from(svg)).composite([{input:logo,left:124,top:258}]).png().toFile(`public/social/formato-segun-tu-oferta-${n}.png`);
}
