// Dark game card shared by the home and games pages. Needs storage.js (BP) first.
window.gameCard = (game, best) => {
  const card = document.createElement('a');
  card.className = 'game-card cat-' + game.cat;
  card.href = BP.gamePath(game.id);
  const art = document.createElement('span');
  art.className = 'game-art';
  art.setAttribute('aria-hidden', 'true');
  for (let index = 0; index < 25; index += 1) {
    const cell = document.createElement('i');
    if (game.art.includes(index)) cell.className = 'on';
    art.append(cell);
  }
  const name = document.createElement('span');
  name.className = 'name';
  name.textContent = game.name;
  const record = document.createElement('span');
  record.className = 'record';
  record.textContent = best || '기록 없음';
  const go = document.createElement('span');
  go.className = 'go';
  go.textContent = '시작하기 →';
  card.append(art, name, record, go);
  return card;
};
