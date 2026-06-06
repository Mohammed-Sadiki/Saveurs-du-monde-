// =============================================
//  SAVEURS DU MONDE V2 — Router Mobile
// =============================================

let currentPage = 'home';
let cuisinesLoaded = false;
let platsLoaded = {};

function init() {
  renderShell();
  setupGlobalEvents();
  router();
  window.addEventListener('hashchange', router);
}

function navigate(page) {
  window.location.hash = page;
}

function router() {
  const hash = window.location.hash.replace('#', '') || 'home';
  currentPage = hash.split('?')[0];

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.bottom-nav-item').forEach(b => b.classList.remove('active'));

  const activePage = document.getElementById('page-' + currentPage);
  if (activePage) activePage.classList.add('active');

  const activeNav = document.getElementById('nav-' + currentPage);
  if (activeNav) activeNav.classList.add('active');

  window.scrollTo(0, 0);

  if (currentPage === 'cuisines') loadCuisinesPage();
  if (currentPage === 'plats') loadPlatsPage();
}

// =============================================
//  SHELL (Navbar + Bottom Nav + Modal)
// =============================================

function renderShell() {
  document.getElementById('app').innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="nav-inner">
        <a href="#home" class="logo" onclick="navigate('home')">🌍 Saveurs du Monde</a>
        <div class="nav-center">
          <div class="search-bar">
            <span class="search-icon">🔍</span>
            <input type="text" id="searchInput" placeholder="Rechercher un plat..." autocomplete="off"/>
            <button class="search-clear" id="searchClear" style="display:none">✕</button>
          </div>
        </div>
        <div class="nav-badge">
          <span class="api-badge">⚡ API</span>
        </div>
      </div>
    </nav>

    <main class="pages-container" id="pagesContainer">
      ${renderHomePage()}
      ${renderCuisinesPageShell()}
      ${renderPlatsPageShell()}
    </main>

    <nav class="bottom-nav">
      <a href="#home" id="nav-home" class="bottom-nav-item active" onclick="navigate('home')">
        <span class="nav-icon">🏠</span>
        <span>Accueil</span>
      </a>
      <a href="#cuisines" id="nav-cuisines" class="bottom-nav-item" onclick="navigate('cuisines')">
        <span class="nav-icon">🌍</span>
        <span>Cuisines</span>
      </a>
      <a href="#plats" id="nav-plats" class="bottom-nav-item" onclick="navigate('plats')">
        <span class="nav-icon">🍽️</span>
        <span>Plats</span>
      </a>
    </nav>

    <div class="modal-overlay" id="modalOverlay">
      <div class="modal" id="platModal">
        <button class="modal-close" id="modalClose">&times;</button>
        <div id="modalContent">
          <div class="modal-loading">
            <div class="spinner"></div>
            <p>Chargement...</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =============================================
//  HOME PAGE
// =============================================

function renderHomePage() {
  return `
    <section class="page active" id="page-home">
      <header class="hero" id="accueil">
        <div class="hero-particles" id="particles"></div>
        <div class="hero-content">
          <div class="hero-eyebrow">
            <span class="live-dot"></span>
            Version 2 — Données en temps réel
          </div>
          <h1>La gastronomie mondiale<br/><span class="gradient-text">à portée de main</span></h1>
          <p>Explorez des milliers de recettes provenant de cuisines du monde entier, propulsées par l'API TheMealDB.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" onclick="navigate('cuisines')">Explorer les Cuisines 🍽</button>
            <button class="btn btn-outline" onclick="chargerPlatAleatoire()">Plat Surprise 🎲</button>
          </div>
        </div>
        <div class="hero-visual">
          <div class="globe-ring r1"></div>
          <div class="globe-ring r2"></div>
          <div class="globe-ring r3"></div>
          <div class="globe-center">🌍</div>
        </div>
      </header>

      <section class="search-results-section" id="searchResultsSection" style="display:none">
        <div class="container">
          <div class="section-header">
            <span class="section-tag">Résultats</span>
            <h2 id="searchResultsTitle">Recherche en cours...</h2>
          </div>
          <div class="plats-grid" id="searchResultsGrid"></div>
        </div>
      </section>

      <footer class="footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-brand">
              <div class="logo">🌍 Saveurs du Monde</div>
              <p>Application propulsée par l'API <strong>TheMealDB</strong>.</p>
              <a href="https://www.themealdb.com" target="_blank" class="api-link">🔗 themealdb.com</a>
            </div>
            <div class="footer-info">
              <h4>À propos de l'API</h4>
              <div class="api-info-grid">
                <div class="api-info-item">
                  <span class="api-info-icon">🌐</span>
                  <div><strong>TheMealDB</strong><small>Base de données mondiale</small></div>
                </div>
                <div class="api-info-item">
                  <span class="api-info-icon">📡</span>
                  <div><strong>REST API</strong><small>JSON — Accès gratuit</small></div>
                </div>
                <div class="api-info-item">
                  <span class="api-info-icon">🔑</span>
                  <div><strong>Clé: 1</strong><small>Version de test</small></div>
                </div>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <p>© 2025 Saveurs du Monde — TP2 Exercice 8 • <strong>Version V2</strong></p>
          </div>
        </div>
      </footer>
    </section>
  `;
}

// =============================================
//  CUISINES PAGE
// =============================================

function renderCuisinesPageShell() {
  return `
    <section class="page" id="page-cuisines">
      <div class="container" style="padding-top:80px; padding-bottom:2rem;">
        <div class="section-header">
          <span class="section-tag">Cuisines du Monde</span>
          <h2>Choisissez une origine</h2>
          <p>Parcourez les cuisines via TheMealDB</p>
        </div>
        <div class="loading-state" id="catLoading">
          <div class="spinner"></div>
          <p>Chargement des cuisines...</p>
        </div>
        <div class="categories-grid" id="categoriesGrid"></div>
      </div>
    </section>
  `;
}

async function loadCuisinesPage() {
  if (cuisinesLoaded) return;
  cuisinesLoaded = true;

  const loading = document.getElementById("catLoading");
  const grid = document.getElementById("categoriesGrid");
  if (!loading || !grid) return;

  loading.style.display = "block";
  grid.style.display = "none";

  const data = await apiFetch("/list.php?a=list");

  loading.style.display = "none";
  grid.style.display = "grid";

  if (!data || !data.meals) {
    grid.innerHTML = renderError("Impossible de charger les cuisines.");
    return;
  }

  const drapeaux = {
    American: "🇺🇸", British: "🇬🇧", Canadian: "🇨🇦", Chinese: "🇨🇳",
    Croatian: "🇭🇷", Egyptian: "🇪🇬", Filipino: "🇵🇭",
    French: "🇫🇷", Greek: "🇬🇷", Irish: "🇮🇪",
    Italian: "🇮🇹", Jamaican: "🇯🇲", Japanese: "🇯🇵", Kenyan: "🇰🇪",
    Malaysian: "🇲🇾", Mexican: "🇲🇽", Moroccan: "🇲🇦",
    Polish: "🇵🇱", Portuguese: "🇵🇹", Russian: "🇷🇺", Spanish: "🇪🇸",
    Thai: "🇹🇭", Tunisian: "🇹🇳", Turkish: "🇹🇷",
    Vietnamese: "🇻🇳"
  };

  const areaImages = {
    American: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?w=400&q=70",
    British: "https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?w=400&q=70",
    Canadian: "https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?w=400&q=70",
    Chinese: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=400&q=70",
    Croatian: "https://images.unsplash.com/photo-1555992336-03a23c7b20eb?w=400&q=70",
    Egyptian: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=400&q=70",
    Filipino: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400&q=70",
    French: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=70",
    Greek: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&q=70",
    Irish: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&q=70",
    Italian: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&q=70",
    Jamaican: "https://images.unsplash.com/photo-1532884961531-e71f8792a4f6?w=400&q=70",
    Japanese: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&q=70",
    Kenyan: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&q=70",
    Malaysian: "https://images.unsplash.com/photo-1596422846543-75c6fc18a51b?w=400&q=70",
    Mexican: "https://images.unsplash.com/photo-1518638150341-f706e86654de?w=400&q=70",
    Moroccan: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=400&q=70",
    Polish: "https://images.unsplash.com/photo-1519155900282-7fcc04a43a85?w=400&q=70",
    Portuguese: "https://images.unsplash.com/photo-1509840144299-db975b20a6bb?w=400&q=70",
    Russian: "https://images.unsplash.com/photo-1513326796272-4ab1a5905271?w=400&q=70",
    Spanish: "https://images.unsplash.com/photo-1583779457094-0e34a7082500?w=400&q=70",
    Thai: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=400&q=70",
    Tunisian: "https://images.unsplash.com/photo-1534008757030-27299c4371b6?w=400&q=70",
    Turkish: "https://images.unsplash.com/photo-1527838832700-50592524df7e?w=400&q=70",
    Vietnamese: "https://images.unsplash.com/photo-1528127269322-539801943592?w=400&q=70"
  };

  const mealsFiltrés = data.meals.filter(item => drapeaux[item.strArea]);

  grid.innerHTML = mealsFiltrés.map((item, i) => {
    const area = item.strArea;
    const flag = drapeaux[area] || "🌍";
    const img = areaImages[area] || areaImages["French"];
    return `
      <div class="cat-card" style="animation: fadeInUp 0.4s ease ${i * 0.04}s both"
           onclick="navigateToPlats('${area}')">
        <img class="cat-img" src="${img}" alt="${area}" loading="lazy" />
        <div class="cat-info">
          <h3>${flag} ${area}</h3>
          <p>Découvrir les plats ${area.toLowerCase()}</p>
        </div>
        <div class="cat-arrow">→</div>
      </div>
    `;
  }).join('');
}

function navigateToPlats(area) {
  window.location.hash = `plats?area=${encodeURIComponent(area)}`;
  setTimeout(() => loadPlatsPage(), 50);
}

// =============================================
//  PLATS PAGE
// =============================================

function renderPlatsPageShell() {
  return `
    <section class="page" id="page-plats">
      <div class="container" style="padding-top:80px; padding-bottom:2rem;">
        <div class="meals-header">
          <div>
            <span class="section-tag" id="platsTag">Plats</span>
            <h2 id="platsTitle">Plats disponibles</h2>
            <p id="platsDesc">Résultats de TheMealDB</p>
          </div>
        </div>
        <div class="loading-state" id="platsLoading" style="display:none">
          <div class="spinner"></div>
          <p>Chargement des plats...</p>
        </div>
        <div class="plats-grid" id="platsGrid"></div>
      </div>
    </section>
  `;
}

async function loadPlatsPage() {
  const hash = window.location.hash;
  const areaMatch = hash.match(/[?&]area=([^&]+)/);
  const area = areaMatch ? decodeURIComponent(areaMatch[1]) : null;

  const loading = document.getElementById("platsLoading");
  const grid = document.getElementById("platsGrid");
  const title = document.getElementById("platsTitle");
  const desc = document.getElementById("platsDesc");
  const tag = document.getElementById("platsTag");
  if (!loading || !grid) return;

  const cacheKey = area || 'all';
  if (platsLoaded[cacheKey]) return;
  platsLoaded[cacheKey] = true;

  grid.innerHTML = "";
  loading.style.display = "flex";

  if (area) {
    tag.textContent = `Cuisine ${area}`;
    title.textContent = `Plats ${area}`;
    desc.textContent = `Résultats en temps réel via TheMealDB`;
    let queryArea = area;
    if (area === 'French') queryArea = 'France';
    else if (area === 'American') queryArea = 'United States';
    const data = await apiFetch(`/filter.php?a=${encodeURIComponent(queryArea)}`);
    loading.style.display = "none";
    if (!data || !data.meals) {
      grid.innerHTML = renderError(`Aucun plat trouvé pour ${area}.`);
      return;
    }
    renderPlatsGrid(data.meals, "platsGrid");
  } else {
    tag.textContent = "Plats du monde";
    title.textContent = "Tous les plats";
    desc.textContent = "Sélection aléatoire via TheMealDB";
    const data = await apiFetch("/search.php?s=");
    loading.style.display = "none";
    if (!data || !data.meals) {
      grid.innerHTML = renderError("Aucun plat disponible.");
      return;
    }
    renderPlatsGrid(data.meals.slice(0, 20), "platsGrid");
  }
}

// =============================================
//  GLOBAL EVENTS
// =============================================

function setupGlobalEvents() {
  const modalClose = document.getElementById("modalClose");
  const modalOverlay = document.getElementById("modalOverlay");

  if (modalClose) modalClose.addEventListener("click", fermerModal);
  if (modalOverlay) {
    modalOverlay.addEventListener("click", function(e) {
      if (e.target === this) fermerModal();
    });
  }
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") fermerModal();
  });

  setupSearch();
}

function setupSearch() {
  const input = document.getElementById("searchInput");
  const clearBtn = document.getElementById("searchClear");
  if (!input || !clearBtn) return;

  let searchTimeout;

  input.addEventListener("input", function () {
    clearTimeout(searchTimeout);
    const q = this.value.trim();
    clearBtn.style.display = q ? "block" : "none";

    if (q.length < 2) {
      document.getElementById("searchResultsSection").style.display = "none";
      return;
    }

    searchTimeout = setTimeout(() => rechercherPlats(q), 400);
  });

  clearBtn.addEventListener("click", function () {
    input.value = "";
    clearBtn.style.display = "none";
    document.getElementById("searchResultsSection").style.display = "none";
    input.focus();
  });
}

async function rechercherPlats(query) {
  const section = document.getElementById("searchResultsSection");
  const title = document.getElementById("searchResultsTitle");
  const grid = document.getElementById("searchResultsGrid");
  if (!section || !title || !grid) return;

  section.style.display = "block";
  title.textContent = `Recherche : "${query}"`;
  grid.innerHTML = `<div style="grid-column:1/-1"><div class="loading-state"><div class="spinner"></div><p>Recherche...</p></div></div>`;

  const data = await apiFetch(`/search.php?s=${encodeURIComponent(query)}`);

  if (!data || !data.meals) {
    grid.innerHTML = renderError(`Aucun résultat pour "${query}".`);
    return;
  }

  title.textContent = `${data.meals.length} résultat(s)`;
  renderPlatsGrid(data.meals, "searchResultsGrid");
}

// =============================================
//  LANCEMENT
// =============================================
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
