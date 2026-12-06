/**
 * Two languages on every page: Tamil (default) and English. Both are in the HTML; CSS shows one.
 * The choice is kept in localStorage ('cct-lang') and can be forced with ?lang=en or ?lang=ta.
 */

/** Attribute and text values that CSS cannot switch (placeholder, aria-label, <option>, <title>).
 *  Usage: <input data-t={tx({ placeholder: ['தேடுக', 'Search'] })} placeholder="தேடுக" /> */
export const tx = (map) => JSON.stringify(map);

export const LANG_LABEL = { ta: { ta: 'தமிழ்', en: 'Tamil' }, en: { ta: 'ஆங்கிலம்', en: 'English' } };

/** Runs in <head> before the page paints, so there is no flash of the wrong language. */
export const HEAD_SCRIPT = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='ta')localStorage.setItem('cct-lang',q);if(localStorage.getItem('cct-lang')==='en'){d.setAttribute('data-lang','en');d.lang='en';}}catch(e){}})();`;

/** Switches the attributes/text marked with data-t, and wires the language button(s). */
export const BODY_SCRIPT = `(function(){var d=document.documentElement;
function apply(l){d.setAttribute('data-lang',l);d.lang=l;var i=l==='en'?1:0;
document.querySelectorAll('[data-t]').forEach(function(el){var m=JSON.parse(el.getAttribute('data-t'));for(var k in m){if(k==='text')el.textContent=m[k][i];else el.setAttribute(k,m[k][i]);}});
document.querySelectorAll('.lang-btn').forEach(function(b){b.setAttribute('aria-pressed',String(l==='en'));});
document.dispatchEvent(new CustomEvent('cct:lang',{detail:l}));}
window.cctLang=function(){return d.getAttribute('data-lang')==='en'?'en':'ta';};
if(window.cctLang()==='en')apply('en');
document.querySelectorAll('.lang-btn').forEach(function(b){b.addEventListener('click',function(){var l=window.cctLang()==='en'?'ta':'en';try{localStorage.setItem('cct-lang',l);}catch(e){}apply(l);});});})();`;
