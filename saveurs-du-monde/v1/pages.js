// =============================================
//  SAVEURS DU MONDE — V1 — Renderers de pages
// =============================================

// ---- COMPOSANTS PARTAGÉS ----

function getNavbar(activePage) {
  return `
    <nav class="navbar" id="navbar">
      <div class="logo">🌍 Saveurs du Monde</div>
      <ul class="nav-links">
        <li><a href="#home" ${activePage === 'home' ? 'class="active"' : ''}>Accueil</a></li>
        <li><a href="#cuisines" ${activePage === 'cuisines' ? 'class="active"' : ''}>Cuisines</a></li>
        <li><a href="#plats" ${activePage === 'plats' ? 'class="active"' : ''}>Plats</a></li>
      </ul>
      <button class="nav-menu-btn" id="menuBtn" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>
  `;
}

function getFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <div class="logo">🌍 Saveurs du Monde</div>
            <p>Un voyage culinaire à travers les cultures et traditions gastronomiques du monde entier.</p>
          </div>
          <div class="footer-links">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#home">Accueil</a></li>
              <li><a href="#cuisines">Cuisines</a></li>
              <li><a href="#plats">Plats</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2025 Saveurs du Monde — TP2 Exercice 8 • Version V1</p>
        </div>
      </div>
    </footer>
  `;
}

function getBottomNav(activePage) {
  return `
    <nav class="bottom-nav" id="bottomNav">
      <a href="#home" class="bottom-nav-item ${activePage === 'home' ? 'active' : ''}">
        <span class="nav-icon">🏠</span><span>Accueil</span>
      </a>
      <a href="#cuisines" class="bottom-nav-item ${activePage === 'cuisines' ? 'active' : ''}">
        <span class="nav-icon">🌍</span><span>Cuisines</span>
      </a>
      <a href="#plats" class="bottom-nav-item ${activePage === 'plats' ? 'active' : ''}">
        <span class="nav-icon">🍽</span><span>Plats</span>
      </a>
    </nav>
  `;
}

function setupMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
  }
}

// ---- PAGE ACCUEIL ----

function renderHomePage() {
  document.getElementById('app').innerHTML = `
    ${getNavbar('home')}
    <header class="hero" id="accueil">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="hero-tag">Guide Gastronomique Mondial</span>
        <h1>Explorez les <span class="gradient-text">Saveurs du Monde</span></h1>
        <p>Voyagez à travers les cultures grâce aux plats emblématiques de chaque recoin du globe.</p>
        <div class="hero-btns">
          <a href="#cuisines" class="btn btn-primary">🍽 Découvrir les cuisines</a>
          <a href="#plats" class="btn btn-outline">Voir les plats</a>
        </div>
        <div class="hero-stats">
          <div class="stat"><span>5</span><small>Cuisines</small></div>
          <div class="stat-divider"></div>
          <div class="stat"><span>15+</span><small>Plats</small></div>
          <div class="stat-divider"></div>
          <div class="stat"><span>5</span><small>Continents</small></div>
        </div>
      </div>
    </header>
    ${getFooter()}
    ${getBottomNav('home')}
  `;
  setupMobileMenu();
}

// ---- PAGE CUISINES ----

function renderCuisinesPage() {
  document.getElementById('app').innerHTML = `
    ${getNavbar('cuisines')}
    <section class="cuisines-section" id="cuisines">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Nos Cuisines</span>
          <h2>Choisissez votre destination culinaire</h2>
          <p>Cliquez sur une cuisine pour explorer ses plats</p>
        </div>
        <div class="cuisines-grid" id="cuisinesGrid"></div>
      </div>
    </section>
    ${getFooter()}
    ${getBottomNav('cuisines')}
  `;
  setupMobileMenu();

  document.getElementById('cuisinesGrid').innerHTML = DATA.cuisines.map(c => `
    <div class="cuisine-card" id="cuisine-${c.id}" onclick="navigerVersPlats('${c.id}')">
      <span class="cuisine-emoji">${c.emoji}</span>
      <h3>${c.nom}</h3>
      <p>${c.description}</p>
      <span class="cuisine-count">${c.nbPlats} plats</span>
    </div>
  `).join('');
}

function navigerVersPlats(cuisineId) {
  window.location.hash = `plats?cuisine=${cuisineId}`;
}

// ---- PAGE PLATS ----

let filtreActif = 'tous';

function renderPlatsPage(cuisineId) {
  filtreActif = cuisineId || 'tous';

  document.getElementById('app').innerHTML = `
    ${getNavbar('plats')}
    <section class="plats-section" id="plats">
      <div class="container">
        <div class="section-header">
          <span class="section-tag" id="platsTagLabel">Tous les plats</span>
          <h2 id="platsSectionTitle">Nos Plats Vedettes</h2>
          <p id="platsSectionDesc">Une sélection de plats incontournables à travers le monde</p>
        </div>
        <div class="filter-bar" id="filterBar"></div>
        <div class="plats-grid" id="platsGrid"></div>
      </div>
    </section>
    <div class="modal-overlay" id="modalOverlay">
      <div class="modal" id="platModal">
        <button class="modal-close" id="modalClose">&#x2715;</button>
        <div class="modal-content" id="modalContent"></div>
      </div>
    </div>
    ${getFooter()}
    ${getBottomNav('plats')}
  `;

  setupMobileMenu();
  setupModal();
  renderFilterBar();
  renderPlats(filtreActif);
  updatePlatsHeader(filtreActif);
}

function updatePlatsHeader(cuisineId) {
  const cuisine = DATA.cuisines.find(c => c.id === cuisineId);
  const label = document.getElementById('platsTagLabel');
  const title = document.getElementById('platsSectionTitle');
  const desc  = document.getElementById('platsSectionDesc');
  if (cuisine) {
    if (label) label.textContent = cuisine.pays;
    if (title) title.textContent = `Cuisine ${cuisine.pays}`;
    if (desc)  desc.textContent  = cuisine.description;
  }
}

function renderFilterBar() {
  const bar = document.getElementById('filterBar');
  if (!bar) return;
  const allBtn = `<button class="filter-btn ${filtreActif === 'tous' ? 'active' : ''}" data-cuisine="tous" onclick="reinitialiserFiltre()">🌍 Tous les plats</button>`;
  const btns = DATA.cuisines.map(c => `
    <button class="filter-btn ${filtreActif === c.id ? 'active' : ''}" data-cuisine="${c.id}" onclick="filtrerParCuisine('${c.id}')">
      ${c.emoji} ${c.pays}
    </button>
  `).join('');
  bar.innerHTML = allBtn + btns;
}

function filtrerParCuisine(cuisineId) {
  filtreActif = cuisineId;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const btn = document.querySelector(`.filter-btn[data-cuisine="${cuisineId}"]`);
  if (btn) btn.classList.add('active');
  updatePlatsHeader(cuisineId);
  renderPlats(cuisineId);
}

function reinitialiserFiltre() {
  filtreActif = 'tous';
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const btnTous = document.querySelector('.filter-btn[data-cuisine="tous"]');
  if (btnTous) btnTous.classList.add('active');
  const label = document.getElementById('platsTagLabel');
  const title = document.getElementById('platsSectionTitle');
  const desc  = document.getElementById('platsSectionDesc');
  if (label) label.textContent = 'Tous les plats';
  if (title) title.textContent = 'Nos Plats Vedettes';
  if (desc)  desc.textContent  = 'Une sélection de plats incontournables à travers le monde';
  renderPlats('tous');
}

function renderPlats(cuisineId) {
  const grid = document.getElementById('platsGrid');
  if (!grid) return;
  const filtered = cuisineId === 'tous'
    ? DATA.plats
    : DATA.plats.filter(p => p.cuisine === cuisineId);

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem;">Aucun plat trouvé.</div>`;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <div class="plat-card" style="animation-delay:${i * 0.08}s" onclick="ouvrirModal(${p.id})">
      <div class="plat-img-container">
        <img src="${p.image}" alt="${p.nom}" loading="lazy" />
        <div class="plat-overlay"></div>
        <span class="plat-badge">${p.categorie}</span>
        <span class="plat-flag">${p.drapeau}</span>
      </div>
      <div class="plat-info">
        <div class="plat-meta">
          <span class="plat-pays">${p.pays}</span>
          <div class="plat-diff">${Array.from({length:5}, (_,k) => `<div class="dot${k < p.difficulte ? ' filled' : ''}"></div>`).join('')}</div>
        </div>
        <h3>${p.nom}</h3>
        <p>${p.description}</p>
      </div>
      <div class="plat-footer">
        <div class="plat-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="plat-arrow">→</div>
      </div>
    </div>
  `).join('');
}

// ---- MODAL ----

function setupModal() {
  const modalClose   = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');
  if (modalClose)   modalClose.addEventListener('click', fermerModal);
  if (modalOverlay) modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) fermerModal(); });
  document.addEventListener('keydown', function onKey(e) {
    if (e.key === 'Escape') { fermerModal(); document.removeEventListener('keydown', onKey); }
  });
}

function ouvrirModal(platId) {
  const plat = DATA.plats.find(p => p.id === platId);
  if (!plat) return;
  const content = document.getElementById('modalContent');
  if (!content) return;
  const stars = Array.from({length: plat.difficulte}, () => '⭐').join('');

  content.innerHTML = `
    <div class="modal-hero">
      <img src="${plat.image}" alt="${plat.nom}" />
      <div class="modal-hero-overlay"></div>
    </div>
    <div class="modal-body">
      <div class="modal-meta">
        <span class="modal-pays">${plat.drapeau} ${plat.pays}</span>
        <span class="modal-category">${plat.categorie}</span>
      </div>
      <h2>${plat.nom}</h2>
      <p class="modal-desc">${plat.description}</p>
      <div class="modal-details">
        <div class="detail-item"><label>⏱ Temps de préparation</label><span>${plat.temps}</span></div>
        <div class="detail-item"><label>🔥 Calories</label><span>${plat.calories}</span></div>
        <div class="detail-item"><label>🎯 Difficulté</label><span>${stars} (${plat.difficulte}/5)</span></div>
        <div class="detail-item"><label>🍽 Catégorie</label><span>${plat.categorie}</span></div>
      </div>
      <div class="modal-ingredients">
        <h4>🧂 Ingrédients principaux</h4>
        <div class="ingredients-list">
          ${plat.ingredients.map(i => `<span class="ingredient-chip">${i}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function fermerModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}
