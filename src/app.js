import { getLinks } from "./data/links.js";

const ALL = "הכול";
const THEME_KEY = "my-links-theme";
const COPIED_MS = 2000;

const state = {
  links: [],
  query: "",
  category: ALL,
};

const els = {
  search: document.getElementById("search"),
  filters: document.getElementById("filters"),
  links: document.getElementById("links"),
  status: document.getElementById("status"),
  themeToggle: document.getElementById("theme-toggle"),
};

/* ---------- Theme ---------- */

function readSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // localStorage unavailable (private mode etc.): the theme just won't persist
  }
}

function currentTheme() {
  const explicit = document.documentElement.dataset.theme;
  if (explicit) return explicit;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";
  els.themeToggle.setAttribute("aria-pressed", String(isDark));
  els.themeToggle.textContent = isDark ? "מצב בהיר" : "מצב כהה";
}

function initTheme() {
  const saved = readSavedTheme();
  applyTheme(saved === "dark" || saved === "light" ? saved : currentTheme());
  els.themeToggle.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });
}

/* ---------- Copy ---------- */

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  textarea.remove();
  if (!ok) throw new Error("copy failed");
}

function onCopy(button, url) {
  copyText(url)
    .then(() => {
      button.textContent = "הועתק";
      button.classList.add("copied");
    })
    .catch(() => {
      button.textContent = "ההעתקה נכשלה";
    })
    .finally(() => {
      clearTimeout(button._resetTimer);
      button._resetTimer = setTimeout(() => {
        button.textContent = "העתק";
        button.classList.remove("copied");
      }, COPIED_MS);
    });
}

/* ---------- Rendering ---------- */

function createCard(link) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h2");
  title.className = "card-title";
  const anchor = document.createElement("a");
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  anchor.textContent = link.title;
  title.append(anchor);

  const category = document.createElement("span");
  category.className = "category";
  category.textContent = link.category;

  const description = document.createElement("p");
  description.className = "description";
  description.textContent = link.description;

  const url = document.createElement("p");
  url.className = "url";
  url.textContent = link.url;

  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "copy-btn";
  copy.textContent = "העתק";
  copy.setAttribute("aria-label", `העתקת הקישור ${link.title}`);
  copy.addEventListener("click", () => onCopy(copy, link.url));

  card.append(title, category, description, url, copy);
  return card;
}

function filteredLinks() {
  const q = state.query.trim().toLowerCase();
  return state.links.filter((link) => {
    const inCategory = state.category === ALL || link.category === state.category;
    const matches =
      !q ||
      link.title.toLowerCase().includes(q) ||
      link.description.toLowerCase().includes(q) ||
      link.url.toLowerCase().includes(q);
    return inCategory && matches;
  });
}

function renderLinks() {
  const visible = filteredLinks();
  els.links.replaceChildren(...visible.map(createCard));
  els.status.textContent = visible.length === 0 ? "לא נמצאו קישורים מתאימים." : "";
}

function renderFilters() {
  const categories = [ALL, ...new Set(state.links.map((link) => link.category))];
  const buttons = categories.map((name) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.textContent = name;
    button.setAttribute("aria-pressed", String(name === state.category));
    button.addEventListener("click", () => {
      state.category = name;
      for (const b of els.filters.children) {
        b.setAttribute("aria-pressed", String(b === button));
      }
      renderLinks();
    });
    return button;
  });
  els.filters.replaceChildren(...buttons);
}

/* ---------- Init ---------- */

async function init() {
  initTheme();

  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    renderLinks();
  });

  try {
    state.links = await getLinks();
  } catch {
    els.status.textContent = "לא הצלחנו לטעון את הקישורים.";
    return;
  }

  renderFilters();
  renderLinks();
}

init();
