/* Data Center Master — logique du jeu */
"use strict";

// ---------- Utilitaires ----------
const $ = (id) => document.getElementById(id);

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $("screen-" + name).classList.add("active");
  window.scrollTo(0, 0);
}

// ---------- Persistance (localStorage) ----------
const STORE_KEY = "dcquiz_progress_v1";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || { answered: 0, correct: 0, best: {}, streakBest: 0 };
  } catch {
    return { answered: 0, correct: 0, best: {}, streakBest: 0 };
  }
}

function saveProgress(p) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch { /* stockage indisponible */ }
}

// ---------- État du quiz ----------
const MODE_TITLES = {
  part1: "Partie 1 · Enjeux & équipements",
  part2: "Partie 2 · Acteurs & PMO",
  part3: "Partie 3 · L'ère de l'IA",
  marathon: "Marathon — toutes parties",
  vf: "Vrai ou Faux",
  acronymes: "Défi acronymes"
};

let state = null;

function buildQuestionPool(mode) {
  if (mode === "marathon") {
    return shuffle(QCM).slice(0, 10);
  }
  if (mode === "vf") {
    return shuffle(VRAI_FAUX);
  }
  if (mode === "acronymes") {
    return shuffle(GLOSSAIRE).map(([acro, signif]) => {
      const distracteurs = shuffle(GLOSSAIRE.filter((g) => g[0] !== acro && g[1] !== signif))
        .slice(0, 3).map((g) => g[1]);
      const choices = shuffle([signif, ...distracteurs]);
      return {
        q: "Que signifie « " + acro + " » ?",
        choices,
        answer: choices.indexOf(signif),
        explain: acro + " : " + signif + ".",
        slide: null
      };
    });
  }
  const part = Number(mode.slice(4));
  return shuffle(QCM.filter((q) => q.part === part));
}

function startQuiz(mode) {
  state = {
    mode,
    questions: buildQuestionPool(mode),
    index: 0,
    score: 0,
    streak: 0,
    mistakes: []
  };
  $("quiz-title").textContent = MODE_TITLES[mode];
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.index];
  const total = state.questions.length;

  $("quiz-progress").style.width = (state.index / total) * 100 + "%";
  $("quiz-counter").textContent = "Question " + (state.index + 1) + " / " + total;
  $("quiz-score").textContent = state.score;
  $("quiz-streak").textContent = state.streak >= 2 ? "🔥 Série ×" + state.streak : "";

  $("quiz-question").textContent = q.q;

  const choicesEl = $("quiz-choices");
  choicesEl.innerHTML = "";
  const isVF = state.mode === "vf";

  if (isVF) {
    const box = document.createElement("div");
    box.className = "vf-buttons";
    ["VRAI", "FAUX"].forEach((label, i) => {
      const b = document.createElement("button");
      b.className = "choice " + (i === 0 ? "btn-true" : "btn-false");
      b.textContent = label;
      b.addEventListener("click", () => answer(i === 0));
      box.appendChild(b);
    });
    box.style.display = "flex";
    box.style.gap = "12px";
    choicesEl.appendChild(box);
  } else {
    q.choices.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "choice";
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.textContent = String.fromCharCode(65 + i);
      b.appendChild(letter);
      b.appendChild(document.createTextNode(text));
      b.addEventListener("click", () => answer(i));
      choicesEl.appendChild(b);
    });
  }

  $("quiz-feedback").className = "feedback hidden";
  $("btn-next").classList.add("hidden");
}

function answer(choiceIdx) {
  const q = state.questions[state.index];
  const isVF = state.mode === "vf";
  const correct = isVF ? (choiceIdx === (q.answer ? 1 : 0)) : (choiceIdx === q.answer);
  // Pour VF : q.answer est un booléen ; bouton 0 = VRAI, 1 = FAUX.

  if (isVF) {
    document.querySelectorAll("#quiz-choices .choice").forEach((b, i) => {
      b.disabled = true;
      const isTrueBtn = i === 0;
      if (isTrueBtn === q.answer) b.classList.add("correct");
      else if (i === choiceIdx) b.classList.add("wrong");
    });
  } else {
    document.querySelectorAll("#quiz-choices .choice").forEach((b, i) => {
      b.disabled = true;
      if (i === q.answer) b.classList.add("correct");
      else if (i === choiceIdx) b.classList.add("wrong");
    });
  }

  const fb = $("quiz-feedback");
  const head = $("feedback-head");
  const explain = $("feedback-explain");
  fb.classList.remove("hidden");

  if (correct) {
    state.streak += 1;
    state.score += 10 + (state.streak >= 3 ? 5 : 0);
    fb.classList.add("good");
    head.textContent = state.streak >= 3 ? "✔ Bonne réponse ! Série de " + state.streak + " — bonus +5" : "✔ Bonne réponse ! +10";
  } else {
    state.streak = 0;
    state.mistakes.push(q);
    fb.classList.add("bad");
    head.textContent = "✘ Mauvaise réponse";
  }
  explain.textContent = q.explain;
  if (q.slide) {
    const ref = document.createElement("div");
    ref.className = "slide-ref";
    ref.textContent = "Source : slide " + q.slide + " du support de formation.";
    explain.appendChild(ref);
  }

  $("quiz-score").textContent = state.score;
  $("btn-next").textContent = state.index + 1 >= state.questions.length ? "Voir mes résultats 🏁" : "Question suivante →";
  $("btn-next").classList.remove("hidden");
}

function nextQuestion() {
  state.index += 1;
  if (state.index >= state.questions.length) {
    finishQuiz();
  } else {
    renderQuestion();
  }
}

function finishQuiz() {
  const total = state.questions.length;
  const correctCount = total - state.mistakes.length;
  const pct = Math.round((correctCount / total) * 100);

  const p = loadProgress();
  p.answered += total;
  p.correct += correctCount;
  if (state.streak > p.streakBest) p.streakBest = state.streak;
  const bestKey = state.mode;
  if (!p.best[bestKey] || state.score > p.best[bestKey]) p.best[bestKey] = state.score;
  saveProgress(p);

  let emoji = "🔌", title = "Site à remettre sous tension !";
  if (pct >= 90) { emoji = "🏆"; title = "Data Center Master !"; }
  else if (pct >= 75) { emoji = "🥇"; title = "Excellent — niveau Tier IV !"; }
  else if (pct >= 60) { emoji = "🥈"; title = "Bien joué — niveau Tier III."; }
  else if (pct >= 40) { emoji = "🥉"; title = "Pas mal — encore un effort."; }

  $("res-emoji").textContent = emoji;
  $("res-title").textContent = title;
  $("res-score").textContent = correctCount + " / " + total + " · " + pct + " % · " + state.score + " pts";
  $("res-grade").textContent =
    "Meilleur score sur ce mode : " + p.best[bestKey] + " pts · Plus longue série : " + p.streakBest;
  $("res-bar-fill").style.width = pct + "%";

  const review = $("res-review");
  review.innerHTML = "";
  if (state.mistakes.length === 0) {
    review.innerHTML = '<div class="review-item ok"><div class="rq">Sans faute — toutes les réponses sont correctes ! 🎉</div></div>';
  } else {
    state.mistakes.forEach((q) => {
      const div = document.createElement("div");
      div.className = "review-item ko";
      const rq = document.createElement("div");
      rq.className = "rq";
      rq.textContent = q.q;
      const ra = document.createElement("div");
      ra.className = "ra";
      ra.textContent = q.explain;
      div.appendChild(rq);
      div.appendChild(ra);
      review.appendChild(div);
    });
  }

  showScreen("results");
  renderHomeStats();
}

// ---------- Flashcards ----------
let fcDeck = [];
let fcIndex = 0;

function startFlashcards() {
  fcDeck = shuffle(FLASHCARDS);
  fcIndex = 0;
  renderFlashcard();
  showScreen("flashcards");
}

function renderFlashcard() {
  const card = fcDeck[fcIndex];
  $("flashcard").classList.remove("flipped");
  setTimeout(() => {
    $("fc-front").textContent = card.front;
    $("fc-back").textContent = card.back;
  }, 150);
  $("fc-counter").textContent = (fcIndex + 1) + " / " + fcDeck.length;
}

// ---------- Glossaire ----------
function renderGlossaire(filter) {
  const list = $("gl-list");
  list.innerHTML = "";
  const f = (filter || "").trim().toLowerCase();
  GLOSSAIRE
    .filter(([acro, signif]) => !f || acro.toLowerCase().includes(f) || signif.toLowerCase().includes(f))
    .forEach(([acro, signif]) => {
      const div = document.createElement("div");
      div.className = "gl-item";
      const b = document.createElement("b");
      b.textContent = acro;
      const span = document.createElement("span");
      span.textContent = " — " + signif;
      div.appendChild(b);
      div.appendChild(span);
      list.appendChild(div);
    });
  if (!list.children.length) {
    list.innerHTML = '<div class="gl-item"><span>Aucun résultat pour cette recherche.</span></div>';
  }
}

// ---------- Accueil ----------
function renderHomeStats() {
  const p = loadProgress();
  const acc = p.answered ? Math.round((p.correct / p.answered) * 100) : 0;
  $("home-stats").innerHTML =
    '<div class="stat-chip"><strong>' + p.answered + '</strong>questions répondues</div>' +
    '<div class="stat-chip"><strong>' + acc + '%</strong>de bonnes réponses</div>' +
    '<div class="stat-chip"><strong>' + p.streakBest + '</strong>meilleure série 🔥</div>';
}

function fillCounts() {
  const c = (sel, n, unit) => { const el = $(sel); if (el) el.textContent = n + " " + unit; };
  c("count-part1", QCM.filter((q) => q.part === 1).length, "questions");
  c("count-part2", QCM.filter((q) => q.part === 2).length, "questions");
  c("count-part3", QCM.filter((q) => q.part === 3).length, "questions");
  c("count-vf", VRAI_FAUX.length, "affirmations");
  c("count-aco", GLOSSAIRE.length, "acronymes");
  c("count-fc", FLASHCARDS.length, "cartes");
  c("count-gl", GLOSSAIRE.length, "entrées");
}

// ---------- Événements ----------
document.querySelectorAll(".mode-card").forEach((card) => {
  card.addEventListener("click", () => {
    const mode = card.dataset.mode;
    if (mode === "flashcards") startFlashcards();
    else if (mode === "glossaire") { renderGlossaire(""); $("gl-search").value = ""; showScreen("glossaire"); }
    else startQuiz(mode);
  });
});

$("btn-quit").addEventListener("click", () => { renderHomeStats(); showScreen("home"); });
$("btn-next").addEventListener("click", nextQuestion);
$("btn-replay").addEventListener("click", () => startQuiz(state.mode));
$("btn-home").addEventListener("click", () => { renderHomeStats(); showScreen("home"); });

$("flashcard").addEventListener("click", () => $("flashcard").classList.toggle("flipped"));
$("fc-prev").addEventListener("click", () => { fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length; renderFlashcard(); });
$("fc-next").addEventListener("click", () => { fcIndex = (fcIndex + 1) % fcDeck.length; renderFlashcard(); });
$("btn-fc-shuffle").addEventListener("click", () => { fcDeck = shuffle(fcDeck); fcIndex = 0; renderFlashcard(); });
$("btn-fc-quit").addEventListener("click", () => { renderHomeStats(); showScreen("home"); });

$("gl-search").addEventListener("input", (e) => renderGlossaire(e.target.value));
$("btn-gl-quit").addEventListener("click", () => { renderHomeStats(); showScreen("home"); });

document.addEventListener("keydown", (e) => {
  if (document.getElementById("screen-quiz").classList.contains("active")) {
    if (e.key === "Enter" && !$("btn-next").classList.contains("hidden")) nextQuestion();
    const n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4) {
      const btns = document.querySelectorAll("#quiz-choices .choice");
      if (btns[n - 1] && !btns[n - 1].disabled) btns[n - 1].click();
    }
  }
  if (document.getElementById("screen-flashcards").classList.contains("active") && e.key === " ") {
    e.preventDefault();
    $("flashcard").classList.toggle("flipped");
  }
});

// ---------- Init ----------
fillCounts();
renderHomeStats();
