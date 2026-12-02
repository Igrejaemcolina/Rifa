'use strict';
// Configuração única: horário ISO com deslocamento de Brasília.
const CONFIG = { drawAt:'2026-12-20T11:00:00-03:00', extraction:'06127-1', result:{firstPrize:null,winner:null,publishedAt:null} };
const draw=new Date(CONFIG.drawAt), zone='America/Sao_Paulo';
const format=options=>new Intl.DateTimeFormat('pt-BR',{timeZone:zone,...options}).format(draw);
const fill=(selector,value)=>document.querySelectorAll(selector).forEach(el=>{el.textContent=value;});
fill('[data-date]',format({day:'numeric',month:'long',year:'numeric'}));
fill('[data-short-date]',format({day:'2-digit',month:'2-digit',year:'numeric'}).replace(/\//g,'.'));
fill('[data-month]',format({month:'short',year:'numeric'}).toUpperCase().replace('. DE ',' / '));
fill('[data-extraction]',CONFIG.extraction);
const time=format({hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).split(':');fill('[data-time]',`${Number(time[0])}h${time[1]==='00'?'':time[1]}`);
const clock=document.getElementById('clock'),waiting=document.getElementById('waiting');
function tick(){const n=Math.max(0,Math.ceil((draw-Date.now())/1000));if(!n){clock.hidden=true;waiting.hidden=false;clearInterval(interval);return;}const v=[Math.floor(n/86400),Math.floor(n/3600)%24,Math.floor(n/60)%60,n%60];['days','hours','minutes','seconds'].forEach((id,i)=>fill('#'+id,String(v[i]).padStart(2,'0')));}
const interval=setInterval(tick,250);tick();
// Resultado manual: não calcula ganhadores nem inventa critérios.
const r=CONFIG.result;if(typeof r.firstPrize==='string'&&/^\d{5}$/.test(r.firstPrize)&&typeof r.winner==='string'&&/^\d{4}$/.test(r.winner)&&Number(r.winner)>=1&&Number(r.winner)<=1000&&typeof r.publishedAt==='string'&&r.publishedAt.trim()&&Date.now()>=draw.getTime()){fill('#first-prize',r.firstPrize);fill('#winner',r.winner);fill('#published',r.publishedAt);document.getElementById('result-pending').hidden=true;document.getElementById('result-data').hidden=false;waiting.textContent='Resultado oficial divulgado';}
const menu=document.querySelector('.menu'),nav=document.getElementById('nav'),mobile=matchMedia('(max-width:767px)');
function setMenu(open){nav.hidden=mobile.matches&&!open;menu.setAttribute('aria-expanded',String(open));menu.querySelector('span').textContent=open?'−':'+';}
function syncMenu(){menu.hidden=!mobile.matches;setMenu(false);}menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));nav.addEventListener('click',e=>{if(e.target.closest('a')&&mobile.matches)setMenu(false);});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobile.matches&&!nav.hidden){setMenu(false);menu.focus();}});if(mobile.addEventListener)mobile.addEventListener('change',syncMenu);else mobile.addListener(syncMenu);syncMenu();
const logo=document.querySelector('.credit img');function fallback(){logo.hidden=true;document.querySelector('.logo-fallback').hidden=false;}logo.addEventListener('error',fallback);if(logo.complete&&!logo.naturalWidth)fallback();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target);}}),{threshold:.1});document.querySelectorAll('.split,.articles article').forEach(el=>observer.observe(el));}
