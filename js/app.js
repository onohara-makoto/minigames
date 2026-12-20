{
  const view = document.getElementById('view');
  const base = 'ミニゲーム広場';
  let cur = null, curId = '';

  const home = () => {
    view.innerHTML = `
      <section class="hero">
        <h1>きょうは、どれであそぶ？</h1>
        <p>スマホでさっと遊べるミニゲーム。ゲームはこれからどんどん増えます。</p>
      </section>
      <section class="grid">
        ${GAMES.map(g => `
          <a class="card" href="#${g.id}" style="--c:${g.color}">
            <div class="art">${g.art}</div>
            <div class="body">
              <h2>${g.title}</h2>
              <p>${g.desc}</p>
              <div class="tags">${g.tags.map(t => `<span>${t}</span>`).join('')}</div>
            </div>
          </a>`).join('')}
        <div class="card soon"><div class="body"><h2>つぎのゲーム</h2><p>じゅんびちゅう</p></div></div>
      </section>`;
  };

  const route = saved => {
    cur?.destroy?.();
    cur = null;
    const g = GAMES.find(x => x.id === location.hash.slice(1));
    document.body.dataset.view = g ? 'game' : 'home';
    if (!g) { curId = ''; home(); document.title = base; return; }
    curId = g.id;
    view.innerHTML = `<section class="game${g.fit ? ' fit' : ''}"><h1>${g.title}</h1><div class="gbody"></div></section>`;
    cur = g.mount(view.querySelector('.gbody'), saved?.id === g.id ? saved.state : null);
    document.title = `${g.title} | ${base}`;
    scrollTo(0, 0);
  };

  addEventListener('hashchange', () => route());
  const hot = window.claude?.hot;
  hot?.snapshot(() => ({ id: curId, state: cur?.save?.() ?? null }));
  hot?.ready ? hot.ready(d => route(d)) : route(hot?.data ?? {});
}
