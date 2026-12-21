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

const QUIZ: Quiz[] = [
  { ri: 8, tier: "やさしい", q: "民謡（みんよう）は、だれの唄？", choices: ["土地でくらした人の唄", "テレビで作られた唄"], answer: 0,
    hint1: "むかし、仕事や祭りでうたわれていたよ", hint2: "名前のない人たちの、暮らしの唄だよ" },
  { ri: 7, tier: "やさしい", q: "盆踊りでたたく楽器は？", choices: ["太鼓", "ピアノ"], answer: 0,
    hint1: "ドンドン。輪のまんなかで鳴るよ", hint2: "やぐらの上に乗る、丸くて大きなドラムだよ" },
  { ri: 6, tier: "やさしい", q: "道ばたの石碑は、なにをのこす石？", choices: ["ものがたり", "じゃまもの"], answer: 0,
    hint1: "わりと身近にあるよ。よーく見てみて", hint2: "唄の一節や、昔の出来事が刻まれているんだ" },
  { ri: 5, tier: "ふつう", q: "仕事の唄が生まれるのは、どんなとき？", choices: ["みんなで働くとき", "ひとりで寝るとき"], answer: 0,
    hint1: "槌や杵の音に、息を合わせたんだ", hint2: "重い作業のリズムが、そのまま唄のリズムになったんだ" },
  { ri: 4, tier: "ふつう", q: "「地搗（じつき）」ってなに？", choices: ["土を突き固める仕事", "地面を掘る遊び"], answer: 0,
    hint1: "ドスン、ドスン。土の音がそのままリズム", hint2: "大きな杵で土を叩いて、地面を固める仕事だよ" },
  { ri: 3, tier: "ふつう", q: "大窪の地搗唄の音源がきける場所は？", choices: ["和歌山県文化情報アーカイブ", "うみのそこ"], answer: 0,
    hint1: "県のアーカイブに、音がのこってるよ", hint2: "wave.pref.wakayama.lg.jp の文化アーカイブだよ" },
  { ri: 2, tier: "深い", q: "石碑のまわりで、むかしおこなわれていたのは？", choices: ["地搗きの実演と収穫祭", "マラソン大会"], answer: 0,
    hint1: "秋。みんなで杵をふったんだ", hint2: "収穫を神さまにささげる、暮らしの行事だったよ" },
  { ri: 1, tier: "深い", q: "唄をこれからものこす方法は？", choices: ["うたいつぐ・きろくする", "わすれる"], answer: 0,
    hint1: "口から口へ。だから、きいてほしい", hint2: "きみが歌えば、それがいちばんの保存だよ" }
];

const START_RI = 8;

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

const STONE = { name: "大窪の石碑", place: "海南市下津町大窪", glyph: "🪨" };
const RINGS_KM = [24, 16, 8]; // 輪ラベル（雰囲気。ゲーム内距離は里で管理）

let state: QuestState = QuestGame.start();
let voiceOn = true;
let testMode = false;

const $ = (id: string): HTMLElement => document.getElementById(id) as HTMLElement;

function chime(): void {
  try {
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new Ctx();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.value = 1320;
    g.gain.setValueAtTime(0.12, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.9);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 1);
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
    stoneG.style.transform = "scale(" + scale.toFixed(3) + ")";
    stoneG.style.filter = "brightness(" + (0.8 + near * 0.7).toFixed(2) + ")";
  }
  // 歩き手の点（外周→中心へ）
  const walker = document.getElementById("walker");
  if (walker) {
    const R = 172;
    const r = R * (1 - near);
    walker.setAttribute("transform", "translate(200 " + (200 - r) + ")");
  }

  // クイズカード
  if (!state.done) {
    $("qTier").textContent = quiz.tier;
    $("qText").textContent = quiz.q;
    $("choice0").textContent = quiz.choices[0];
    $("choice1").textContent = quiz.choices[1];
    ($("choice0") as HTMLButtonElement).disabled = false;
    ($("choice1") as HTMLButtonElement).disabled = false;
    const card = $("quizCard");
    card.classList.remove("in"); void card.offsetWidth; card.classList.add("in");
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
    if (hint) {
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
  $("choice0").addEventListener("click", () => onAnswer(0));
  $("choice1").addEventListener("click", () => onAnswer(1));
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
    $("arrive").style.display = "none";
    $("questMain").style.display = "block";
    render();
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
