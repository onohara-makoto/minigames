{
  // 絵柄（64×64）。順番は変えない（保存中のゲームが番号で参照する）。足すときは末尾へ。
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
    ['さくらんぼ', '<path d="M21 42C23 28 30 15 44 7M43 42C40 30 40 18 44 7" fill="none" stroke="#3fae49" stroke-width="3.5" stroke-linecap="round"/><circle cx="21" cy="46" r="11" fill="#c2185b"/><circle cx="43" cy="46" r="11" fill="#c2185b"/>'],
    ['まつぼっくり', '<path d="M32 6c-12 8-18 22-16 36 2 10 8 16 16 16s14-6 16-16C50 28 44 14 32 6z" fill="#8d5a2b"/><g fill="none" stroke="#5a3415" stroke-width="2.5" stroke-linecap="round"><path d="M20 26q12 6 24 0M17 38q15 7 30 0M20 50q12 5 24 0M32 8v48"/></g>'],
    ['き', '<rect x="28" y="44" width="8" height="14" rx="2" fill="#7a4a24"/><path d="M32 4L12 30h8L8 46h48L44 30h8z" fill="#1f7a4d"/>'],
    ['にじ', '<g fill="none" stroke-width="6"><path d="M6 50a26 26 0 0 1 52 0" stroke="#ef4444"/><path d="M13 50a19 19 0 0 1 38 0" stroke="#facc15"/><path d="M20 50a12 12 0 0 1 24 0" stroke="#22c55e"/><path d="M27 50a5 5 0 0 1 10 0" stroke="#3b82f6"/></g>'],
    ['ゆき', '<g stroke="#5aa9e6" stroke-width="4" stroke-linecap="round"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26M26 10l6 6 6-6M26 54l6-6 6 6"/></g>'],
    ['かみなり', '<path d="M38 4L12 36h16l-6 24 30-34H34z" fill="#ffb300"/>'],
    ['てんとうむし', '<circle cx="32" cy="16" r="8" fill="#1d1a2f"/><ellipse cx="32" cy="38" rx="20" ry="20" fill="#e53935"/><path d="M32 18v40" stroke="#1d1a2f" stroke-width="3"/><g fill="#1d1a2f"><circle cx="22" cy="32" r="4"/><circle cx="42" cy="32" r="4"/><circle cx="24" cy="46" r="3.5"/><circle cx="40" cy="46" r="3.5"/></g>'],
    ['さかな', '<path d="M6 32c10-14 30-16 42 0-12 16-32 14-42 0z" fill="#3949ab"/><path d="M46 32l12-12v24z" fill="#3949ab"/><circle cx="18" cy="29" r="3" fill="#fff"/>'],
    ['ことり', '<ellipse cx="30" cy="38" rx="20" ry="16" fill="#4fc3f7"/><circle cx="42" cy="24" r="11" fill="#4fc3f7"/><path d="M52 22l8 3-8 4z" fill="#ff9800"/><circle cx="45" cy="21" r="2.5" fill="#1d1a2f"/><path d="M14 38q10 10 22 0" fill="none" stroke="#0288d1" stroke-width="3" stroke-linecap="round"/>'],
    ['みかん', '<circle cx="32" cy="36" r="20" fill="#ff9800"/><path d="M32 16c0-6 4-9 10-9-1 6-4 9-10 9z" fill="#3fae49"/><circle cx="25" cy="31" r="3" fill="#fff" opacity=".45"/>'],
    ['クローバー', '<g fill="#7cb342"><circle cx="24" cy="20" r="10"/><circle cx="40" cy="20" r="10"/><circle cx="24" cy="36" r="10"/><circle cx="40" cy="36" r="10"/></g><path d="M32 30c0 12 4 22 10 28" fill="none" stroke="#558b2f" stroke-width="4" stroke-linecap="round"/>'],
    ['ぶどう', '<path d="M32 12c2-5 6-7 10-6" fill="none" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/><g fill="#8e44ad"><circle cx="22" cy="20" r="7"/><circle cx="36" cy="20" r="7"/><circle cx="29" cy="31" r="7"/><circle cx="43" cy="31" r="7"/><circle cx="15" cy="31" r="7"/><circle cx="22" cy="42" r="7"/><circle cx="36" cy="42" r="7"/><circle cx="29" cy="53" r="7"/></g>'],
    ['やま', '<path d="M2 56L24 18l12 20 8-12 18 30z" fill="#78909c"/><path d="M24 18l-7 12 4 3 3-3 4 3 4-4z" fill="#fff"/>']
  ];
  const N = ITEMS.length; // 24
  // 色ちがい（100枚の上級用）：番号 = 絵 + 24 × 色
  const TINT = ['', 'hue-rotate(140deg)', 'hue-rotate(250deg) saturate(1.3)'];
  const TINT_NAME = ['', '（色ちがい1）', '（色ちがい2）'];
  // 色を変えても見分けにくい絵（くも・にじ・やま）は色ちがいにしない
  const NO_TINT = ['くも', 'にじ', 'やま'];
  const TINTABLE = [1, 2].flatMap(v => ITEMS.map((it, i) => NO_TINT.includes(it[0]) ? -1 : i + N * v)).filter(i => i >= 0);
  const pic = id => ITEMS[id % N];
  const svg = id => `<svg viewBox="0 0 64 64" aria-hidden="true"${id >= N ? ` style="filter:${TINT[Math.floor(id / N)]}"` : ''}>${pic(id)[1]}</svg>`;
  const nameOf = id => pic(id)[0] + TINT_NAME[Math.floor(id / N)];

  // 枚数。ベストの保存キーは s・m・l・xl を引き継ぐ。big はパソコン・タブレットだけ
  const SIZES = {
    s: { pairs: 6 }, m: { pairs: 8 }, l: { pairs: 10 }, xl: { pairs: 12 },
    n32: { pairs: 16 }, n40: { pairs: 20 }, n48: { pairs: 24 },
    n100: { pairs: 50, big: true, label: '100まい（上級）' }
  };
  const bigScreen = () => matchMedia('(min-width: 700px) and (min-height: 600px)').matches;
  const allowed = k => SIZES[k] && (!SIZES[k].big || bigScreen());
  const SIZE_KEY = 'minigames.memory.size';
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const range = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  const fmt = t => { const s = Math.floor(t / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const load = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const fresh = size => {
    const n = SIZES[size].pairs;
    const ids = n <= N ? shuffle(range(0, N)).slice(0, n) : [...range(0, N), ...shuffle([...TINTABLE]).slice(0, n - N)];
    return { size, deck: shuffle(ids.flatMap(i => [i, i])), open: [], got: [], moves: 0, elapsed: 0, done: false, newBest: false };
  };

  registerGame({
    id: 'memory',
    title: 'もりの神経衰弱',
    desc: 'カードをめくって、同じ絵のペアをさがそう。12まいから、パソコンなら100まいまで。',
    tags: ['ひとり', '記憶力', '2分〜'],
    color: '#9fe0c8',
    fit: true,
    art: `<svg viewBox="0 0 140 110" aria-hidden="true">
      <g transform="rotate(-12 40 56)"><rect x="16" y="22" width="46" height="62" rx="8" fill="#ff5a36" stroke="#1d1a2f" stroke-width="4"/><g fill="#fff"><circle cx="30" cy="38" r="5"/><circle cx="48" cy="58" r="6"/><circle cx="31" cy="72" r="4"/></g></g>
      <g transform="rotate(12 100 56)"><rect x="78" y="22" width="46" height="62" rx="8" fill="#ff5a36" stroke="#1d1a2f" stroke-width="4"/><g fill="#fff"><circle cx="92" cy="40" r="4"/><circle cx="108" cy="54" r="6"/><circle cx="94" cy="70" r="5"/></g></g>
      <rect x="47" y="16" width="46" height="62" rx="8" fill="#fffdf6" stroke="#1d1a2f" stroke-width="4"/>
      <g transform="translate(51 24) scale(.6)">${ITEMS[0][1]}</g></svg>`,

    mount(el, saved) {
      const firstSize = allowed(load(SIZE_KEY)) ? load(SIZE_KEY) : 's';
      let s = saved?.deck && SIZES[saved.size] ? saved : fresh(firstSize);
      let lock = false, t0 = 0, tick = 0, wait = 0;
      const now = () => s.elapsed + (t0 ? Date.now() - t0 : 0);
      const start = () => { if (!t0 && !s.done) { t0 = Date.now(); tick = setInterval(stats, 500); } };
      const stop = () => { s.elapsed = now(); t0 = 0; clearInterval(tick); };
      const bestKey = () => `minigames.memory.best.${s.size}`;
      const q = c => el.querySelector(c);

      // 列数は、カードがいちばん大きくなる数を画面の縦横から選ぶ
      const fitGrid = () => {
        const wrap = q('.memwrap'), grid = q('.mem');
        if (!wrap || !grid) return;
        const W = wrap.clientWidth, H = wrap.clientHeight, n = s.deck.length, gap = n > 48 ? 5 : 8;
        let best = { c: 4, w: 0 };
        for (let c = 2; c <= 20; c++) {
          const r = Math.ceil(n / c);
          const w = Math.min((W - (c - 1) * gap) / c, (H - (r - 1) * gap) / r * 3 / 4);
          if (w > best.w) best = { c, w };
        }
        grid.classList.toggle('dense', n > 48);
        Object.assign(grid.style, { gap: `${gap}px`, gridTemplateColumns: `repeat(${best.c},minmax(0,1fr))`, width: `${Math.floor(best.c * best.w + (best.c - 1) * gap)}px` });
      };
      const ro = new ResizeObserver(fitGrid);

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
          c.setAttribute('aria-label', up || got ? nameOf(s.deck[i]) : `カード${i + 1} うら`);
        });
        const left = SIZES[s.size].pairs - s.got.length / 2;
        q('.status').textContent = s.done
          ? `クリア！${s.newBest ? ' ベスト更新！' : ''}`
          : s.moves === 0 && !s.open.length ? '2まいめくってね' : `のこり ${left} ペア`;
        stats();
      };

      const build = () => {
        ro.disconnect();
        const opts = Object.entries(SIZES).filter(([k]) => allowed(k) || k === s.size);
        el.innerHTML = `
          <div class="bar">
            <label class="lbl" for="msize">まい数</label>
            <span class="selw"><select id="msize" class="sel">${opts.map(([k, v]) => `<option value="${k}"${k === s.size ? ' selected' : ''}>${v.label || `${v.pairs * 2}まい`}</option>`).join('')}</select></span>
            <button class="sm" data-act="new">やりなおす</button>
          </div>
          <div class="mline">
            <p class="status" aria-live="polite"></p>
            <p class="mstats">手数 <b class="mv">0</b>・<b class="tm">0:00</b>・ベスト <b class="bs">−</b></p>
          </div>
          <div class="memwrap"><div class="mem">${s.deck.map((id, i) => `<button class="mc" data-i="${i}"><span class="b"></span><span class="f">${svg(id)}<small>${pic(id)[0]}</small></span></button>`).join('')}</div></div>`;
        fitGrid();
        ro.observe(q('.memwrap'));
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
        else if (b.dataset.act === 'new') restart(s.size);
      };
      el.onchange = e => { if (e.target.id === 'msize') restart(e.target.value); };

      if (s.open.length === 2) s.open = [];
      build();
      return {
        save: () => ({ ...s, elapsed: now(), open: s.open.length === 2 ? [] : s.open }),
        destroy: () => { clearTimeout(wait); clearInterval(tick); ro.disconnect(); el.onclick = el.onchange = null; }
      };
    }
  });
}
