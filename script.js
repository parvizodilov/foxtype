const dictionaries = {
  uz: [
    "dastur", "kod", "ekran", "klaviatura", "tezlik", "vaqt", "mantiq",
    "internet", "tizim", "fayl", "oyna", "tugma", "rang", "matn", "harf",
    "soz", "natija", "mashq", "xato", "togri", "boshlash", "yozish",
    "sahifa", "dizayn", "uslub", "holat", "raqam", "hisob", "brauzer",
    "server", "tarmoq", "xotira", "kursor", "rejim", "tanlov", "yordam",
    "loyiha", "goya", "harakat", "marra", "rekord", "chaqmoq", "ritm",
    "bilim", "ilova", "asos", "qadam", "ishonch", "quvvat", "maqsad",
    "kitob", "maktab", "ustoz", "talaba", "hayot", "dunyo", "shahar",
    "vatan", "quyosh", "osmon", "yulduz", "shamol", "yomgir", "daryo",
    "tog", "bog", "daraxt", "gul", "meva", "non", "suv", "choy", "olma",
    "uy", "xona", "eshik", "deraza", "stol", "stul", "qalam", "daftar",
    "qogoz", "chiroq", "soat", "kun", "tun", "tong", "kecha", "bugun",
    "ertaga", "hafta", "yil", "fasl", "bahor", "yoz", "kuz", "qish",
    "doim", "yangi", "eski", "katta", "kichik", "uzun", "qisqa", "baland",
    "past", "yaxshi", "yomon", "oson", "qiyin", "tiniq", "yorug", "issiq",
    "sovuq", "shirin", "toza", "kuchli", "chaqqon", "aqlli", "sodiq",
    "mehnat", "orzu", "umid", "baxt", "omad", "zafar", "goyat", "foyda",
    "fikr", "savol", "javob", "xabar", "ovoz", "musiqa", "rasm", "video",
    "kamera", "telefon", "kompyuter", "sichqoncha", "monitor", "quvvat",
    "batareya", "signal", "ulash", "saqlash", "ochish", "yopish", "topish"
  ],
  en: [
    "code", "speed", "keyboard", "screen", "system", "logic", "design",
    "focus", "typing", "world", "future", "simple", "modern", "create",
    "build", "power", "light", "dark", "theme", "record", "score", "time",
    "quick", "smart", "clean", "start", "level", "combo", "flash", "pulse",
    "flow", "track", "pixel", "style", "input", "click", "shift", "space",
    "frame", "spark", "cloud", "turbo", "sharp", "fluid", "scale", "about",
    "above", "after", "again", "against", "almost", "alone", "along",
    "already", "always", "among", "animal", "answer", "appear", "around",
    "arrive", "artist", "become", "before", "begin", "behind", "believe",
    "better", "between", "beyond", "board", "brain", "branch", "bright",
    "bring", "broad", "broken", "brother", "budget", "camera", "campus",
    "center", "chance", "change", "charge", "choice", "choose", "circle",
    "city", "clear", "close", "coffee", "collect", "color", "common",
    "company", "compare", "control", "corner", "country", "course", "cover",
    "craft", "credit", "cross", "crowd", "custom", "cycle", "daily",
    "dance", "danger", "decide", "deep", "define", "degree", "demand",
    "detail", "device", "direct", "doctor", "dollar", "double", "dream",
    "drive", "earth", "effect", "effort", "energy", "engine", "enough",
    "enter", "equal", "error", "escape", "event", "every", "exact", "exist",
    "expert", "export", "extend", "fabric", "factor", "family", "famous"
  ],
  ru: [
    "код", "экран", "текст", "время", "скорость", "система", "логика",
    "файл", "окно", "кнопка", "цвет", "буква", "слово", "результат",
    "ошибка", "верно", "старт", "дизайн", "стиль", "цифра", "браузер",
    "сервер", "сеть", "память", "курсор", "режим", "выбор", "проект",
    "идея", "ритм", "рекорд", "молния", "фокус", "темп", "клавиша", "звук",
    "сила", "уровень", "линия", "поток", "сигнал", "кадр", "форма", "город",
    "страна", "земля", "небо", "солнце", "ветер", "дождь", "снег", "река",
    "море", "гора", "лес", "дерево", "цветок", "книга", "школа", "урок",
    "знание", "наука", "мысль", "вопрос", "ответ", "письмо", "голос",
    "музыка", "карта", "дорога", "мост", "дом", "комната", "дверь", "стол",
    "стул", "лампа", "часы", "день", "ночь", "утро", "вечер", "неделя",
    "месяц", "весна", "лето", "осень", "зима", "работа", "дело", "труд",
    "цель", "мечта", "успех", "победа", "шанс", "опыт", "навык", "практика",
    "новый", "старый", "быстрый", "точный", "чистый", "яркий", "тихий",
    "громкий", "сильный", "умный", "простой", "сложный", "важный", "главный",
    "прямой", "ровный", "теплый", "холодный", "свежий", "легкий", "живой",
    "делать", "писать", "читать", "искать", "создать", "менять", "строить",
    "играть", "думать", "знать", "видеть", "слышать", "начать", "закрыть",
    "открыть", "собрать", "проверить", "показать", "сохранить", "запустить"
  ],
  code: [
    "const", "let", "var", "function", "return", "display", "flex", "grid",
    "margin", "padding", "color", "border", "radius", "hover", "active",
    "document", "window", "console", "array", "object", "string", "number",
    "boolean", "async", "await", "import", "export", "class", "style",
    "button", "input", "header", "footer", "section", "canvas", "event",
    "query", "fetch", "promise", "filter", "reduce", "render", "state",
    "props", "effect", "module", "script", "shadow", "zindex", "opacity",
    "transform", "transition", "keyframes", "localStorage", "innerText",
    "addEventListener", "classList", "createElement", "appendChild", "length"
  ]
};

const keyboardLayouts = {
  latin: [
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
    ["z", "x", "c", "v", "b", "n", "m"],
    [" "]
  ],
  ru: [
    ["й", "ц", "у", "к", "е", "н", "г", "ш", "щ", "з", "х", "ъ"],
    ["ф", "ы", "в", "а", "п", "р", "о", "л", "д", "ж", "э"],
    ["я", "ч", "с", "м", "и", "т", "ь", "б", "ю"],
    [" "]
  ]
};

const achievementsList = [
  { id: "first", title: "Birinchi qadam", desc: "Ilk mashqni muvaffaqiyatli yakunlang" },
  { id: "perfect", title: "100% Aniqlik", desc: "Birorta xatosiz testni tugating" },
  { id: "fast60", title: "Tezkor barmoqlar", desc: "60+ WPM tezlikka chiqing" },
  { id: "fast90", title: "Chaqmoq tezligi", desc: "90+ WPM tezlikka chiqing" },
  { id: "combo10", title: "Kombo Ustasi", desc: "Ketma-ket 10 ta so'zni xatosiz yozing" },
  { id: "hardcore", title: "Hardcore G'olib", desc: "Hardcore rejimida xato qilmay tugating" }
];

// DOM elementlar
const appCard = document.getElementById("app-card");
const toastEl = document.getElementById("toast");
const wordsTrack = document.getElementById("words-track");
const wordsBox = document.getElementById("words");
const caretEl = document.getElementById("caret");
const ghostCaretEl = document.getElementById("ghost-caret");
const timerEl = document.getElementById("timer");
const timerLabel = document.getElementById("timer-label");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const comboEl = document.getElementById("combo");
const progressBar = document.getElementById("progress-bar");
const hintText = document.getElementById("hint-text");
const zenFinishBtn = document.getElementById("zen-finish-btn");
const restartBtn = document.getElementById("restart-btn");
const langBtns = document.querySelectorAll("#lang-modes .pill-btn");
const typeBtns = document.querySelectorAll("#test-type .pill-btn");
const timeModesGroup = document.getElementById("time-modes");
const wordModesGroup = document.getElementById("word-modes");
const modeBtns = document.querySelectorAll("#time-modes .pill-btn");
const wordBtns = document.querySelectorAll("#word-modes .pill-btn");
const themeBtns = document.querySelectorAll("#theme-switcher .pill-btn");
const punctBtn = document.getElementById("punct-btn");
const numBtn = document.getElementById("num-btn");
const customBtn = document.getElementById("custom-btn");
const ghostBtn = document.getElementById("ghost-btn");
const soundBtn = document.getElementById("sound-btn");
const hardcoreBtn = document.getElementById("hardcore-btn");
const badgesBtn = document.getElementById("badges-btn");
const historyBtn = document.getElementById("history-btn");
const settingsBtn = document.getElementById("settings-btn");
const xpBadge = document.getElementById("xp-badge");
const lvlText = document.getElementById("lvl-text");
const xpFill = document.getElementById("xp-fill");
const streakBadge = document.getElementById("streak-badge");
const streakText = document.getElementById("streak-text");
const wpmChart = document.getElementById("wpm-chart");
const keyboardEl = document.getElementById("virtual-keyboard");

const gameView = document.getElementById("game-view");
const resultView = document.getElementById("result-view");
const newRecordBadge = document.getElementById("new-record-badge");
const xpEarnedBadge = document.getElementById("xp-earned-badge");
const rankTitle = document.getElementById("rank-title");
const finalWpm = document.getElementById("final-wpm");
const finalAcc = document.getElementById("final-acc");
const finalBest = document.getElementById("final-best");
const finalCombo = document.getElementById("final-combo");
const detailRaw = document.getElementById("detail-raw");
const detailChars = document.getElementById("detail-chars");
const detailMode = document.getElementById("detail-mode");
const heatmapBox = document.getElementById("heatmap-box");
const heatmapKeys = document.getElementById("heatmap-keys");
const practiceMistakesBtn = document.getElementById("practice-mistakes-btn");
const shareBtn = document.getElementById("share-btn");
const resultRestart = document.getElementById("result-restart");

const historyModal = document.getElementById("history-modal");
const historyList = document.getElementById("history-list");
const historyAvg = document.getElementById("history-avg");
const closeHistoryBtn = document.getElementById("close-history");
const clearHistoryBtn = document.getElementById("clear-history");

const customModal = document.getElementById("custom-modal");
const customTextarea = document.getElementById("custom-textarea");
const closeCustomBtn = document.getElementById("close-custom");
const clearCustomBtn = document.getElementById("clear-custom");
const applyCustomBtn = document.getElementById("apply-custom");

const badgesModal = document.getElementById("badges-modal");
const badgesGrid = document.getElementById("badges-grid");
const profileXpInfo = document.getElementById("profile-xp-info");
const closeBadgesBtn = document.getElementById("close-badges");

const settingsModal = document.getElementById("settings-modal");
const closeSettingsBtn = document.getElementById("close-settings");
const fontSizeBtns = document.querySelectorAll("#set-font-size .mini-btn");
const caretStyleBtns = document.querySelectorAll("#set-caret-style .mini-btn");
const smoothCaretBtn = document.getElementById("set-smooth-caret");
const showKbBtn = document.getElementById("set-show-kb");
const focusModeBtn = document.getElementById("set-focus-mode");
const shakeBtn = document.getElementById("set-shake");
const resetAllDataBtn = document.getElementById("reset-all-data");

// Sozlamalar (LocalStorage)
const defaultSettings = {
  fontSize: 25,
  caretStyle: "line", // "line" | "underline" | "block"
  smoothCaret: true,
  showKeyboard: true,
  focusMode: true,
  shakeOnError: true
};

let settings = { ...defaultSettings, ...JSON.parse(localStorage.getItem("foxtype-settings") || "{}") };

function saveSettings() {
  localStorage.setItem("foxtype-settings", JSON.stringify(settings));
}

function applySettings() {
  wordsBox.style.fontSize = `${settings.fontSize}px`;
  caretEl.classList.toggle("no-smooth", !settings.smoothCaret);
  caretEl.classList.toggle("caret-block", settings.caretStyle === "block");
  keyboardEl.classList.toggle("hidden", !settings.showKeyboard);

  if (!settings.focusMode) appCard.classList.remove("focus-mode");

  // Modal tugmalarini sinxronlash
  fontSizeBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.val) === settings.fontSize));
  caretStyleBtns.forEach((b) => b.classList.toggle("active", b.dataset.val === settings.caretStyle));

  const setToggle = (btn, val) => {
    btn.classList.toggle("active", val);
    btn.innerText = val ? "ON" : "OFF";
  };
  setToggle(smoothCaretBtn, settings.smoothCaret);
  setToggle(showKbBtn, settings.showKeyboard);
  setToggle(focusModeBtn, settings.focusMode);
  setToggle(shakeBtn, settings.shakeOnError);

  requestAnimationFrame(() => {
    moveCaretTo(caretEl, charIndex, true);
    if (ghostLevels[ghostIdx] !== "OFF") moveCaretTo(ghostCaretEl, ghostIndex, false);
  });
}

let currentLang = "uz";
let testType = "time";
let timeMode = "30";
let wordCount = 25;
let totalWordsInTest = 25;
let maxTime = 30;
let timeLeft = 30;
let zenElapsed = 0;
let startTime = null;
let timer = null;
let ghostTimer = null;
let isTyping = false;
let charIndex = 0;
let ghostIndex = 0;
let totalTyped = 0;
let correctTyped = 0;
let combo = 0;
let maxCombo = 0;
let wordHasError = false;
let hardcoreMode = false;
let punctuationMode = false;
let numbersMode = false;
let customText = "";
let wpmHistory = [];
let missedMap = {};
let missedWordsSet = new Set();
let lastMissedWords = [];
let lastResult = null;

const soundProfiles = ["Mech", "Type", "Pop", "OFF"];
let soundIdx = 0;

const ghostLevels = ["OFF", 40, 60, 80, "Best"];
let ghostIdx = 0;

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playKeySound(isError = false) {
  const profile = soundProfiles[soundIdx];
  if (profile === "OFF") return;
  if (!audioCtx) audioCtx = new AudioCtx();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  const now = audioCtx.currentTime;

  if (isError) {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.045);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
  } else if (profile === "Mech") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.04);
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
  } else if (profile === "Type") {
    osc.type = "square";
    osc.frequency.setValueAtTime(860, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.025);
    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
  } else if (profile === "Pop") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.035);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
  }

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

function showToast(msg) {
  toastEl.innerText = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.add("hidden"), 3000);
}

function getDateKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function updateStreakUI() {
  const data = JSON.parse(localStorage.getItem("foxtype-streak") || '{"count":0,"lastDate":""}');
  const today = getDateKey(0);
  const yesterday = getDateKey(-1);
  const activeCount = (data.lastDate === today || data.lastDate === yesterday) ? data.count : 0;

  streakText.innerText = `${activeCount} kun`;
  streakBadge.classList.toggle("hot", activeCount > 0);
}

function recordDailyStreak() {
  const data = JSON.parse(localStorage.getItem("foxtype-streak") || '{"count":0,"lastDate":""}');
  const today = getDateKey(0);
  const yesterday = getDateKey(-1);

  if (data.lastDate === today) return;
  if (data.lastDate === yesterday) data.count += 1;
  else data.count = 1;

  data.lastDate = today;
  localStorage.setItem("foxtype-streak", JSON.stringify(data));
  updateStreakUI();
}

function getProfile() {
  return JSON.parse(localStorage.getItem("foxtype-profile") || '{"xp":0,"badges":[]}');
}

function updateXpUI() {
  const profile = getProfile();
  const level = Math.floor(profile.xp / 200) + 1;
  const currentXp = profile.xp % 200;
  lvlText.innerText = `LVL ${level}`;
  xpFill.style.width = `${(currentXp / 200) * 100}%`;
  profileXpInfo.innerText = `Daraja ${level} • ${currentXp} / 200 XP (Jami: ${profile.xp} XP)`;
}

function awardXpAndBadges(wpm, accuracy, failedHardcore) {
  const profile = getProfile();
  const earned = failedHardcore ? 5 : Math.max(10, Math.round(wpm * (accuracy / 100)));
  profile.xp += earned;

  const newlyUnlocked = [];
  const unlock = (id) => {
    if (!profile.badges.includes(id)) {
      profile.badges.push(id);
      const item = achievementsList.find((a) => a.id === id);
      if (item) newlyUnlocked.push(item.title);
    }
  };

  if (!failedHardcore) {
    unlock("first");
    if (accuracy === 100 && totalTyped >= 15) unlock("perfect");
    if (wpm >= 60) unlock("fast60");
    if (wpm >= 90) unlock("fast90");
    if (maxCombo >= 10) unlock("combo10");
    if (hardcoreMode && totalTyped >= 15) unlock("hardcore");
  }

  localStorage.setItem("foxtype-profile", JSON.stringify(profile));
  updateXpUI();

  if (newlyUnlocked.length > 0) {
    showToast(`Yangi yutuq ochildi: ${newlyUnlocked[0]}!`);
  }
  return earned;
}

function renderBadgesModal() {
  const profile = getProfile();
  updateXpUI();
  badgesGrid.innerHTML = "";

  achievementsList.forEach((b) => {
    const isUnlocked = profile.badges.includes(b.id);
    const card = document.createElement("div");
    card.className = `badge-card ${isUnlocked ? "unlocked" : ""}`;
    card.innerHTML = `
      <strong>${isUnlocked ? "★ " : ""}${b.title}</strong>
      <span>${b.desc}</span>
    `;
    badgesGrid.appendChild(card);
  });
}

function getWordAtIndex(chars, idx) {
  if (idx < 0 || idx >= chars.length) return "";
  let start = idx;
  let end = idx;
  while (start > 0 && chars[start - 1].innerText !== " ") start--;
  while (end < chars.length && chars[end].innerText !== " ") end++;
  let word = "";
  for (let i = start; i < end; i++) word += chars[i].innerText;
  return word.trim();
}

function moveCaretTo(element, index, useCustomStyle = true) {
  const chars = wordsBox.querySelectorAll(".char");
  const target = chars[index];
  if (!target) return;

  const h = target.offsetHeight || 30;
  const w = target.offsetWidth || 12;

  if (useCustomStyle && settings.caretStyle === "underline") {
    element.style.width = `${Math.max(w, 8)}px`;
    element.style.height = "3px";
    element.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop + h - 3}px)`;
  } else if (useCustomStyle && settings.caretStyle === "block") {
    element.style.width = `${Math.max(w, 10)}px`;
    element.style.height = `${h}px`;
    element.style.transform = `translate(${target.offsetLeft}px, ${target.offsetTop}px)`;
  } else {
    element.style.width = "2.5px";
    element.style.height = `${Math.round(h * 0.86)}px`;
    element.style.transform = `translate(${target.offsetLeft - 1}px, ${target.offsetTop + Math.round(h * 0.08)}px)`;
  }
}

function scrollWordsToActive() {
  const chars = wordsBox.querySelectorAll(".char");
  const activeChar = chars[charIndex];
  if (!activeChar) return;
  const lineHeight = Math.round(settings.fontSize * 1.75);
  const offset = Math.max(0, activeChar.offsetTop - lineHeight);
  wordsTrack.style.transform = `translateY(-${offset}px)`;
}

function getBestStorageKey() {
  const modeVal = testType === "words" ? `words-${wordCount}` : `time-${timeMode}`;
  return `foxtype-best-${currentLang}-${modeVal}`;
}

function startGhostCaret() {
  clearInterval(ghostTimer);
  const level = ghostLevels[ghostIdx];
  if (level === "OFF") {
    ghostCaretEl.classList.add("hidden");
    return;
  }

  let targetWpm = level;
  if (level === "Best") {
    const savedBest = Number(localStorage.getItem(getBestStorageKey())) || 40;
    targetWpm = Math.max(savedBest, 25);
  }

  ghostIndex = 0;
  ghostCaretEl.classList.remove("hidden");
  moveCaretTo(ghostCaretEl, 0, false);

  const msPerChar = 60000 / (targetWpm * 5);
  ghostTimer = setInterval(() => {
    const chars = wordsBox.querySelectorAll(".char");
    if (ghostIndex < chars.length - 1) {
      ghostIndex++;
      moveCaretTo(ghostCaretEl, ghostIndex, false);
    } else {
      clearInterval(ghostTimer);
    }
  }, msPerChar);
}

function renderKeyboard() {
  keyboardEl.innerHTML = "";
  const layout = currentLang === "ru" ? keyboardLayouts.ru : keyboardLayouts.latin;

  layout.forEach((row) => {
    const rowDiv = document.createElement("div");
    rowDiv.classList.add("kb-row");

    row.forEach((keyChar) => {
      const keyDiv = document.createElement("div");
      keyDiv.classList.add("key");
      if (keyChar === " ") {
        keyDiv.classList.add("space");
        keyDiv.innerText = "SPACE";
      } else {
        keyDiv.innerText = keyChar;
      }
      keyDiv.dataset.key = keyChar;
      rowDiv.appendChild(keyDiv);
    });

    keyboardEl.appendChild(rowDiv);
  });
}

function highlightNextKey() {
  keyboardEl.querySelectorAll(".key.next-key").forEach((k) => k.classList.remove("next-key"));
  const chars = wordsBox.querySelectorAll(".char");
  if (charIndex < chars.length) {
    const nextChar = chars[charIndex].innerText.toLowerCase();
    const keyEl = keyboardEl.querySelector(`.key[data-key="${nextChar}"]`);
    if (keyEl) keyEl.classList.add("next-key");
  }
}

function flashKey(pressedChar, isCorrect) {
  const keyEl = keyboardEl.querySelector(`.key[data-key="${pressedChar.toLowerCase()}"]`);
  if (!keyEl) return;
  const cls = isCorrect ? "pressed-ok" : "pressed-err";
  keyEl.classList.add(cls);
  setTimeout(() => keyEl.classList.remove(cls), 140);
}

function updateWordProgress() {
  if (testType !== "words") return;
  const chars = wordsBox.querySelectorAll(".char");
  let completedWords = 0;
  for (let i = 0; i < charIndex; i++) {
    if (chars[i].innerText === " ") completedWords++;
  }
  if (charIndex >= chars.length) completedWords = totalWordsInTest;

  timerEl.innerText = `${completedWords} / ${totalWordsInTest}`;
  const pct = chars.length > 0 ? (charIndex / chars.length) * 100 : 0;
  progressBar.style.width = `${pct}%`;
}

function generateWords() {
  wordsBox.innerHTML = "";
  wordsTrack.style.transform = "translateY(0)";
  let text = "";

  if (customText.trim().length > 0) {
    text = customText.trim().replace(/\s+/g, " ");
    totalWordsInTest = text.split(" ").length;
  } else {
    const count = testType === "words" ? wordCount : 90;
    totalWordsInTest = count;
    const list = dictionaries[currentLang];
    const punctMarks = [".", ",", "!", "?"];
    const randomWords = [];

    for (let i = 0; i < count; i++) {
      let word = list[Math.floor(Math.random() * list.length)];
      if (numbersMode && currentLang !== "code" && Math.random() < 0.16) {
        word = String(Math.floor(Math.random() * 990) + 10);
      } else if (punctuationMode && currentLang !== "code" && Math.random() < 0.22) {
        const mark = punctMarks[Math.floor(Math.random() * punctMarks.length)];
        word = word + mark;
      }
      randomWords.push(word);
    }
    text = randomWords.join(" ");
  }

  text.split("").forEach((letter) => {
    const span = document.createElement("span");
    span.classList.add("char");
    span.innerText = letter;
    wordsBox.appendChild(span);
  });

  if (testType === "words") {
    timerEl.innerText = `0 / ${totalWordsInTest}`;
  }

  renderKeyboard();
  highlightNextKey();
  requestAnimationFrame(() => {
    moveCaretTo(caretEl, 0, true);
    if (ghostLevels[ghostIdx] !== "OFF") {
      ghostCaretEl.classList.remove("hidden");
      moveCaretTo(ghostCaretEl, 0, false);
    } else {
      ghostCaretEl.classList.add("hidden");
    }
  });
}

function triggerShake() {
  if (!settings.shakeOnError) return;
  wordsBox.classList.remove("shake");
  void wordsBox.offsetWidth;
  wordsBox.classList.add("shake");
}

function updateComboUI() {
  comboEl.innerText = `x${combo}`;
  comboEl.classList.remove("pop");
  void comboEl.offsetWidth;
  if (combo > 0) comboEl.classList.add("pop");
  comboEl.classList.toggle("fire", combo >= 5);
}

function getStats() {
  const elapsedSeconds = startTime ? Math.max((Date.now() - startTime) / 1000, 0.5) : 0;
  const elapsedMinutes = elapsedSeconds / 60;

  const correctChars = document.querySelectorAll(".char.correct").length;
  const incorrectChars = document.querySelectorAll(".char.incorrect").length;

  const wpm = elapsedMinutes > 0 ? Math.round((correctChars / 5) / elapsedMinutes) : 0;
  const rawWpm = elapsedMinutes > 0 ? Math.round((totalTyped / 5) / elapsedMinutes) : 0;
  const accuracy = totalTyped > 0 ? Math.round((correctTyped / totalTyped) * 100) : 100;

  return { wpm, rawWpm, accuracy, correctChars, incorrectChars };
}

function updateStats() {
  const { wpm, accuracy } = getStats();
  wpmEl.innerText = wpm;
  accuracyEl.innerText = `${accuracy}%`;
}

function getRank(wpm) {
  if (wpm >= 90) return "Chaqmoq";
  if (wpm >= 65) return "Usta";
  if (wpm >= 40) return "Tezkor";
  return "Boshlang'ich";
}

function renderHeatmap() {
  const entries = Object.entries(missedMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  if (entries.length === 0) {
    heatmapBox.classList.add("hidden");
    return;
  }

  heatmapKeys.innerHTML = "";
  entries.forEach(([ch, count]) => {
    const div = document.createElement("div");
    div.className = `heat-key ${count >= 3 ? "high" : ""}`;
    const label = ch === " " ? "SPACE" : ch.toUpperCase();
    div.innerHTML = `${label} <small>x${count}</small>`;
    heatmapKeys.appendChild(div);
  });
  heatmapBox.classList.remove("hidden");
}

function saveHistory(wpm, accuracy, modeLabel) {
  const history = JSON.parse(localStorage.getItem("foxtype-history") || "[]");
  const now = new Date();
  const dateStr = `${now.toLocaleDateString("uz-UZ")} ${now.toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" })}`;

  history.unshift({ wpm, accuracy, mode: modeLabel, date: dateStr });
  localStorage.setItem("foxtype-history", JSON.stringify(history.slice(0, 15)));
}

function renderHistory() {
  const history = JSON.parse(localStorage.getItem("foxtype-history") || "[]");
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyAvg.innerText = "O'rtacha WPM: 0";
    historyList.innerHTML = `<div class="history-empty">Hali natijalar yo'q. Birinchi mashqni bajaring!</div>`;
    return;
  }

  const avg = Math.round(history.reduce((sum, item) => sum + item.wpm, 0) / history.length);
  historyAvg.innerText = `O'rtacha WPM: ${avg} (${history.length} ta urinish)`;

  history.forEach((item) => {
    const row = document.createElement("div");
    row.classList.add("history-row");
    row.innerHTML = `
      <span class="h-wpm">${item.wpm} WPM</span>
      <span>${item.accuracy}%</span>
      <span>${item.mode}</span>
      <span class="h-date">${item.date}</span>
    `;
    historyList.appendChild(row);
  });
}

function drawChart() {
  const dpr = window.devicePixelRatio || 1;
  const rect = wpmChart.getBoundingClientRect();
  wpmChart.width = rect.width * dpr;
  wpmChart.height = rect.height * dpr;

  const ctx = wpmChart.getContext("2d");
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = rect.height;
  ctx.clearRect(0, 0, w, h);

  const currentWpm = getStats().wpm;
  const data = wpmHistory.length >= 2 ? wpmHistory : [0, currentWpm];
  const maxVal = Math.max(Math.ceil(Math.max(...data, 20) / 10) * 10, 40);

  const padLeft = 36;
  const padRight = 16;
  const padTop = 16;
  const padBottom = 26;
  const plotW = w - padLeft - padRight;
  const plotH = h - padTop - padBottom;

  const styles = getComputedStyle(document.documentElement);
  const accent = styles.getPropertyValue("--accent").trim();
  const textColor = styles.getPropertyValue("--text").trim();

  ctx.font = "11px Segoe UI, sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  const steps = 3;
  for (let i = 0; i <= steps; i++) {
    const val = Math.round((maxVal / steps) * (steps - i));
    const y = padTop + (plotH / steps) * i;

    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(w - padRight, y);
    ctx.stroke();

    ctx.fillStyle = textColor;
    ctx.fillText(val, padLeft - 8, y);
  }

  const points = data.map((val, idx) => ({
    x: padLeft + (idx / (data.length - 1)) * plotW,
    y: padTop + plotH - (val / maxVal) * plotH
  }));

  const grad = ctx.createLinearGradient(0, padTop, 0, padTop + plotH);
  grad.addColorStop(0, accent + "44");
  grad.addColorStop(1, accent + "00");

  ctx.beginPath();
  ctx.moveTo(points[0].x, padTop + plotH);
  points.forEach((p) => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, padTop + plotH);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  points.forEach((p, idx) => {
    if (idx === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  ctx.fillStyle = accent;
  points.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = textColor;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText("1s", padLeft, padTop + plotH + 8);
  ctx.textAlign = "right";
  ctx.fillText(`${data.length}s`, w - padRight, padTop + plotH + 8);
}

function downloadShareCard() {
  if (!lastResult) return;
  const c = document.createElement("canvas");
  c.width = 900;
  c.height = 460;
  const ctx = c.getContext("2d");

  const styles = getComputedStyle(document.documentElement);
  const bg = styles.getPropertyValue("--bg").trim() || "#0b0d14";
  const accent = styles.getPropertyValue("--accent").trim() || "#f97316";
  const fg = styles.getPropertyValue("--correct").trim() || "#f8fafc";
  const muted = styles.getPropertyValue("--text").trim() || "#64748b";

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, c.width - 48, c.height - 48);

  ctx.font = "800 32px Segoe UI, sans-serif";
  ctx.fillStyle = fg;
  ctx.fillText("fox", 56, 82);
  ctx.fillStyle = accent;
  ctx.fillText("type", 106, 82);

  ctx.font = "600 16px Segoe UI, sans-serif";
  ctx.fillStyle = muted;
  ctx.textAlign = "right";
  ctx.fillText(`${lastResult.mode} • ${new Date().toLocaleDateString("uz-UZ")}`, c.width - 56, 78);

  ctx.textAlign = "left";
  ctx.font = "700 15px Segoe UI, sans-serif";
  ctx.fillStyle = muted;
  ctx.fillText("TEZLIK (WPM)", 56, 155);
  ctx.fillText("ANIQLIK", 320, 155);
  ctx.fillText("MAX KOMBO", 540, 155);
  ctx.fillText("DARAJA", 720, 155);

  ctx.font = "800 68px Segoe UI, sans-serif";
  ctx.fillStyle = accent;
  ctx.fillText(String(lastResult.wpm), 56, 228);

  ctx.fillStyle = fg;
  ctx.fillText(`${lastResult.accuracy}%`, 320, 228);
  ctx.fillText(`x${lastResult.maxCombo}`, 540, 228);

  ctx.font = "800 30px Segoe UI, sans-serif";
  ctx.fillText(lastResult.rank, 720, 214);

  const data = wpmHistory.length >= 2 ? wpmHistory : [0, lastResult.wpm];
  const maxVal = Math.max(...data, 40);
  const gx = 56, gy = 280, gw = c.width - 112, gh = 115;

  ctx.strokeStyle = "rgba(148,163,184,0.18)";
  ctx.lineWidth = 1;
  ctx.strokeRect(gx, gy, gw, gh);

  ctx.strokeStyle = accent;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = gx + (i / (data.length - 1)) * gw;
    const y = gy + gh - (v / maxVal) * (gh - 20) - 10;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const link = document.createElement("a");
  link.download = `foxtype-${lastResult.wpm}wpm.png`;
  link.href = c.toDataURL("image/png");
  link.click();
  showToast("Natija rasmi yuklab olindi!");
}

function finishTest(failedHardcore = false) {
  clearInterval(timer);
  clearInterval(ghostTimer);
  appCard.classList.remove("focus-mode");

  const { wpm, rawWpm, accuracy, correctChars, incorrectChars } = getStats();
  const modePart = testType === "words"
    ? `${totalWordsInTest} so'z`
    : (timeMode === "zen" ? "ZEN" : `${maxTime}s`);
  const modeLabel = `${customText ? "MATN" : currentLang.toUpperCase()} • ${modePart}${hardcoreMode ? " • HC" : ""}`;

  const storageKey = getBestStorageKey();
  let bestWpm = Number(localStorage.getItem(storageKey)) || 0;

  if (!failedHardcore) {
    recordDailyStreak();
    saveHistory(wpm, accuracy, modeLabel);
    if (wpm > bestWpm) {
      bestWpm = wpm;
      localStorage.setItem(storageKey, bestWpm);
      newRecordBadge.classList.remove("hidden");
    } else {
      newRecordBadge.classList.add("hidden");
    }
  } else {
    newRecordBadge.classList.add("hidden");
  }

  const earnedXp = awardXpAndBadges(wpm, accuracy, failedHardcore);
  xpEarnedBadge.innerText = `+${earnedXp} XP`;

  const rank = failedHardcore ? "Hardcore: Xato!" : getRank(wpm);
  rankTitle.innerText = rank;
  finalWpm.innerText = wpm;
  finalAcc.innerText = `${accuracy}%`;
  finalBest.innerText = bestWpm;
  finalCombo.innerText = `x${maxCombo}`;

  detailRaw.innerText = rawWpm;
  detailChars.innerText = `${correctChars} / ${incorrectChars}`;
  detailMode.innerText = modeLabel;

  lastMissedWords = Array.from(missedWordsSet);
  practiceMistakesBtn.classList.toggle("hidden", lastMissedWords.length === 0);

  lastResult = { wpm, accuracy, maxCombo, rank, mode: modeLabel };
  renderHeatmap();

  gameView.classList.add("hidden");
  resultView.classList.remove("hidden");
  requestAnimationFrame(drawChart);
}

function startTimer() {
  startTime = Date.now();
  if (settings.focusMode) appCard.classList.add("focus-mode");
  startGhostCaret();

  timer = setInterval(() => {
    if (testType === "words") {
      updateStats();
      wpmHistory.push(getStats().wpm);
    } else if (timeMode === "zen") {
      zenElapsed++;
      timerEl.innerText = `${zenElapsed}s`;
      updateStats();
      wpmHistory.push(getStats().wpm);
    } else if (timeLeft > 0) {
      timeLeft--;
      timerEl.innerText = timeLeft;
      progressBar.style.width = `${(timeLeft / maxTime) * 100}%`;
      updateStats();
      wpmHistory.push(getStats().wpm);
      if (timeLeft === 0) finishTest(false);
    }
  }, 1000);
}

function resetTest() {
  clearInterval(timer);
  clearInterval(ghostTimer);
  appCard.classList.remove("focus-mode");

  maxTime = timeMode === "zen" ? 9999 : Number(timeMode);
  timeLeft = maxTime;
  zenElapsed = 0;
  startTime = null;
  isTyping = false;
  charIndex = 0;
  ghostIndex = 0;
  totalTyped = 0;
  correctTyped = 0;
  combo = 0;
  maxCombo = 0;
  wordHasError = false;
  wpmHistory = [];
  missedMap = {};
  missedWordsSet = new Set();

  if (testType === "words") {
    timerLabel.innerText = "So'zlar";
    zenFinishBtn.classList.add("hidden");
    progressBar.style.width = "0%";
    hintText.innerHTML = `Barcha so'zlarni tugating • Qayta: <kbd>Tab</kbd> • So'zni o'chirish: <kbd>Ctrl+⌫</kbd>`;
  } else {
    timerLabel.innerText = timeMode === "zen" ? "Zen vaqt" : "Vaqt";
    timerEl.innerText = timeMode === "zen" ? "0s" : timeLeft;
    zenFinishBtn.classList.toggle("hidden", timeMode !== "zen");
    progressBar.style.width = "100%";
    hintText.innerHTML = timeMode === "zen"
      ? `Cheksiz mashq • Tugatish: <kbd>Esc</kbd> • Qayta: <kbd>Tab</kbd>`
      : `Yozishni boshlash uchun harf bosing • Qayta: <kbd>Tab</kbd> • So'zni o'chirish: <kbd>Ctrl+⌫</kbd>`;
  }

  wpmEl.innerText = 0;
  accuracyEl.innerText = "100%";
  resultView.classList.add("hidden");
  gameView.classList.remove("hidden");
  updateComboUI();
  generateWords();
}

document.addEventListener("mousemove", () => {
  if (appCard.classList.contains("focus-mode")) {
    appCard.classList.remove("focus-mode");
  }
});

function isAnyModalOpen() {
  return !historyModal.classList.contains("hidden") ||
         !customModal.classList.contains("hidden") ||
         !badgesModal.classList.contains("hidden") ||
         !settingsModal.classList.contains("hidden");
}

function closeAllModals() {
  historyModal.classList.add("hidden");
  customModal.classList.add("hidden");
  badgesModal.classList.add("hidden");
  settingsModal.classList.add("hidden");
}

document.addEventListener("keydown", (e) => {
  if (isAnyModalOpen()) {
    if (e.key === "Escape") closeAllModals();
    return;
  }

  if (e.key === "Escape" && testType === "time" && timeMode === "zen" && isTyping && resultView.classList.contains("hidden")) {
    finishTest(false);
    return;
  }

  if (e.key === "Tab") {
    e.preventDefault();
    resetTest();
    return;
  }

  if ((testType === "time" && timeMode !== "zen" && timeLeft <= 0) || !resultView.classList.contains("hidden")) return;

  const chars = wordsBox.querySelectorAll(".char");
  if (charIndex >= chars.length) return;

  if (e.key === "Backspace") {
    if (charIndex > 0) {
      if (e.ctrlKey) {
        e.preventDefault();
        charIndex--;
        chars[charIndex].classList.remove("correct", "incorrect");
        while (charIndex > 0 && chars[charIndex - 1].innerText !== " ") {
          charIndex--;
          chars[charIndex].classList.remove("correct", "incorrect");
        }
      } else {
        charIndex--;
        chars[charIndex].classList.remove("correct", "incorrect");
      }
      playKeySound(false);
      moveCaretTo(caretEl, charIndex, true);
      highlightNextKey();
      scrollWordsToActive();
      updateWordProgress();
    }
    return;
  }

  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.repeat) return;

  if (e.key.length === 1) {
    if (e.key === " ") {
      e.preventDefault();

      if (chars[charIndex].innerText !== " ") {
        const isAtWordStart = charIndex === 0 || chars[charIndex - 1].innerText === " ";
        if (isAtWordStart) {
          triggerShake();
          playKeySound(true);
          flashKey(" ", false);
          return;
        }

        if (!isTyping) {
          isTyping = true;
          startTimer();
        } else if (settings.focusMode) {
          appCard.classList.add("focus-mode");
        }

        const errWord = getWordAtIndex(chars, charIndex);
        if (errWord) missedWordsSet.add(errWord);

        while (charIndex < chars.length && chars[charIndex].innerText !== " ") {
          const missedCh = chars[charIndex].innerText;
          missedMap[missedCh] = (missedMap[missedCh] || 0) + 1;
          chars[charIndex].classList.add("incorrect");
          totalTyped++;
          charIndex++;
        }

        if (charIndex < chars.length && chars[charIndex].innerText === " ") {
          charIndex++;
        }

        combo = 0;
        wordHasError = false;
        updateComboUI();
        triggerShake();
        playKeySound(true);
        flashKey(" ", false);

        if (hardcoreMode) {
          finishTest(true);
          return;
        }

        updateWordProgress();
        if (charIndex < chars.length) {
          moveCaretTo(caretEl, charIndex, true);
          highlightNextKey();
          scrollWordsToActive();
        } else {
          finishTest(false);
        }

        updateStats();
        return;
      }
    }

    if (!isTyping) {
      isTyping = true;
      startTimer();
    } else if (settings.focusMode) {
      appCard.classList.add("focus-mode");
    }

    totalTyped++;
    const expected = chars[charIndex].innerText;

    if (e.key === expected) {
      chars[charIndex].classList.add("correct");
      correctTyped++;
      playKeySound(false);
      flashKey(e.key, true);

      if (e.key === " ") {
        if (!wordHasError) {
          combo++;
          if (combo > maxCombo) maxCombo = combo;
          updateComboUI();
        }
        wordHasError = false;
      }
    } else {
      chars[charIndex].classList.add("incorrect");
      missedMap[expected] = (missedMap[expected] || 0) + 1;
      const errWord = getWordAtIndex(chars, charIndex);
      if (errWord) missedWordsSet.add(errWord);

      wordHasError = true;
      combo = 0;
      updateComboUI();
      triggerShake();
      playKeySound(true);
      flashKey(e.key, false);

      if (hardcoreMode) {
        finishTest(true);
        return;
      }
    }

    charIndex++;
    updateWordProgress();

    if (charIndex < chars.length) {
      moveCaretTo(caretEl, charIndex, true);
      highlightNextKey();
      scrollWordsToActive();
    } else {
      finishTest(false);
    }

    updateStats();
  }
});

// Tugmalar hodisalari
restartBtn.addEventListener("click", () => { restartBtn.blur(); resetTest(); });
resultRestart.addEventListener("click", () => { resultRestart.blur(); resetTest(); });
zenFinishBtn.addEventListener("click", () => { zenFinishBtn.blur(); if (isTyping) finishTest(false); });
shareBtn.addEventListener("click", () => { shareBtn.blur(); downloadShareCard(); });

practiceMistakesBtn.addEventListener("click", () => {
  if (lastMissedWords.length === 0) return;
  const drill = [];
  const repeatTimes = lastMissedWords.length < 5 ? 3 : 2;
  for (let i = 0; i < repeatTimes; i++) drill.push(...lastMissedWords);
  customText = drill.join(" ");
  customBtn.classList.add("active");

  testType = "words";
  typeBtns.forEach((b) => b.classList.toggle("active", b.dataset.type === "words"));
  timeModesGroup.classList.add("hidden");
  wordModesGroup.classList.remove("hidden");

  practiceMistakesBtn.blur();
  resetTest();
  showToast(`Xato qilingan ${lastMissedWords.length} ta so'z mashqi boshlandi!`);
});

langBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    langBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentLang = btn.dataset.lang;
    customText = "";
    customBtn.classList.remove("active");
    btn.blur();
    resetTest();
  });
});

typeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    typeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    testType = btn.dataset.type;
    timeModesGroup.classList.toggle("hidden", testType !== "time");
    wordModesGroup.classList.toggle("hidden", testType !== "words");
    btn.blur();
    resetTest();
  });
});

modeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    timeMode = btn.dataset.time;
    btn.blur();
    resetTest();
  });
});

wordBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    wordBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    wordCount = Number(btn.dataset.words);
    btn.blur();
    resetTest();
  });
});

punctBtn.addEventListener("click", () => {
  punctuationMode = !punctuationMode;
  punctBtn.classList.toggle("active", punctuationMode);
  punctBtn.blur();
  resetTest();
});

numBtn.addEventListener("click", () => {
  numbersMode = !numbersMode;
  numBtn.classList.toggle("active", numbersMode);
  numBtn.blur();
  resetTest();
});

ghostBtn.addEventListener("click", () => {
  ghostIdx = (ghostIdx + 1) % ghostLevels.length;
  const level = ghostLevels[ghostIdx];
  ghostBtn.innerText = level === "OFF" ? "Ghost: OFF" : `Ghost: ${level}`;
  ghostBtn.classList.toggle("ghost-on", level !== "OFF");
  ghostBtn.blur();
  resetTest();
});

soundBtn.addEventListener("click", () => {
  soundIdx = (soundIdx + 1) % soundProfiles.length;
  const profile = soundProfiles[soundIdx];
  soundBtn.innerText = `Ovoz: ${profile}`;
  soundBtn.classList.toggle("active", profile !== "OFF");
  soundBtn.blur();
});

hardcoreBtn.addEventListener("click", () => {
  hardcoreMode = !hardcoreMode;
  hardcoreBtn.classList.toggle("danger", hardcoreMode);
  hardcoreBtn.innerText = hardcoreMode ? "Hardcore: ON" : "Hardcore: OFF";
  hardcoreBtn.blur();
  resetTest();
});

// Tarix modali
historyBtn.addEventListener("click", () => { renderHistory(); historyModal.classList.remove("hidden"); historyBtn.blur(); });
closeHistoryBtn.addEventListener("click", () => historyModal.classList.add("hidden"));
clearHistoryBtn.addEventListener("click", () => { localStorage.removeItem("foxtype-history"); renderHistory(); });
historyModal.addEventListener("click", (e) => { if (e.target === historyModal) historyModal.classList.add("hidden"); });

// Custom Text modali
customBtn.addEventListener("click", () => {
  customTextarea.value = customText;
  customModal.classList.remove("hidden");
  customTextarea.focus();
  customBtn.blur();
});
closeCustomBtn.addEventListener("click", () => customModal.classList.add("hidden"));
clearCustomBtn.addEventListener("click", () => {
  customText = "";
  customBtn.classList.remove("active");
  customModal.classList.add("hidden");
  resetTest();
});
applyCustomBtn.addEventListener("click", () => {
  const val = customTextarea.value.trim();
  if (val.length >= 5) {
    customText = val;
    customBtn.classList.add("active");
    customModal.classList.add("hidden");
    resetTest();
  }
});
customModal.addEventListener("click", (e) => { if (e.target === customModal) customModal.classList.add("hidden"); });

// Yutuqlar modali
const openBadges = () => { renderBadgesModal(); badgesModal.classList.remove("hidden"); };
badgesBtn.addEventListener("click", () => { openBadges(); badgesBtn.blur(); });
xpBadge.addEventListener("click", openBadges);
closeBadgesBtn.addEventListener("click", () => badgesModal.classList.add("hidden"));
badgesModal.addEventListener("click", (e) => { if (e.target === badgesModal) badgesModal.classList.add("hidden"); });

// Sozlamalar (Nastroyka) modali
settingsBtn.addEventListener("click", () => {
  applySettings();
  settingsModal.classList.remove("hidden");
  settingsBtn.blur();
});
closeSettingsBtn.addEventListener("click", () => settingsModal.classList.add("hidden"));
settingsModal.addEventListener("click", (e) => { if (e.target === settingsModal) settingsModal.classList.add("hidden"); });

fontSizeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    settings.fontSize = Number(btn.dataset.val);
    saveSettings();
    applySettings();
  });
});

caretStyleBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    settings.caretStyle = btn.dataset.val;
    saveSettings();
    applySettings();
  });
});

smoothCaretBtn.addEventListener("click", () => {
  settings.smoothCaret = !settings.smoothCaret;
  saveSettings();
  applySettings();
});

showKbBtn.addEventListener("click", () => {
  settings.showKeyboard = !settings.showKeyboard;
  saveSettings();
  applySettings();
});

focusModeBtn.addEventListener("click", () => {
  settings.focusMode = !settings.focusMode;
  saveSettings();
  applySettings();
});

shakeBtn.addEventListener("click", () => {
  settings.shakeOnError = !settings.shakeOnError;
  saveSettings();
  applySettings();
});

let resetConfirm = false;
resetAllDataBtn.addEventListener("click", () => {
  if (!resetConfirm) {
    resetConfirm = true;
    resetAllDataBtn.innerText = "Ishonchingiz komilmi?";
    setTimeout(() => {
      resetConfirm = false;
      resetAllDataBtn.innerText = "Tozalash";
    }, 3000);
    return;
  }
  Object.keys(localStorage).forEach((k) => {
    if (k.startsWith("foxtype-")) localStorage.removeItem(k);
  });
  settings = { ...defaultSettings };
  resetConfirm = false;
  resetAllDataBtn.innerText = "Tozalash";
  updateXpUI();
  updateStreakUI();
  setTheme("fox");
  applySettings();
  resetTest();
  settingsModal.classList.add("hidden");
  showToast("Barcha ma'lumotlar tozalandi!");
});

function setTheme(themeName) {
  if (themeName === "fox") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", themeName);
  }
  localStorage.setItem("foxtype-theme", themeName);
  themeBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.theme === themeName));
}

themeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    setTheme(btn.dataset.theme);
    btn.blur();
  });
});

window.addEventListener("resize", () => {
  moveCaretTo(caretEl, charIndex, true);
  if (ghostLevels[ghostIdx] !== "OFF") moveCaretTo(ghostCaretEl, ghostIndex, false);
});

updateXpUI();
updateStreakUI();
setTheme(localStorage.getItem("foxtype-theme") || "fox");
generateWords();
applySettings();