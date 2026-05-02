// ── Stars ──
const starsEl = document.getElementById('stars');
for (let i = 0; i < 90; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${2+Math.random()*4}s;--del:${Math.random()*5}s;width:${1+Math.random()*3}px;height:${1+Math.random()*3}px;opacity:${.2+Math.random()*.5}`;
  starsEl.appendChild(s);
}

// ── Confetti ──
const colors = ['#ff6eb4','#a855f7','#ffd700','#ff8c00','#60b4ff','#4ade80','#2dd4bf','#ff4e6a','#fff'];
const confettiWrap = document.getElementById('confetti');
for (let i = 0; i < 55; i++) {
  const c = document.createElement('div');
  c.className = 'confetti-piece';
  c.style.cssText = `left:${Math.random()*100}%;background:${colors[Math.floor(Math.random()*colors.length)]};--cd:${3+Math.random()*5}s;--cdel:${Math.random()*6}s;--cx:${-60+Math.random()*120}px;transform:rotate(${Math.random()*360}deg)`;
  confettiWrap.appendChild(c);
}

// ── Balloons ──
const bColors = ['#ff6eb4','#a855f7','#ffd700','#60b4ff','#4ade80','#ff8c00','#2dd4bf','#ff4e6a'];
const balloonsWrap = document.getElementById('balloons');
for (let i = 0; i < 14; i++) {
  const b = document.createElement('div');
  b.className = 'balloon';
  const size = 40 + Math.random() * 35;
  b.style.cssText = `left:${Math.random()*100}%;--bd:${6+Math.random()*8}s;--bdel:${Math.random()*10}s;--bx:${-50+Math.random()*100}px;--bw:${size}px`;
  b.innerHTML = `<div class="balloon-body" style="background:${bColors[i%bColors.length]}"></div><div class="balloon-string"></div>`;
  balloonsWrap.appendChild(b);
}

// ── Emoji burst on gift click ──
function burst(e, emoji) {
  const emojis = [emoji,'✨','🌟','💫','🎉'];
  for (let i = 0; i < 8; i++) {
    const el = document.createElement('div');
    el.className = 'emoji-burst';
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    const angle = Math.random() * Math.PI * 2;
    const dist  = 60 + Math.random() * 100;
    el.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--ex:${Math.cos(angle)*dist}px;--ey:${Math.sin(angle)*dist}px;animation-delay:${Math.random()*.2}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1200);
  }
  fireworks(e.clientX, e.clientY, 14);
}

// ── Fireworks ──
function fireworks(cx, cy, count) {
  for (let i = 0; i < count; i++) {
    const f = document.createElement('div');
    f.className = 'firework';
    const angle = (Math.PI * 2 / count) * i + Math.random() * .5;
    const dist  = 60 + Math.random() * 120;
    f.style.cssText = `left:${cx}px;top:${cy}px;background:${colors[Math.floor(Math.random()*colors.length)]};--fx:${Math.cos(angle)*dist}px;--fy:${Math.sin(angle)*dist}px;--fd:${.5+Math.random()*.7}s`;
    document.body.appendChild(f);
    setTimeout(() => f.remove(), 1200);
  }
}

// ── Super party button ──
function superParty() {
  // Massive firework burst
  for (let t = 0; t < 6; t++) {
    setTimeout(() => {
      const x = 80 + Math.random() * (window.innerWidth - 160);
      const y = 60 + Math.random() * (window.innerHeight * .6);
      fireworks(x, y, 22);
      // big emoji burst
      for (let i = 0; i < 5; i++) {
        const el = document.createElement('div');
        el.className = 'emoji-burst';
        el.textContent = ['🎉','🎊','🎈','⭐','✨','🎂','💫','🥳'][Math.floor(Math.random()*8)];
        const angle = Math.random() * Math.PI * 2;
        const dist  = 80 + Math.random() * 130;
        el.style.cssText = `left:${x}px;top:${y}px;font-size:2.5rem;--ex:${Math.cos(angle)*dist}px;--ey:${Math.sin(angle)*dist}px`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1400);
      }
    }, t * 300);
  }
}