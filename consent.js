/* Bella Beauty Club · Consentimento LGPD + Google Consent Mode v2 + GA4 + Clarity */
(function(){
  var GA='G-TB017R26W1', CL='x4ogq9s2d5', KEY='bb_consent';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=window.gtag||gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
  function get(){try{return localStorage.getItem(KEY);}catch(e){return null;}}
  function set(v){try{localStorage.setItem(KEY,v);}catch(e){}}
  /* Clarity sempre ativo: sem cookies até a visitante aceitar (LGPD) */
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CL);
  window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
  var loaded=false;
  function load(){
    if(loaded)return; loaded=true;
    gtag('consent','update',{analytics_storage:'granted'});
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA; document.head.appendChild(s);
    gtag('js',new Date()); gtag('config',GA);
    window.clarity('consentv2',{ad_Storage:'granted',analytics_Storage:'granted'});
  }
  function banner(){
    if(document.getElementById('bb-cookies'))return;
    var d=document.createElement('div'); d.id='bb-cookies'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Preferências de cookies');
    d.style.cssText='position:fixed;left:10px;right:10px;bottom:10px;z-index:9998;max-width:520px;margin:0 auto;background:#0c0a09;color:#f5efe6;border:1px solid rgba(201,165,90,.45);border-radius:12px;padding:9px 12px;font:12.5px/1.4 Montserrat,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.45);display:flex;align-items:center;gap:10px';
    d.innerHTML='<p style="margin:0;flex:1">Usamos cookies de análise. <a href="/privacidade.html" style="color:#c9a55a;text-decoration:underline">Saiba mais</a></p><button type="button" data-c="denied" style="background:transparent;color:#f5efe6;border:1px solid rgba(245,239,230,.35);border-radius:50px;padding:6px 12px;font:inherit;cursor:pointer">Recusar</button><button type="button" data-c="granted" style="background:#c9a55a;color:#0c0a09;border:0;border-radius:50px;padding:6px 14px;font:inherit;font-weight:600;cursor:pointer">Aceitar</button>';
    d.addEventListener('click',function(e){var v=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!v)return; set(v); d.remove(); if(v==='granted')load();});
    document.body.appendChild(d);
    function pos(){var off=0;document.querySelectorAll('body *').forEach(function(el){if(el===d||d.contains(el))return;var cs=getComputedStyle(el);if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden')return;var r=el.getBoundingClientRect();if(r.height>0&&r.height<160&&r.bottom>=innerHeight-4&&r.top>innerHeight/2)off=Math.max(off,innerHeight-r.top);});d.style.bottom=(off+10)+'px';}
    pos(); setTimeout(pos,600); addEventListener('resize',pos);
  }
  window.bbCookies=function(){try{localStorage.removeItem(KEY);}catch(e){} banner();};
  var c=get();
  if(c==='granted')load();
  else if(c!=='denied'){ if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',banner); else banner(); }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"]'); if(!a)return;
    var h=(a.getAttribute('href')||'')+' '+location.pathname+' '+location.search;
    var u=/moema/i.test(decodeURIComponent(h))?'Moema':'Tatuapé';
    gtag('event','whatsapp_click',{page_path:location.pathname,page_title:document.title,unidade:u,link_url:a.href,transport_type:'beacon'});
  },true);
})();
