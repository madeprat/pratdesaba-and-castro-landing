/* Configure only verified contact data. A blank formEndpoint keeps the honest email-draft mode. */
const config = {
  formEndpoint: "", // e.g. https://formspree.io/f/VERIFIED_ID
  email: "juanpratcastro@gmail.com",
  whatsapp: "" // international digits only; leave blank until authorised
};
const form=document.querySelector("#proposal-form");
if(form){
 const en=document.documentElement.lang==="en",t=(a,b)=>en?b:a;
 const status=document.querySelector("#form-status"),draft=document.querySelector("#form-draft"),copy=document.querySelector("#copy-proposal"),mail=document.querySelector("#open-draft"),send=document.querySelector("#send-proposal"),note=document.querySelector("#form-mode"),emailLinks=document.querySelectorAll("[data-contact-email]");
 send.disabled=false;
 const isEndpoint=typeof config.formEndpoint==="string"&&/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(config.formEndpoint);
 emailLinks.forEach(a=>{a.href="mailto:"+config.email;a.textContent=config.email});
 if(isEndpoint){form.action=config.formEndpoint;send.textContent=t("Enviar solicitud","Send enquiry");note.textContent=t("El formulario enviará tu solicitud al servicio de gestión de contacto configurado. Solo utilizaremos los datos para responder.","The form sends your enquiry through the configured contact service. Your information will only be used to respond.");}
 const wa=document.querySelector("[data-whatsapp]");if(wa&&/^\d{8,15}$/.test(config.whatsapp)){wa.href="https://wa.me/"+config.whatsapp;wa.hidden=false;}
 function makeDraft(){const d=new FormData(form);return [[t("Nombre","Name"),d.get("name")],[t("Correo","Email"),d.get("email")],[t("Organización","Organisation"),d.get("organization")],[t("Edificio","Building"),d.get("building")],[t("Objetivo","Goal"),d.get("goal")]].map(([k,v])=>k+": "+(v||"—")).join("\n\n")}
 function showDraft(){const body=makeDraft();draft.textContent=body;draft.hidden=false;copy.hidden=false;mail.hidden=false;mail.href="mailto:"+config.email+"?subject="+encodeURIComponent(t("Solicitud de propuesta EPI","EPI project enquiry"))+"&body="+encodeURIComponent(body);return body;}
 form.addEventListener("input",()=>{draft.hidden=true;copy.hidden=true;mail.hidden=true;status.textContent="";});
 form.addEventListener("submit",async e=>{e.preventDefault();if(!form.reportValidity())return;if(!isEndpoint){showDraft();status.textContent=t("Borrador preparado. No se ha enviado ninguna solicitud. Puedes copiarlo o abrir tu correo.","Draft ready. No enquiry has been sent. Copy it or open your email.");return;}
  if(form.elements._gotcha.value)return;
  send.disabled=true;status.textContent=t("Enviando…","Sending…");
  try{const response=await fetch(config.formEndpoint,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});if(!response.ok)throw Error("HTTP "+response.status);form.reset();draft.hidden=true;copy.hidden=true;mail.hidden=true;status.textContent=t("Solicitud enviada. Gracias por contactar.","Enquiry sent. Thank you for getting in touch.");}
  catch{showDraft();status.textContent=t("No se ha podido confirmar el envío. Conserva el borrador o envíalo por correo.","Submission could not be confirmed. Keep the draft or send it by email.");}finally{send.disabled=false;}
 });
 copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(draft.textContent);status.textContent=t("Borrador copiado. Todavía no se ha enviado.","Draft copied. It has not been sent.");}catch{status.textContent=t("Selecciona y copia manualmente el texto del borrador.","Select and copy the draft text manually.");}});
 document.querySelectorAll("[data-interest]").forEach(a=>a.addEventListener("click",()=>{const goal=form.elements.goal;if(!goal.value.trim())goal.value=a.dataset.interest+" — ";}));
}