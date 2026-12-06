import sharp from "sharp";
const logo=await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(220).png().toBuffer();
for(const [n,a,b,c,d,cta] of [
 ["ig","¿Cabe donde","lo necesitas?","Pon las medidas en la ficha,","no solo en el chat.","Cotiza por WhatsApp"],
 ["fb","Medidas claras","antes de comprar","Una ficha con alto y ancho","ayuda a elegir sin adivinar.","Consulta por WhatsApp"],
]){
 const t=(x,y,s,v,f="#fff",w=400)=>`<text x="${x}" y="${y}" font-family="Segoe UI" font-size="${s}" fill="${f}" font-weight="${w}">${v}</text>`;
 const art=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">
 <defs><radialGradient id="g"><stop stop-color="#303972"/><stop offset="1" stop-color="#080e23"/></radialGradient><linearGradient id="p"><stop stop-color="#7dc6ff"/><stop offset="1" stop-color="#425ec2"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="url(#g)"/>
 ${t(124,425,79,a,"#fff",800)}${t(124,515,79,b,"#86cfff",800)}
 <rect x="147" y="594" width="810" height="600" rx="36" fill="#05091b" opacity=".75"/>
 <rect x="124" y="570" width="810" height="600" rx="36" fill="#e6efff"/>
 ${t(166,646,23,"FICHA DE MUESTRA","#2b4575",700)}
 <path d="M305 770l225-65 174 81-226 68z" fill="#9ed4ff"/><path d="M305 770l173 84v168l-173-84z" fill="#476cba"/><path d="M478 854l226-68v168l-226 68z" fill="url(#p)"/>
 <path d="M307 1000l163 80m248-270v145" stroke="#203a71" stroke-width="3"/>
 ${t(207,1058,28,"30 cm","#203a71",700)}${t(740,893,28,"20 cm","#203a71",700)}
 ${t(124,1270,37,c)}${t(124,1324,37,d)}
 <rect x="124" y="1400" width="440" height="84" rx="22" fill="#165bd5"/>
 ${t(152,1453,30,cta,"#fff",700)}${t(124,1552,28,"aionsite.com.mx/productos","#c5ddff")}
 </svg>`;
 const r=await sharp(Buffer.from(art)).composite([{input:logo,left:124,top:260}]).png().toFile(`public/social/medidas-en-la-ficha-${n}.png`);
 if(r.width!==1080||r.height!==1920)throw new Error("Invalid dimensions");
}
