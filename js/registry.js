// ゲームの登録所。ゲームを足すときは js/games/<id>.js を作り、index.html に <script> を1行足すだけ。
// registerGame({ id, title, desc, tags, color, art, mount(el, saved) => { save(), destroy() } })
window.GAMES = [];
window.registerGame = g => window.GAMES.push(g);
