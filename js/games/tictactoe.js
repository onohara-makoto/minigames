{
  const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  const other = p => p === 'o' ? 'x' : 'o';
  const judge = b => {
    for (const l of LINES) { const [a, c, d] = l; if (b[a] && b[a] === b[c] && b[a] === b[d]) return { p: b[a], line: l }; }
    return b.every(Boolean) ? { p: 'draw', line: [] } : null;
  };
  // ミニマックス（9マスなので全探索で足りる）
  const score = (b, p, me, depth) => {
    const w = judge(b);
    if (w) return w.p === 'draw' ? 0 : w.p === me ? 10 - depth : depth - 10;
    let best = p === me ? -99 : 99;
    for (let i = 0; i < 9; i++) if (!b[i]) {
      b[i] = p; const s = score(b, other(p), me, depth + 1); b[i] = '';
      best = p === me ? Math.max(best, s) : Math.min(best, s);
    }
    return best;
  };
  const pick = (b, me, level) => {
    const free = b.map((v, i) => v ? -1 : i).filter(i => i >= 0);
    if (level === 'easy' && Math.random() < 0.5) return free[Math.floor(Math.random() * free.length)];
    let bi = free[0], bs = -99;
    for (const i of free) { b[i] = me; const s = score(b, other(me), me, 1); b[i] = ''; if (s > bs) { bs = s; bi = i; } }
    return bi;
  };
  const MARK = {
    o: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="34" fill="none" stroke="var(--red)" stroke-width="13" stroke-linecap="round" pathLength="100" transform="rotate(-90 50 50)"/></svg>',
    x: '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="var(--teal)" stroke-width="13" stroke-linecap="round"><path d="M22 22L78 78" pathLength="100"/><path d="M78 22L22 78" pathLength="100"/></g></svg>'
  };
  const NAME = { o: '○', x: '×' };
  const seg = (key, opts, cur) => opts.map(([v, t]) => `<button data-${key}="${v}" aria-pressed="${v === cur}">${t}</button>`).join('');

  registerGame({
    id: 'tictactoe',
    title: 'まるばつゲーム',
    desc: 'たて・よこ・ななめに3つ並べたら勝ち。CPUとも、ふたりでも。',
    tags: ['ひとり', 'ふたり', '1分'],
    color: '#ffb3a1',
    art: `<svg viewBox="0 0 120 120" aria-hidden="true"><g stroke="#1d1a2f" stroke-width="5" stroke-linecap="round"><path d="M44 12v96M76 12v96M12 44h96M12 76h96"/></g><g fill="none" stroke="#e8402a" stroke-width="7"><circle cx="28" cy="28" r="10"/><circle cx="60" cy="60" r="10"/><circle cx="92" cy="92" r="10"/></g><g stroke="#11938d" stroke-width="7" stroke-linecap="round"><path d="M85 21l14 14M99 21L85 35M21 85l14 14M35 85L21 99"/></g></svg>`,

    mount(el, saved) {
      const s = Object.assign({ board: Array(9).fill(''), mode: 'cpu', level: 'hard', starter: 'o', turn: 'o', score: { o: 0, x: 0, d: 0 }, over: null, last: -1 }, saved || {});
      let timer = 0;
      const cpuTurn = () => s.mode === 'cpu' && s.turn === 'x' && !s.over;
      const scheduleCpu = () => { if (cpuTurn()) timer = setTimeout(() => play(pick(s.board.slice(), 'x', s.level)), 450); };

      const status = () => {
        const cpu = s.mode === 'cpu';
        if (s.over) {
          if (s.over.p === 'draw') return 'ひきわけ！';
          return cpu ? (s.over.p === 'o' ? 'あなたの勝ち！' : 'CPUの勝ち…') : `${NAME[s.over.p]}の勝ち！`;
        }
        return cpu ? (s.turn === 'o' ? 'あなたの番（○）' : 'CPUが考え中…') : `${NAME[s.turn]}の番`;
      };

      const render = () => {
        const cpu = s.mode === 'cpu', lock = !!s.over || cpuTurn();
        el.innerHTML = `
          <div class="bar">
            <div class="seg" role="group" aria-label="あいて">${seg('mode', [['cpu', 'CPUと'], ['two', 'ふたりで']], s.mode)}</div>
            ${cpu ? `<div class="seg" role="group" aria-label="つよさ">${seg('level', [['easy', 'やさしい'], ['hard', 'つよい']], s.level)}</div>` : ''}
          </div>
          <p class="status" aria-live="polite">${status()}</p>
          <div class="ttt">${s.board.map((v, i) => `<button data-i="${i}" class="${v && i === s.last ? 'new' : ''} ${s.over?.line.includes(i) ? 'win' : ''}" ${v || lock ? 'disabled' : ''} aria-label="${i + 1}ばんめ ${v ? NAME[v] : 'あき'}">${v ? MARK[v] : ''}</button>`).join('')}</div>
          <div class="stats">
            <div class="stat"><b>${s.score.o}</b><span>${cpu ? 'あなた ○' : '○'}</span></div>
            <div class="stat"><b>${s.score.d}</b><span>ひきわけ</span></div>
            <div class="stat"><b>${s.score.x}</b><span>${cpu ? 'CPU ×' : '×'}</span></div>
          </div>
          <div class="acts"><button class="btn" data-act="again">${s.over ? 'もう一回' : 'やりなおす'}</button></div>`;
      };

      const play = i => {
        if (s.board[i] || s.over) return;
        s.board[i] = s.turn; s.last = i;
        const w = judge(s.board);
        if (w) { s.over = w; s.score[w.p === 'draw' ? 'd' : w.p]++; } else s.turn = other(s.turn);
        render(); scheduleCpu();
      };

      const newRound = () => {
        clearTimeout(timer);
        Object.assign(s, { board: Array(9).fill(''), over: null, last: -1, turn: s.starter });
        render(); scheduleCpu();
      };
      const resetAll = () => { s.score = { o: 0, x: 0, d: 0 }; s.starter = 'o'; newRound(); };

      el.onclick = e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.i) play(+b.dataset.i);
        else if (b.dataset.mode) { s.mode = b.dataset.mode; resetAll(); }
        else if (b.dataset.level) { s.level = b.dataset.level; resetAll(); }
        else if (b.dataset.act === 'again') { if (s.over) s.starter = other(s.starter); newRound(); }
      };

      render(); scheduleCpu();
      return { save: () => s, destroy: () => { clearTimeout(timer); el.onclick = null; } };
    }
  });
}
