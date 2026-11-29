/* RAIC BUILDERS — landing.js
   Funcionalidades gerais: links de WhatsApp, eventos de clique (dataLayer/GTM),
   pré-seleção de perfil, validação e envio do formulário (fluxo atual: WhatsApp).
   Bilíngue: PT (padrão) e EN (<html lang="en">, página en/index.html). Em PT o comportamento é idêntico ao original.
   Extraído de raic-landing-v13-original.html; única alteração de lógica: correção do envio duplo ao WhatsApp (ver comentário no submit). */
(function(){
  var EN=(document.documentElement.lang||"").toLowerCase().indexOf("en")===0;
  var PHONE="5513991798141";
  var dl=window.dataLayer=window.dataLayer||[];
  function wa(msg){return "https://api.whatsapp.com/send?phone="+PHONE+"&text="+encodeURIComponent(msg);}
  var base=EN?"Hello! I saw the RAIC Robô Construtor (Construction Robot) website and I would like to schedule a presentation.":"Olá! Vi o site da Robô Construtor (RAIC) e quero agendar uma apresentação.";
  ["wa-hero","wa-direct","wa-float","wa-mbar"].forEach(function(id){var e=document.getElementById(id);if(e)e.href=wa(base);});

  // Origem da campanha (UTM) segue junto no evento do formulário
  var q=new URLSearchParams(location.search),utm={};
  ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(function(k){if(q.get(k))utm[k]=q.get(k);});

  // Seletor de idioma: lembra a escolha manual (usada pelo redirecionamento do index.html)
  document.querySelectorAll("[data-lang]").forEach(function(a){
    a.addEventListener("click",function(){try{localStorage.setItem("raic_lang",a.getAttribute("data-lang"));}catch(e){}});
  });

  // Eventos de clique para o GTM
  document.addEventListener("click",function(ev){
    var a=ev.target.closest&&ev.target.closest("[data-ev]");
    if(a)dl.push({event:"cta_click",cta:a.getAttribute("data-ev")});
  });

  // Botões por perfil pré-selecionam o campo
  document.querySelectorAll("[data-perfil]").forEach(function(a){
    a.addEventListener("click",function(){var s=document.getElementById("perfil");if(s)s.value=a.getAttribute("data-perfil");});
  });

  var form=document.getElementById("lead");
  form.querySelectorAll("[required]").forEach(function(el){
    el.addEventListener("input",function(){if(el.value.trim())el.removeAttribute("aria-invalid");});
  });
  form.addEventListener("submit",function(ev){
    ev.preventDefault();
    var first=null;
    form.querySelectorAll("[required]").forEach(function(el){
      var bad=!el.value.trim();
      if(el.id==="tel"&&el.value.replace(/\D/g,"").length<10)bad=true;
      if(bad){el.setAttribute("aria-invalid","true");if(!first)first=el;}else el.removeAttribute("aria-invalid");
    });
    if(first){first.focus();return;}
    var v=function(id){return document.getElementById(id).value||(EN?"not provided":"não informado");};
    var msg=EN?
      "Hello! I would like to schedule a presentation of the RAIC robot.\n"+
      "Name: "+v("nome")+"\nProfile: "+v("perfil")+"\nWhatsApp/Phone: "+v("tel")+
      "\nCompany/agency: "+v("empresa")+"\nProject city: "+v("cidade")+
      "\nUnits/year: "+v("unidades")+"\nStart: "+v("prazo"):
      "Olá! Quero agendar uma apresentação do robô RAIC.\n"+
      "Nome: "+v("nome")+"\nPerfil: "+v("perfil")+"\nWhatsApp: "+v("tel")+
      "\nEmpresa/órgão: "+v("empresa")+"\nCidade da obra: "+v("cidade")+
      "\nUnidades/ano: "+v("unidades")+"\nInício: "+v("prazo");
    document.getElementById("ok").classList.add("show");
    var p={event:"generate_lead",perfil:document.getElementById("perfil").value};
    for(var k in utm)p[k]=utm[k];
    if(EN)p.lang="en";
    dl.push(p);
    // Correção: "noopener" em window.open sempre retorna null e disparava também o location.href (envio duplo).
    // Sem "noopener" o retorno indica bloqueio de popup; w.opener=null mantém a mesma proteção.
    var w=window.open(wa(msg),"_blank");
    if(w){try{w.opener=null;}catch(e){}}
    else location.href=wa(msg);
  });
})();
