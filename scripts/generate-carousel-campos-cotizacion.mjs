import sharp from "sharp";
const slides=[["¿Qué pide tu formulario?","Pide solo lo necesario para iniciar una buena cotización."],["No pidas todo de entrada","Dirección, presupuesto y plazos pueden esperar si aún no son necesarios."],["Deja tres campos esenciales","Nombre, medio de contacto y una breve descripción del proyecto."],["Cambia una pregunta vaga","En vez de «Comentarios», pregunta «¿Qué necesitas resolver con tu web?»"],["Revisa tus campos obligatorios","Si no usas un dato para responder, déjalo opcional."]];
const logo=await sharp("C:/Users/mizo_/OneDrive/AionSite/Web/logo-aionsite.png").resize(210).png().toBuffer();
const wrap=(s,n)=>s.match(new RegExp(".{1,"+n+"}(?: |$)","g")).map(s=>s.trim());
for(const [i,[title,body]] of slides.entries()){
 const fg=i%2?"#cbc0ff":"#88ceff";
 const t=(x,y,s,v,c="#fff",w=400)=>`<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI" font-size="${s}" font-weight="${w}">${v}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080"><rect width="1080" height="1080" fill="#0a1329"/><path d="M800 0H1080V1080H1015Z" fill="#23214e"/>
 <path d="M90 233H990 M90 908H990" stroke="#4a5980"/>
 ${t(90,308,24,"COTIZACIONES WEB  /  0"+(i+1),fg,700)}
 ${wrap(title,23).map((v,j)=>t(90,444+j*83,70,v,"#fff",800)).join("")}
 ${wrap(body,39).map((v,j)=>t(90,693+j*49,37,v,"#dae7ff")).join("")}
 ${t(90,978,27,i===4?"Escríbenos por WhatsApp  ·  aionsite.com.mx":"AIONSITE  /  GUÍA PRÁCTICA",fg,700)}</svg>`;
 const r=await sharp(Buffer.from(svg)).composite([{input:logo,left:90,top:82}]).png().toFile(`public/social/campos-para-cotizar-0${i+1}.png`);
 if(r.width!==1080||r.height!==1080)throw new Error("Invalid dimensions");
}
