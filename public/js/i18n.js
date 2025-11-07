(function(){
  const defaultLang = localStorage.getItem('site_lang') || 'ru';
  let translations = {};
  async function load(lang){
    try{
      const res = await fetch('/i18n/' + lang + '.json');
      translations = await res.json();
      document.documentElement.setAttribute('data-lang', lang);
      localStorage.setItem('site_lang', lang);
      apply();
    }catch(e){ console.error(e); }
  }
  function lookup(key){
    return key.split('.').reduce((o,k)=>o && o[k], translations) || null;
  }
  function apply(){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      const text = lookup(key);
      if(text) el.textContent = text;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
      const key = el.getAttribute('data-i18n-placeholder');
      const text = lookup(key);
      if(text) el.placeholder = text;
    });
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    document.querySelectorAll('[data-lang-button]').forEach(btn=>{
      btn.addEventListener('click', ()=> load(btn.getAttribute('data-lang-button')));
    });
    load(defaultLang);
  });
  window.__i18n = { load };
})();