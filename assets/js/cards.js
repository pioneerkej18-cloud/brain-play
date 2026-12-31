// Worksheet row and red-pen score shared by the home and games pages. Needs storage.js (BP) first.
window.scoreMark = (game, best) => {
  const mark = document.createElement('span');
  mark.className = best ? 'score-mark' : 'score-mark none';
  mark.textContent = best ? BP.formatScore(game.id, best.score) : '첫 도전';
  if (best) {
    const label = document.createElement('span');
    label.className = 'visually-hidden';
    label.textContent = '최고 기록 ';
    mark.prepend(label);
  }
  return mark;
};
window.gameRow = game => {
  const best = BP.best(game.id);
  const row = document.createElement('a');
  row.className = 'game-row';
  row.href = BP.gamePath(game.id);
  const art = document.createElement('img');
  art.src = 'assets/scenes/' + game.id + '.svg';
  art.alt = '';
  art.width = 96;
  art.height = 60;
  const name = document.createElement('span');
  name.className = 'name';
  name.textContent = game.name;
  row.append(art, name, scoreMark(game, best));
  return row;
};
