/* Bella Beauty Club · Medição anônima sem cookies (Google Consent Mode v2 + GA4 + Clarity) */
(function(){
  var GA='G-TB017R26W1', CL='x4ogq9s2d5';
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=window.gtag||gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
  var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+GA; document.head.appendChild(s);
  gtag('js',new Date()); gtag('config',GA);
  (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CL);
  window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me"],a[href*="api.whatsapp.com"]'); if(!a)return;
    var h=(a.getAttribute('href')||'')+' '+location.pathname+' '+location.search;
    var u=/moema/i.test(decodeURIComponent(h))?'Moema':'Tatuapé';
    gtag('event','whatsapp_click',{page_path:location.pathname,page_title:document.title,unidade:u,link_url:a.href,transport_type:'beacon'});
    try{window.clarity('event','whatsapp_click');}catch(_){}
  },true);
})();
