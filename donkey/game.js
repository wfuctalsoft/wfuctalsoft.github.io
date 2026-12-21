'use strict';

(() => {
  const $ = (selector) => document.querySelector(selector);
  const byId = (id) => document.getElementById(id);
  const randomInt = (max) => Math.floor(Math.random() * max);
  const sample = (items) => items[randomInt(items.length)];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));
  const SPRITES = window.GAME_SPRITES || {};

  // В игре используются условные безалкогольные эликсиры. Названия и картинки
  // настоящих напитков намеренно заменены фантазийными вариантами.
  const bottleData = [
    { id: 'vips', name: 'Випс', value: 1, card: 'matador', color: '#b28cff', light: '#e5c7ff', glyph: '✦' },
    { id: 'saperavi', name: 'Саперави', value: 1, card: 'zakus', color: '#e776a7', light: '#ffc0da', glyph: '✿' },
    { id: 'mors', name: 'Морс', value: 1, card: 'check', color: '#62cdb4', light: '#b5ffdf', glyph: '❋' },
    { id: 'kisel', name: 'Кисель', value: 5, card: 'check', color: '#e9b65e', light: '#ffe9a7', glyph: '☼' },
    { id: 'skandinavia', name: 'Скандинавия', value: -1, card: null, color: '#6ba9ec', light: '#bfddff', glyph: '✧' },
    { id: 'four_waters', name: 'Четыре воды', value: -3, card: null, color: '#a2b8dc', light: '#e0edff', glyph: '◇' },
    { id: 'kvass_yach', name: 'Квас Яхонт', value: 1, card: 'megabox', color: '#d99b58', light: '#ffe0a2', glyph: '☄' },
    { id: 'kvass_och', name: 'Квас Очаковский', value: 5, card: 'break', color: '#a67fea', light: '#dfc7ff', glyph: '✦' },
    { id: 'five_lakes', name: 'Пять Озер', value: 9, card: 'boost', color: '#56b8c8', light: '#b5f6ff', glyph: '≈' },
    { id: 'red_finch', name: 'Ред Финч', value: 1, card: 'sixseven', color: '#f08c76', light: '#ffd0b5', glyph: '☄' },
    { id: 'cucumber', name: 'Рассол', value: -5, card: null, color: '#74b8d8', light: '#d3f0ff', glyph: '❄' },
    { id: 'child_sham', name: 'Детское шампанское', value: 1, card: 'donkeyDouble', color: '#6385c7', light: '#c4d5ff', glyph: '☂' },
    { id: 'baltika_0', name: 'Балтика 0', value: 0, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_1', name: 'Балтика 1', value: 1, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_2', name: 'Балтика 2', value: 2, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_3', name: 'Балтика 3', value: 3, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_4', name: 'Балтика 4', value: 4, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_5', name: 'Балтика 5', value: 5, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_6', name: 'Балтика 6', value: 6, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_7', name: 'Балтика 7', value: 7, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_8', name: 'Балтика 8', value: 8, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'baltika_9', name: 'Балтика 9', value: 9, card: 'roulette', color: '#80bd74', light: '#d4ffc1', glyph: '♧' },
    { id: 'tsar', name: 'Царская', value: 92, card: 'check', color: '#4f9bd9', light: '#c5e5ff', glyph: '≋' },
  ];

  const cards = {
    check: { name: 'Проверка', icon: '⌕', min: 1, description: 'Открывает содержимое выбранной баночки. На высоких уровнях может открыть ещё одну случайную.' },
    matador: { name: 'Матадор', icon: '⇄', min: 10, description: 'Меняет знак эффекта следующей выбранной баночки.' },
    sixseven: { name: 'Сикс-севен', icon: '⑥', min: 1, description: 'Позволяет выбрать две баночки вместо одной.' },
    donkeyDouble: { name: 'После первой и второй', icon: '🐴', min: 10, description: 'Даёт ослику шанс выбрать две случайные баночки. Шанс растёт с уровнем счёта.' },
    boost: { name: 'После первой не закусываем', icon: '↗', min: 15, description: 'Усиливает эффект выбранной баночки в 2–5 раз в зависимости от уровня.' },
    megabox: { name: 'Мегаящик', icon: '▦', min: 8, description: 'Заменяет все карты в инвентаре случайным набором.' },
    break: { name: 'Перерывчик небольшой', icon: '✕', min: 15, description: 'Разбивает выбранную баночку и пропускает выбор игрока.' },
    zakus: { name: 'Закус', icon: '◌', min: 12, description: 'Эффекты выбранных игроком баночек в этом раунде не сработают.' },
    roulette: { name: 'Рулетка', icon: '⟳', min: 12, description: 'Заменяет выбранную баночку случайным эликсиром.' },
  };

  const curses = [
    { id: 'sober', name: 'Отрезвитель', description: 'В набор попадают только эликсиры с отрицательным эффектом.' },
    { id: 'poseidon', name: 'Поцелуй Посейдона', description: 'Остаются только два особых эликсира: «Четыре ручья» и «Глубокое озеро».' },
    { id: 'roulette', name: 'Снюсская рулетка', description: 'В набор обязательно попадает «Сверхновая».' },
    { id: 'water', name: 'Пьётся как вода', description: 'Счёт ослика меняется в обратную сторону относительно эффекта выбранного эликсира.' },
    { id: 'tax', name: 'Налог на карты', description: 'Каждое использование карты стоит 100 монет.' },
    { id: 'whitelist', name: 'Белые списки', description: 'Можно использовать только один случайный тип карты из инвентаря.' },
    { id: 'gigachat', name: 'Чисто гигачат', description: 'Победить можно только с перевесом не менее 10 очков. Иначе счёт ослика отступит на 6.' },
  ];

  const state = {
    level: 1,
    pendingLevelUp: false,
    round: 1,
    coins: 120,
    wins: 0,
    losses: 0,
    playerScore: 0,
    donkeyScore: 0,
    playerMax: 10,
    donkeyMax: 10,
    stage: 'menu',
    offer: [],
    jars: [],
    inventory: Object.fromEntries(Object.keys(cards).map((id) => [id, 0])),
    rerolls: 0,
    curse: null,
    whiteAllowed: null,
    playerPicks: 1,
    playerChosen: 0,
    donkeyDouble: false,
    mods: { invert: false, multiplier: 1, noEffect: false },
    pendingTarget: null,
    skipPlayer: false,
    resolving: false,
    selectedJarIds: [],
    discardNeeded: 0,
    afterDiscard: null,
    newLevelPending: false,
    showHandInPreview: false,
    log: [],
  };

  const bottleById = (id) => bottleData.find((item) => item.id === id) || bottleData[0];
  const getScoreLevel = () => Math.max(0, state.playerScore);
  const getCheckChance = () => {
    const score = getScoreLevel();
    if (score >= 40) return 100;
    if (score >= 30) return 70;
    if (score >= 20) return 40;
    if (score >= 10) return 10;
    return 0;
  };
  const getDonkeyDoubleChance = () => {
    const score = getScoreLevel();
    if (score >= 40) return 100;
    if (score >= 30) return 90;
    if (score >= 20) return 70;
    if (score >= 10) return 50;
    return 0;
  };
  const getBoostMultiplier = () => {
    const score = getScoreLevel();
    if (score >= 40) return 5;
    if (score >= 30) return 4;
    if (score >= 20) return 3;
    return 2;
  };

  function log(message, important = false) {
    state.log.unshift({ message, important });
    state.log = state.log.slice(0, 30);
    renderLog();
  }

  let toastTimer = 0;
  let cardActionPending = false;
  function toast(message) {
    const node = byId('toast');
    node.textContent = message;
    node.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => node.classList.remove('visible'), 2300);
  }

  let currentVoice = null;
  const DIALOGUE = window.GAME_DIALOGUE || {};
  const AUDIO = window.GAME_AUDIO || {};

  function playVoice(file) {
    if (!file) return;
    try {
      if (currentVoice) { currentVoice.pause(); currentVoice.currentTime = 0; }
      currentVoice = new Audio(resolveSpritePath(file));
      currentVoice.volume = clamp(Number(AUDIO.voiceVolume ?? 0.9), 0, 1);
      currentVoice.play().catch(() => {});
    } catch (_) { /* Voice is optional; the game remains playable without it. */ }
  }

  function setSpeech(message, key = '') {
    const entry = key ? DIALOGUE[key] : null;
    const line = entry?.text || message;
    byId('donkeySpeech').textContent = `«${line}»`;
    if (entry?.audio) playVoice(entry.audio);
  }

  function startBackgroundMusic() {
    const file = AUDIO.backgroundMusic;
    const player = byId('backgroundMusic');
    if (!file || !player) return;
    const src = resolveSpritePath(file);
    if (player.dataset.configuredSrc !== src) {
      player.src = src;
      player.dataset.configuredSrc = src;
      player.volume = clamp(Number(AUDIO.musicVolume ?? 0.32), 0, 1);
    }
    player.play().catch(() => {});
  }

  function resolveSpritePath(value) {
    if (!value) return '';
    return /^(https?:|data:|\/)/i.test(value) || value.includes('/') ? value : `sprites/${value}`;
  }

  function setImageSprite(img, value, fallbackNode = null) {
    if (!img) return false;
    const src = resolveSpritePath(value);
    if (!src) {
      img.removeAttribute('src');
      img.classList.remove('sprite-loaded');
      if (fallbackNode) fallbackNode.classList.remove('hidden');
      return false;
    }
    img.onload = () => {
      img.classList.add('sprite-loaded');
      img.parentElement?.classList.add('has-sprite');
      if (fallbackNode) fallbackNode.classList.add('hidden');
    };
    img.onerror = () => {
      img.classList.remove('sprite-loaded');
      img.parentElement?.classList.remove('has-sprite');
      img.removeAttribute('src');
      if (fallbackNode) fallbackNode.classList.remove('hidden');
    };
    img.src = src;
    return true;
  }

  function bindInlineSprites(scope = document) {
    scope.querySelectorAll('[data-sprite-group]').forEach((img) => {
      const group = SPRITES[img.dataset.spriteGroup];
      const value = typeof group === 'string' ? group : group?.[img.dataset.spriteId];
      const fallback = img.parentElement?.querySelector('.sprite-fallback');
      setImageSprite(img, value, fallback);
      img.parentElement?.classList.toggle('has-sprite', Boolean(value));
    });
  }

  function applySceneSprites() {
    const background = resolveSpritePath(SPRITES.background);
    document.body.style.backgroundImage = background
      ? `linear-gradient(180deg,rgba(0,0,0,.24),rgba(0,0,0,.18) 45%,rgba(0,0,0,.72)),url("${background}")`
      : 'radial-gradient(ellipse at 50% 30%, #31152b 0%, #100a13 48%, #050407 100%)';
    setImageSprite(byId('tableSprite'), SPRITES.table);
    setDonkeySprite('wait0');
  }

  function setDonkeySprite(slot) {
    const donkey = SPRITES.donkey || {};
    let source = '';
    if (slot.startsWith('wait')) source = donkey.wait?.[Number(slot.slice(4))] || '';
    else if (slot.startsWith('drink')) source = donkey.drink?.[Number(slot.slice(5))] || '';
    else if (slot === 'choice') source = donkey.choice || '';
    setImageSprite(byId('donkeySprite'), source, byId('donkeyFallback'));
  }

  function showExplosion() {
    const img = byId('effectSprite');
    const fallback = byId('explosionFallback');
    setImageSprite(img, SPRITES.explosion, fallback);
    img.classList.remove('hidden');
    fallback.classList.remove('hidden');
    byId('arena').classList.add('explosion-active');
    window.setTimeout(() => {
      img.classList.add('hidden');
      fallback.classList.add('hidden');
      byId('arena').classList.remove('explosion-active');
    }, 1700);
  }


  function inventoryTotal() {
    return Object.values(state.inventory).reduce((sum, count) => sum + count, 0);
  }

  function inventoryLimit() {
    const effectiveLevel = state.level + (state.pendingLevelUp ? 1 : 0);
    return Math.min(9, 3 + Math.max(0, effectiveLevel - 1));
  }

  function updateDiscardRequirement() {
    // Card overflow is resolved only after the donkey has completed its turn animation.
    state.discardNeeded = Math.max(0, inventoryTotal() - inventoryLimit());
  }

  function discardCard(id) {
    if (state.stage !== 'discard' || !state.inventory[id]) return;
    state.inventory[id] -= 1;
    updateDiscardRequirement();
    log(`Карта «${cards[id].name}» уничтожена, чтобы освободить место.`, true);
    if (state.discardNeeded === 0) {
      const continuation = state.afterDiscard;
      state.afterDiscard = null;
      toast('Лимит карт соблюдён. Продолжаем игру.');
      if (continuation && continuation.action === 'finishRound') {
        finishRound(continuation.result, continuation.message);
        return;
      }
      if (continuation === 'donkey') {
        render();
        resolveDonkeyTurn();
        return;
      }
      state.stage = 'cards';
    } else {
      toast(`Осталось уничтожить карт: ${state.discardNeeded}.`);
    }
    render();
  }

  function drawFromPool(pool, count = 3) {
    const output = [];
    for (let i = 0; i < count; i += 1) output.push({ ...sample(pool), instanceId: `${Date.now()}-${Math.random().toString(16).slice(2)}` });
    return output;
  }

  function getBottlePool() {
    if (!state.curse) return bottleData.filter((item) => item.value === 1 || item.value === 5);
    if (state.curse.id === 'sober') return bottleData.filter((item) => item.value < 0);
    if (state.curse.id === 'poseidon') return bottleData.filter((item) => ['four_waters', 'five_lakes'].includes(item.id));
    return bottleData.filter((item) => item.value === 1 || item.value === 5);
  }

  function makeOffer() {
    const pool = getBottlePool();
    let next = drawFromPool(pool, 3);
    if (state.curse?.id === 'roulette') {
      next[0] = { ...bottleById('nova'), instanceId: `${Date.now()}-nova` };
    }
    state.offer = next;
    state.rerolls = 0;
    render();
  }

  function addRandomCards(min = 3, max = 5) {
    Object.keys(state.inventory).forEach((id) => { state.inventory[id] = 0; });
    const ids = Object.keys(cards);
    const amount = min + randomInt(max - min + 1);
    for (let i = 0; i < amount; i += 1) state.inventory[sample(ids)] += 1;
    updateDiscardRequirement();
  }

  function currentCardAllowed(id) {
    if (state.curse?.id === 'whitelist') return state.whiteAllowed === id;
    return true;
  }

  function cardCanBeUsed(id) {
    if (state.stage !== 'cards' || state.resolving) return false;
    if ((state.inventory[id] || 0) <= 0) return false;
    if (getScoreLevel() < cards[id].min) return false;
    if (!currentCardAllowed(id)) return false;
    if (state.curse?.id === 'tax' && state.coins < 100) return false;
    return true;
  }

  function useCard(id) {
    if (!cardCanBeUsed(id)) {
      const meta = cards[id];
      if (state.inventory[id] > 0 && getScoreLevel() < meta.min) toast(`Для карты «${meta.name}» нужен счёт ${meta.min}+`);
      else if (state.curse?.id === 'whitelist' && state.whiteAllowed !== id) toast('Это проклятие разрешает только один тип карт.');
      else if (state.curse?.id === 'tax' && state.coins < 100) toast('Не хватает монет на налог за карту.');
      return;
    }
    if (state.curse?.id === 'tax') state.coins -= 100;
    state.inventory[id] -= 1;

    switch (id) {
      case 'check':
        state.pendingTarget = 'check';
        toast('Выбери баночку, которую нужно проверить.');
        break;
      case 'matador':
        state.mods.invert = !state.mods.invert;
        toast(state.mods.invert ? 'Следующий эффект будет с обратным знаком.' : 'Обращение эффекта отменено.');
        log('Карта «Матадор»: знак следующего эффекта изменён.');
        break;
      case 'sixseven':
        state.playerPicks = 2;
        toast('В этом раунде можно выбрать две баночки.');
        log('Карта «Сикс-севен»: игрок выбирает две баночки.');
        break;
      case 'donkeyDouble':
        state.donkeyDouble = true;
        toast(`Шанс двойного выбора ослика: ${getDonkeyDoubleChance()}%.`);
        log(`Карта «После первой и второй»: шанс двойного выбора ${getDonkeyDoubleChance()}%.`);
        break;
      case 'boost':
        state.mods.multiplier = getBoostMultiplier();
        toast(`Следующий эффект умножится на ${state.mods.multiplier}.`);
        log(`Карта усиления: множитель ×${state.mods.multiplier}.`);
        break;
      case 'megabox':
        addRandomCards();
        toast('Весь набор карт заменён случайным!');
        log('Карта «Мегаящик»: инвентарь полностью обновлён.', true);
        break;
      case 'break':
        state.pendingTarget = 'break';
        toast('Выбери баночку, которую нужно разбить. Твой выбор будет пропущен.');
        break;
      case 'zakus':
        state.mods.noEffect = true;
        toast('Твои выбранные баночки в этом раунде не дадут эффект.');
        log('Карта «Закус»: эффекты выбора игрока отключены.');
        break;
      case 'roulette':
        state.pendingTarget = 'roulette';
        toast('Выбери баночку для случайной замены.');
        break;
      default:
        break;
    }
    setSpeech(`Карта «${cards[id].name}» сыграна.`, `card_${id}`);
    render();
  }

  function confirmOffer() {
    if (state.stage !== 'preview') return;
    state.jars = state.offer.map((item, index) => ({
      ...item,
      jarId: `jar-${state.round}-${index}-${Math.random().toString(16).slice(2)}`,
      revealed: false,
      broken: false,
      usedBy: null,
    }));
    let strongCount = state.offer.filter(item => item.value >= 5).length;
    const reward = strongCount * 30;
    state.coins += reward;
    state.stage = 'cards';
    state.playerPicks = 1;
    state.playerChosen = 0;
    state.donkeyDouble = false;
    state.mods = { invert: false, multiplier: 1, noEffect: false };
    state.pendingTarget = null;
    state.skipPlayer = false;
    state.selectedJarIds = [];
    state.whiteAllowed = null;
    if (state.curse?.id === 'whitelist') {
      const available = Object.keys(state.inventory).filter((id) => state.inventory[id] > 0);
      state.whiteAllowed = available.length ? sample(available) : sample(Object.keys(cards));
      log(`Проклятие «Белые списки»: доступна только карта «${cards[state.whiteAllowed].name}».`, true);
    }
    updateDiscardRequirement();
    log(`Набор бутылок подтверждён. ${reward ? `Награда: +${reward} монет.` : ''}`.trim());
    setSpeech('Карты на столе. Что приготовил?', 'bottlesConfirmed');
    render();
  }

  function clickJar(jarId) {
    const jar = state.jars.find((item) => item.jarId === jarId);
    if (!jar || jar.broken || jar.usedBy || state.resolving) return;

    if (state.stage === 'cards' && state.pendingTarget) {
      if (state.pendingTarget === 'check') {
        jar.revealed = true;
        const chance = getCheckChance();
        if (chance > 0 && Math.random() * 100 < chance) {
          const other = state.jars.filter((item) => item.jarId !== jarId && !item.broken && !item.revealed && !item.usedBy);
          if (other.length) sample(other).revealed = true;
        }
        log(`Проверка: «${jar.name}», эффект ${formatEffect(jar.value)}${chance ? ` (дополнительная проверка: ${chance}%)` : ''}.`);
        toast(`Открыто: ${jar.name} · ${formatEffect(jar.value)}`);
      } else if (state.pendingTarget === 'break') {
        jar.broken = true;
        state.skipPlayer = true;
        showExplosion();
        log(`Баночка «${jar.name}» разбита. Игрок пропускает выбор.`, true);
        setSpeech('Ха! Кажется, кто-то решил пропустить ход.');
      } else if (state.pendingTarget === 'roulette') {
        const pool = state.curse ? getBottlePool() : bottleData;
        const replacements = pool.filter((item) => item.id !== jar.id);
        const replacement = { ...sample(replacements.length ? replacements : bottleData), jarId: jar.jarId, revealed: false, broken: false, usedBy: null };
        Object.assign(jar, replacement);
        log('Рулетка изменила содержимое одной баночки.');
        toast('Содержимое баночки изменилось!');
      }
      state.pendingTarget = null;
      render();
      return;
    }

    if (state.stage !== 'picking') return;
    if (state.selectedJarIds.includes(jarId)) return;
    jar.usedBy = 'player';
    jar.revealed = true;
    state.selectedJarIds.push(jarId);

    if (jar.card && cards[jar.card]) {
      state.inventory[jar.card] =
        (state.inventory[jar.card] || 0) + 1;

      updateDiscardRequirement();

      log(`Получена карта «${cards[jar.card].name}»`, true);
      toast(`Получена карта «${cards[jar.card].name}»`);
    }

    setSpeech('Ты сделал свой выбор. Теперь посмотрим, что внутри.', 'playerChooses');
    state.playerChosen += 1;

    let effect = jar.value;
    if (state.mods.invert) effect *= -1;
    effect *= state.mods.multiplier;
    if (state.mods.noEffect) effect = 0;
    state.playerScore += effect;
    log(`Игрок выбрал «${jar.name}»: ${formatEffect(effect)} к счёту${state.mods.noEffect ? ' (эффект отменён)' : ''}.`);
    state.mods = { invert: false, multiplier: 1, noEffect: false };
    renderScoreboard();

    if (state.playerScore >= state.playerMax) {
      finishRound('loss', 'Твой счёт достиг лимита раньше ослика.');
      return;
    }

    if (state.playerChosen >= state.playerPicks) {
      // Do not discard yet: the donkey must take its turn first.
      resolveDonkeyTurn();
    } else {
      render();
      toast('Выбери ещё одну баночку.');
    }
  }

  function formatEffect(value) {
    return `${value > 0 ? '+' : ''}${value}`;
  }

  async function resolveDonkeyTurn() {
    if (state.resolving) return;
    state.stage = 'resolving';
    state.resolving = true;
    const remaining = state.jars.filter((item) => !item.broken && !item.usedBy);
    let picks = 1;
    let doubleChance = 0;
    if (state.donkeyDouble) {
      doubleChance = getDonkeyDoubleChance();
      if (Math.random() * 100 < doubleChance) picks = 2;
    }
    const selected = [];
    const pool = [...remaining];
    for (let i = 0; i < Math.min(picks, pool.length); i += 1) {
      const picked = pool.splice(randomInt(pool.length), 1)[0];
      if (picked) selected.push(picked);
    }
    setSpeech(selected.length > 1 ? 'О, сразу две! Интересно…' : 'Хм… беру вот эту.', 'donkeyChooses');
    render();
    await sleep(650);

    for (const jar of selected) {
      jar.usedBy = 'donkey';
      jar.revealed = true;
      let effect = jar.value;
      if (state.curse?.id === 'water') effect *= -1;
      state.donkeyScore += effect;
      render();
      setDonkeySprite('drink0');
      await sleep(1000);
      setDonkeySprite('drink1');
      await sleep(1000);
      setDonkeySprite(jar.value >= 5 ? 'drink2' : 'drink3');
      setSpeech(jar.value >= 5 ? 'Вот это мощный эликсир!' : 'Глоток сделан. Посмотрим на результат.', jar.value >= 5 ? 'donkeyDrinkStrong' : 'donkeyDrinkWeak');
      await sleep(1000);
      log(`Ослик выбрал «${jar.name}»: ${formatEffect(effect)} к его счёту${state.curse?.id === 'water' ? ' (проклятие развернуло эффект)' : ''}.`);
      renderScoreboard();
    }

    setDonkeySprite(donkeyWaitSprite());
    state.resolving = false;

    if (state.curse?.id === 'gigachat' && state.donkeyScore >= state.donkeyMax && state.donkeyScore < state.donkeyMax + 10) {
      state.donkeyScore = Math.max(0, state.donkeyMax - 6);
      log('Проклятие «Чисто гигачат»: оверкилла не хватило, счёт ослика отступил на 6.', true);
      toast('Для победы нужен перевес +10!');
    }

    renderScoreboard();
    const roundResult = state.donkeyScore >= state.donkeyMax
      ? { result: 'win', message: 'Ослик достиг своего лимита! Ты выиграл раунд.' }
      : { result: 'continue', message: selected.length ? 'Ослик сделал свой выбор. Раунд продолжается.' : 'Больше баночек не осталось.' };

    // A win raises the hand limit on the next level, so use that upcoming limit now.
    state.pendingLevelUp = roundResult.result === 'win';
    // Required exact order: donkey choice + complete animation, then resolve hand overflow.
    updateDiscardRequirement();
    if (state.discardNeeded > 0) {
      state.stage = 'discard';
      state.afterDiscard = { action: 'finishRound', ...roundResult };
      log(`После хода ослика рука превышает лимит на ${state.discardNeeded} карт. Удали лишние карты, чтобы продолжить.`, true);
      setSpeech('Мой ход окончен. Теперь освободи место в своей руке.', 'handOverflow');
      render();
      return;
    }
    finishRound(roundResult.result, roundResult.message);
  }

  function donkeyWaitSprite() {
    const ratio = state.donkeyScore / Math.max(1, state.donkeyMax);
    const index = ratio < .34 ? 0 : ratio < .67 ? 1 : 2;
    return `wait${index}`;
  }

  function finishRound(result, message) {
    state.resolving = false;
    state.pendingTarget = null;
    state.curse = null; // проклятие действует ровно один раунд
    state.whiteAllowed = null;

    if (result === 'win') {
      state.wins += 1;
      state.level += 1;
      state.pendingLevelUp = false;
      state.round = 1;
      state.newLevelPending = true;
      state.coins += 100;
      state.playerMax = Math.max(1, Math.round(state.playerMax * 1.3));
      state.donkeyMax = Math.max(1, Math.round(state.donkeyMax * 1.5));
      state.playerScore = 0;
      state.donkeyScore = 0;
      state.losses = 0;
      showExplosion();
      log(`Победа! Новый уровень ${state.level}; лимиты увеличены. Бонус +100 монет.`, true);
      openResult('win', 'Победа!', `${message} Следующий уровень: ${state.level}. Новый лимит ослика — ${state.donkeyMax}, твой лимит — ${state.playerMax}. Получено 100 монет.`);
      setSpeech('Ладно, в этот раз ты победил…');
    } else if (result === 'loss') {
      state.losses += 1;
      state.playerScore = 0;
      state.donkeyScore = 0;
      log(`Поражение ${state.losses}/3. Счёт раунда сброшен.`, true);
      if (state.losses >= 3) {
        openResult('reset', 'Три поражения', 'Начинаем с первого уровня. Монеты, карты, счёт и прогресс будут сброшены.');
        setSpeech('Начнём сначала. В этот раз будь внимательнее!');
      } else {
        openResult('loss', 'Раунд проигран', `${message} Попробуй ещё раз. До полного сброса осталось поражений: ${3 - state.losses}.`);
        setSpeech('Ничего, попробуем ещё раз.');
      }
    } else {
      log(message, false);
      advanceRound();
      render();
    }
    renderScoreboard();
    renderCards();
  }

  function openResult(type, title, message) {
    const modal = byId('resultModal');
    const symbol = byId('resultSymbol');
    const eyebrow = byId('resultEyebrow');
    symbol.textContent = type === 'win' ? '✦' : type === 'loss' ? '↻' : '⟲';
    eyebrow.textContent = type === 'win' ? 'НОВЫЙ УРОВЕНЬ' : type === 'loss' ? 'РАУНД ЗАВЕРШЁН' : 'ПРОГРЕСС СБРОШЕН';
    byId('resultTitle').textContent = title;
    byId('resultText').textContent = message;
    byId('resultContinueButton').textContent = type === 'reset' ? 'Начать сначала' : 'Продолжить';
    byId('resultContinueButton').dataset.resultType = type;
    modal.classList.remove('hidden');
  }

  function advanceRound() {
    if (state.newLevelPending) {
      state.round = 1;
      state.newLevelPending = false;
    } else {
      state.round += 1;
    }
    state.stage = 'preview';
    state.offer = [];
    state.jars = [];
    state.rerolls = 0;
    state.playerPicks = 1;
    state.playerChosen = 0;
    state.donkeyDouble = false;
    state.mods = { invert: false, multiplier: 1, noEffect: false };
    state.pendingTarget = null;
    state.skipPlayer = false;
    state.selectedJarIds = [];
    if (state.round > 1 && (state.round - 1) % 3 === 0) {
      state.curse = sample(curses);
      state.stage = 'curse';
      log(`Событие проклятия: «${state.curse.name}». Игрок должен принять его или заменить.`, true);
      setSpeech(`Появилось проклятие: ${state.curse.name}! Выбирай.`, `curse_${state.curse.id}`);
      setDonkeySprite('choice');
      render();
      return;
    }
    state.curse = null;
    setSpeech('Новый раунд! Посмотрим на флаконы.', 'previewStart');
    setDonkeySprite(donkeyWaitSprite());
    makeOffer();
  }

  function acceptCurse() {
    if (state.stage !== 'curse' || !state.curse) return;
    log(`Проклятие «${state.curse.name}» принято. Оно действует в следующем раунде.`, true);
    setSpeech(`Проклятие принято: ${state.curse.name}. Начнём.`, 'curseAccepted');
    state.stage = 'preview';
    makeOffer();
  }

  function rerollOffer() {
    if (state.stage !== 'preview') return;
    const cost = state.rerolls * 30;
    if (state.coins < cost) {
      toast(`Для смены набора нужно ${cost} монет.`);
      return;
    }
    state.coins -= cost;
    state.rerolls += 1;
    const pool = getBottlePool();
    state.offer = drawFromPool(pool, 3);
    if (state.curse?.id === 'roulette') state.offer[0] = { ...bottleById('nova'), instanceId: `${Date.now()}-nova` };
    log(cost ? `Набор эликсиров изменён за ${cost} монет.` : 'Бесплатная смена набора эликсиров.');
    setSpeech('Флаконы изменились. Посмотри внимательнее.', 'bottlesChanged');
    render();
  }

  function rerollCurse() {
    if (!state.curse || state.stage !== 'curse') return;
    if (state.coins < 200) { toast('Для смены проклятия нужно 200 монет.'); return; }
    state.coins -= 200;
    const available = curses.filter((item) => item.id !== state.curse.id);
    state.curse = sample(available);
    log(`Проклятие заменено на «${state.curse.name}» за 200 монет.`, true);
    setSpeech(`Новое проклятие: ${state.curse.name}.`, `curse_${state.curse.id}`);
    render();
  }

  function startPicking() {
    if (state.stage !== 'cards' || state.resolving) return;
    if (state.pendingTarget) {
      toast('Сначала выбери баночку для активированной карты.');
      return;
    }
    if (state.skipPlayer) {
      state.stage = 'picking';
      state.playerChosen = 0;
      render();
      resolveDonkeyTurn();
      return;
    }
    state.stage = 'picking';
    state.playerChosen = 0;
    state.selectedJarIds = [];
    render();
    setSpeech(state.playerPicks === 2 ? 'Облысение' : 'Пики точеные или хуй дрочёные?');
  }

  function restartGame() {
    byId('menuOverlay').classList.add('hidden');
    Object.assign(state, {
      level: 1, pendingLevelUp: false, round: 1, coins: 120, wins: 0, losses: 0,
      playerScore: 0, donkeyScore: 0, playerMax: 10, donkeyMax: 10,
      stage: 'preview', offer: [], jars: [], rerolls: 0, curse: null,
      whiteAllowed: null, playerPicks: 1, playerChosen: 0, donkeyDouble: false,
      mods: { invert: false, multiplier: 1, noEffect: false }, pendingTarget: null,
      skipPlayer: false, resolving: false, selectedJarIds: [], discardNeeded: 0, afterDiscard: null,
      newLevelPending: false, showHandInPreview: false, log: [],
    });
    Object.keys(state.inventory).forEach((id) => { state.inventory[id] = 0; });
    byId('resultModal').classList.add('hidden');
    setSpeech('Зал органов', 'menuStart');
    log('Новая игра началась. Удачи!');
    makeOffer();
  }

  function bottleMarkup(item) {
    const isPositive = item.value > 0;
    return `<div class="table-object bottle-object" style="--liquid:${item.color};--liquid-light:${item.light};--bottle-glow:${item.color}55">
      <div class="bottle-art"><img class="bottle-sprite" data-sprite-group="bottles" data-sprite-id="${item.id}" alt=""><span class="sprite-fallback bottle-fallback">${item.glyph}</span></div>
      <span class="bottle-name">${escapeHtml(item.name)}</span>
      <span class="bottle-effect ${isPositive ? 'effect-positive' : 'effect-negative'}">${formatEffect(item.value)}</span>
    </div>`;
  }

  function jarMarkup(jar, index) {
    const active = state.stage === 'picking' && !jar.broken && !jar.usedBy;
    const status = jar.broken ? 'Разбита' : jar.usedBy === 'player' ? 'Выбор игрока' : jar.usedBy === 'donkey' ? 'Выбор ослика' : jar.revealed ? 'Открыта' : 'Содержимое скрыто';
    const revealedClass = jar.revealed ? 'revealed' : '';
    const selectedClass = jar.usedBy === 'player' ? 'selected' : '';
    const usedClass = jar.usedBy === 'donkey' ? 'used' : '';
    const brokenClass = jar.broken ? 'broken' : '';
    const canTarget = state.stage === 'cards' && state.pendingTarget && !jar.broken && !jar.usedBy;
    const actionable = active || canTarget;
    return `<button type="button" class="table-object jar-object ${revealedClass} ${selectedClass} ${usedClass} ${brokenClass} ${actionable ? 'interactive' : ''}" data-jar-id="${jar.jarId}" ${actionable ? '' : 'disabled'} style="--liquid:${jar.color}88">
      <span class="jar-art"><img class="jar-sprite" data-sprite-group="jars" data-sprite-id="default" alt=""><span class="sprite-fallback jar-fallback">${jar.glyph}</span></span>
      <span class="jar-name">${jar.revealed ? escapeHtml(jar.name) : `Баночка ${index + 1}`}</span>
      <span class="jar-effect ${jar.revealed ? 'is-revealed' : ''}">${jar.broken ? '×' : jar.revealed ? formatEffect(jar.value) : '?'}</span>
      <span class="jar-status">${escapeHtml(status)}</span>
    </button>`;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }

  function renderStage() {
    const container = byId('stageContent');
    const title = byId('phaseTitle');
    const subtitle = byId('phaseSubtitle');
    const eyebrow = byId('phaseEyebrow');
    const roundPill = byId('roundPill');
    roundPill.textContent = `РАУНД ${state.round}`;

    if (state.stage === 'menu') {
      container.innerHTML = '';
      eyebrow.textContent = 'DONKEY GOD ASHOT TRICK';
      title.textContent = '';
      subtitle.textContent = '';
    } else if (state.stage === 'curse') {
      eyebrow.textContent = 'СОБЫТИЕ ОСЛИКА';
      title.textContent = 'Проклятие нового раунда';
      subtitle.textContent = 'Прими новое правило или потрать монеты, чтобы заменить его.';
      container.innerHTML = `<div class="curse-event-card">
        <div class="curse-event-mark">☠</div>
        <div class="eyebrow">ПРОКЛЯТИЕ · РАУНД ${state.round}</div>
        <h3>${escapeHtml(state.curse?.name || 'Неизвестное проклятие')}</h3>
        <p>${escapeHtml(state.curse?.description || '')}</p>
        <div class="curse-event-actions">
          <button type="button" class="button button-ghost" id="changeCurseButton" ${state.coins < 200 ? 'disabled' : ''}>Заменить · 200 ◈</button>
          <button type="button" class="button button-primary" id="acceptCurseButton">Принять проклятие</button>
        </div>
      </div>`;
      byId('changeCurseButton').addEventListener('click', rerollCurse);
      byId('acceptCurseButton').addEventListener('click', acceptCurse);
    } else if (state.stage === 'preview') {
      eyebrow.textContent = 'НОВЫЙ РАУНД';
      title.textContent = 'Выбери набор эликсиров';
      subtitle.textContent = 'Три флакона на столе. Подтверди набор, чтобы открыть этап баночек.';
      const cost = state.rerolls * 30;
      container.innerHTML = `<p class="stage-instruction">Набор раунда — все три флакона попадут на стол.</p>
        <div class="bottle-grid">${state.offer.map(bottleMarkup).join('')}</div>
        <div class="offer-actions">
          <button type="button" class="button button-ghost" id="rerollOfferButton" ${state.coins < cost ? 'disabled' : ''}>↻ Сменить набор</button>
          <span class="reroll-info">${cost === 0 ? 'Первая смена бесплатна' : `Следующая смена: ${cost} ◈`}</span>
          <button type="button" class="button button-ghost inspect-hand-button" id="toggleHandPreviewButton" ${inventoryTotal() === 0 ? 'disabled' : ''}>${state.showHandInPreview ? 'Скрыть карты' : `Посмотреть карты · ${inventoryTotal()}`}</button>
          <button type="button" class="button button-primary" id="confirmOfferButton">Подтвердить набор</button>
        </div>`;
      byId('rerollOfferButton').addEventListener('click', rerollOffer);
      byId('toggleHandPreviewButton').addEventListener('click', () => { state.showHandInPreview = !state.showHandInPreview; render(); });
      byId('confirmOfferButton').addEventListener('click', confirmOffer);
    } else if (state.stage === 'cards') {
      eyebrow.textContent = 'ПОДГОТОВКА';
      title.textContent = 'Карты и скрытые баночки';
      subtitle.textContent = 'Сыграй карты из руки или переходи к выбору баночек.';
      const targetText = state.pendingTarget === 'check' ? 'Выбери баночку для проверки.' : state.pendingTarget === 'break' ? 'Выбери баночку, которую нужно разбить.' : state.pendingTarget === 'roulette' ? 'Выбери баночку для замены.' : 'Баночки скрывают свои эффекты.';
      container.innerHTML = `<p class="stage-instruction">${targetText}</p>
        <div class="jar-grid">${state.jars.map(jarMarkup).join('')}</div>
        <div class="offer-actions"><button type="button" class="button button-primary" id="startPickingButton">${state.skipPlayer ? 'Пропустить мой выбор' : `Начать выбор (${state.playerPicks} ${state.playerPicks === 1 ? 'баночка' : 'баночки'})`}</button></div>`;
      byId('startPickingButton').addEventListener('click', startPicking);
      container.querySelectorAll('[data-jar-id]').forEach((button) => button.addEventListener('click', () => clickJar(button.dataset.jarId)));
    } else if (state.stage === 'discard') {
      eyebrow.textContent = 'ПЕРЕПОЛНЕНА КОЛОДА';
      title.textContent = 'Освободи место для карт';
      subtitle.textContent = 'Ход ослика и его анимация завершены. Теперь освободи место перед следующим раундом.';
      container.innerHTML = `<div class="phase-seal">✕</div><p class="stage-instruction discard-instruction">Уничтожь ещё <strong>${state.discardNeeded}</strong> карт · В руке: ${inventoryTotal()} / ${inventoryLimit()}</p>`;
    } else if (state.stage === 'picking') {
      eyebrow.textContent = 'ВЫБОР БАНОЧЕК';
      title.textContent = 'Твой ход';
      subtitle.textContent = 'Выбери одну из баночек на столе. Затем свой ход сделает ослик.';
      const remaining = state.jars.filter((item) => !item.broken && !item.usedBy).length;
      const left = Math.max(0, state.playerPicks - state.playerChosen);
      container.innerHTML = `<p class="stage-instruction">Осталось выбрать: <span class="selection-count">${left}</span> · Доступно баночек: ${remaining}</p>
        <div class="jar-grid">${state.jars.map(jarMarkup).join('')}</div>`;
      container.querySelectorAll('[data-jar-id]').forEach((button) => button.addEventListener('click', () => clickJar(button.dataset.jarId)));
    } else {
      eyebrow.textContent = 'ХОД ОСЛИКА';
      title.textContent = 'Ослик выбирает…';
      subtitle.textContent = 'Смотрим, какая баночка ему попадётся.';
      container.innerHTML = `<p class="stage-instruction">Выбор соперника и подсчёт эффектов.</p><div class="jar-grid">${state.jars.map(jarMarkup).join('')}</div>`;
    }
  }

  function renderCards() {
    const grid = byId('cardGrid');
    const hasCards = inventoryTotal() > 0;
    const previewHand = state.stage === 'preview' && state.showHandInPreview;
    const show = (state.stage === 'cards' || state.stage === 'discard' || previewHand) && hasCards;
    const panel = byId('cardsPanel');
    panel?.classList.toggle('cards-hidden', !show);
    panel?.classList.toggle('preview-hand', previewHand);
    byId('cardCapacity').textContent = `${inventoryTotal()} / ${inventoryLimit()}`;
    byId('cardHint').textContent = state.stage === 'discard'
      ? `После хода ослика · уничтожь ${state.discardNeeded} лишних карт` 
      : previewHand ? 'Просмотр руки · карты пока нельзя разыграть' : 'Твоя рука · нажми на карту, чтобы сыграть';

    const hand = [];
    Object.entries(cards).forEach(([id, meta]) => {
      const count = state.inventory[id] || 0;
      for (let copy = 0; copy < count; copy += 1) hand.push({ id, meta, copy });
    });
    const mid = (hand.length - 1) / 2;

    grid.innerHTML = hand.map(({ id, meta, copy }, index) => {
      const allowed = currentCardAllowed(id);
      const usable = cardCanBeUsed(id);
      const active = (id === 'matador' && state.mods.invert) || (id === 'boost' && state.mods.multiplier > 1) || (id === 'zakus' && state.mods.noEffect) || (id === 'donkeyDouble' && state.donkeyDouble) || (id === 'sixseven' && state.playerPicks === 2);
      const blocked = state.stage !== 'discard' && !allowed;
      const title = `${meta.name}: ${meta.description} Минимальный счёт: ${meta.min}.`;
      const canDiscard = state.stage === 'discard';
      const inspectOnly = previewHand;
      const clickable = canDiscard ? true : !inspectOnly && usable;
      const stateLabel = canDiscard ? 'Уничтожить' : inspectOnly ? 'Просмотр' : blocked ? 'Запрещена' : getScoreLevel() < meta.min ? `Счёт ${meta.min}+` : 'Сыграть';
      const fanAngle = (index - mid) * (hand.length > 6 ? 3.2 : 5.2);
      const fanLift = -Math.abs(index - mid) * (hand.length > 6 ? 2.2 : 4.2);
      return `<button type="button" class="game-card hand-card ${active ? 'active-card' : ''} ${blocked ? 'blocked-card' : ''} ${canDiscard ? 'discard-choice' : ''} ${inspectOnly ? 'inspect-only' : ''}"
        data-card-id="${id}" data-copy="${copy}" style="--fan-angle:${fanAngle}deg;--fan-lift:${fanLift}px;--fan-index:${index}"
        title="${escapeHtml(title)}" aria-label="${escapeHtml(meta.name)} — ${stateLabel}" ${clickable ? '' : 'disabled'}>
        <span class="game-card-art"><img data-sprite-group="cards" data-sprite-id="${id}" alt=""><span class="sprite-fallback card-fallback">${meta.icon}</span></span>
        <span class="hand-card-label">${escapeHtml(meta.name)}</span>
        <span class="hand-card-state">${canDiscard ? 'УНИЧТОЖИТЬ' : active ? 'АКТИВНА' : stateLabel}</span>
      </button>`;
    }).join('');

    grid.querySelectorAll('[data-card-id]').forEach((button) => {
      button.addEventListener('pointerdown', () => button.classList.add('is-pressed'), { passive: true });
      button.addEventListener('pointerup', () => window.setTimeout(() => button.classList.remove('is-pressed'), 120));
      button.addEventListener('pointercancel', () => button.classList.remove('is-pressed'));
      button.addEventListener('pointerleave', () => button.classList.remove('is-pressed'));
      button.addEventListener('click', () => {
        if (cardActionPending || button.disabled) return;
        if (state.stage === 'discard') {
          cardActionPending = true;
          button.classList.add('card-discarded');
          window.setTimeout(() => {
            cardActionPending = false;
            discardCard(button.dataset.cardId);
          }, 190);
        } else if (state.stage === 'cards') {
          cardActionPending = true;
          button.classList.add('card-playing');
          window.setTimeout(() => {
            cardActionPending = false;
            useCard(button.dataset.cardId);
          }, 190);
        }
      });
    });
    bindInlineSprites(grid);
  }

  function renderCurse() {
    // Curse acceptance is a standalone phase, not a banner attached to bottle preview.
    byId('curseBanner').classList.add('hidden');
  }

  function renderScoreboard() {
    byId('levelValue').textContent = state.level;
    byId('roundValue').textContent = state.round;
    byId('coinsValue').textContent = state.coins;
    byId('levelChip').textContent = `LVL ${state.level}`;
    byId('winsValue').textContent = state.wins;
    byId('lossesValue').textContent = state.losses;
    byId('donkeyScoreText').textContent = `${formatEffect(state.donkeyScore)} / ${state.donkeyMax}`;
    byId('playerScoreText').textContent = `${formatEffect(state.playerScore)} / ${state.playerMax}`;
    byId('donkeyScoreNumber').textContent = state.donkeyScore;
    byId('playerScoreNumber').textContent = state.playerScore;
    byId('donkeyMeter').style.width = `${clamp((state.donkeyScore / state.donkeyMax) * 100, 0, 100)}%`;
    byId('playerMeter').style.width = `${clamp((state.playerScore / state.playerMax) * 100, 0, 100)}%`;
  }

  function renderLog() {
    const node = byId('eventLog');
    node.innerHTML = state.log.length
      ? state.log.map((entry) => `<p class="log-entry ${entry.important ? 'important' : ''}">${escapeHtml(entry.message)}</p>`).join('')
      : '<p class="log-entry">Пока нет событий.</p>';
  }

  function render() {
    renderScoreboard();
    renderCurse();
    renderStage();
    renderCards();
    bindInlineSprites(document);
    renderLog();
    byId('restartButton').disabled = false;
  }

  byId('resultContinueButton').addEventListener('click', () => {
    const type = byId('resultContinueButton').dataset.resultType;
    byId('resultModal').classList.add('hidden');
    if (type === 'reset') {
      restartGame();
      return;
    }
    advanceRound();
  });
  byId('restartButton').addEventListener('click', () => {
    if (window.confirm('Начать новую игру? Текущий прогресс будет сброшен.')) restartGame();
  });
  byId('clearLogButton').addEventListener('click', () => {
    state.log = [];
    renderLog();
  });

  // Если отдельные спрайты ослика отсутствуют, браузер покажет emoji-заглушку.
  byId('donkeySprite').addEventListener('error', (event) => { event.currentTarget.style.display = 'none'; byId('donkeyFallback').style.display = 'block'; });
  byId('tableSprite').addEventListener('error', (event) => { event.currentTarget.style.display = 'none'; });
  byId('effectSprite').addEventListener('error', (event) => { event.currentTarget.classList.add('hidden'); });

  function startGameFromMenu() {
    byId('menuOverlay').classList.add('hidden');
    startBackgroundMusic();
    state.stage = 'preview';
    setSpeech('Ну что, посмотрим, что тут у нас…', 'menuStart');
    log('Игра началась. Флаконы готовы к выбору!');
    makeOffer();
  }

  byId('menuStartButton').addEventListener('click', startGameFromMenu);
  byId('menuRulesButton').addEventListener('click', () => {
    byId('menuRules').classList.toggle('hidden');
  });

  applySceneSprites();
  render();
  log('Стол ожидает игрока.');
})();


