import sharp from "sharp";
const photo = await sharp("C:/Users/mizo_/OneDrive/Portafolio/perfil.png").resize(820,660,{fit:"cover",position:"attention"}).png().toBuffer();
const logo = await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(225).png().toBuffer();
for(const [net,head,sub,a,b,cta] of [
 ["ig","Fotos que explican","tu trabajo","Una foto del proceso muestra detalles","que una imagen genérica no cuenta.","Escríbenos por WhatsApp"],
 ["fb","Muestra cómo","haces tu trabajo","Una foto de tu equipo trabajando","ayuda a entender qué ofreces.","Conversemos por WhatsApp"],
]){
 const art=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
 <defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#080e24"/><stop offset="1" stop-color="#24204d"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#g)"/><path d="M0 1110L1080 940V1770L0 1920Z" fill="#080f24"/>
 <rect x="124" y="353" width="832" height="672" rx="4" fill="#88b9ff"/>
 <g font-family="Segoe UI" fill="white">
 <text x="128" y="1080" font-size="23" fill="#7cc9ff" font-weight="700">CONTENIDO PARA TU WEB</text>
 <text x="124" y="1172" font-size="78" font-weight="800">${head}</text><text x="124" y="1250" font-size="78" fill="#7cc9ff" font-weight="800">${sub}</text>
 <text x="128" y="1322" font-size="35">${a}</text><text x="128" y="1368" font-size="35">${b}</text>
 <rect x="128" y="1420" width="480" height="82" rx="21" fill="#1559d1"/><text x="157" y="1473" font-size="30" font-weight="700">${cta}</text>
 <text x="128" y="1560" font-size="28" fill="#c7ddff">aionsite.com.mx</text></g></svg>`);
 const result=await sharp(art).composite([{input:logo,left:128,top:259},{input:photo,left:130,top:359}]).png().toFile(`public/social/fotos-que-explican-servicio-${net}.png`);
 if(result.width!==1080||result.height!==1920)throw new Error("Invalid dimensions");
}
