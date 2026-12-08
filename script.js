/* ==========================================================================
   script.js - All interactivity for the Rally 70 site.
   Each init function only runs if its elements exist on the current page,
   so one file can safely be shared by every page.
   Features: theme toggle, image lightbox, era table filter/sort,
   car likes, rally quiz, fan form with validation + localStorage.
   ========================================================================== */

// ---------- Small helpers for localStorage (wrapped in try/catch) ----------
function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    return fallback; // corrupted or blocked storage
  }
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("Could not save to localStorage:", err);
  }
}

// ---------- 1. THEME TOGGLE (dark / light) ----------
function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (btn) btn.textContent = theme === "dark" ? "☀ Light mode" : "☾ Dark mode";
  }

  applyTheme(loadData("rallyTheme", "dark"));

  if (btn) {
    btn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      saveData("rallyTheme", next);
    });
  }
}

// ---------- 2. IMAGE LIGHTBOX (click an image to enlarge it) ----------
function initLightbox() {
  const images = document.querySelectorAll(".rally-img");
  if (images.length === 0) return;

  // Build the modal once and reuse it
  const overlay = document.createElement("div");
  overlay.className = "lightbox hidden";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-label", "Enlarged image");

  const bigImg = document.createElement("img");
  const caption = document.createElement("p");
  caption.className = "lightbox-caption";
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lightbox-close";
  closeBtn.textContent = "✕ Close";

  overlay.append(closeBtn, bigImg, caption);
  document.body.appendChild(overlay);

  function closeLightbox() {
    overlay.classList.add("hidden");
  }

  images.forEach(function (img) {
    img.classList.add("zoomable");
    img.addEventListener("click", function () {
      bigImg.src = img.src;
      bigImg.alt = img.alt;
      const fig = img.closest("figure");
      const cap = fig ? fig.querySelector("figcaption") : null;
      caption.textContent = cap ? cap.textContent : img.alt;
      overlay.classList.remove("hidden");
    });
  });

  overlay.addEventListener("click", closeLightbox);
  closeBtn.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });
}

// ---------- 3. ERA TABLE (built from JSON, with search + sort) ----------
function initEraTable() {
  const body = document.getElementById("era-body");
  if (!body) return;

  const search = document.getElementById("era-search");
  const sort = document.getElementById("era-sort");
  const count = document.getElementById("era-count");

  function render() {
    const term = search.value.trim().toLowerCase();

    // Filter: match the search text against every field of each era
    let list = RALLY_DATA.eras.filter(function (era) {
      const text = [era.name, era.years, era.hp, era.feature, era.car].join(" ").toLowerCase();
      return text.includes(term);
    });

    // Sort by the chosen option (copy first so original order is kept)
    list = list.slice();
    if (sort.value === "year") list.sort((a, b) => a.start - b.start);
    if (sort.value === "power") list.sort((a, b) => b.hpMax - a.hpMax);

    body.innerHTML = "";
    if (list.length === 0) {
      const row = body.insertRow();
      const cell = row.insertCell();
      cell.colSpan = 5;
      cell.textContent = "No eras match your search.";
    }

    for (const era of list) {
      const row = body.insertRow();
      [era.name, era.years, era.hp, era.feature, era.car].forEach(function (value) {
        row.insertCell().textContent = value;
      });
    }
    count.textContent = "Showing " + list.length + " of " + RALLY_DATA.eras.length + " eras";
  }

  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  render();
}

// ---------- 4. LEGENDARY CARS (like buttons saved in localStorage) ----------
function initCars() {
  const grid = document.getElementById("car-grid");
  if (!grid) return;

  const likes = loadData("rallyCarLikes", {}); // e.g. { stratos: 3 }

  RALLY_DATA.cars.forEach(function (car) {
    const card = document.createElement("article");
    card.className = "flex-card";

    const info = document.createElement("div");
    const tag = document.createElement("span");
    tag.className = "tagline";
    tag.textContent = car.era;
    const title = document.createElement("h3");
    title.textContent = car.name;
    const summary = document.createElement("p");
    summary.textContent = car.summary;
    const more = document.createElement("p");
    more.className = "hidden";
    more.textContent = car.more;
    info.append(tag, title, summary, more);

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const moreBtn = document.createElement("button");
    moreBtn.type = "button";
    moreBtn.className = "small-btn";
    moreBtn.textContent = "Read more";
    moreBtn.addEventListener("click", function () {
      const isHidden = more.classList.toggle("hidden");
      moreBtn.textContent = isHidden ? "Read more" : "Show less";
    });

    const likeBtn = document.createElement("button");
    likeBtn.type = "button";
    likeBtn.className = "small-btn like-btn";
    function updateLike() {
      likeBtn.textContent = "♥ Like (" + (likes[car.id] || 0) + ")";
    }
    likeBtn.addEventListener("click", function () {
      likes[car.id] = (likes[car.id] || 0) + 1;
      saveData("rallyCarLikes", likes);
      updateLike();
    });
    updateLike();

    actions.append(moreBtn, likeBtn);
    card.append(info, actions);
    grid.appendChild(card);
  });
}

// ---------- 5. RALLY QUIZ (questions from JSON, high score saved) ----------
function initQuiz() {
  const box = document.getElementById("quiz-box");
  if (!box) return;

  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const progressEl = document.getElementById("quiz-progress");
  const nextBtn = document.getElementById("quiz-next");
  const bestEl = document.getElementById("quiz-best");

  const questions = RALLY_DATA.quiz;
  let index = 0;
  let score = 0;

  function showBest() {
    const best = loadData("rallyQuizBest", null);
    bestEl.textContent = best === null ? "No high score yet - play to set one!" : "High score: " + best + " / " + questions.length;
  }

  function showQuestion() {
    const item = questions[index];
    progressEl.textContent = "Question " + (index + 1) + " of " + questions.length + " | Score: " + score;
    questionEl.textContent = item.q;
    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";
    nextBtn.classList.add("hidden");
    optionsEl.innerHTML = "";

    item.options.forEach(function (text, i) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = text;
      btn.addEventListener("click", function () { answer(i); });
      optionsEl.appendChild(btn);
    });
  }

  function answer(choice) {
    const item = questions[index];
    const buttons = optionsEl.querySelectorAll("button");

    // Lock the buttons and highlight right / wrong answers
    buttons.forEach(function (b, i) {
      b.disabled = true;
      if (i === item.answer) b.classList.add("correct");
      else if (i === choice) b.classList.add("wrong");
    });

    if (choice === item.answer) {
      score++;
      feedbackEl.textContent = "Correct! 🏁";
      feedbackEl.className = "quiz-feedback good";
    } else {
      feedbackEl.textContent = "Not quite. The answer is: " + item.options[item.answer];
      feedbackEl.className = "quiz-feedback bad";
    }
    progressEl.textContent = "Question " + (index + 1) + " of " + questions.length + " | Score: " + score;
    nextBtn.textContent = index === questions.length - 1 ? "See results" : "Next question";
    nextBtn.classList.remove("hidden");
  }

  function showResults() {
    const best = loadData("rallyQuizBest", 0);
    let message = "You scored " + score + " out of " + questions.length + ".";
    if (score > best) {
      saveData("rallyQuizBest", score);
      message += " New high score!";
    }
    questionEl.textContent = "Quiz complete!";
    optionsEl.innerHTML = "";
    feedbackEl.textContent = message;
    feedbackEl.className = "quiz-feedback good";
    nextBtn.textContent = "Play again";
    nextBtn.classList.remove("hidden");
    nextBtn.dataset.restart = "true";
    showBest();
  }

  nextBtn.addEventListener("click", function () {
    if (nextBtn.dataset.restart === "true") {
      nextBtn.dataset.restart = "";
      index = 0;
      score = 0;
      showQuestion();
    } else if (index === questions.length - 1) {
      showResults();
    } else {
      index++;
      showQuestion();
    }
  });

  showBest();
  showQuestion();
}

// ---------- 6. FAN FORM (validation + localStorage "Fan Wall") ----------
function initFanForm() {
  const form = document.getElementById("fan-form");
  if (!form) return;

  const wall = document.getElementById("fan-wall");
  const status = document.getElementById("form-status");
  const message = document.getElementById("fan-message");
  const counter = document.getElementById("char-count");
  const clearBtn = document.getElementById("clear-wall");
  const MAX_MESSAGE = 300;

  let fans = loadData("rallyFanWall", []);

  // Show or clear an error under one field
  function setError(id, text) {
    document.getElementById(id + "-error").textContent = text;
    document.getElementById(id).setAttribute("aria-invalid", text ? "true" : "false");
  }

  // Check every field; returns true only if all are valid
  function validate() {
    let ok = true;
    const name = form.elements["fan-name"].value.trim();
    const email = form.elements["fan-email"].value.trim();
    const era = form.elements["fan-era"].value;
    const msg = message.value.trim();

    if (name.length < 2) { setError("fan-name", "Please enter your name (at least 2 characters)."); ok = false; }
    else setError("fan-name", "");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) { setError("fan-email", "Please enter a valid email like name@example.com."); ok = false; }
    else setError("fan-email", "");

    if (era === "") { setError("fan-era", "Please choose your favorite era."); ok = false; }
    else setError("fan-era", "");

    if (msg.length < 10) { setError("fan-message", "Your message needs at least 10 characters."); ok = false; }
    else if (msg.length > MAX_MESSAGE) { setError("fan-message", "Your message is too long (max " + MAX_MESSAGE + ")."); ok = false; }
    else setError("fan-message", "");

    return ok;
  }

  function renderWall() {
    wall.innerHTML = "";
    if (fans.length === 0) {
      const empty = document.createElement("p");
      empty.textContent = "The wall is empty. Be the first to post!";
      wall.appendChild(empty);
    }
    fans.forEach(function (fan, i) {
      const item = document.createElement("article");
      item.className = "fan-post";

      const head = document.createElement("h3");
      head.textContent = fan.name;
      const meta = document.createElement("span");
      meta.className = "tagline";
      meta.textContent = "Favorite era: " + fan.era + " | " + fan.date;
      const text = document.createElement("p");
      text.textContent = fan.message;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "small-btn";
      del.textContent = "Delete";
      del.addEventListener("click", function () {
        fans.splice(i, 1);
        saveData("rallyFanWall", fans);
        renderWall();
      });

      item.append(head, meta, text, del);
      wall.appendChild(item);
    });
    clearBtn.classList.toggle("hidden", fans.length === 0);
  }

  // Live character counter
  message.addEventListener("input", function () {
    counter.textContent = message.value.length + " / " + MAX_MESSAGE;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading
    status.className = "quiz-feedback";

    if (!validate()) {
      status.textContent = "Please fix the highlighted fields.";
      status.classList.add("bad");
      return;
    }

    fans.unshift({
      name: form.elements["fan-name"].value.trim(),
      era: form.elements["fan-era"].value,
      message: message.value.trim(),
      date: new Date().toLocaleDateString()
    });
    saveData("rallyFanWall", fans);
    renderWall();
    form.reset();
    counter.textContent = "0 / " + MAX_MESSAGE;
    status.textContent = "Thanks! Your post is on the Fan Wall. 🏁";
    status.classList.add("good");
  });

  clearBtn.addEventListener("click", function () {
    fans = [];
    saveData("rallyFanWall", fans);
    renderWall();
  });

  renderWall();
}

// ---------- Start everything when the page is ready ----------
document.addEventListener("DOMContentLoaded", function () {
  initTheme();
  initLightbox();
  initEraTable();
  initCars();
  initQuiz();
  initFanForm();
});
