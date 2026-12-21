/*
 * クエストモード（refs #64 #65 #66 / クイズ=移動の通貨）
 * - クイズ正答・アクションで石碑に近づく（8里→0里）
 * - 遠くは易しく、近くは深い。誤答でヒントがじょじょに滲む
 * - 視点切替: 2D / 2.5D / 3D（CSS transform アニメーション）
 * 純ロジック（QuestGame）と DOM 結合を分離し node で単体テスト可能
 */

type Tier = "やさしい" | "ふつう" | "深い";

interface Quiz {
  ri: number;            // 解答時点の距離（里）
  tier: Tier;
  q: string;
  choices: [string, string];
  answer: 0 | 1;
  hint1: string;         // 1回目の誤答で滲む
  hint2: string;         // 2回目以降で滲む
}

interface QuestState {
  ri: number;            // 残り距離（里）。8=出発 0=圏内
  index: number;         // 現在の問題番号（QUIZ の添字）
  wrongCount: number;    // 現在の問題での誤答回数
  done: boolean;         // 圏内到達
}

type AnswerResult = "correct" | "wrong";

/* 問題データは demo/data/quest-ja.js（refs #93）。ロジックから分離済み */
interface QuizDataItem { ri: number; tier: string; q: string; choices: string[]; answer: number; hints: string[]; }
interface QuestData { locale: string; startRi: number; stone: { name: string; place: string; glyph: string }; quizzes: QuizDataItem[]; }

const DATA: QuestData | null = (typeof window !== "undefined" && (window as any).QUEST_DATA) ? (window as any).QUEST_DATA : null;
const QUIZ: Quiz[] = DATA
  ? DATA.quizzes.map(function(d) { return { ri: d.ri, tier: d.tier as Tier, q: d.q, choices: [d.choices[0], d.choices[1]], answer: (d.answer === 1 ? 1 : 0) as 0 | 1, hint1: d.hints[0], hint2: d.hints[1] }; })
  : [];
const START_RI = DATA ? DATA.startRi : 8;

/** 純ロジック: 状態機械（DOM に依存しない） */
class QuestGame {
  static start(): QuestState {
    return { ri: START_RI, index: 0, wrongCount: 0, done: false };
  }

  static current(state: QuestState): Quiz {
    return QUIZ[Math.min(state.index, QUIZ.length - 1)];
  }

  /** 現在の問題に解答して次状態を返す（破壊しない） */
  static answer(state: QuestState, choice: 0 | 1): { state: QuestState; result: AnswerResult } {
    if (state.done) return { state, result: "correct" };
    const quiz = QuestGame.current(state);
    if (choice === quiz.answer) {
      const ri = state.ri - 1;
      const next: QuestState = {
        ri: ri,
        index: state.index + 1,
        wrongCount: 0,
        done: ri <= 0
      };
      return { state: next, result: "correct" };
    }
    return { state: { ...state, wrongCount: state.wrongCount + 1 }, result: "wrong" };
  }

  /** 誤答回数に応じて滲むヒント（null = まだ出ない） */
  static hintFor(state: QuestState): string | null {
    if (state.wrongCount <= 0) return null;
    const quiz = QuestGame.current(state);
    return state.wrongCount === 1 ? quiz.hint1 : quiz.hint2;
  }

  /** 石碑の接近度 0〜1（0=遠い 1=圏内） */
  static approach(state: QuestState): number {
    return (START_RI - state.ri) / START_RI;
  }
}

/* ───────────── DOM 結合 ───────────── */

const STONE = DATA ? DATA.stone : { name: "石碑", place: "", glyph: "🪨" };
const RINGS_KM = [24, 16, 8]; // 輪ラベル（雰囲気。ゲーム内距離は里で管理）

let state: QuestState = QuestGame.start();
let voiceOn = true;
let testMode = false;
/* 選択肢の表示順（#94: 正答位置を固定しない。問題が変わるたびに混ぜる） */
let order: (0 | 1)[] = [0, 1];
let shownIndex = -1;

const $ = (id: string): HTMLElement => document.getElementById(id) as HTMLElement;

let audioCtx: AudioContext | null = null;

function ensureAudio(): void {
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) { /* 無音環境は視覚のみで完結 */ }
}

function chime(): void {
  if (!voiceOn) return; /* #96: 音声 OFF では鈴も鳴らさない */
  try {
    ensureAudio();
    if (!audioCtx) return;
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = "sine"; o.frequency.value = 1320;
    g.gain.setValueAtTime(0.12, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.9);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime + 1);
  } catch (e) { /* 無音環境は視覚のみで完結 */ }
}

function speak(text: string, volume: number): void {
  if (!voiceOn) return;
  try {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "ja-JP"; u.rate = 0.9; u.volume = volume;
    speechSynthesis.speak(u);
  } catch (e) { /* 視覚のみで完結 */ }
}

function stopSpeak(): void {
  try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) { /* noop */ }
}

function render(): void {
  const quiz = QuestGame.current(state);
  const near = QuestGame.approach(state);

  // 距離表示と一里塚
  $("distText").textContent = state.done ? "圏内" : "残り " + state.ri + " 里";
  $("distText").setAttribute("data-done", state.done ? "1" : "0");
  const ticks = document.querySelectorAll("#riTrack .ri");
  ticks.forEach((el, i) => {
    const lit = (START_RI - state.ri) > i;
    el.classList.toggle("lit", lit);
  });

  // 石碑の接近（スケールと明るさ）
  const stoneG = document.getElementById("stoneG");
  if (stoneG) {
    const scale = 0.55 + near * 0.85;
    stoneG.style.setProperty("--s", scale.toFixed(3));
    stoneG.style.filter = "brightness(" + (0.8 + near * 0.7).toFixed(2) + ")";
  }
  // 歩き手の点（外周→中心へ）
  const walker = document.getElementById("walker");
  if (walker) {
    const R = 172;
    const r = R * (1 - near);
    walker.setAttribute("transform", "translate(200 " + (200 - r) + ")");
  }

  // クイズカード（問題が変わったときだけ再描画・#94 表示順シャッフル）
  if (!state.done) {
    if (shownIndex !== state.index) {
      shownIndex = state.index;
      order = Math.random() < 0.5 ? [0, 1] : [1, 0];
      $("qTier").textContent = quiz.tier;
      $("qText").textContent = quiz.q;
      $("choice0").textContent = quiz.choices[order[0]];
      $("choice1").textContent = quiz.choices[order[1]];
      ($("choice0") as HTMLButtonElement).disabled = false;
      ($("choice1") as HTMLButtonElement).disabled = false;
      const card = $("quizCard");
      card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
      /* 音声ファースト: 新しい問題は表示順どおりに読み上げ（#96） */
      speak(quiz.q + "。選択肢、" + quiz.choices[order[0]] + "。それか、" + quiz.choices[order[1]] + "。", 0.8);
    }
  }
  // ヒント（じょじょに）
  const hint = QuestGame.hintFor(state);
  const hintBox = $("hintBox");
  if (hint && !state.done) {
    $("hintText").textContent = hint;
    hintBox.classList.remove("show"); void hintBox.offsetWidth;
    hintBox.classList.add("show");
  } else {
    hintBox.classList.remove("show");
    $("hintText").textContent = ""; /* 隠すときは中身も空に (#98) */
  }

  // 到達
  if (state.done) {
    $("questMain").style.display = "none";
    $("arrive").style.display = "flex";
    $("stoneBig").textContent = STONE.glyph;
    stopSpeak();
    speak("着いたよ。ここはね、土を搗いていた場所なんだ", 1);
  }
}

function onAnswer(choice: 0 | 1): void {
  if (state.done) return;
  const res = QuestGame.answer(state, choice);
  if (res.result === "correct") {
    state = res.state;
    chime();
    $("riTrack").classList.remove("pulse"); void $("riTrack").offsetWidth; $("riTrack").classList.add("pulse");
    render();
  } else {
    state = res.state;
    const card = $("quizCard");
    card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
    const hint = QuestGame.hintFor(state);
    /* ヒントの読み上げは段階ごと 1 回まで（#96: 一度だけ） */
    if (hint && state.wrongCount <= 2) {
      // 遠いとかすかに、じょじょに聞こえてくる (#65 流用)
      speak(hint, 0.5);
    }
    render();
  }
}

function setView(v: "v2d" | "v25d" | "v3d"): void {
  document.body.classList.remove("v2d", "v25d", "v3d");
  document.body.classList.add(v);
  document.querySelectorAll("#viewBar button").forEach(b => b.classList.toggle("active", (b as HTMLElement).dataset.v === v));
}

function init(): void {
  // 一里塚の生成（8里ぶん）
  const track = $("riTrack");
  for (let i = 0; i < START_RI; i++) {
    const s = document.createElement("span");
    s.className = "ri"; s.title = (START_RI - i) + "里";
    track.appendChild(s);
  }
  /* クリックは表示順のデータ番号を渡す（#94: order は render で更新される） */
  $("choice0").addEventListener("click", () => onAnswer(order[0]));
  $("choice1").addEventListener("click", () => onAnswer(order[1]));
  document.querySelectorAll("#viewBar button").forEach(b => {
    b.addEventListener("click", () => setView((b as HTMLElement).dataset.v as any));
  });
  $("voiceToggle").addEventListener("click", () => {
    voiceOn = !voiceOn;
    $("voiceToggle").textContent = voiceOn ? "🔊 音声あり" : "🔇 音声なし";
    if (!voiceOn) stopSpeak();
  });
  $("againBtn").addEventListener("click", () => {
    state = QuestGame.start();
    shownIndex = -1; /* 正答位置の固定を避けるため再シャッフル (#94) */
    $("arrive").style.display = "none";
    $("questMain").style.display = "block";
    render();
  });
  /* はじめる: ユーザー操作で AudioContext / speechSynthesis を解放 (#96) */
  $("startBtn").addEventListener("click", () => {
    $("startOverlay").style.display = "none";
    ensureAudio();
  });
  setView("v2d");
  render();
  // ?test=1 : 自動正答で全編ウォークスルー（道点のテスト用）
  testMode = new URLSearchParams(location.search).get("test") === "1";
  if (testMode) {
    const timer = setInterval(() => {
      if (state.done) { clearInterval(timer); return; }
      onAnswer(QuestGame.current(state).answer);
    }, 1400);
  }
}

/* node 単体テスト用に公開（DOM の無い環境では QuestGame のみ使用） */
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", init);
}
