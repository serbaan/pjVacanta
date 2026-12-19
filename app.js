const INITIAL_SKILLS = [
  {
    id: "rubik",
    title: "Rezolvă cubul Rubik 3x3",
    category: "Îndemânare",
    difficulty: 4,
    avgTime: "3–7 zile",
    useful: 3.9,
    cool: 4.9,
    votes: 14,
    desc: "Învață metoda clasică pe straturi (Layer by Layer) și impresionează-ți prietenii.",
    steps: [
      "Formează crucea albă pe baza de jos",
      "Completează colțurile albe și stratul 2",
      "Memorează ultimii 3 algoritmi pentru stratul galben"
    ]
  },
  {
    id: "juggle",
    title: "Jonglează cu 3 mingi",
    category: "Îndemânare",
    difficulty: 3,
    avgTime: "1–3 zile",
    useful: 3.4,
    cool: 4.8,
    votes: 19,
    desc: "Un antrenament excelent pentru coordonare ochi-mână și pauze fără telefon.",
    steps: [
      "Aruncă o singură minge dintr-o mână în alta la aceeași înălțime",
      "Treci la 2 mingi — aruncare în formă de X",
      "Adaugă a 3-a minge și menține ritmul constant"
    ]
  },
  {
    id: "bash",
    title: "Primul tău script de automatizare în Bash",
    category: "Coding",
    difficulty: 3,
    avgTime: "45 min",
    useful: 4.9,
    cool: 4.3,
    votes: 11,
    desc: "Scrie un script mic care îți face backup automat la un folder important.",
    steps: [
      "Creează fișierul backup.sh și adaugă #!/bin/bash",
      "Folosește tar sau cp cu data curentă în nume",
      "Dă permisiuni cu chmod +x și rulează-l din terminal"
    ]
  },
  {
    id: "pushups",
    title: "10 flotări corecte (tehnică curată)",
    category: "Sport",
    difficulty: 2,
    avgTime: "1–2 săpt.",
    useful: 4.9,
    cool: 4.2,
    votes: 22,
    desc: "Fără coate depărtate sau spate lăsat — bază solidă pentru forță.",
    steps: [
      "Menține corpul într-o linie dreaptă (abdomen încordat)",
      "Coboară controlat până aproape de podea",
      "Repetă câte 3 serii în fiecare zi"
    ]
  },
  {
    id: "git",
    title: "Înțelege Git: commit, branch și push",
    category: "Coding",
    difficulty: 2,
    avgTime: "30 min",
    useful: 5.0,
    cool: 4.0,
    votes: 17,
    desc: "Fundația oricărui proiect software modern și a portofoliului tău pe GitHub.",
    steps: [
      "Inițializează un repo și fă primul commit",
      "Creează un branch separat pentru un feature nou",
      "Îmbină modificările înapoi în main"
    ]
  },
  {
    id: "origami",
    title: "Origami cocor japonez",
    category: "Creativitate",
    difficulty: 1,
    avgTime: "20 min",
    useful: 2.7,
    cool: 4.4,
    votes: 8,
    desc: "Un model clasic și relaxant care îți cere doar o foaie pătrată.",
    steps: [
      "Pliază diagonalele și formează baza pătrată",
      "Ridică vârfurile pentru a crea baza de pasăre",
      "Îndoaie aripile, gâtul și ciocul"
    ]
  },
  {
    id: "knots",
    title: "3 noduri esențiale (drumeție/viață)",
    category: "Practic",
    difficulty: 2,
    avgTime: "30 min",
    useful: 4.8,
    cool: 3.9,
    votes: 9,
    desc: "Noduri care nu se desfac când nu vrei și se desfac ușor când ai nevoie.",
    steps: [
      "Exersează nodul opt (Figure-Eight)",
      "Învață nodul bowline (ochi fix)",
      "Testează fiecare nod sub tensiune"
    ]
  }
];

const CATEGORIES = ["Toate", "Îndemânare", "Sport", "Coding", "Creativitate", "Practic"];
const CAT_COLORS = {
  "Îndemânare": "#38bdf8",
  "Coding": "#a78bfa",
  "Sport": "#22c55e",
  "Creativitate": "#f472b6",
  "Practic": "#f59e0b"
};
const MAX_ACTIVE = 3;
const MAX_DAILY_POSTS = 2;
const MIN_VOTES_FOR_RANK = 3;

const todayKey = () => new Date().toISOString().slice(0, 10);

function defaultState() {
  return {
    points: 0,
    streak: 0,
    lastActiveDate: null,
    activeIds: [],
    completed: [],
    customSkills: [],
    dailyPosts: { date: todayKey(), count: 0 },
    respectedPosts: [],
    community: [
      { id: "c1", user: "Andrei M.", skill: "Jonglează cu 3 mingi", time: "2 zile", note: "Am scăpat mingile de 100 de ori dar acum țin 20 de secunde!", useful: 4, cool: 5, date: "Azi", respects: 4 },
      { id: "c2", user: "Ioana R.", skill: "Origami cocor japonez", time: "18 min", note: "Super relaxant în pauza de la învățat.", useful: 3, cool: 4, date: "Ieri", respects: 2 }
    ]
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem("skillscroll_pro_v2");
    if (!saved) return defaultState();
    const parsed = JSON.parse(saved);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

let state = loadState();
if (state.dailyPosts.date !== todayKey()) {
  state.dailyPosts = { date: todayKey(), count: 0 };
}

const getAllSkills = () => [...state.customSkills, ...INITIAL_SKILLS];

let currentCategory = "Toate";
let searchQuery = "";
let selectedSkillId = null;
let timers = {};

function saveState() {
  localStorage.setItem("skillscroll_pro_v2", JSON.stringify(state));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

const formatStars = (d) => "★".repeat(d) + "☆".repeat(5 - d);
const formatSeconds = (sec) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

function renderCategories() {
  document.getElementById("categoryBar").innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${cat === currentCategory ? "active" : ""}" onclick="setCategory('${cat}')">${cat}</button>
  `).join("");
}

window.setCategory = (cat) => {
  currentCategory = cat;
  renderCategories();
  renderFeed();
};

function renderFeed() {
  const list = document.getElementById("feedList");
  const q = searchQuery.toLowerCase().trim();

  const filtered = getAllSkills().filter(s => {
    const matchCat = currentCategory === "Toate" || s.category === currentCategory;
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  }).slice(0, 8);

  if (filtered.length === 0) {
    list.innerHTML = `<p class="hint">Niciun skill găsit. Apasă „+ Skill” ca să îl adaugi tu!</p>`;
    return;
  }

  list.innerHTML = filtered.map(skill => {
    const isActive = state.activeIds.includes(skill.id);
    const usefulLabel = skill.votes >= MIN_VOTES_FOR_RANK ? `${skill.useful}` : "Nou";
    return `
      <div class="card">
        <div class="card-top">
          <span class="cat-tag">${skill.category}</span>
          <span class="diff-stars" title="Dificultate ${skill.difficulty}/5">${formatStars(skill.difficulty)}</span>
        </div>
        <h3>${skill.title}</h3>
        <p class="card-desc">${skill.desc}</p>
        <div class="metrics-row">
          <span class="metric-chip">⏱ ${skill.avgTime}</span>
          <span class="metric-chip">💡 Util: ${usefulLabel}</span>
          <span class="metric-chip">🔥 Cool: ${skill.cool}</span>
          <span class="metric-chip">🎯 +${skill.difficulty * 10} pts</span>
        </div>
        <div class="card-actions">
          <button class="btn secondary" onclick="openDetail('${skill.id}')">Pași</button>
          <button class="btn primary" onclick="startSkill('${skill.id}')" ${isActive ? "disabled" : ""}>
            ${isActive ? "Deja în lucru" : "Încerc și eu"}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

window.openDetail = (id) => {
  const s = getAllSkills().find(x => x.id === id);
  if (!s) return;
  document.getElementById("detailCat").textContent = s.category;
  document.getElementById("detailTitle").textContent = s.title;
  document.getElementById("detailDesc").textContent = s.desc;
  document.getElementById("detailMetrics").innerHTML = `
    <div class="metrics-row">
      <span class="metric-chip">Dificultate: ${s.difficulty}/5</span>
      <span class="metric-chip">Timp mediu: ${s.avgTime}</span>
      <span class="metric-chip">${s.votes} voturi</span>
    </div>
  `;
  document.getElementById("detailSteps").innerHTML = s.steps.map(st => `<li>${st}</li>`).join("");

  const btn = document.getElementById("detailActionBtn");
  const isActive = state.activeIds.includes(s.id);
  btn.textContent = isActive ? "Deja în lista 'În lucru'" : `Încerc și eu (+${s.difficulty * 10} pts)`;
  btn.disabled = isActive;
  btn.onclick = () => {
    startSkill(s.id);
    document.getElementById("detailModal").classList.remove("open");
  };

  document.getElementById("detailModal").classList.add("open");
};

window.startSkill = (id) => {
  if (state.activeIds.includes(id)) return;
  if (state.activeIds.length >= MAX_ACTIVE) {
    showToast("Ai deja 3 skill-uri active! Termină unul întâi.");
    return;
  }
  state.activeIds.push(id);
  saveState();
  renderAll();
  showToast("Adăugat în lista 'În lucru'!");
};

window.removeActive = (id) => {
  if (timers[id]?.interval) {
    clearInterval(timers[id].interval);
    delete timers[id];
  }
  state.activeIds = state.activeIds.filter(x => x !== id);
  saveState();
  renderAll();
};

window.toggleTimer = (id) => {
  if (!timers[id]) timers[id] = { seconds: 0, running: false, interval: null };
  const t = timers[id];
  if (t.running) {
    clearInterval(t.interval);
    t.running = false;
  } else {
    t.running = true;
    t.interval = setInterval(() => {
      t.seconds += 1;
      const el = document.getElementById(`timer-${id}`);
      if (el) el.textContent = formatSeconds(t.seconds);
    }, 1000);
  }
  renderActive();
};

window.toggleRespect = (postId) => {
  const post = state.community.find(p => p.id === postId);
  if (!post) return;
  if (state.respectedPosts.includes(postId)) {
    state.respectedPosts = state.respectedPosts.filter(x => x !== postId);
    post.respects = Math.max(0, (post.respects || 0) - 1);
  } else {
    state.respectedPosts.push(postId);
    post.respects = (post.respects || 0) + 1;
  }
  saveState();
  renderActive();
};

window.openLogModal = (id) => {
  selectedSkillId = id;
  const s = getAllSkills().find(x => x.id === id);
  document.getElementById("modalTitle").textContent = s.title;

  const remaining = Math.max(0, MAX_DAILY_POSTS - state.dailyPosts.count);
  document.getElementById("abuseNote").textContent = remaining > 0
    ? `Anti-spam: mai ai ${remaining}/${MAX_DAILY_POSTS} postări punctate azi (+${s.difficulty * 10} pts).`
    : "Ai atins limita de 2 postări punctate azi. Poți salva progresul, fără puncte extra până mâine.";

  document.getElementById("inputTime").value = timers[id]?.seconds > 0
    ? `${Math.max(1, Math.round(timers[id].seconds / 60))} min`
    : "";

  document.getElementById("logModal").classList.add("open");
};

function renderActive() {
  document.getElementById("activeCount").textContent = `${state.activeIds.length}/${MAX_ACTIVE}`;
  const list = document.getElementById("activeList");

  if (state.activeIds.length === 0) {
    list.innerHTML = `<div class="card"><p class="card-desc" style="margin:0;">Nu ai niciun skill activ. Intră în <strong>Feed</strong> și alege unul!</p></div>`;
  } else {
    list.innerHTML = state.activeIds.map(id => {
      const s = getAllSkills().find(x => x.id === id);
      if (!s) return "";
      const t = timers[id] || { seconds: 0, running: false };
      return `
        <div class="card">
          <div class="card-top">
            <span class="cat-tag">${s.category}</span>
            <span class="metric-chip">🎯 +${s.difficulty * 10} pts</span>
          </div>
          <h3>${s.title}</h3>
          <div class="timer-bar">
            <span>Cronometru sesiune: <span class="timer-val" id="timer-${s.id}">${formatSeconds(t.seconds)}</span></span>
            <button class="btn secondary" style="padding:5px 10px;font-size:0.74rem;" onclick="toggleTimer('${s.id}')">
              ${t.running ? "Pauză" : "Start"}
            </button>
          </div>
          <div class="card-actions">
            <button class="btn success" onclick="openLogModal('${s.id}')">Am reușit!</button>
            <button class="btn danger-soft" onclick="removeActive('${s.id}')">Renunț</button>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("communityFeed").innerHTML = state.community.slice(0, 8).map(post => {
    const liked = state.respectedPosts.includes(post.id);
    return `
      <div class="community-card">
        <div class="community-head">
          <span><strong>${post.user}</strong> · ${post.date}</span>
          <span>⏱ ${post.time}</span>
        </div>
        <div style="margin:4px 0;font-weight:600;color:var(--accent);">${post.skill}</div>
        <p style="color:#cbd5e1;line-height:1.4;">${post.note}</p>
        <div class="community-foot">
          <span>💡 Util: ${post.useful}/5 · 🔥 Cool: ${post.cool}/5</span>
          <button class="respect-btn ${liked ? "liked" : ""}" onclick="toggleRespect('${post.id}')">
            🔥 Respect (${post.respects || 0})
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function renderProfile() {
  const level = Math.floor(state.points / 100) + 1;
  const levelNames = ["Începător", "Explorator", "Constructor", "Maestru"];
  const xpInLevel = state.points % 100;

  document.getElementById("pointsPill").textContent = `${state.points} pts`;
  document.getElementById("streakPill").textContent = `🔥 ${state.streak}`;
  document.getElementById("levelLabel").textContent = `Nivel ${level} · ${levelNames[Math.min(level - 1, levelNames.length - 1)]}`;
  document.getElementById("xpMeta").textContent = `${xpInLevel} / 100 pts`;
  document.getElementById("xpFill").style.width = `${xpInLevel}%`;
  document.getElementById("statPoints").textContent = state.points;
  document.getElementById("statCompleted").textContent = state.completed.length;
  document.getElementById("statToday").textContent = `${state.dailyPosts.count}/${MAX_DAILY_POSTS}`;

  // Category breakdown stats
  const catCounts = { "Îndemânare": 0, "Coding": 0, "Sport": 0, "Creativitate": 0, "Practic": 0 };
  const allSkills = getAllSkills();
  state.completed.forEach(c => {
    const sk = allSkills.find(s => s.id === c.id);
    if (sk && catCounts[sk.category] !== undefined) catCounts[sk.category]++;
  });
  const maxCat = Math.max(1, ...Object.values(catCounts));

  document.getElementById("categoryStats").innerHTML = Object.entries(catCounts).map(([cat, count]) => `
    <div class="cat-stat-row">
      <div class="cat-stat-label"><span>${cat}</span><span>${count} finalizate</span></div>
      <div class="cat-stat-bar">
        <div class="cat-stat-fill" style="width:${(count / maxCat) * 100}%;background:${CAT_COLORS[cat]};"></div>
      </div>
    </div>
  `).join("");

  const uniqueCats = Object.values(catCounts).filter(c => c > 0).length;
  const badges = [
    { name: "🚀 First Step", desc: "Finalizează primul skill", ok: state.completed.length >= 1 },
    { name: "🧩 Multi-skill", desc: "2+ categorii diferite", ok: uniqueCats >= 2 },
    { name: "⚡ 100 Club", desc: "Strânge 100 de puncte", ok: state.points >= 100 },
    { name: "💡 Contributor", desc: "Propune un skill nou", ok: state.customSkills.length >= 1 }
  ];

  document.getElementById("badgesGrid").innerHTML = badges.map(b => `
    <div class="badge-card ${b.ok ? "unlocked" : ""}">
      <strong>${b.name}</strong>
      <span style="color:var(--muted);">${b.desc}</span>
    </div>
  `).join("");

  const board = [
    { name: "Andrei M.", points: 140 },
    { name: "Maria P.", points: 110 },
    { name: "Tu", points: state.points, me: true },
    { name: "Vlad C.", points: 60 },
    { name: "Ioana R.", points: 45 }
  ].sort((a, b) => b.points - a.points);

  document.getElementById("leaderboardList").innerHTML = board.map((u, idx) => `
    <div class="leader-row ${u.me ? "me" : ""}">
      <div><span class="leader-rank">#${idx + 1}</span> <strong>${u.name}</strong></div>
      <span style="color:var(--accent);font-weight:700;">${u.points} pts</span>
    </div>
  `).join("");
}

function renderAll() {
  renderCategories();
  renderFeed();
  renderActive();
  renderProfile();
}

// Events
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderFeed();
});

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`view-${btn.dataset.view}`).classList.add("active");
  });
});

document.getElementById("closeDetail").addEventListener("click", () => {
  document.getElementById("detailModal").classList.remove("open");
});

document.getElementById("cancelModal").addEventListener("click", () => {
  document.getElementById("logModal").classList.remove("open");
});

document.getElementById("openSuggestBtn").addEventListener("click", () => {
  document.getElementById("suggestModal").classList.add("open");
});

document.getElementById("closeSuggest").addEventListener("click", () => {
  document.getElementById("suggestModal").classList.remove("open");
});

document.getElementById("suggestForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const rawSteps = document.getElementById("sugSteps").value.split("\n").map(s => s.trim()).filter(Boolean);
  const newSkill = {
    id: `custom-${Date.now()}`,
    title: document.getElementById("sugTitle").value.trim(),
    category: document.getElementById("sugCategory").value,
    difficulty: Number(document.getElementById("sugDiff").value),
    avgTime: document.getElementById("sugTime").value.trim(),
    useful: 0,
    cool: 5.0,
    votes: 1,
    desc: document.getElementById("sugDesc").value.trim(),
    steps: rawSteps.length > 0 ? rawSteps : ["Începe cu o sesiune de 10 minute", "Notează progresul în aplicație"]
  };
  state.customSkills.unshift(newSkill);
  saveState();
  document.getElementById("suggestModal").classList.remove("open");
  e.target.reset();
  currentCategory = "Toate";
  renderAll();
  showToast("Skill adăugat în feed! Badge de Contributor deblocat.");
});

document.getElementById("logForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const s = getAllSkills().find(x => x.id === selectedSkillId);
  if (!s) return;

  let awarded = 0;
  if (state.dailyPosts.count < MAX_DAILY_POSTS) {
    awarded = s.difficulty * 10;
    state.points += awarded;
    state.dailyPosts.count += 1;
  }

  const today = todayKey();
  if (state.lastActiveDate !== today) {
    state.streak = state.lastActiveDate ? state.streak + 1 : 1;
    state.lastActiveDate = today;
  }

  const entry = {
    id: s.id,
    time: document.getElementById("inputTime").value,
    useful: Number(document.getElementById("inputUseful").value),
    cool: Number(document.getElementById("inputCool").value),
    note: document.getElementById("inputNote").value,
    date: today
  };

  state.completed.push(entry);
  state.community.unshift({
    id: `post-${Date.now()}`,
    user: "Tu",
    skill: s.title,
    time: entry.time,
    note: entry.note,
    useful: entry.useful,
    cool: entry.cool,
    date: "Acum",
    respects: 0
  });

  if (timers[s.id]?.interval) {
    clearInterval(timers[s.id].interval);
    delete timers[s.id];
  }

  state.activeIds = state.activeIds.filter(x => x !== s.id);
  saveState();
  document.getElementById("logModal").classList.remove("open");
  e.target.reset();
  renderAll();

  showToast(awarded > 0
    ? `Super! +${awarded} puncte adăugate!`
    : "Salvat! (Limita de 2 postări punctate azi e atinsă)");
});

renderAll();
