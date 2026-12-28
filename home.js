(function(){
'use strict';
var L = JSON.parse(document.getElementById('txt').textContent);
var IOS = 'https://apps.apple.com/app/id6837367336', AND = 'https://play.google.com/store/apps/details?id=pl.upstone.app';
var ua = navigator.userAgent, phone = /android/i.test(ua) ? AND : /iphone|ipad|ipod/i.test(ua) ? IOS : '';
if (phone) document.querySelectorAll('[data-get]').forEach(function(a){ a.href = phone; });
if (phone === AND) document.querySelectorAll('.stores').forEach(function(s){ var a = s.children; a[0].classList.add('b'); a[1].classList.remove('b'); s.insertBefore(a[1], a[0]); });
var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* the map: the same shapes and the same question as in the app */
(function(){
  var E = window.EU, map = document.getElementById('map'); if (!E || !map) return;
  var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), P = {};
  svg.setAttribute('viewBox', '30 650 1440 1090'); svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', L.map);
  function path(d, cls){ var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('class', cls); svg.appendChild(p); return p; }
  path(E.x, 'ctx');
  Object.keys(E.c).forEach(function(k){ var p = path(E.c[k], 'c'); p.setAttribute('data-k', k); P[k] = p; });
  map.textContent = ''; map.appendChild(svg);
  var SEQ = ['PT', 'IE', 'BG', 'SI', 'MD'], i = 0, good = 0, busy = false;
  var q = document.getElementById('g-q'), n = document.getElementById('g-n'), say = document.getElementById('g-say'), end = document.getElementById('g-end');
  function name(k){ return L.c[k] || k; }
  function ask(){ busy = false; map.classList.add('on'); Object.keys(P).forEach(function(k){ P[k].setAttribute('class', 'c'); }); q.textContent = name(SEQ[i]); n.textContent = (i + 1) + ' / ' + SEQ.length; if (i) { say.textContent = ''; say.className = 'g-say'; } }
  function done(){ document.getElementById('g-score').textContent = good === SEQ.length ? L.all : L.score.replace('{n}', good); end.hidden = false; }
  svg.addEventListener('click', function(e){
    var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k || busy) return;
    busy = true; map.classList.remove('on'); var t = SEQ[i], ok = k === t;
    P[t].setAttribute('class', 'c ok');
    if (ok) { good++; say.textContent = L.good[i % L.good.length]; say.className = 'g-say good'; }
    else { P[k].setAttribute('class', 'c no'); say.textContent = L.wrong.replace('{a}', (L.the.indexOf(k) > -1 ? 'the ' : '') + name(k)).replace('{b}', name(t)); say.className = 'g-say'; }
    setTimeout(function(){ i++; if (i < SEQ.length) ask(); else done(); }, ok ? 900 : 2100);
  });
  document.getElementById('again').addEventListener('click', function(){ i = 0; good = 0; end.hidden = true; say.textContent = L.first; say.className = 'g-say'; ask(); });
  ask();
})();

/* clips play only while they are on screen */
var vids = document.querySelectorAll('video');
if (calm) vids.forEach(function(v){ v.controls = true; });
else if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { var p = e.target.play(); if (p) p.catch(function(){}); } else e.target.pause(); }); }, { threshold: .35 }); vids.forEach(function(v){ io.observe(v); }); }

/* the stone goes up the hill as you read */
var hill = document.getElementById('hill'), roll = document.getElementById('roll'), tick = false;
function place(){
  tick = false; var max = document.documentElement.scrollHeight - innerHeight, y = scrollY, p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
  hill.classList.toggle('up', y > innerHeight * .5);
  var w = hill.clientWidth, track = w - 46 - (w < 600 ? 170 : 210), x = 6 + p * track, line = 14 + (x + 23) / w * 58;
  roll.style.transform = 'translate(' + x + 'px,' + (-line + 3) + 'px) rotate(' + (calm ? 0 : p * 1080) + 'deg)';
}
function ask2(){ if (!tick) { tick = true; requestAnimationFrame(place); } }
addEventListener('scroll', ask2, { passive: true }); addEventListener('resize', ask2); place();
})();
