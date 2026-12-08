/* ---------- Settings you can tweak ---------- */
const MAX_DODGES = 5;          // how many times NO runs away before it gives up and can be clicked
const TYPING_SPEED = 45;       // ms per letter
const NO_LABELS = ['NO 🙈','Are you sure? 🥺','Think again 💭','Pretty please? 🌸','Okay, fine... 🙈'];

const $ = id => document.getElementById(id);

/* ---------- Scene helper ---------- */
function show(id){
  const el = $(id); el.classList.add('show');
  setTimeout(() => el.scrollIntoView({behavior:'smooth'}), 80);
}

/* ---------- Floating hearts ---------- */
const bits = ['❤','💗','💖','🌸','✨','💜'];
function floatHeart(){
  const h = document.createElement('span');
  h.className = 'fh'; h.textContent = bits[Math.random()*bits.length|0];
  h.style.left = Math.random()*100 + 'vw';
  h.style.fontSize = (14 + Math.random()*26) + 'px';
  h.style.animationDuration = (7 + Math.random()*7) + 's';
  h.style.setProperty('--dx', (Math.random()*80 - 40) + 'px');
  $('hearts').appendChild(h);
  h.addEventListener('animationend', () => h.remove());
}
setInterval(floatHeart, 650);

/* ---------- Sparkles on tap/click ---------- */
document.addEventListener('pointerdown', e => {
  for (let i = 0; i < 6; i++){
    const s = document.createElement('span');
    s.className = 'sp'; s.textContent = i % 2 ? '✨' : '💗';
    s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
    s.style.setProperty('--x', (Math.random()*90 - 45) + 'px');
    s.style.setProperty('--y', (Math.random()*90 - 60) + 'px');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 700);
  }
});

/* ---------- Confetti + heart burst ---------- */
const cv = $('fx'), cx = cv.getContext('2d'); let P = [], running = false;
const fit = () => { cv.width = innerWidth; cv.height = innerHeight; }; fit(); addEventListener('resize', fit);
function burst(n = 140){
  const cols = ['#ff8fb1','#c9a7ff','#ffd6e5','#fff1b8','#ffffff','#ff5c8a'];
  for (let i = 0; i < n; i++) P.push({
    x: innerWidth/2, y: innerHeight*.55, vx: (Math.random()-.5)*16, vy: -4 - Math.random()*16,
    s: 8 + Math.random()*14, r: 0, vr: (Math.random()-.5)*.3, c: cols[i % cols.length], h: Math.random() < .5 });
  if (!running){ running = true; loop(); }
}
function loop(){
  cx.clearRect(0, 0, cv.width, cv.height);
  P = P.filter(p => p.y < cv.height + 40);
  P.forEach(p => {
    p.vy += .25; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr;
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
    if (p.h){ cx.font = p.s + 'px serif'; cx.fillText('❤', -p.s/2, p.s/2); }
    else cx.fillRect(-p.s/2, -p.s/4, p.s, p.s/2);
    cx.restore();
  });
  if (P.length) requestAnimationFrame(loop); else { running = false; cx.clearRect(0, 0, cv.width, cv.height); }
}

/* ---------- Music toggle (put a file named music.mp3 next to index.html) ---------- */
const bgm = $('bgm'), mBtn = $('music');
mBtn.classList.add('off');
bgm.addEventListener('error', () => mBtn.classList.add('hidden'));
mBtn.onclick = () => {
  if (bgm.paused){ bgm.volume = .5; bgm.play().then(() => mBtn.classList.remove('off')).catch(() => {}); }
  else { bgm.pause(); mBtn.classList.add('off'); }
};

/* ---------- Opening -> typing ---------- */
$('openBtn').onclick = () => { burst(40); show('s-feel'); setTimeout(typeText, 900); };
function typeText(){
  const el = $('typed'), text = el.dataset.text; let i = 0;
  el.classList.add('typing');
  (function tick(){
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, TYPING_SPEED);
    else { el.classList.remove('typing'); $('moreBtn').classList.remove('hidden'); }
  })();
}
$('moreBtn').onclick = () => show('s-cards');

/* ---------- Cards ---------- */
let opened = 0;
document.querySelectorAll('.card').forEach(c => c.onclick = () => {
  if (c.classList.contains('open')) return;
  c.classList.add('open'); $('cnt').textContent = ++opened;
  if (opened === 4) $('askBtn').classList.remove('hidden');
});
$('askBtn').onclick = () => show('s-ask');

/* ---------- The NO button: playful, never impossible ---------- */
const no = $('noBtn'), yes = $('yesBtn'); let dodges = 0;
function dodge(){
  if (dodges >= MAX_DODGES) return false;
  const r = no.getBoundingClientRect();
  if (!no.classList.contains('moving')){
    no.style.left = r.left + 'px'; no.style.top = r.top + 'px'; no.classList.add('moving');
    no.getBoundingClientRect(); // force reflow so the first jump animates
  }
  const x = Math.random() * (innerWidth - r.width - 24) + 12;
  const y = Math.random() * (innerHeight - r.height - 24) + 12;
  no.style.left = x + 'px'; no.style.top = y + 'px';
  dodges++; no.textContent = NO_LABELS[Math.min(dodges, NO_LABELS.length - 1)];
  yes.style.transform = `scale(${1 + dodges*.08})`;   // YES gets a little bigger each time
  return true;
}
no.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') dodge(); });   // desktop
no.addEventListener('click', () => {
  if (dodge()) return;                                   // mobile tap: runs away (a few times)
  $('noMsg').classList.remove('hidden'); no.classList.add('hidden');
  $('noMsg').scrollIntoView({behavior:'smooth', block:'center'});
});

/* ---------- YES ---------- */
yes.onclick = () => {
  const o = $('yes'); o.classList.add('show'); burst(200);
  const at = (sel, ms) => setTimeout(() => o.querySelector(sel).classList.add('in'), ms);
  at('.l1', 300); at('.l2', 2200); at('.l3', 4200);
  let n = 0; const t = setInterval(() => { burst(70); if (++n > 6) clearInterval(t); }, 900);
  for (let i = 0; i < 25; i++) setTimeout(floatHeart, i * 120);
};
