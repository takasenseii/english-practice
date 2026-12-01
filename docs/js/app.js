import argumentativeWriting, { argumentativeSections } from "./argumentative-writing.js";
import avsan from "./avsan.js";
import capital from "./capitalisation.js"; 
import timeprep from "./timeprep.js";
import ppvsps from "./ppvsps.js";
import sva from "./sva.js";
import idioms from "./idioms.js";
import phrasalverbs from "./phrasalverbs.js";
import tutor from "./tutor.js";
import writing from "./writing.js";
import ibc from "./ibc.js";
import improveWriting from "./improve-writing.js";
import transitions from "./transitions.js";
import referencing from "./referencing.js";
import paraphrasing from "./paraphrasing.js";
import sourceEvaluation from "./source-evaluation.js";
import speaking from "./speaking.js";
import { tutorMaterials as existingTutorMaterials } from "./tutor-materials.js";
import { voiceMaterials, renderVoiceSection, renderVoiceOverview, renderCourseOverview, renderUnitOverview } from "./a-voice-for-change.js";
import { headlineMaterials, renderHeadlineSection, renderHeadlineOverview } from "./beyond-the-headlines.js";
const tutorMaterials = [...existingTutorMaterials.filter(m => m.unitId !== "a-voice-for-change" && !(m.courseId === "english-2" && m.unitId === "civil-rights-movement")), ...voiceMaterials, ...headlineMaterials];



// optional; modules are strict by default
"use strict";

// PER-EXERCISE STATS (persisted in localStorage)
const STATS_KEY = "english_study_space_per_exercise_stats_v1";

function loadAllStats() {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}

function saveAllStats(allStats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(allStats));
  } catch (e) {
    // ignore
  }
}

const allStats = loadAllStats();

function getExerciseStats(id) {
  if (!allStats[id]) {
    allStats[id] = { totalAttempts: 0, totalCorrect: 0 };
  }
  return allStats[id];
}

function getExerciseAccuracy(st) {
  if (!st.totalAttempts) return 0;
  return Math.round((st.totalCorrect / st.totalAttempts) * 100);
}

// called by pages to refresh any .global-stats[data-ex="..."]
window.updateGlobalStatsUI = function () {
  document.querySelectorAll(".global-stats[data-ex]").forEach((el) => {
    const id = el.dataset.ex;
    const st = getExerciseStats(id);
    const txt = st.totalAttempts
      ? `Accuracy: ${st.totalCorrect}/${st.totalAttempts} (${getExerciseAccuracy(st)}%)`
      : "Accuracy: –";
    el.textContent = txt;
  });
};

// called by exercises when user presses "Check"
window.recordExerciseResult = function (exerciseId, attempted, correct) {
  if (!exerciseId || !attempted) return;
  const st = getExerciseStats(exerciseId);
  st.totalAttempts += attempted;
  st.totalCorrect += correct;
  saveAllStats(allStats);
  window.updateGlobalStatsUI();
};

function mountUnifiedVisualSystem() {
  if (document.getElementById("epso-unified-visual-system")) return;
  const style = document.createElement("style");
  style.id = "epso-unified-visual-system";
  style.textContent = `
    :root {
      --epso-unit-text: #eef2fa;
      --epso-unit-muted: #c0ccdd;
      --epso-unit-card: #172437;
      --epso-unit-card-dark: #0f192a;
      --epso-unit-border: #4c607b;
      --epso-unit-field: #0b1422;
      --epso-unit-link: #ffe166;
      --epso-unit-success: #a9efb7;
      --epso-unit-error: #ffb0b0;
    }
    #menu, #view,
    #menu button, #menu input, #menu select, #menu textarea,
    #view button, #view input, #view select, #view textarea {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
    }
    #menu, #view { font-size: 1rem; line-height: 1.65; }
    #menu h1, #view h1 { line-height: 1.2; }
    #menu h2, #view h2 { line-height: 1.35; }
    #menu .card, #view .card { border-radius: 16px; }
    #menu .btn, #menu .backBtn, #view .btn, #view .backBtn,
    #view button, #menu button { font-size: 1rem; }
    body[data-epso-area="grammar"] #view {
      max-width: 1080px;
      margin: 0 auto;
      padding: 12px 18px 48px;
      color: var(--epso-unit-text);
      font-size: 1rem;
      line-height: 1.65;
    }
    body[data-epso-area="grammar"] #view h1 {
      font-size: clamp(1.8rem, 4vw, 2.7rem) !important;
      line-height: 1.2 !important;
    }
    body[data-epso-area="grammar"] #view h2 {
      font-size: 1.45rem !important;
      line-height: 1.35 !important;
    }
    body[data-epso-area="grammar"] #view h3 { line-height: 1.4 !important; }
    body[data-epso-area="grammar"] #view p,
    body[data-epso-area="grammar"] #view li,
    body[data-epso-area="grammar"] #view label,
    body[data-epso-area="grammar"] #view input,
    body[data-epso-area="grammar"] #view select,
    body[data-epso-area="grammar"] #view textarea,
    body[data-epso-area="grammar"] #view button {
      font-size: 1rem !important;
    }
    body[data-epso-area="grammar"] #view input,
    body[data-epso-area="grammar"] #view select,
    body[data-epso-area="grammar"] #view textarea {
      line-height: 1.5;
    }
    body[data-epso-area="grammar"] #view .card,
    body[data-epso-area="grammar"] #view .panel,
    body[data-epso-area="grammar"] #view .exercise-card,
    body[data-epso-area="grammar"] #view fieldset {
      border-radius: 16px;
    }
    body[data-epso-area="grammar"] #view .q,
    body[data-epso-area="grammar"] #view .option,
    body[data-epso-area="grammar"] #view .choice {
      line-height: 1.55;
    }
    @media (max-width: 600px) {
      body[data-epso-area="grammar"] #view { padding: 8px 12px 35px; }
    }
  `;
  document.head.append(style);
}


/* MENU + ROUTER */

const menuSections = [
  {
    id: "grammar",
    title: "Grammar",
    description: "Practise grammar rules and sentence structure.",
    items: [
      { id: "avsan", label: "A vs An", description: "Choose the correct article.", render: renderAvsan },
      { id: "capital", label: "Capitalisation", description: "Fix capital letters in sentences.", render: renderCapital },
      { id: "ppvsps", label: "Present Perfect vs Past Simple", description: "Choose the correct tense.", render: renderPpvsps },
      { id: "sva", label: "Subject–Verb Agreement", description: "Practise present simple verb forms.", render: renderSva },
      { id: "timeprep", label: "Time Prepositions", description: "Practise in, on and at.", render: renderTimeprep }
    ]
  },
  {
    id: "vocabulary",
    title: "Vocabulary",
    description: "Build vocabulary with words, idioms and expressions.",
    items: [
      { id: "idioms", label: "Idioms", description: "Choose the meaning of common idioms.", render: renderIdioms },
      { id: "phrasalverbs", label: "Phrasal Verbs", description: "Choose the meaning of common phrasal verbs.", render: renderPhrasalverbs }
    ]
  },
  {
    id: "spelling",
    title: "Spelling",
    description: "Practise spelling with personalised word lists.",
    items: [
      { id: "spelling-exercises", legacyId: "spelling", label: "Spelling Exercises", description: "Save a word list, practise with audio and track your score.", render: renderSpelling }
    ]
  },
  {
    id: "writing",
    title: "Writing",
    description: "Plan, organise and develop structured texts.",
    items: [
      { id: "argumentative-writing", label: "Argumentative writing", description: "Plan, develop and revise an argumentative essay.", render: renderArgumentativeWriting },
      { id: "ibc", label: "IBC: Whole Essay", description: "Practise introductions, body plans and conclusions at three levels.", render: renderIbc },
      { id: "peel", label: "PEEL: Body Paragraphs", description: "Read complete model essays and practise building body paragraphs.", render: renderWriting },
      { id: "improve-writing", label: "Improve Your Writing", description: "Practise evidence, punctuation, transitions and linking words.", render: renderWritingImprovement },
      { id: "source-evaluation", label: "Source Evaluation", description: "Evaluate sources using the CRAAP framework and practise making evidence-based judgements.", render: renderSourceEvaluation },
      { id: "paraphrasing", label: "Paraphrasing", description: "Compare poor and effective paraphrases and test your understanding.", render: renderParaphrasing },
      { id: "referencing", label: "Referencing and Citations", description: "Practise Oxford, Harvard and APA citations and reference lists.", render: renderReferencing },
      { id: "transitions", label: "Transitions and Linking Ideas", description: "Connect sentences and paragraphs with accurate transitions.", render: renderTransitions }
    ]
  },
  {
    id: "speaking",
    title: "Speaking",
    description: "Organise and deliver clear oral presentations.",
    items: [
      { id: "oral-ibc", label: "IBC for Oral Presentations", description: "Plan an introduction, body and conclusion for a presentation.", render: renderSpeaking }
    ]
  },
  {
    id: "private-tutor",
    title: "Private Tutor",
    description: "Choose your English course, unit and learning resource.",
    countLabel: "courses",
    countLabel: "courses",
    items: ["English 1", "English 2", "English 3"].map((label, index) => ({
      id: `private-tutor/english-${index + 1}`,
      label,
      description: `Open units and resources for ${label}.`,
      badge: "Course"
    }))
  }
];

let currentUnmount = null;

function clearMountedView() {
  if (typeof currentUnmount === "function") {
    currentUnmount();
    currentUnmount = null;
  }
  document.getElementById("view").innerHTML = "";
}

function renderMenu() {
  clearMountedView();
  const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sections = [...menuSections].sort((a,b)=>a.title.localeCompare(b.title));
  const entries=[];
  const add=(path,title,context,description='')=>entries.push({path,title,context,search:(title+' '+context+' '+description).toLocaleLowerCase()});
  sections.forEach(section=>{
    add(section.id,section.title,'Category',section.description);
    section.items.forEach(item=>{
      add(item.id,item.label,section.title,item.description);
      if(item.id==='argumentative-writing') argumentativeSections.forEach(part=>add(item.id+'/'+part.id,part.title,section.title+' / '+item.label));
      if(item.id.startsWith('private-tutor/')){
        const course=item.id.split('/')[1];
        const materials=tutorMaterials.filter(m=>m.courseId===course);
        [...new Set(materials.map(m=>m.unitId))].forEach(unit=>{
          const resources=materials.filter(m=>m.unitId===unit), unitTitle=resources[0].unitTitle;
          add(item.id+'/'+unit,unitTitle,section.title+' / '+item.label);
          resources.forEach(m=>add(item.id+'/'+unit+'/'+m.id,m.title,section.title+' / '+item.label+' / '+unitTitle,m.topic||''));
        });
      }
    });
  });
  // Useful terms for learners who know a style name rather than the unit name.
  const references=entries.find(e=>e.path==='referencing');
  if(references) references.search+=' harvard apa oxford citations reference list';
  const menu=document.getElementById('menu');
  menu.innerHTML=`<style>
    .home-search{margin:24px 0 30px}.home-search label{display:block;font-weight:600;margin-bottom:9px}.home-search input{width:100%;box-sizing:border-box;font:inherit;padding:14px 16px;background:#152034;color:#fff;border:1px solid #8994a8;border-radius:8px}.home-search input:focus-visible{outline:2px solid #ffe166;outline-offset:2px}.home-search-results{padding:16px 20px;margin:16px 0;border:1px solid #6b7588;border-radius:8px;background:#152034}.home-search-results ul{list-style:none;padding:0;margin:0}.home-search-results li{padding:12px 0;border-bottom:1px solid #485268}.home-search-results li:last-child{border-bottom:0}.home-search-results a,.home-search-results a:visited{color:#ffe166;font-weight:600}.home-search-results small{display:block;margin-top:5px;color:#d4dce8}.home-search [hidden]{display:none!important}.home-search-count{margin:12px 0 0}.home-search-results a:focus-visible{outline:2px solid #ffe166;outline-offset:3px}
  </style><div class="container"><div class="topbar"><div class="brand">English Practice Space Online</div><p class="home-intro">What would you like to practise?</p></div>
  <section class="home-search" aria-label="Find learning material"><label for="home-search">Search units and sections</label><input id="home-search" type="search" placeholder="For example: PEEL, Harvard, colonialism…" aria-controls="home-results" autocomplete="off"><p class="home-search-count" id="home-search-count" role="status" aria-live="polite"></p><div id="home-results" class="home-search-results" hidden></div></section>
  <div class="grid category-grid">${sections.map(section=>`<div class="card category-card"><div class="pill">Category</div><h2>${esc(section.title)}</h2><p>${esc(section.description)}</p><div class="category-count">${section.items.length} ${esc(section.countLabel||(section.items.length===1?'activity':'activities'))}</div><a class="btn" href="#/${esc(section.id)}">Choose →</a></div>`).join('')}</div></div>`;
  menu.querySelector('#home-search').oninput=e=>{
    const query=e.target.value.trim().toLocaleLowerCase(),results=menu.querySelector('#home-results'),status=menu.querySelector('#home-search-count');
    if(!query){results.hidden=true;results.innerHTML='';status.textContent='';return;}
    const words=query.split(/\s+/), matches=entries.filter(entry=>words.every(word=>entry.search.includes(word)));
    results.hidden=false;status.textContent=matches.length===1?'1 result':`${matches.length} results`;
    results.innerHTML=matches.length?`<ul>${matches.map(entry=>`<li><a href="#/${esc(entry.path)}">${esc(entry.title)}</a><small>${esc(entry.context)}</small></li>`).join('')}</ul>`:'<p>No matching units or sections. Try another word, such as writing or colonialism.</p>';
  };
}

function renderCategory(section) {
  clearMountedView();
  const menu = document.getElementById("menu");
  const items = [...section.items].sort((a, b) => a.label.localeCompare(b.label));

  menu.innerHTML = `
    <div class="container">
      <button class="backBtn" id="backBtn">← All categories</button>
      <div class="category-heading">
        <div class="pill">${section.title}</div>
        <h1>${section.title}</h1>
        <p>${section.description}</p>
      </div>
      <div class="grid">
        ${items.map(item => `
          <div class="card">
            <div class="pill">${item.badge || section.title}</div>
            <h3>${item.label}</h3>
            <p>${item.description}</p>
            ${section.id !== "private-tutor" ? `<div class="global-stats" data-ex="${item.legacyId || item.id}"></div>` : ""}
            <a class="btn" href="#/${item.id}">Open →</a>
          </div>`).join("")}
      </div>
    </div>`;

  document.getElementById("backBtn").onclick = () => { location.hash = "#/"; };
  window.updateGlobalStatsUI();
}

function renderTutorCourse(courseId) {
  clearMountedView();
  renderCourseOverview(document.getElementById("menu"), courseId,
    tutorMaterials.filter(material => material.courseId === courseId));
}

function renderTutorUnit(courseId, unitId) {
  clearMountedView();
  if (courseId === "english-1" && unitId === "a-voice-for-change") {
    renderVoiceOverview(document.getElementById("menu"));
    return;
  }
  if (courseId === "english-2" && ["beyond-the-headlines", "civil-rights-movement"].includes(unitId)) {
    renderHeadlineOverview(document.getElementById("menu"));
    return;
  }
  const resources = tutorMaterials.filter(material => material.courseId === courseId && material.unitId === unitId);
  if (!resources.length) { renderTutorCourse(courseId); return; }
  renderUnitOverview(document.getElementById("menu"), courseId, unitId, resources);
}

function router() {
  const route = (location.hash || "#/").replace("#/", "");
  const grammarRoutes = new Set(["grammar", "avsan", "capital", "ppvsps", "sva", "timeprep"]);
  document.body.dataset.epsoArea = grammarRoutes.has(route)
    ? "grammar"
    : route.startsWith("private-tutor")
      ? "private-tutor"
      : route || "home";

  if (route === "ibc-peel") {
    location.replace("#/peel");
    return;
  }

  if (!route) {
    renderMenu();
    return;
  }

  if (route === "argumentative-writing" || route.startsWith("argumentative-writing/")) {
    clearMountedView();
    document.getElementById("menu").innerHTML='<div class="container"><a href="#/">← All units</a> · <a href="#/writing">Writing</a></div>';
    argumentativeWriting.render(document.getElementById("view"), route.split('/')[1] || 'plan');
    return;
  }
  const section = menuSections.find(item => item.id === route);
  if (section) {
    renderCategory(section);
    return;
  }

  const tutorRoute = route.split("/");
  if (tutorRoute[0] === "private-tutor" && tutorRoute.length >= 2) {
    const [, courseId, unitId, materialId] = tutorRoute;
    if (!unitId) {
      renderTutorCourse(courseId);
      return;
    }
    if (!materialId) {
      renderTutorUnit(courseId, unitId);
      return;
    }
    const material = tutorMaterials.find(item => item.id === materialId && item.courseId === courseId && item.unitId === unitId);
    if (!material) {
      renderTutorUnit(courseId, unitId);
      return;
    }
    document.getElementById("menu").innerHTML = `<div class="container"><button class="backBtn" id="backBtn">← Back to ${material.unitTitle}</button></div>`;
    document.getElementById("backBtn").onclick = () => { location.hash = `#/private-tutor/${courseId}/${unitId}`; };
    renderTutor(document.getElementById("view"), material.id);
    return;
  }

  const legacyItem = menuSections.flatMap(s => s.items).find(i => i.legacyId === route);
  const item = menuSections.flatMap(s => s.items).find(i => i.id === route) || legacyItem;
  if (!item) {
    renderMenu();
    return;
  }

  const parentSection = menuSections.find(sectionItem => sectionItem.items.includes(item));

  document.getElementById("menu").innerHTML = `
    <div class="container">
      <button class="backBtn" id="backBtn">← Back to ${parentSection.title}</button>
    </div>
  `;

  document.getElementById("backBtn").onclick = () => { location.hash = `#/${parentSection.id}`; };

  item.render(document.getElementById("view"));
}

function mountPageNavigation() {
  const style = document.createElement("style");
  style.textContent = `
    #epso-page-navigation {
      position: fixed;
      right: max(12px, env(safe-area-inset-right));
      bottom: max(12px, env(safe-area-inset-bottom));
      z-index: 100;
      display: flex;
      gap: 8px;
    }
    #epso-page-navigation > :is(a, button) {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      box-sizing: border-box;
      padding: 8px 14px;
      border: 1px solid #8994a8;
      border-radius: 10px;
      background: #152034;
      box-shadow: 0 3px 12px #0006;
      color: #ffe166;
      font: 600 0.9rem system-ui, sans-serif;
      text-decoration: none;
      cursor: pointer;
    }
    #epso-page-navigation > :hover { border-color: #ffe166; }
    #epso-page-navigation > :focus-visible {
      outline: 2px solid #ffe166;
      outline-offset: 3px;
    }
  `;
  document.head.append(style);

  const link = document.createElement("a");
  link.href = "#/";
  link.textContent = "Home";
  link.addEventListener("click", event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const focusSearch = () => document.getElementById("home-search")?.focus();
    if (!location.hash || location.hash === "#/") {
      event.preventDefault();
      focusSearch();
      return;
    }
    window.addEventListener("hashchange", focusSearch, { once: true });
  });
  const topButton = document.createElement("button");
  topButton.type = "button";
  topButton.textContent = "Back to top";
  topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  const navigation = document.createElement("nav");
  navigation.id = "epso-page-navigation";
  navigation.setAttribute("aria-label", "Page shortcuts");
  navigation.append(link, topButton);
  document.body.append(navigation);
}

window.addEventListener("load", () => {
  mountUnifiedVisualSystem();
  mountPageNavigation();
  router();
});
window.addEventListener("hashchange", router);

/* MOUNTED EXERCISES */

function mountExercise(mod, root) {
  if (typeof currentUnmount === "function") {
    currentUnmount();
    currentUnmount = null;
  }
  mod.render(root);
  currentUnmount = null;
}

function renderAvsan(root)    { mountExercise(avsan, root); }
function renderCapital(root)  { mountExercise(capital, root); }
function renderTimeprep(root) { mountExercise(timeprep, root); }
function renderPpvsps(root)   { mountExercise(ppvsps, root); }
function renderSva(root)      { mountExercise(sva, root); }
function renderIdioms(root) { mountExercise(idioms, root); }
function renderPhrasalverbs(root) { mountExercise(phrasalverbs, root); }
function renderWriting(root) { mountExercise(writing, root); }
function renderIbc(root) { mountExercise(ibc, root); }
function renderWritingImprovement(root) { mountExercise(improveWriting, root); }
function renderTransitions(root) { mountExercise(transitions, root); }
function renderSpeaking(root) { mountExercise(speaking, root); }
function renderTutor(root, materialId) {
  if (typeof currentUnmount === "function") {
    currentUnmount();
    currentUnmount = null;
  }
  if (voiceMaterials.some(m => m.id === materialId)) {
    root.innerHTML = "";
    currentUnmount = renderVoiceSection(root, materialId);
    return;
  }
  if (headlineMaterials.some(m => m.id === materialId)) {
    root.innerHTML = "";
    currentUnmount = renderHeadlineSection(root, materialId);
    return;
  }
  tutor.render(root, materialId);
}

function renderSpelling(root) {
  if (typeof currentUnmount === "function") {
    currentUnmount();
    currentUnmount = null;
  }
  if (typeof window.mountSpelling !== "function") {
    root.innerHTML = "<p>mountSpelling is not loaded. Check ./js/spelling.js</p>";
    return;
  }
  currentUnmount = window.mountSpelling(root) || null;
}

function renderReferencing(root) { mountExercise(referencing, root); }

function renderParaphrasing(root) { mountExercise(paraphrasing, root); }

function renderSourceEvaluation(root) { mountExercise(sourceEvaluation, root); }

// Keep reading and video links visible, including links already visited.
const resourceLinkStyle = document.createElement("style");
resourceLinkStyle.id = "epso-resource-link-colours";
resourceLinkStyle.textContent = `
  #view a:not(.btn), #view a:not(.btn):visited,
  #menu a:not(.btn), #menu a:not(.btn):visited {
    color: #ffda66;
    text-decoration: underline;
    text-underline-offset: 0.18em;
  }
  #view a:not(.btn):hover, #menu a:not(.btn):hover { color: #ffeaa6; }
`;
document.head.appendChild(resourceLinkStyle);

function renderArgumentativeWriting(root) { mountExercise(argumentativeWriting, root); }
