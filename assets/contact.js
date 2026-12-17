// Albanian - Advanced Consent Mode V2
(function(){
  'use strict';
  if(window.__albanianContactSetup)return;
  window.__albanianContactSetup=true;

  const container='GTM-NL6NQTXJ';
  const adsId='AW-18601550927';
  const phoneConversion=adsId+'/LLX9CM_0tsQdEM_I9KVF';
  const key='albanian_ad_measurement_v1';
  const dl=window.dataLayer=window.dataLayer||[];

  let choice=null,gtmLoaded=false;
  try{choice=localStorage.getItem(key);}catch(e){}
  if(choice!=='yes'&&choice!=='no')choice=null;

  function gtag(){dl.push(arguments);}
  window.gtag=gtag;

  function trackPhone(e,a){
    const href=a.getAttribute('href');
    // Preserve native dialing on iOS and embedded browsers that may require a synchronous gesture.
    const nativeOnly=/iPhone|iPad|iPod|Macintosh|; wv\)|FBAN|FBAV|Instagram/i.test(navigator.userAgent);
    if(nativeOnly || !e.cancelable || a.target || !/^tel:\+?[0-9 ()-]+$/i.test(href)){
      gtag('event','conversion',{send_to:phoneConversion});
      return;
    }

    // Let the Google tag finish first, but never rely on it to open the dialer.
    let opened=false;
    function dial(){
      if(opened)return;
      opened=true;
      clearTimeout(timer);
      window.location.href=href;
    }
    const timer=setTimeout(dial,300);
    e.preventDefault();
    try{
      gtag('event','conversion',{
        send_to:phoneConversion,
        event_callback:dial,
        event_timeout:250
      });
    }catch(err){dial();}
  }

  document.addEventListener('click',function(e){
    if(e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.button>0)return;
    const a=e.target.closest('a[href^="tel:" i],a[data-contact="whatsapp"]');
    if(!a)return;
    if(a.getAttribute('href').toLowerCase().startsWith('tel:')){
      trackPhone(e,a);
    }else{
      gtag('event','conversion',{
        send_to:'AW-18601550927/_ZpQCNTkr8IdEM_I9KVF'
      });
      if(choice==='yes'){
        dl.push({
          event:'whatsapp_click',
          placement:a.dataset.placement||'unknown',
          page_path:location.pathname
        });
      }
    }
  },true);

  gtag('consent','default',{
    ad_storage:'denied',
    ad_user_data:'denied',
    ad_personalization:'denied',
    analytics_storage:'denied'
  });

  gtag('set','ads_data_redaction',true);

  function updateConsent(){
    gtag('consent','update',{
      ad_storage:choice==='yes'?'granted':'denied',
      ad_user_data:choice==='yes'?'granted':'denied',
      ad_personalization:'denied',
      analytics_storage:'denied'
    });
  }

  if(choice!==null)updateConsent();

  gtag('js',new Date());
  gtag('config',adsId,{
    allow_ad_personalization_signals:false
  });

  const adsTag=document.createElement('script');
  adsTag.async=true;
  adsTag.src='https://www.googletagmanager.com/gtag/js?id='+adsId;
  document.head.appendChild(adsTag);

  function loadGTM(){
    if(gtmLoaded||choice!=='yes')return;
    gtmLoaded=true;
    dl.push({'gtm.start':Date.now(),event:'gtm.js'});
    const tag=document.createElement('script');
    tag.async=true;
    tag.src='https://www.googletagmanager.com/gtm.js?id='+container;
    document.head.appendChild(tag);
  }

  const notice=document.createElement('section');
  notice.className='measurement-notice';
  notice.setAttribute('aria-label','Reklam ölçümü tercihleri');
  notice.innerHTML='<p>Reklam ölçümü için çerez izni. İzin olmadan çerezsiz ölçüm sinyalleri gönderilebilir. <a href="gizlilik.html">Gizlilik bilgileri</a></p><div><button type="button" data-choice="yes">Kabul et</button><button type="button" data-choice="no">Reddet</button></div>';
  notice.hidden=choice!==null;
  document.body.appendChild(notice);

  function save(value){
    const wasLoaded=gtmLoaded;
    choice=value;
    try{localStorage.setItem(key,value);}catch(e){}
    updateConsent();
    notice.hidden=true;
    if(value==='yes')loadGTM();
    else if(wasLoaded)location.reload();
  }

  notice.addEventListener('click',function(e){
    const btn=e.target.closest('button[data-choice]');
    if(btn)save(btn.dataset.choice);
  });

  const settings=document.createElement('button');
  settings.type='button';
  settings.className='measurement-settings';
  settings.textContent='Çerez ve ölçüm tercihleri';
  settings.addEventListener('click',function(){
    notice.hidden=!notice.hidden;
  });

  const footer=document.querySelector('footer');
  if(footer)footer.appendChild(settings);

  loadGTM();
})();
