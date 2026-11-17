// Plain module (not "use client"): the root layout inlines this string into <head>.
/**
 * Self-heal for an unstyled page. If the stylesheet fails to load, the page shows
 * as raw HTML (giant logo, purple links). This happens when a phone resumes an
 * old tab after a new deploy (its CSS file no longer exists) or after a network blip.
 *
 * After the page loads (and when it is restored from the back/forward cache),
 * check for the --css-ok marker set in globals.css. If it's missing, reload once.
 * sessionStorage stops a reload loop: at most one try every 30 s.
 */
export const CSS_GUARD = `(function(){try{
var k='as-css-reload',d=document;
function ok(){return getComputedStyle(d.documentElement).getPropertyValue('--css-ok').trim()==='1'}
function check(){if(ok())return;
var t=+sessionStorage.getItem(k)||0,n=Date.now();if(n-t<30000)return;
sessionStorage.setItem(k,String(n));location.reload()}
addEventListener('load',function(){setTimeout(check,300)});
addEventListener('pageshow',function(e){if(e.persisted)setTimeout(check,300)});
}catch(e){}})()`;
