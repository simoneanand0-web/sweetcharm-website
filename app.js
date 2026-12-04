const cards = [...document.querySelectorAll(".collection-card")];
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const searchInput = document.querySelector("#collection-search");
const resultsNote = document.querySelector("#results-note");
const emptyState = document.querySelector("#empty-state");
const grid = document.querySelector("#collection-grid");
const dialog = document.querySelector("#board-dialog");
const dialogGuide = document.querySelector("#dialog-guide");
const dialogIdeas = document.querySelector("#dialog-ideas");
const dialogBoard = document.querySelector("#dialog-board");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

let activeFilter = "all";

function searchTerms(text) {
  const words = text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").match(/[\p{L}\p{N}]+/gu) ?? [];
  return words.map((word) => {
    if (word.length > 4 && word.endsWith("ies")) return word.slice(0, -3) + "y";
    if (/(?:ss|sh|ch|x|z)es$/.test(word)) return word.slice(0, -2);
    if (word.length > 3 && /[^sui]s$/.test(word)) return word.slice(0, -1);
    return word;
  });
}

const collectionSearch = cards.map((card) => ({
  card,
  words: searchTerms(`${card.dataset.search} ${card.textContent}`),
}));

function updateCollections() {
  const query = searchTerms(searchInput.value);
  let visibleCount = 0;

  for (const { card, words } of collectionSearch) {
    const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
    const queryMatches = query.every((term) => words.some((word) => word.startsWith(term)));
    const visible = categoryMatches && queryMatches;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  }

  grid.hidden = visibleCount === 0;
  emptyState.hidden = visibleCount !== 0;
  resultsNote.textContent = query.length || activeFilter !== "all"
    ? `${visibleCount} ${visibleCount === 1 ? "collection" : "collections"} shown`
    : "";
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    for (const chip of filterButtons) {
      const selected = chip === button;
      chip.classList.toggle("is-active", selected);
      chip.setAttribute("aria-pressed", String(selected));
    }
    updateCollections();
  });
}

searchInput.addEventListener("input", updateCollections);
document.querySelector(".reset-search").addEventListener("click", () => {
  searchInput.value = "";
  activeFilter = "all";
  for (const chip of filterButtons) {
    const selected = chip.dataset.filter === "all";
    chip.classList.toggle("is-active", selected);
    chip.setAttribute("aria-pressed", String(selected));
  }
  updateCollections();
  searchInput.focus();
});

document.querySelectorAll(".card-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".collection-card");
    const title = button.dataset.board;
    const description = card.querySelector(".card-desc").textContent;
    const kicker = card.querySelector(".card-kicker").textContent;
    const art = card.querySelector(".card-art");
    const dialogArt = document.querySelector("#dialog-art");
    document.querySelector("#dialog-title").textContent = title;
    document.querySelector("#dialog-description").textContent = description;
    document.querySelector("#dialog-category").textContent = kicker;
    const guide = card.dataset.guide;
    dialogGuide.hidden = !guide;
    if (guide) {
      dialogGuide.href = guide;
    } else {
      dialogGuide.removeAttribute("href");
    }
    dialogIdeas.replaceChildren(card.querySelector(".collection-ideas").content.cloneNode(true));
    const boardUrl = card.dataset.boardUrl;
    dialogBoard.hidden = !boardUrl;
    if (boardUrl) {
      dialogBoard.href = boardUrl;
    } else {
      dialogBoard.removeAttribute("href");
    }
    dialogArt.className = `dialog-art ${[...art.classList].find((name) => name.startsWith("art-"))}`;
    dialogArt.innerHTML = `<span class="dialog-emoji">${art.querySelector(".art-figure").textContent}</span>`;
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function setMenuOpen(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
  if (event.key === "/" && !dialog.open && !event.ctrlKey && !event.metaKey && !event.altKey
      && !document.activeElement.matches("input, textarea, [contenteditable]")) {
    event.preventDefault();
    searchInput.focus();
  }
});
