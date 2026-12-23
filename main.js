document.documentElement.classList.add('js');
const $=id=>document.getElementById(id);
if($('menu')){
  const close=o=>{$('nav').classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)};
  $('menu').onclick=()=>close(!$('nav').classList.contains('open'));
  $('nav').onclick=()=>close(false);
}
if($('show'))$('show').onchange=e=>$('password').type=e.target.checked?'text':'password';
// Demo login only: no password is checked. Do not send the fields in the URL.
if($('login'))$('login').onsubmit=e=>{e.preventDefault();location.href='website.html'};
if($('track')){
  const t=$('track'),n=t.children.length;let i=0,timer;
  const go=x=>{i=(x+n)%n;t.style.transform=`translateX(-${i*100}%)`};
  const play=on=>{clearInterval(timer);timer=on?setInterval(()=>go(i+1),5000):0;$('pause').textContent=on?'Pause':'Play'};
  $('prev').onclick=()=>go(i-1);$('next').onclick=()=>go(i+1);
  $('pause').onclick=()=>play(!timer);
  let x;t.ontouchstart=e=>x=e.touches[0].clientX;
  t.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)go(i+(d<0?1:-1))};
  play(!matchMedia('(prefers-reduced-motion: reduce)').matches);
}
document.querySelectorAll('.soon').forEach(b=>b.onclick=()=>$('status').textContent=b.querySelector('h3').textContent+' is coming soon.');