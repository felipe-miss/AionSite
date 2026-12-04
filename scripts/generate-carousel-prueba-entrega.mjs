import sharp from "sharp";
const logo = await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(230).png().toBuffer();
const slides = [["¿Tu web está lista?","Una entrega profesional se prueba antes de anunciar el lanzamiento."],["Ver no es probar","Una página puede verse bien y fallar al enviar un mensaje."],["Prueba el recorrido completo","Desde tu celular, abre la web y envía una consulta de prueba."],["Comprueba que sí llegó","El aviso de envío no basta: confirma la recepción del mensaje."],["Documenta antes de lanzar","Anota qué probaste, en qué dispositivo y con qué resultado."]];
const wrap=(s,n)=>s.split(" ").reduce((a,w)=>{if((a.at(-1)+" "+w).length>n)a.push(w);else a[a.length-1]=(a.at(-1)+" "+w).trim();return a},[""]);
for(const [i,[title,body]] of slides.entries()){
 const ink=i%2?"#c9bdff":"#82ceff";
 const t=(x,y,size,s,c,w)=>`<text x="${x}" y="${y}" font-family="Segoe UI" font-size="${size}" font-weight="${w}" fill="${c}">${s}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#081127"/><stop offset="1" stop-color="#21204d"/></linearGradient></defs>
 <rect width="1080" height="1080" fill="url(#g)"/>
 <path d="M780 170L1080 0V500Z" fill="${ink}" opacity=".08"/>
 <rect x="90" y="224" width="900" height="652" rx="34" fill="#0a142c" stroke="#43517e" stroke-width="2"/>
 <rect x="130" y="274" width="76" height="6" rx="3" fill="${ink}"/>
 ${t(130,341,24,`CONTROL DE ENTREGA  /  0${i+1}`,ink,700)}
 ${wrap(title,22).map((v,j)=>t(130,473+j*82,66,v,"#fff",800)).join("")}
 ${wrap(body,40).map((v,j)=>t(130,685+j*52,35,v,"#dfeaff",400)).join("")}
 ${i===4?t(92,969,29,"Escríbenos por WhatsApp  ·  aionsite.com.mx",ink,700):t(92,969,23,"AIONSITE  /  GUÍA DE LANZAMIENTO",ink,700)}
 </svg>`;
 const r=await sharp(Buffer.from(svg)).composite([{input:logo,left:90,top:83}]).png().toFile(`public/social/prueba-de-entrega-web-0${i+1}.png`);
 if(r.width!==1080||r.height!==1080)throw new Error("Unexpected dimensions");
}
