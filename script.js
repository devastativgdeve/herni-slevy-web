const PLATFORM_LABELS = {
  steam: "Steam",
  epic: "Epic",
  gog: "GOG",
};

const CURRENCY_RATE = 25;

const games = [
  {
    id: "elden-ring",
    title: "Elden Ring",
    studio: "FromSoftware",
    genre: "Akční RPG",
    year: 2022,
    rating: 9.6,
    platforms: ["steam", "epic", "gog"],
    base: 2499,
    price: 999,
    initial: "E",
    week: true,
    a: "#2a1710",
    b: "#8a4a1f",
    desc: "Království Lidhen je zničené a ty jsi jedním z tisíce těl, která se pokusí ho znovu spojit. Mrazivý svět plný bossovek a otevřeného průzkumu nabízí příběh, který se píše po tvém rytmu.",
    features: [
      "Otevřený svět bez předepsané trasy",
      "Desítky bossovek s vlastními mechanikami",
      "Množství výchozích postav a stylů hry",
    ],
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    studio: "CD Projekt",
    genre: "RPG / akční",
    year: 2020,
    rating: 9.1,
    platforms: ["steam", "epic", "gog"],
    base: 2999,
    price: 1649,
    initial: "C",
    week: false,
    a: "#0d1b2a",
    b: "#c4458a",
    desc: "Night City je město přežití. Projdi si vlastní příběh v futuristické metropoli, kde každá volba mění alibi, partnery i to, kdo skutečně jsi.",
    features: [
      "Bohatý příběh s většinou volných voleb",
      "Vlastní přezbrojení a vývoj vozidel",
      "Rozšíření s novou lokací a příběhem",
    ],
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    studio: "Larian Studios",
    genre: "RPG",
    year: 2023,
    rating: 9.7,
    platforms: ["steam", "gog"],
    base: 2199,
    price: 1319,
    initial: "B",
    week: false,
    a: "#1b1436",
    b: "#5b3b9e",
    desc: "Tvoje cesta začíná v podzemí Baldur's Gate. Volby, spolubydlící a drakářská kamera přetvářejí každou vesnici i každou bitvu.",
    features: [
      "Dvě různé perspektivy příběhu",
      "System D20 a hluboký vývoj postav",
      "Velký svět s ikonickými lokacemi",
    ],
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    studio: "Rockstar Games",
    genre: "Akční příběh",
    year: 2018,
    rating: 9.4,
    platforms: ["steam", "epic"],
    base: 2299,
    price: 1499,
    initial: "R",
    week: false,
    a: "#2a1a12",
    b: "#8a5a33",
    desc: "Prozejdi poslední éru frontieru s Arthurem Morganem. Drobnosti světa, hudba a příběh zanechají hluboký dojem i dlouho po ukončení hry.",
    features: [
      "Otevřený svět s živou ecosférou",
      "Drama postavené na detailních animacích",
      "Kompletní příběh bez rozdělení",
    ],
  },
  {
    id: "god-of-war-ragnarok",
    title: "God of War Ragnarök",
    studio: "Sony Interactive Entertainment",
    genre: "Akční RPG",
    year: 2024,
    rating: 9.3,
    platforms: ["steam", "epic"],
    base: 2499,
    price: 1749,
    initial: "G",
    week: false,
    a: "#1a1a1c",
    b: "#8a6b34",
    desc: "Kratos a Atle čelí konci bohů. Prozejdi septentrion a čelí tomu, co čeká za obzarem, kde každý rozhodnutí mění vztah mezi nimi.",
    features: [
      "Plynulé boje s mnoha styly",
      "Pokročilý vývoj zbraní a schopností",
      "Příběh navazující na první hru",
    ],
  },
  {
    id: "hades-2",
    title: "Hades II",
    studio: "Supergiant Games",
    genre: "Akční RPG",
    year: 2024,
    rating: 9.0,
    platforms: ["steam"],
    base: 499,
    price: 249,
    initial: "H",
    week: false,
    a: "#2a1208",
    b: "#d96a2b",
    desc: "Zpátky do podsvětí. Hades II přináší rychlý roguelike příběh, kde každý pokus mění příběh i vybavení a boje mají vlastní taktiku.",
    features: [
      "Rychlý gameplay s hlubokým rebuildu",
      "Nové bojové a magické možnosti",
      "Příběh postavený na opakování",
    ],
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    studio: "ConcernedApe",
    genre: "Životní simulace",
    year: 2016,
    rating: 8.8,
    platforms: ["steam", "epic", "gog"],
    base: 159,
    price: 119,
    initial: "S",
    week: false,
    a: "#22301f",
    b: "#8aa86a",
    desc: "Opuštění města pro statek. Pěstuj, stavěj, prozkoumají les a potkáš komunitu, která se v čase proměňuje — a tvoje volby zůstávají.",
    features: [
      "Volný pěstní a stavební režim",
      "Obsah vhodný pro dlouhé hraní",
      "Množství postav a vztahů",
    ],
  },
  {
    id: "halo-infinite",
    title: "Halo Infinite",
    studio: "Xbox Game Studios",
    genre: "FPS",
    year: 2021,
    rating: 8.5,
    platforms: ["steam", "epic"],
    base: 2499,
    price: 1499,
    initial: "H",
    week: false,
    a: "#0b1b2b",
    b: "#3d7fb5",
    desc: "Projdi si osud Master Chiefa v systému, kde hrdina bojuje proti Banished. Kampaň i multiplayer mají jiný důraz, ale společnou atmosféru.",
    features: [
      "Kampaň s volným průzkumem",
      "Kontrolované multiplayerové režimy",
      "Vylepšený pohyb a přezbrojení",
    ],
  },
  {
    id: "resident-evil-4",
    title: "Resident Evil 4 (Remake)",
    studio: "Capcom",
    genre: "Horor / akční",
    year: 2023,
    rating: 9.0,
    platforms: ["steam", "epic"],
    base: 2199,
    price: 989,
    initial: "R",
    week: false,
    a: "#240b0b",
    b: "#a32b2b",
    desc: "Leon Kennedy se vrací do farmy, kde se mísí hrozby a groteskní monster. Taktické souboje a napínavá atmosféra drží příběh v tahem.",
    features: [
      "Taktické střílení a střídání zbraní",
      "Rozsáhlý příběh s zvratem",
      "Doplňkový režim s jiným hrdinou",
    ],
  },
  {
    id: "witcher-3",
    title: "The Witcher 3: Wild Hunt",
    studio: "CD Projekt",
    genre: "RPG",
    year: 2015,
    rating: 9.3,
    platforms: ["steam", "epic", "gog"],
    base: 2499,
    price: 1249,
    initial: "W",
    week: false,
    a: "#0f1a12",
    b: "#3f6b45",
    desc: "Cesta Geralta po konci války plná hádání, lovu a draků. Každé vedlejší dobrodružství může být vzácným příběhem s vlastním koncem.",
    features: [
      "Vynikající volby a důsledky",
      "Masivní množství dobrodružství",
      "Rozšíření s novým světem",
    ],
  },
  {
    id: "hogwarts-legacy",
    title: "Hogwarts Legacy",
    studio: "Avalanche Software",
    genre: "Akční RPG",
    year: 2023,
    rating: 8.2,
    platforms: ["steam", "epic"],
    base: 2999,
    price: 2099,
    initial: "H",
    week: false,
    a: "#1a1430",
    b: "#6b4fa1",
    desc: "Stanov si nositelku čar a prozkoumaj Hogsmeade i školu. Magie, skryté komnaty a volby tvoří atmosférický příběh plný objevů.",
    features: [
      "Vlastní vývoj čar a pokynek",
      "Otevřený přehled Hogsmeade",
      "Volby ovlivňují postavy i příběh",
    ],
  },
  {
    id: "diablo-iv",
    title: "Diablo IV",
    studio: "Blizzard Entertainment",
    genre: "Akční RPG",
    year: 2023,
    rating: 8.9,
    platforms: ["steam", "epic"],
    base: 2499,
    price: 1399,
    initial: "D",
    week: false,
    a: "#1a0f18",
    b: "#7a2a45",
    desc: "Svrhně se do Sanctumu a bojuj s demony. Buildy, looting a dark fantasy atmosféra drží pohromadě od první bitvy až po hlubiny.",
    features: [
      "Hluboké výběry tříd a zkoušek",
      "Kooperativní a online režim",
      "Rozsáhlý svět s bossy",
    ],
  },
];

const czkFormatter = new Intl.NumberFormat("cs-CZ", {
  style: "currency",
  currency: "CZK",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const eurFormatter = new Intl.NumberFormat("cs-CZ", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const grid = document.getElementById("gameGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("search");
const resultCount = document.getElementById("resultCount");
const resultNoun = document.getElementById("resultNoun");
const resultsNote = document.getElementById("resultsNote");
const weekContent = document.getElementById("weekContent");
const weekCard = document.getElementById("weekCard");

const modalOverlay = document.getElementById("modalOverlay");
const modalCover = document.getElementById("modalCover");
const modalPlatforms = document.getElementById("modalPlatforms");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalDesc = document.getElementById("modalDesc");
const modalFeatures = document.getElementById("modalFeatures");
const modalOld = document.getElementById("modalOld");
const modalPrice = document.getElementById("modalPrice");
const modalSave = document.getElementById("modalSave");
const modalCta = document.getElementById("modalCta");
const modalClose = document.getElementById("modalClose");

const state = {
  query: "",
  platform: "all",
  currency: "CZK",
};

let modalGameId = null;
let lastFocused = null;
let closeTimer = null;

const deadline = getDeadline();

function normalize(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function discountOf(game) {
  return Math.max(0, Math.round((1 - game.price / game.base) * 100));
}

function formatPrice(amount) {
  if (state.currency === "EUR") {
    return eurFormatter.format(amount / CURRENCY_RATE);
  }
  return czkFormatter.format(amount);
}

function pluralGame(count) {
  if (count === 1) return "hra";
  if (count >= 2 && count <= 4) return "hry";
  return "her";
}

function platformBadges(platforms) {
  return platforms
    .map((platform) => `<span class="platform">${PLATFORM_LABELS[platform]}</span>`)
    .join("");
}

function cardTemplate(game, index) {
  const discount = discountOf(game);
  const best = discount >= 50;

  return `
    <article class="game-card${best ? " best" : ""}" data-game="${game.id}" tabindex="0" role="button" aria-label="Otevřít detail: ${escapeHtml(game.title)}" style="animation-delay:${Math.min(index * 45, 420)}ms">
      <div class="card-cover" style="--a:${game.a}; --b:${game.b}">
        <div class="cover-grid"></div>
        <div class="cover-glow"></div>
        <span class="cover-initial" aria-hidden="true">${game.initial}</span>
        <span class="discount-chip">−${discount}%</span>
        <div class="platforms">${platformBadges(game.platforms)}</div>
      </div>
      <div class="card-body">
        <div class="card-title-row">
          <h3>${escapeHtml(game.title)}</h3>
          ${game.week ? '<span class="week-badge">Týden</span>' : ""}
        </div>
        <p class="card-meta">${escapeHtml(game.studio)} · ${escapeHtml(game.genre)}</p>
        <div class="card-footer">
          <div class="price-block">
            <span class="old-price">${formatPrice(game.base)}</span>
            <strong class="new-price${best ? " gold" : ""}">${formatPrice(game.price)}</strong>
            <span class="save">Ušetříš ${formatPrice(game.base - game.price)}</span>
          </div>
          <span class="card-cta">Detail
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h12m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </div>
      </div>
    </article>`;
}

function filteredGames() {
  const query = normalize(state.query.trim());
  const queryWords = query ? query.split(/\s+/) : [];

  return games.filter((game) => {
    if (state.platform !== "all" && !game.platforms.includes(state.platform)) {
      return false;
    }

    if (!queryWords.length) return true;

    const haystack = normalize(
      [game.title, game.studio, game.genre, game.desc, ...game.features, ...game.platforms.map((p) => PLATFORM_LABELS[p])].join(" ")
    );

    return queryWords.every((word) => haystack.includes(word));
  });
}

function renderGrid() {
  const list = filteredGames();

  grid.innerHTML = list.map(cardTemplate).join("");
  grid.hidden = list.length === 0;
  emptyState.hidden = list.length > 0;

  resultCount.textContent = String(list.length);
  resultNoun.textContent = pluralGame(list.length);

  const notes = [];
  if (state.query.trim()) notes.push(`hledání „${state.query.trim()}“`);
  if (state.platform !== "all") notes.push(`platforma ${PLATFORM_LABELS[state.platform]}`);
  resultsNote.textContent = notes.length ? `· ${notes.join(" · ")}` : "";
}

function getDeadline() {
  const now = new Date();
  const target = new Date(now);
  target.setHours(20, 0, 0, 0);

  const daysUntilSunday = (7 - target.getDay()) % 7;
  target.setDate(target.getDate() + daysUntilSunday);

  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 7);
  }

  return target.getTime();
}

function renderWeek() {
  const week = games.find((game) => game.week) || games[0];
  const discount = discountOf(week);

  weekContent.innerHTML = `
    <div class="week-cover" style="--a:${week.a}; --b:${week.b}">
      <div class="cover-grid"></div>
      <div class="cover-glow"></div>
      <span class="cover-initial" aria-hidden="true">${week.initial}</span>
      <span class="discount-chip">−${discount}%</span>
      <div class="week-platforms">${platformBadges(week.platforms)}</div>
    </div>
    <div class="week-body">
      <p class="week-kicker">Akce končí za</p>
      <h3 id="weekTitle">${escapeHtml(week.title)}</h3>
      <p class="week-meta">${escapeHtml(week.studio)} · ${escapeHtml(week.genre)}</p>
      <div class="week-price">
        <strong>${formatPrice(week.price)}</strong>
        <span class="old-price">${formatPrice(week.base)}</span>
        <span class="save">ušetříš ${formatPrice(week.base - week.price)}</span>
      </div>
      <div class="countdown" aria-label="Do konce akce">
        <div class="countdown-cell"><strong id="cdDays">00</strong><span>Dny</span></div>
        <div class="countdown-cell"><strong id="cdHours">00</strong><span>Hodiny</span></div>
        <div class="countdown-cell"><strong id="cdMinutes">00</strong><span>Minuty</span></div>
        <div class="countdown-cell"><strong id="cdSeconds">00</strong><span>Sekundy</span></div>
      </div>
      <button type="button" class="btn btn-ghost week-cta" data-game-open="${week.id}">
        Zobrazit hru
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 16V4m0 0h9m0 0L9 9m6-5-6 5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>`;
}

function updateCountdown() {
  const diff = Math.max(0, deadline - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;

  const set = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value).padStart(2, "0");
  };

  set("cdDays", days);
  set("cdHours", hours);
  set("cdMinutes", minutes);
  set("cdSeconds", seconds);
}

function storeUrl(game, platform) {
  const query = encodeURIComponent(game.title);

  if (platform === "steam") return `https://store.steampowered.com/search/?term=${query}`;
  if (platform === "epic") return `https://store.epicgames.com/en-US/browse?q=${query}`;
  if (platform === "gog") return `https://www.gog.com/games?query=${query}`;

  return "#";
}

function renderModal(game) {
  const discount = discountOf(game);
  const best = discount >= 50;
  const platform = game.platforms.includes("steam") ? "steam" : game.platforms[0];

  modalCover.style.setProperty("--a", game.a);
  modalCover.style.setProperty("--b", game.b);
  modalCover.innerHTML = `
    <div class="cover-grid"></div>
    <div class="cover-glow"></div>
    <span class="cover-initial" aria-hidden="true">${game.initial}</span>
    <span class="discount-chip">−${discount}%</span>
  `;

  modalPlatforms.textContent = game.platforms.map((p) => PLATFORM_LABELS[p]).join(" · ");
  modalTitle.textContent = game.title;
  modalMeta.textContent = `${game.studio} · ${game.genre} · ${game.year} · hodnocení ${game.rating}/10`;
  modalDesc.textContent = game.desc;
  modalFeatures.innerHTML = game.features.map((feature) => `<li>${escapeHtml(feature)}</li>`).join("");
  modalOld.textContent = formatPrice(game.base);
  modalPrice.textContent = formatPrice(game.price);
  modalPrice.classList.toggle("best", best);
  modalSave.textContent = `Ušetříš ${formatPrice(game.base - game.price)}`;
  modalCta.href = storeUrl(game, platform);
  modalCta.textContent = `Otevřít ${PLATFORM_LABELS[platform]}`;
}

function openModal(id) {
  const game = games.find((item) => item.id === id);
  if (!game) return;

  modalGameId = id;
  lastFocused = document.activeElement;

  renderModal(game);
  modalOverlay.hidden = false;
  document.body.classList.add("no-scroll");

  window.clearTimeout(closeTimer);
  requestAnimationFrame(() => modalOverlay.classList.add("is-open"));
  modalClose.focus();
}

function closeModal() {
  if (modalOverlay.hidden) return;

  modalOverlay.classList.remove("is-open");
  document.body.classList.remove("no-scroll");

  closeTimer = window.setTimeout(() => {
    modalOverlay.hidden = true;
  }, 260);

  modalGameId = null;

  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus();
  }
}

function trapFocus(event) {
  const focusable = modalOverlay.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

grid.addEventListener("click", (event) => {
  const card = event.target.closest(".game-card");
  if (card) openModal(card.dataset.game);
});

grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest(".game-card");
  if (!card) return;

  event.preventDefault();
  openModal(card.dataset.game);
});

weekCard.addEventListener("click", (event) => {
  const button = event.target.closest("[data-game-open]");
  if (button) openModal(button.dataset.gameOpen);
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  renderGrid();
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    chip.classList.add("active");
    chip.setAttribute("aria-pressed", "true");
    state.platform = chip.dataset.platform;
    renderGrid();
  });
});

document.getElementById("resetFilters").addEventListener("click", () => {
  state.query = "";
  state.platform = "all";
  searchInput.value = "";

  document.querySelectorAll(".chip").forEach((chip) => {
    const active = chip.dataset.platform === "all";
    chip.classList.toggle("active", active);
    chip.setAttribute("aria-pressed", String(active));
  });

  renderGrid();
  searchInput.focus();
});

document.querySelectorAll("[data-currency]").forEach((button) => {
  button.addEventListener("click", () => {
    const next = button.dataset.currency;
    if (next === state.currency) return;

    state.currency = next;

    document.querySelectorAll("[data-currency]").forEach((item) => {
      const active = item.dataset.currency === next;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    renderGrid();
    renderWeek();
    updateCountdown();

    if (modalGameId) {
      const game = games.find((item) => item.id === modalGameId);
      if (game) renderModal(game);
    }
  });
});

modalClose.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (modalOverlay.hidden) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeModal();
    return;
  }

  if (event.key === "Tab") {
    trapFocus(event);
  }
});

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const typing =
    target instanceof HTMLElement &&
    (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

  if (event.key === "/" && !typing && modalOverlay.hidden) {
    event.preventDefault();
    searchInput.focus();
  }
});

renderWeek();
renderGrid();
updateCountdown();
window.setInterval(updateCountdown, 1000);
