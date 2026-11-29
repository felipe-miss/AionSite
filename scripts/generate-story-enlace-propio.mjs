import sharp from "sharp";

const logo = await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(230).png().toBuffer();
const photo = await sharp("C:/Users/mizo_/OneDrive/Portafolio/fino.png").resize(832,640,{fit:"cover",position:"attention"}).png().toBuffer();
for(const [net,a,b,c,d,cta] of [
  ["ig","Tu enlace vive","fuera del perfil","Un dominio propio también se comparte","en tarjetas, mapas y mensajes.","Hablemos por WhatsApp"],
  ["fb","Una dirección para","todo tu negocio","El mismo dominio funciona en tu ficha,","en un QR y en tus redes.","Pregunta por WhatsApp"],
]){
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
  <defs><radialGradient id="g"><stop stop-color="#30275d"/><stop offset="1" stop-color="#080f26"/></radialGradient></defs>
  <rect width="1080" height="1920" fill="url(#g)"/><path d="M124 340H956 M124 1522H956" stroke="#7087b0"/>
  <g font-family="Segoe UI">
  <text x="124" y="400" fill="#82caff" font-size="23" font-weight="700">PRESENCIA DIGITAL</text>
  <text x="124" y="496" fill="white" font-size="79" font-weight="800">${a}</text>
  <text x="124" y="585" fill="#82caff" font-size="79" font-weight="800">${b}</text>
  <rect x="120" y="630" width="840" height="648" rx="22" fill="#4579bd"/>
  <text x="124" y="1340" fill="#e1ebff" font-size="35">${c}</text>
  <text x="124" y="1386" fill="#e1ebff" font-size="35">${d}</text>
  <rect x="124" y="1420" width="438" height="78" rx="20" fill="#185bdb"/>
  <text x="152" y="1469" fill="white" font-size="30" font-weight="700">${cta}</text>
  <text x="124" y="1574" fill="#c1d6ff" font-size="30">aionsite.com.mx</text></g></svg>`);
  const mask=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="832" height="640"><rect width="832" height="640" rx="19" fill="white"/></svg>');
  const framed=await sharp(photo).composite([{input:mask,blend:"dest-in"}]).png().toBuffer();
  const result=await sharp(svg).composite([{input:logo,left:124,top:258},{input:framed,left:124,top:634}]).png().toFile(`public/social/dominio-en-varios-canales-${net}.png`);
  if(result.width!==1080 || result.height!==1920) throw new Error("Invalid story dimensions");
}
