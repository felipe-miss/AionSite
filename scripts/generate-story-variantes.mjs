import sharp from "sharp";
const logo=await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(220).png().toBuffer();
for(const [net,a,b,copy,cta] of [
 ["ig","Cambia el color,","cambia la foto","Muestra cada variante tal como la recibirá tu cliente.","Escríbenos por WhatsApp"],
 ["fb","Una foto para","cada versión","La imagen debe coincidir con el color que seleccionó el comprador.","Consulta por WhatsApp"],
]){
 const t=(x,y,s,v,c="#fff",w=400)=>`<text x="${x}" y="${y}" font-family="Segoe UI" font-size="${s}" fill="${c}" font-weight="${w}">${v}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920"><defs><radialGradient id="g" cx=".65" cy=".5"><stop stop-color="#362968"/><stop offset="1" stop-color="#080f25"/></radialGradient></defs><rect width="1080" height="1920" fill="url(#g)"/>
 ${t(124,388,22,"DEMOSTRACIÓN · CATÁLOGO","#83ccff",700)}
 ${t(124,480,76,a,"#fff",800)}${t(124,565,76,b,"#83ccff",800)}
 ${["#2567d2","#7656b5"].map((c,i)=>{const x=124+i*422;return `<rect x="${x+10}" y="${650+i*64+15}" width="398" height="520" rx="28" fill="#06091a"/><g transform="translate(${x},${650+i*64})"><rect width="398" height="520" rx="28" fill="#e8efff"/><ellipse cx="199" cy="343" rx="110" ry="24" fill="#a7b6d4"/><path d="M118 133q82-35 164 0v179q-82 60-164 0z" fill="${c}"/><ellipse cx="200" cy="133" rx="82" ry="25" fill="${i?"#aa92dc":"#7ab8ff"}"/><path d="M282 178q87-8 54 73-16 30-54 24" fill="none" stroke="${c}" stroke-width="21"/>${t(31,426,30,i?"Violeta":"Azul","#122447",800)}${t(31,473,23,"Variante seleccionada","#415777")}</g>`}).join("")}
 ${t(124,1312,27,copy)}
 <rect x="124" y="1380" width="468" height="82" rx="22" fill="#165bd5"/>${t(152,1433,30,cta,"#fff",700)}${t(124,1547,28,"aionsite.com.mx/productos","#c5ddff")}</svg>`;
 const r=await sharp(Buffer.from(svg)).composite([{input:logo,left:124,top:260}]).png().toFile(`public/social/foto-por-variante-${net}.png`);
 if(r.width!==1080||r.height!==1920)throw new Error("Unexpected dimensions");
}
