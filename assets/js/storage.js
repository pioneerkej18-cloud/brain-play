(() => {
  'use strict';

  const key = 'bp.v1';
  const mnemonicKey = 'bp.mnemonic.v1';
  let mnemonicMemory = null;
  let mnemonicStorage = true;
  const GAMES = {
    schulte: { id: 'schulte', name: '슐테 테이블', file: 'schulte', desc: '격자에 흩어진 숫자를 순서대로 찾아 눌러요. 시선을 가운데에 두고 전체를 훑어보며 즐겨 보세요.', tip: '한 숫자를 누른 뒤 다음 숫자를 바로 찾아보세요.', levels: 5 },
    nback: { id: 'nback', name: '듀얼 N-백', file: 'nback', desc: '화면에 켜지는 칸과 들리는 글자가 N번 전과 같은지 맞혀요. 위치와 소리를 함께 기억하며 버튼을 눌러요.', tip: '처음에는 N=1로 규칙에 익숙해진 뒤 올려 보세요.', levels: 4 },
    stroop: { id: 'stroop', name: '스트룹 테스트', file: 'stroop', desc: '글자의 뜻이 아니라 글자에 칠해진 색을 골라요. 뜻과 색이 다를 때 반응 시간이 어떻게 달라지는지 기록해요.', tip: '글자를 읽지 말고 색만 보세요.', levels: 5 },
    mentalmath: { id: 'mentalmath', name: '암산', file: 'mental-math', desc: '제한 시간 안에 나오는 식을 최대한 많이 풀어요. 연속으로 맞히면 점수 배율이 올라요.', tip: '모르는 문제에 오래 머물기보다 다음 문제로 넘어가 보세요.', levels: 5 },
    memorygrid: { id: 'memorygrid', name: '메모리 그리드', file: 'memory-grid', desc: '격자의 칸이 정해진 순서로 하나씩 깜빡여요. 순서대로 눌러 따라 해요.', tip: '깜빡이는 동안은 기다렸다가 끝나면 차분히 눌러 보세요.', levels: 5 },
    flanker: { id: 'flanker', name: '플랭커 과제', file: 'flanker', desc: '화살표 5개가 나열돼요. 가운데 화살표 방향만 보고 좌/우를 눌러요.', tip: '양옆 화살표는 무시하고 가운데만 보세요.', levels: 5 },
    randomdigits: { id: 'randomdigits', name: '무작위 숫자', file: 'random-digits', desc: '무작위 숫자열을 잠깐 보고, 가려진 뒤 같은 순서로 입력해요.', tip: '숫자를 덩어리로 묶어 외워 보세요.', levels: 5 },
    memoryflash: { id: 'memoryflash', name: '메모리 플래시', file: 'memory-flash', desc: '도형이 화면에 잠깐 흩어져 나타났다 사라져요. 종류별 개수를 맞혀 보세요.', tip: '위치를 이미지로 남겨 두고 떠올려 보세요.', levels: 5 },
    wordrecall: { id: 'wordrecall', file: 'word-recall', name: '단어 회상', desc: '잠깐 보여 주는 단어들을 외운 뒤, 기억나는 만큼 적어요. 순서는 상관없어요.', tip: '단어를 이어서 짧은 이야기로 만들어 보세요.', levels: 5 },
    wordpairs: { id: 'wordpairs', file: 'word-pairs', name: '단어 연결', desc: '짝지어진 단어들을 외운 뒤, 한쪽이 나오면 짝을 적어요.', tip: '두 단어를 한 장면으로 떠올려 보세요.', levels: 5 },
    chunking: { id: 'chunking', file: 'chunking', name: '청킹 연습', desc: '긴 글자열을 내가 끊어 읽고, 그 묶음대로 외워서 입력해요.', tip: '끊는 방법을 바꿔 가며 어느 쪽이 편한지 비교해 보세요.', levels: 3 },
    digitreorder: { id: 'digitreorder', file: 'digit-reorder', name: '숫자 재배열', desc: '잠깐 나타난 숫자의 위치를 기억했다가 작은 수부터 또는 큰 수부터 눌러요.', tip: '위치를 선으로 이어서 떠올려 보세요.', levels: 5 },
    rapidreading: { id: 'rapidreading', file: 'rapid-reading', name: '고속 순차 제시', desc: '가운데에 빠르게 바뀌는 단어들을 따라 읽고 내용에 관한 문제를 풀어요.', tip: '눈을 가운데에 두고 단어를 한꺼번에 받아들여 보세요.', levels: 5 },
    cardmemory: { id: 'cardmemory', file: 'card-memory', name: '트럼프 카드 암기', desc: '보여 주는 카드를 외운 뒤 같은 순서로 빈칸을 채워요.', tip: '카드 두세 장을 묶어 짧은 이야기로 만들어 보세요.', levels: 5 },
    itemsearch: { id: 'itemsearch', file: 'item-search', name: '아이템 찾기', desc: '잠깐 보여 주는 도형들을 기억했다가 비슷한 도형들 속에서 찾아요.', tip: '모양, 색, 무늬를 하나씩 따로 기억해 보세요.', levels: 5 },
    schultesplit: { id: 'schultesplit', file: 'schulte-split', name: '슐테 분할판', desc: '왼쪽과 오른쪽 판에 흩어진 숫자를 1부터 순서대로 찾아 눌러요.', tip: '눈은 가운데 점에 두고 양쪽을 한꺼번에 보세요.', levels: 5 },
    imagestory: { id: 'imagestory', file: 'image-story', name: '이미지 연상', desc: '그림들을 이야기로 이어 외운 뒤, 더 많은 그림 속에서 처음 본 것만 골라요.', tip: '그림 두세 개를 한 장면으로 묶어 보세요.', levels: 5 },
    spotdiff: { id: 'spotdiff', file: 'spot-difference', name: '달라진 그림 찾기', desc: '그림을 잠깐 본 뒤, 달라진 그림에서 바뀐 곳을 눌러요.', tip: '그림을 왼쪽 위부터 구역으로 나눠 기억해 보세요.', levels: 5 },
    lastcircle: { id: 'lastcircle', file: 'last-circle', name: '마지막 원 찾기', desc: '원이 하나씩 나타났다 사라져요. 마지막 원이 있던 자리를 눌러요. 카메라나 마이크는 쓰지 않아요.', note: '카메라·마이크 권한이 필요 없어요.', tip: '마지막 원이 나올 때만 위치를 단단히 기억해 보세요.', levels: 5 },
    readingdiag: { id: 'readingdiag', section: 'tools', file: 'reading-diagnosis', name: '읽기 속도 점검', desc: '짧은 글을 읽고 문제를 풀어 내 읽기 속도와 이해도를 기록해요.', levels: 1 },
    speedreading: { id: 'speedreading', section: 'tools', file: 'speed-reading', name: '속도 읽기 연습', desc: '가운데에 빠르게 바뀌는 글자를 따라 읽는 연습이에요.', levels: 5 }
  };

  // Card grouping and a 5x5 tile motif (lit cell indices) for each game.
  const categories = [
    { id: 'speed', name: '속도·시야', desc: '빠르게 보고 넓게 훑어요' },
    { id: 'memory', name: '기억', desc: '보고, 묶고, 떠올려요' },
    { id: 'focus', name: '주의·집중', desc: '헷갈리는 것 속에서 하나만 골라요' },
    { id: 'math', name: '계산', desc: '머릿속으로 빠르게 셈해요' }
  ];
  const meta = {
    schulte: ['speed', [12]], schultesplit: ['speed', [5, 10, 15, 9, 14, 19, 12]],
    memoryflash: ['speed', [1, 8, 10, 17, 23]], rapidreading: ['speed', [11, 12, 13]],
    memorygrid: ['memory', [0, 6, 12, 18, 24]], wordpairs: ['memory', [5, 6, 8, 9, 15, 16, 18, 19]],
    wordrecall: ['memory', [5, 6, 7, 15, 16, 17, 18]], randomdigits: ['memory', [15, 16, 17, 18, 19]],
    chunking: ['memory', [10, 11, 13, 14]], itemsearch: ['memory', [2, 10, 14, 22]],
    digitreorder: ['memory', [4, 8, 12, 16, 20]], nback: ['memory', [6, 18]],
    imagestory: ['memory', [6, 8, 12, 16, 18]], cardmemory: ['memory', [6, 7, 8, 11, 12, 13]],
    spotdiff: ['memory', [18]],
    flanker: ['focus', [10, 11, 12, 13, 14, 8, 18]], stroop: ['focus', [10, 11, 12, 13, 14]],
    lastcircle: ['focus', [3, 9, 21]],
    mentalmath: ['math', [7, 11, 12, 13, 17]]
  };
  for (const [id, [cat, art]] of Object.entries(meta)) Object.assign(GAMES[id], { cat, art });
  console.assert(Object.values(GAMES).every(game => game.section || game.cat), 'every game needs a category');

  const levelLabels = {
    readingdiag: { 1: '읽기 점검' },
    speedreading: Object.fromEntries([500, 700, 1000, 1400, 2000].map((cpm, index) =>
      [index + 1, (index + 1) + '단계 · ' + cpm + '자/분'])),
    schulte: { 1: '1 입문 · 3×3 오름차순', 2: '2 쉬움 · 4×4 오름차순', 3: '3 보통 · 5×5 오름차순', 4: '4 어려움 · 5×5 내림차순', 5: '5 도전 · 6×6 두 색 교대' },
    nback: { 1: 'N = 1', 2: 'N = 2', 3: 'N = 3', 4: 'N = 4' },
    stroop: { 1: '1 입문 · 3색 · 20문항', 2: '2 쉬움 · 4색 · 30문항', 3: '3 보통 · 4색 · 문항당 3초', 4: '4 어려움 · 5색 · 문항당 2.5초', 5: '5 도전 · 6색 · 문항당 2초 · 규칙 전환' },
    mentalmath: { 1: '1 입문 · 한 자리 덧셈·뺄셈', 2: '2 쉬움 · 두 자리와 한 자리 덧셈·뺄셈', 3: '3 보통 · 두 자리 덧셈·뺄셈', 4: '4 어려움 · 구구단과 곱셈', 5: '5 도전 · 사칙연산' },
    memorygrid: { 1: '1 입문 · 3×3 시작 3칸 0.8초', 2: '2 쉬움 · 3×3 시작 4칸 0.7초', 3: '3 보통 · 4×4 시작 4칸 0.6초', 4: '4 어려움 · 4×4 시작 5칸 0.5초', 5: '5 도전 · 5×5 시작 5칸 0.45초' },
    flanker: { 1: '1 입문 · 20문항 · 불일치 30%', 2: '2 쉬움 · 30문항 · 2.0초 · 불일치 50%', 3: '3 보통 · 30문항 · 1.5초 · 불일치 60%', 4: '4 어려움 · 40문항 · 1.2초 · 화살표 7개', 5: '5 도전 · 40문항 · 1.0초 · 중립 문항 포함' },
    randomdigits: { 1: '1 입문 · 6자리 · 10초', 2: '2 쉬움 · 8자리 · 15초', 3: '3 보통 · 10자리 · 20초', 4: '4 어려움 · 14자리 · 30초', 5: '5 도전 · 20자리 · 45초' },
    memoryflash: { 1: '1 입문 · 6개 · 1.5초', 2: '2 쉬움 · 9개 · 1.2초', 3: '3 보통 · 12개 · 1.0초', 4: '4 어려움 · 16개 · 0.8초', 5: '5 도전 · 20개 · 0.6초' }
  };

  const levelDetails = {
    imagestory: [[8, 16, 40], [10, 24, 50], [12, 30, 60], [16, 40, 75], [20, 60, 90]]
      .map(([count, choices, study]) => ({ count, choices, study })),
    spotdiff: [[3, 8, 10, 3], [4, 10, 10, 3], [5, 12, 8, 4], [6, 14, 7, 4], [7, 16, 6, 5]]
      .map(([changes, parts, study, stages]) => ({ changes, parts, study, stages })),
    lastcircle: [[3, 900], [4, 800], [5, 700], [6, 600], [7, 500]]
      .map(([count, duration]) => ({ count, duration })),
    wordrecall: [
      { name: '입문', count: 8, study: 30, answer: 45 },
      { name: '쉬움', count: 12, study: 30, answer: 60 },
      { name: '보통', count: 16, study: 30, answer: 60 },
      { name: '어려움', count: 20, study: 30, answer: 75 },
      { name: '도전', count: 25, study: 30, answer: 90 }
    ],
    wordpairs: [
      { name: '입문', count: 4, study: 20, answer: 0 },
      { name: '쉬움', count: 6, study: 30, answer: 0 },
      { name: '보통', count: 8, study: 40, answer: 15 },
      { name: '어려움', count: 10, study: 50, answer: 12 },
      { name: '도전', count: 12, study: 60, answer: 10 }
    ],
    chunking: [
      { name: '쉬움', type: '숫자', min: 9, max: 12, study: 20 },
      { name: '보통', type: '숫자+한글 자음', min: 14, max: 18, study: 25 },
      { name: '어려움', type: '숫자+한글', min: 20, max: 26, study: 30 }
    ],
    digitreorder: [
      { name: '입문', count: 4, size: 4, study: 3 },
      { name: '쉬움', count: 5, size: 4, study: 3 },
      { name: '보통', count: 6, size: 5, study: 2.5 },
      { name: '어려움', count: 8, size: 5, study: 2.5 },
      { name: '도전', count: 10, size: 6, study: 2 }
    ],
    rapidreading: [600, 900, 1200, 1500, 1800].map((cpm, index) => ({ cpm, words: index < 3 ? 1 : 2 })),
    cardmemory: [
      { count: 5, mode: 'all', duration: 15 },
      { count: 8, mode: 'all', duration: 25 },
      { count: 10, mode: 'all', duration: 35 },
      { count: 13, mode: 'single', duration: 2 },
      { count: 20, mode: 'single', duration: 1.5 }
    ],
    itemsearch: [
      { targets: 3, size: 12, similarity: '낮음', duration: 5 },
      { targets: 4, size: 16, similarity: '낮음', duration: 6 },
      { targets: 5, size: 20, similarity: '중간', duration: 7 },
      { targets: 6, size: 24, similarity: '중간', duration: 8 },
      { targets: 7, size: 30, similarity: '높음', duration: 8 }
    ],
    schultesplit: [
      { size: 3, gap: '좁음', grades: [12, 18, 28] },
      { size: 4, gap: '좁음', grades: [28, 40, 60] },
      { size: 4, gap: '중간', grades: [30, 45, 65] },
      { size: 5, gap: '중간', grades: [55, 80, 115] },
      { size: 5, gap: '넓음', grades: [60, 90, 125] }
    ]
  };
  const describe = {
    imagestory: ({ count, choices, study }) => '제시 ' + count + '개 · 보기 ' + choices + '개 · ' + study + '초',
    spotdiff: ({ changes, parts, study, stages }) => '변화 ' + changes + '곳 · 부품 ' + parts + '개 · ' + study + '초 · ' + stages + '판',
    lastcircle: ({ count, duration }) => '시작 ' + count + '개 · ' + duration / 1000 + '초씩',
    wordrecall: ({ count, study, answer }) => count + '개 · 암기 ' + study + '초 · 회상 ' + answer + '초',
    wordpairs: ({ count, study, answer }) => count + '쌍 · 암기 ' + study + '초 · ' + (answer ? '문항당 ' + answer + '초' : '입력 제한 없음'),
    chunking: ({ type, min, max, study }) => type + ' · 시작 ' + min + '–' + max + '자 · 암기 ' + study + '초',
    digitreorder: ({ count, size, study }) => count + '개 · ' + size + '×' + size + ' · ' + study + '초',
    rapidreading: ({ cpm, words }) => cpm + '자/분 · ' + words + '단어씩',
    cardmemory: ({ count, mode, duration }) => count + '장 · ' +
      (mode === 'all' ? '한꺼번에 ' + duration + '초' : '한 장씩 ' + duration + '초'),
    itemsearch: ({ targets, size, similarity, duration }) =>
      '목표 ' + targets + '개 · 보드 ' + size + '개 · 유사도 ' + similarity + ' · ' + duration + '초',
    schultesplit: ({ size, gap }) => size + '×' + size + ' 격자 2개 · ' + (2 * size ** 2) + '개 · 간격 ' + gap
  };

  for (const [id, details] of Object.entries(levelDetails)) {
    levelLabels[id] = Object.fromEntries(details.map((detail, index) => [
      index + 1, (index + 1) + ' ' + (detail.name || ['입문', '쉬움', '보통', '어려움', '도전'][index]) + ' · ' + describe[id](detail)
    ]));
  }

  const games = new Set(Object.keys(GAMES));
  const empty = () => ({ version: 1, createdAt: new Date().toISOString(), sessions: [] });
  let data = empty();
  let storage;

  function useMemory() {
    storage = null;
    window.dispatchEvent(new Event('bp:memory'));
  }

  const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const date = value => typeof value === 'string' && Number.isFinite(Date.parse(value));

  function validSession(session) {
    return object(session) && typeof session.id === 'string' && session.id.trim() !== '' &&
      games.has(session.game) && Number.isInteger(session.level) && session.level > 0 &&
      object(session.options) && object(session.metrics) && Number.isFinite(session.score) &&
      date(session.playedAt);
  }

  function decode(text) {
    const parsed = JSON.parse(text);
    if (!object(parsed) || parsed.version !== 1 || !date(parsed.createdAt) ||
        !Array.isArray(parsed.sessions) || !parsed.sessions.every(validSession)) {
      throw new TypeError('기록 파일의 형식을 확인해 주세요.');
    }
    return parsed;
  }

  function refresh() {
    if (!storage) return;
    try {
      const text = storage.getItem(key);
      data = text === null ? empty() : decode(text);
    } catch {
      useMemory();
    }
  }

  try {
    storage = window.localStorage;
    refresh();
    if (storage) {
      const existing = storage.getItem(key);
      if (existing === null) storage.setItem(key, JSON.stringify(data));
    }
  } catch {
    useMemory();
  }

  function commit(sessions) {
    const newest = sessions.slice().sort((a, b) => Date.parse(b.playedAt) - Date.parse(a.playedAt));
    data = { ...data, sessions: newest.slice(0, 500) };
    if (!storage) return;
    try {
      storage.setItem(key, JSON.stringify(data));
    } catch {
      useMemory();
    }
  }

  function list({ game, level, limit = 500 } = {}) {
    refresh();
    const matches = data.sessions.filter(session =>
      (game === undefined || session.game === game) &&
      (level === undefined || session.level === level)
    );
    matches.sort((a, b) => Date.parse(b.playedAt) - Date.parse(a.playedAt));
    return JSON.parse(JSON.stringify(matches.slice(0, Math.max(0, limit))));
  }

  function validMnemonic(value) {
    if (value === null) return true;
    if (!object(value) || !Array.isArray(value.mapping) || value.mapping.length !== 10 ||
        !Array.isArray(value.dictionary)) return false;
    const initials = new Set();
    for (const row of value.mapping) {
      if (!Array.isArray(row)) return false;
      for (const initial of row) {
        if (typeof initial !== 'string' || !/^[ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ]$/.test(initial) ||
            initials.has(initial)) return false;
        initials.add(initial);
      }
    }
    return value.dictionary.every(word => typeof word === 'string' && /^[가-힣]{1,3}$/.test(word));
  }

  function readMnemonic() {
    if (mnemonicStorage) {
      try {
        const value = JSON.parse(window.localStorage.getItem(mnemonicKey));
        if (validMnemonic(value)) mnemonicMemory = value;
      } catch {
        mnemonicStorage = false;
      }
    }
    return JSON.parse(JSON.stringify(mnemonicMemory));
  }

  function writeMnemonic(value) {
    if (!validMnemonic(value)) throw new TypeError('변환기 설정의 형식을 확인해 주세요.');
    const copy = JSON.parse(JSON.stringify(value));
    mnemonicMemory = copy;
    if (!mnemonicStorage) return;
    try {
      if (copy === null) window.localStorage.removeItem(mnemonicKey);
      else window.localStorage.setItem(mnemonicKey, JSON.stringify(copy));
    } catch {
      mnemonicStorage = false;
    }
  }

  window.BP = Object.freeze({
    games: GAMES,
    categories,
    levelLabels,
    levelDetails,
    gamePath: game => (GAMES[game].section || 'games') + '/' + GAMES[game].file + '.html',
    readMnemonic,
    writeMnemonic,
    get isMnemonicMemory() { return !mnemonicStorage; },
    get isMemory() { return !storage; },
    save(session) {
      const entry = JSON.parse(JSON.stringify({
        ...session,
        id: session.id ?? (window.crypto?.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2)),
        playedAt: session.playedAt ?? new Date().toISOString()
      }));
      if (!validSession(entry)) throw new TypeError('기록의 형식을 확인해 주세요.');
      refresh();
      if (!data.sessions.some(item => item.id === entry.id)) commit([entry, ...data.sessions]);
      return JSON.parse(JSON.stringify(entry));
    },
    list,
    best(game, level) {
      const direction = game === 'schulte' || game === 'schultesplit' ? 1 : -1;
      return list({ game, level }).filter(entry => game !== 'readingdiag' || !entry.metrics.suspicious).sort((a, b) =>
        (game === 'nback' && level === undefined ? b.level - a.level : 0) ||
        direction * (a.score - b.score) ||
        (game === 'memorygrid' ? (b.metrics.successfulRounds ?? 0) - (a.metrics.successfulRounds ?? 0) : 0)
      )[0] ?? null;
    },
    recent(game, level, n = 5) {
      return list({ game, level, limit: n });
    },
    exportJSON() {
      refresh();
      return JSON.stringify({ ...data, mnemonic: readMnemonic() }, null, 2);
    },
    importJSON(text) {
      const imported = decode(text);
      if (Object.hasOwn(imported, 'mnemonic') && !validMnemonic(imported.mnemonic)) {
        throw new TypeError('변환기 설정의 형식을 확인해 주세요.');
      }
      refresh();
      const ids = new Set(data.sessions.map(session => session.id));
      const additions = imported.sessions.filter(session => {
        if (ids.has(session.id)) return false;
        ids.add(session.id);
        return true;
      });
      commit([...additions, ...data.sessions]);
      if (Object.hasOwn(imported, 'mnemonic')) writeMnemonic(imported.mnemonic);
      return additions.length;
    },
    clearAll() {
      data = empty();
      if (!storage) return;
      try {
        storage.removeItem(key);
      } catch {
        useMemory();
      }
    }
  });
})();
