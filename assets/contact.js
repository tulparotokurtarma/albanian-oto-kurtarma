// Albanian: consent-controlled GTM and a single contact-event listener.
(function(){
  'use strict';
  if(window.__albanianContactSetup)return;
  window.__albanianContactSetup=true;
  const container='GTM-NL6NQTXJ';
  const key='albanian_ad_measurement_v1';
  const dl=window.dataLayer=window.dataLayer||[];
  let choice=null,loaded=false;
  try{choice=localStorage.getItem(key);}catch(e){}
  if(choice!=='yes'&&choice!=='no')choice=null;
  function gtag(){dl.push(arguments);}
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
    const a=e.target.closest('a[data-contact]');
    if(!a||choice!=='yes')return;
    const type=a.dataset.contact;
    if(type!=='phone'&&type!=='whatsapp')return;
    dl.push({event:type==='phone'?'phone_click':'whatsapp_click',placement:a.dataset.placement||'unknown',page_path:location.pathname});
  });
  load();
})();