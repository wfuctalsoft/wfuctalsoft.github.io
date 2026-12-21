/*
  SPRITE / VOICE / MUSIC CONFIGURATION
  Put the image and audio files into the `sprites` folder next to index.html.
  A value may be just a file name or a relative path such as `sprites/my-file.png`.
  Leave a value empty to use the built-in visual fallback or remain silent.

  Image proportions expected by the scene:
  - cards: portrait 3:4 (each copy is rendered as its own playing card)
  - bottles: portrait artwork; all bottles share a fixed display width and keep natural ratio
  - jars: square 1:1
  - explosion: square 1:1 GIF
*/
window.GAME_SPRITES = {
  background: "background.jpg",
  table: "table.png",
  donkey: {
    wait: ["osel_wait_0.png", "osel_wait_1.png", "osel_wait_2.png"],
    drink: ["osel_drink_0.png", "osel_drink_1.png", "osel_drink_strong.png", "osel_drink_weak.png"],
    choice: "osel_choice.png"
  },
  explosion: "explosion.gif",
  jars: {
    default: "bottle.png"
  },
  bottles: {
    vips: "vips.png", saperavi: "saperavi.png", mors: "mors.png", kisel: "kisel.png", skandinavia: "skandinavia.png", four_waters: "four_waters.png",
    kvass_yach: "kvass_yach.png", kvass_och: "kvass_och.png", five_lakes: "five_lakes.png", red_finch: "red_finch.png", cucumber: "cucumber.png", child_sham: "child_sham.png",
    baltika_0: "baltika_0.png", baltika_1: "baltika_1.png", baltika_2: "baltika_2.png", baltika_3: "baltika_3.png", baltika_4: "baltika_4.png", 
    baltika_5: "baltika_5.png", baltika_6: "baltika_6.png", baltika_7: "baltika_7.png", baltika_8: "baltika_8.png", baltika_9: "baltika_9.png", 
    tsar: "tsar.png"
  },
  cards: {
    check: "card_check.png", matador: "card_matadora.png", sixseven: "card_six_seven.png", donkeyDouble: "card_after_first_and_second.png", boost: "card_after_first_dont_eat.png",
    megabox: "card_megabox.png", break: "card_little_break.png", zakus: "card_eat.png", roulette: "card_roulette_anusnet.png"
  }
};

/*
  Background music and voice-over.
  Configure audio filenames here; all paths are resolved relative to `sprites/`.
  Music starts after the player presses START (browser autoplay restriction).
*/
window.GAME_AUDIO = {
  backgroundMusic: "main.mp3",
  musicVolume: 0.32,
  voiceVolume: 0.9
};

/*
  Editable donkey lines. `text` replaces the fallback subtitle and `audio`
  optionally plays a matching voice clip. Add your own files in sprites/.
*/
window.GAME_DIALOGUE = {
  menuStart: { text: "Иди нахуй", audio: "" },
  previewStart: { text: "За боруссию", audio: "" },
  bottlesChanged: { text: "Просто Ишак", audio: "" },
  bottlesConfirmed: { text: "Проебут как всегда", audio: "" },
  playerChooses: { text: "Проебут как всегда", audio: "" },
  donkeyChooses: { text: "Меня везут в черный дельфин", audio: "" },
  donkeyDrinkWeak: { text: "Тебе ебало набить?", audio: "" },
  donkeyDrinkStrong: { text: "КАЙФ", audio: "" },
  curseAccepted: { text: "СОСАТЬ", audio: "" },

  card_check: { text: "Золотой дождь", audio: "" },
  card_matador: { text: "Матадора", audio: "" },
  card_sixseven: { text: "Я один из не многих кто за Арсосал", audio: "" },
  card_donkeyDouble: { text: "Я сру", audio: "" },
  card_boost: { text: "Пиздец хачи", audio: "" },
  card_megabox: { text: "Я газанул в трусы", audio: "" },
  card_break: { text: "Ебать ЛОХ", audio: "" },
  card_zakus: { text: "Ты хуина,блидина твоя мать скатина\nА батя обосанная псина", audio: "" },
  card_roulette: { text: "Я еду в бусике", audio: "" },

  curse_sober: { text: "Ебать анус", audio: "" },
  curse_poseidon: { text: "Собачьи колбаски", audio: "" },
  curse_roulette: { text: "Че смешнова лошадь!", audio: "" },
  curse_water: { text: "Русик погнали в DONKEY GOD ASHOT TRICK", audio: "" },
  curse_tax: { text: "67", audio: "" },
  curse_whitelist: { text: "DELIBON", audio: "" },
  curse_gigachat: { text: "Ты кому именно?", audio: "" }
};

window.GAME_DIALOGUE.handOverflow = { text: "Че смешнова лошадь!", audio: "" };
