// Albanian: consent-controlled GTM and a single contact-event listener.
(function(){
  'use strict';
  if(window.__albanianContactSetup)return;
  window.__albanianContactSetup=true;
  const container='GTM-NL6NQTXJ';
  const adsId='AW-18601550927';
  const phoneConversion=adsId+'/xeBJCKfh5sEdEM_I9KVF';
  const key='albanian_ad_measurement_v1';
  const dl=window.dataLayer=window.dataLayer||[];
  let choice=null,loaded=false;
  try{choice=localStorage.getItem(key);}catch(e){}
  if(choice!=='yes'&&choice!=='no')choice=null;
  function gtag(){dl.push(arguments);}
  window.gtag=gtag;
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
  function load(){
    if(loaded||choice!=='yes')return;
    loaded=true;
    gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied',analytics_storage:'denied'});
    dl.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtm.js?id='+container;
    document.head.appendChild(tag);
    // Explicit Ads destination for the provided conversion snippet.
    gtag('js',new Date());
    gtag('config',adsId,{allow_ad_personalization_signals:false});
    const adsTag=document.createElement('script');
    adsTag.async=true;
    adsTag.src='https://www.googletagmanager.com/gtag/js?id='+adsId;
    document.head.appendChild(adsTag);
  }
  const notice=document.createElement('section');
  notice.className='measurement-notice';
  notice.setAttribute('aria-label','Reklam ölçümü tercihleri');
  notice.innerHTML='<p>Reklamların başarısını ölçmek için Google etiketini kullanmak istiyoruz. İzin vermeseniz de arama ve WhatsApp çalışır. <a href="gizlilik.html">Gizlilik bilgileri</a></p><div><button type="button" data-choice="yes">Kabul et</button><button type="button" data-choice="no">Reddet</button></div>';
  notice.hidden=choice!==null;
  document.body.appendChild(notice);
  function save(value){
    const wasLoaded=loaded;
    choice=value;
    try{localStorage.setItem(key,value);}catch(e){}
    notice.hidden=true;
    if(value==='yes')load();
    else if(wasLoaded){
      gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'});
      location.reload();
    }
  }
  notice.addEventListener('click',function(e){
    const btn=e.target.closest('button[data-choice]');
    if(btn)save(btn.dataset.choice);
  });
  const settings=document.createElement('button');
  settings.type='button';
  settings.className='measurement-settings';
  settings.textContent='Çerez ve ölçüm tercihleri';
  settings.addEventListener('click',function(){notice.hidden=!notice.hidden;});
  const footer=document.querySelector('footer');
  if(footer)footer.appendChild(settings);
  document.addEventListener('click',function(e){
    const a=e.target.closest('a[href^="tel:"],a[data-contact="whatsapp"]');
    if(!a||choice!=='yes')return;
    if(a.getAttribute('href').toLowerCase().startsWith('tel:')){
      // A single Ads conversion command; do not add a parallel GTM click conversion.
      // Native tel navigation stays intact even when tracking is unavailable.
      gtag('event','conversion',{send_to:phoneConversion});
    }else{
      dl.push({event:'whatsapp_click',placement:a.dataset.placement||'unknown',page_path:location.pathname});
    }
  });
  load();
})();