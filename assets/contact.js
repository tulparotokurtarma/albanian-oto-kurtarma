// One delegated listener; no external tracking tag installed yet.
window.dataLayer=window.dataLayer||[];
document.addEventListener('click',function(e){const a=e.target.closest('a[data-contact]');if(!a)return;window.dataLayer.push({event:a.dataset.contact==='phone'?'phone_click':'whatsapp_click',placement:a.dataset.placement,page_path:location.pathname});});