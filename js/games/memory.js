{
  const ITEMS = [
    ['きのこ', '<path d="M8 34C8 18 20 8 32 8s24 10 24 26z" fill="#e8402a"/><circle cx="22" cy="22" r="4" fill="#fff"/><circle cx="38" cy="16" r="3" fill="#fff"/><circle cx="45" cy="27" r="3.5" fill="#fff"/><path d="M24 34h16l2 20a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4z" fill="#f2dcb3"/>'],
    ['どんぐり', '<ellipse cx="32" cy="40" rx="14" ry="17" fill="#c98a3f"/><path d="M14 31c0-10 8-16 18-16s18 6 18 16z" fill="#6b4423"/><rect x="30" y="7" width="4" height="10" rx="2" fill="#6b4423"/>'],
    ['はっぱ', '<path d="M10 54C10 26 28 10 54 10c0 26-16 44-44 44z" fill="#3fae49"/><path d="M13 51L44 20" stroke="#1f6e2a" stroke-width="3" stroke-linecap="round"/>'],
    ['おひさま', '<g stroke="#f5a300" stroke-width="4" stroke-linecap="round"><path d="M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M12 52l6-6M46 18l6-6"/></g><circle cx="32" cy="32" r="13" fill="#ffc21a"/>'],
    ['つき', '<path d="M38 6a26 26 0 1 0 20 40A21 21 0 0 1 38 6z" fill="#7b6cf6"/>'],
    ['ほし', '<path d="M32 6l7.6 16 17.4 2.2-12.8 12 3.3 17.3L32 45l-15.5 8.5 3.3-17.3-12.8-12L24.4 22z" fill="#ff8a00"/>'],
    ['はな', '<g fill="#ff6fa8"><circle cx="32" cy="17" r="10"/><circle cx="47" cy="29" r="10"/><circle cx="41" cy="46" r="10"/><circle cx="23" cy="46" r="10"/><circle cx="17" cy="29" r="10"/></g><circle cx="32" cy="33" r="7" fill="#ffd23f"/>'],
    ['しずく', '<path d="M32 6C24 20 14 30 14 40a18 18 0 0 0 36 0C50 30 40 20 32 6z" fill="#2f8be6"/><ellipse cx="25" cy="41" rx="4" ry="7" fill="#fff" opacity=".5"/>'],
    ['かたつむり', '<path d="M8 52h42a8 8 0 0 0 8-8v-6" fill="none" stroke="#9c7a56" stroke-width="7" stroke-linecap="round"/><path d="M55 36l-4-11M59 36l3-11" stroke="#9c7a56" stroke-width="3" stroke-linecap="round"/><circle cx="29" cy="33" r="17" fill="#f0b23e"/><path d="M29 33a3 3 0 1 1 5 2a8 8 0 1 1-12-6a12 12 0 1 1-3 14" fill="none" stroke="#8a5a16" stroke-width="3" stroke-linecap="round"/>'],
    ['くも', '<path d="M17 50a11 11 0 0 1-1-22a15 15 0 0 1 29-5a13 13 0 0 1 5 27z" fill="#9fb8d6"/>'],
    ['ちょうちょ', '<g fill="#14b8a6"><ellipse cx="19" cy="22" rx="13" ry="14"/><ellipse cx="45" cy="22" rx="13" ry="14"/><ellipse cx="21" cy="45" rx="10" ry="11"/><ellipse cx="43" cy="45" rx="10" ry="11"/></g><rect x="29" y="14" width="6" height="40" rx="3" fill="#8a5a16"/>'],
    ['さくらんぼ', '<path d="M21 42C23 28 30 15 44 7M43 42C40 30 40 18 44 7" fill="none" stroke="#3fae49" stroke-width="3.5" stroke-linecap="round"/><circle cx="21" cy="46" r="11" fill="#c2185b"/><circle cx="43" cy="46" r="11" fill="#c2185b"/>']
  ];
  const svg = d => `<svg viewBox="0 0 64 64" aria-hidden="true">${d}</svg>`;
  // 枚数ごとの並べ方（4列。ベストの保存キーは s・m を引き継ぐ）
  const SIZES = { s: { pairs: 6, rows: 3 }, m: { pairs: 8, rows: 4 }, l: { pairs: 10, rows: 5 }, xl: { pairs: 12, rows: 6 } };
  const COLS = 4;
  const SIZE_KEY = 'minigames.memory.size';
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = t => { const s = Math.floor(t / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const fresh = size => ({ size, deck: shuffle([...Array(SIZES[size].pairs).keys()].flatMap(i => [i, i])), open: [], got: [], moves: 0, elapsed: 0, done: false, newBest: false });

  registerGame({
    id: 'memory',
    title: 'もりの神経衰弱',
    desc: 'カードをめくって、同じ絵のペアをさがそう。少ない手数でクリアできるかな。',
    tags: ['ひとり', '記憶力', '2分'],
    color: '#9fe0c8',
    fit: true,
    art: `<svg viewBox="0 0 140 110" aria-hidden="true">
      <g transform="rotate(-12 40 56)"><rect x="16" y="22" width="46" height="62" rx="8" fill="#ff5a36" stroke="#1d1a2f" stroke-width="4"/><g fill="#fff"><circle cx="30" cy="38" r="5"/><circle cx="48" cy="58" r="6"/><circle cx="31" cy="72" r="4"/></g></g>
      <g transform="rotate(12 100 56)"><rect x="78" y="22" width="46" height="62" rx="8" fill="#ff5a36" stroke="#1d1a2f" stroke-width="4"/><g fill="#fff"><circle cx="92" cy="40" r="4"/><circle cx="108" cy="54" r="6"/><circle cx="94" cy="70" r="5"/></g></g>
      <rect x="47" y="16" width="46" height="62" rx="8" fill="#fffdf6" stroke="#1d1a2f" stroke-width="4"/>
      <g transform="translate(51 24) scale(.6)">${ITEMS[0][1]}</g></svg>`,

    mount(el, saved) {
      let s = saved?.deck && SIZES[saved.size] ? saved : fresh(SIZES[load(SIZE_KEY)] ? load(SIZE_KEY) : 's');
      let lock = false, t0 = 0, tick = 0, wait = 0;
      const now = () => s.elapsed + (t0 ? Date.now() - t0 : 0);
      const start = () => { if (!t0 && !s.done) { t0 = Date.now(); tick = setInterval(stats, 500); } };
      const stop = () => { s.elapsed = now(); t0 = 0; clearInterval(tick); };
      const bestKey = () => `minigames.memory.best.${s.size}`;
      const q = c => el.querySelector(c);

      const stats = () => {
        q('.mv').textContent = s.moves;
        q('.tm').textContent = fmt(now());
        const b = load(bestKey());
        q('.bs').textContent = b ? `${b.moves}手` : '−';
      };

      const update = () => {
        el.querySelectorAll('.mc').forEach((c, i) => {
          const up = s.open.includes(i), got = s.got.includes(i);
          c.classList.toggle('up', up);
          c.classList.toggle('got', got);
          c.setAttribute('aria-label', up || got ? ITEMS[s.deck[i]][0] : `カード${i + 1} うら`);
        });
        const left = SIZES[s.size].pairs - s.got.length / 2;
        q('.status').textContent = s.done
          ? `クリア！${s.newBest ? ' ベスト更新！' : ''}`
          : s.moves === 0 && !s.open.length ? '2まいめくってね' : `のこり ${left} ペア`;
        stats();
      };

      const build = () => {
        const z = SIZES[s.size];
        el.innerHTML = `
          <div class="bar">
            <span class="lbl" id="mz">まい数</span>
            <div class="seg num" role="group" aria-labelledby="mz">${Object.entries(SIZES).map(([k, v]) => `<button data-size="${k}" aria-pressed="${k === s.size}">${v.pairs * 2}</button>`).join('')}</div>
            <button class="sm" data-act="new">やりなおす</button>
          </div>
          <div class="mline">
            <p class="status" aria-live="polite"></p>
            <p class="mstats">手数 <b class="mv">0</b>・<b class="tm">0:00</b>・ベスト <b class="bs">−</b></p>
          </div>
          <div class="memwrap"><div class="mem" style="--cols:${COLS};--rows:${z.rows}">${s.deck.map((id, i) => `<button class="mc" data-i="${i}"><span class="b"></span><span class="f">${svg(ITEMS[id][1])}<small>${ITEMS[id][0]}</small></span></button>`).join('')}</div></div>`;
        update();
      };

      const finish = () => {
        stop(); s.done = true;
        const b = load(bestKey());
        s.newBest = !b || s.moves < b.moves || (s.moves === b.moves && s.elapsed < b.time);
        if (s.newBest) keep(bestKey(), { moves: s.moves, time: s.elapsed });
      };

      const flip = i => {
        if (lock || s.done || s.open.includes(i) || s.got.includes(i)) return;
        start();
        s.open.push(i);
        if (s.open.length === 2) {
          s.moves++;
          const [a, b] = s.open;
          if (s.deck[a] === s.deck[b]) {
            s.got.push(a, b); s.open = [];
            if (s.got.length === s.deck.length) finish();
          } else {
            lock = true;
            wait = setTimeout(() => { s.open = []; lock = false; update(); }, 850);
          }
        }
        update();
      };

      const restart = size => {
        clearTimeout(wait); clearInterval(tick); t0 = 0; lock = false;
        keep(SIZE_KEY, size);
        s = fresh(size); build();
      };

      el.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.i) flip(+b.dataset.i);
        else if (b.dataset.size) restart(b.dataset.size);
        else if (b.dataset.act === 'new') restart(s.size);
      };

      if (s.open.length === 2) s.open = [];
      build();
      return {
        save: () => ({ ...s, elapsed: now(), open: s.open.length === 2 ? [] : s.open }),
        destroy: () => { clearTimeout(wait); clearInterval(tick); el.onclick = null; }
      };
    }
  });
}
