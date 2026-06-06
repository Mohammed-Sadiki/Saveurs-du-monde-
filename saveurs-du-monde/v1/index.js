// =============================================
//  INDEX PAGE - JavaScript Dynamic Rendering
// =============================================

function init() {
  renderPage();
  setupMobileMenu();
}

function renderPage() {
  document.getElementById('app').innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="logo">🌍 Saveurs du Monde</div>
      <ul class="nav-links">
        <li><a href="index.html" class="active">Accueil</a></li>
        <li><a href="cuisines.html">Cuisines</a></li>
        <li><a href="plats.html">Plats</a></li>
      </ul>
      <button class="nav-menu-btn" id="menuBtn" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>

    <header class="hero" id="accueil">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <span class="hero-tag">Guide Gastronomique Mondial</span>
        <h1>Explorez les <span class="gradient-text">Saveurs du Monde</span></h1>
        <p>Voyagez à travers les cultures grâce aux plats emblématiques de chaque recoin du globe.</p>
        <div class="hero-btns">
          <a href="cuisines.html" class="btn btn-primary">🍽 Découvrir les cuisines</a>
          <a href="plats.html" class="btn btn-outline">Voir les plats</a>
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
      <a href="index.html" class="bottom-nav-item active">
        <span class="nav-icon">🏠</span>
        <span>Accueil</span>
      </a>
      <a href="cuisines.html" class="bottom-nav-item">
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
