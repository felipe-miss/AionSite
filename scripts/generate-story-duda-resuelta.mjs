import sharp from "sharp";
const logo=await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(225).png().toBuffer();
for(const [net,h1,h2,b1,b2,cta] of [
 ["ig","Resuelve la duda","antes del chat","Una respuesta visible ayuda a saber","si el servicio encaja.","Escríbenos por WhatsApp"],
 ["fb","Que el cliente","sepa qué preparar","Una pregunta frecuente puede aclarar","qué necesita antes de cotizar.","Consulta por WhatsApp"],
]){
 const t=(x,y,s,v,c="#fff",w=400)=>`<text x="${x}" y="${y}" font-family="Segoe UI" font-size="${s}" font-weight="${w}" fill="${c}">${v}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
 <defs><radialGradient id="g" cx=".9" cy=".48" r=".85"><stop stop-color="#292058"/><stop offset="1" stop-color="#080f25"/></radialGradient></defs>
 <rect width="1080" height="1920" fill="url(#g)"/>
 ${t(124,399,22,"DEMOSTRACIÓN · PREGUNTAS FRECUENTES","#80c8ff",700)}
 ${t(124,504,74,h1,"#fff",800)}${t(124,588,74,h2,"#80c8ff",800)}
 <rect x="144" y="691" width="812" height="474" rx="34" fill="#050a1b" opacity=".65"/>
 <rect x="124" y="670" width="812" height="474" rx="34" fill="#e8effe"/>
 <rect x="124" y="670" width="812" height="85" rx="32" fill="#29466f"/>
 ${t(171,723,24,"EJEMPLO · DISEÑO WEB","#e6f1ff",700)}
 ${t(171,840,39,"¿Qué necesito para cotizar?","#071329",800)}
 <path d="M171 887H889" stroke="#a5badd"/>
 ${t(171,967,33,"El tipo de sitio y las secciones","#26466f")}
 ${t(171,1016,33,"que quieres incluir.","#26466f")}
 ${t(124,1265,36,b1)}${t(124,1315,36,b2)}
 <rect x="124" y="1400" width="467" height="85" rx="22" fill="#155cdb"/>
 ${t(155,1454,31,cta,"#fff",700)}${t(124,1561,29,"aionsite.com.mx","#c7ddff")}
 </svg>`;
 const r=await sharp(Buffer.from(svg)).composite([{input:logo,left:124,top:258}]).png().toFile(`public/social/faq-antes-de-cotizar-${net}.png`);
 if(r.width!==1080||r.height!==1920)throw new Error("Invalid dimensions");
}
