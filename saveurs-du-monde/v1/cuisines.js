// =============================================
//  CUISINES PAGE - JavaScript Dynamic Rendering
// =============================================

const DATA = {
  cuisines: [
    { id: "francaise", nom: "🥐 Française", emoji: "🥐", pays: "France", description: "Haute gastronomie, sauces raffinées et pâtisseries élaborées", couleur: "#4a90d9", nbPlats: 3 },
    { id: "japonaise", nom: "� Japonaise", emoji: "🍱", pays: "Japon", description: "Précision, umami, fraîcheur et esthétique épurée", couleur: "#e74c3c", nbPlats: 3 },
    { id: "italienne", nom: "🍝 Italienne", emoji: "🍝", pays: "Italie", description: "Pâtes artisanales, pizzas au feu de bois et risottos crémeux", couleur: "#2ecc71", nbPlats: 3 },
    { id: "marocaine", nom: "🫕 Marocaine", emoji: "🫕", pays: "Maroc", description: "Épices aromatiques, tajines mijotés et pastilla feuilletée", couleur: "#e67e22", nbPlats: 3 },
    { id: "mexicaine", nom: "🌮 Mexicaine", emoji: "🌮", pays: "Mexique", description: "Piments, guacamole, tacos colorés et saveurs vibrantes", couleur: "#9b59b6", nbPlats: 3 }
  ]
};

function init() {
  renderPage();
  renderCuisines();
  setupMobileMenu();
}

function renderPage() {
  document.getElementById('app').innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="logo">🌍 Saveurs du Monde</div>
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="cuisines.html" class="active">Cuisines</a></li>
        <li><a href="plats.html">Plats</a></li>
      </ul>
      <button class="nav-menu-btn" id="menuBtn" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>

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
              <li><a href="index.html">Accueil</a></li>
              <li><a href="cuisines.html">Cuisines</a></li>
              <li><a href="plats.html">Plats</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2025 Saveurs du Monde — TP2 Exercice 8 • Version V1</p>
        </div>
      </div>
    </footer>

    <nav class="bottom-nav" id="bottomNav">
      <a href="index.html" class="bottom-nav-item">
        <span class="nav-icon">🏠</span>
        <span>Accueil</span>
      </a>
      <a href="cuisines.html" class="bottom-nav-item active">
        <span class="nav-icon">🌍</span>
        <span>Cuisines</span>
      </a>
      <a href="plats.html" class="bottom-nav-item">
        <span class="nav-icon">🍽</span>
        <span>Plats</span>
      </a>
    </nav>
  `;
}

function renderCuisines() {
  const grid = document.getElementById("cuisinesGrid");
  if (!grid) return;
  grid.innerHTML = DATA.cuisines.map(c => `
    <div class="cuisine-card" id="cuisine-${c.id}" onclick="filtrerParCuisine('${c.id}')">
      <span class="cuisine-emoji">${c.emoji}</span>
      <h3>${c.nom}</h3>
      <p>${c.description}</p>
      <span class="cuisine-count">${c.nbPlats} plats</span>
    </div>
  `).join('');
}

function filtrerParCuisine(cuisineId) {
  window.location.href = `plats.html?cuisine=${cuisineId}`;
}

function setupMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.querySelector('.nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

document.addEventListener("DOMContentLoaded", init);
