/* One file for every page: where the store buttons go and which film somebody came from.
   Fill in the blanks once (README, "The five blanks"). Empty is fine: the buttons work anyway. */
var PT='',       // Apple: the number after pt= in your first campaign link
    PAGE_A='',   // Apple: the code after ppid= in the link of the page "One stone"
    PAGE_B='',   // Apple: the code after ppid= in the link of the page "Two stones"
    LISTING='quitters-day',  // Google: the page "Back to zero", live since 2 January 2027
    COUNT='';    // Extra: the address of films.php, once it stands on your hosting. Empty = nothing is counted here
/* Nothing below needs a change. No cookies, nothing is stored on the phone. */
(function(){
 var q=new URLSearchParams(location.search),f=(q.get('f')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24),d=new Date,n=d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate();
 // somebody who typed the address has no code, so the days of the films stand in for it
 var typed=n<20270104?'typed':n<20270108?'typed-0104':n<20270112?'typed-0108':n<20270119?'typed-0112':'typed-'+String(d.getFullYear()).slice(2)+'m'+String(d.getMonth()+1).padStart(2,'0');
 var timer=/timer/.test(location.pathname),code=f||(timer?'timer':typed),page=PAGE_A&&PAGE_B?(Math.random()<.5?PAGE_A:PAGE_B):PAGE_A||PAGE_B;
 var ios=function(u){u.search='';if(page)u.searchParams.set('ppid',page);if(PT){u.searchParams.set('pt',PT);u.searchParams.set('ct',code);u.searchParams.set('mt','8')}return u};
 var play=function(u){u.search='?id=pl.upstone.app'+(LISTING?'&listing='+LISTING:'')+'&referrer='+encodeURIComponent('utm_source=upstone.pro&utm_medium=web&utm_campaign='+code);return u};
 var count=window.upCount=function(w){if(!COUNT)return;try{navigator.sendBeacon(COUNT,w+' '+code)}catch(e){}};
 document.querySelectorAll('a[href]').forEach(function(a){var u;try{u=new URL(a.href)}catch(e){return}
  if(u.hostname==='apps.apple.com'){a.href=ios(u).href;a.addEventListener('click',function(){count((timer?'timer-':'')+'apple')})}
  else if(u.hostname==='play.google.com'){a.href=play(u).href;a.addEventListener('click',function(){count((timer?'timer-':'')+'google')})}
  else if(f&&u.origin===location.origin&&!a.getAttribute('href').startsWith('#')){u.searchParams.set('f',f);a.href=u.pathname+u.search+u.hash}});
 window.upCode=code;
})();
