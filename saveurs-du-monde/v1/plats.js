// =============================================
//  PLATS PAGE - JavaScript Dynamic Rendering
// =============================================

const DATA = {
  cuisines: [
    { id: "francaise", nom: "🥐 Française", emoji: "🥐", pays: "France", description: "Haute gastronomie, sauces raffinées et pâtisseries élaborées", nbPlats: 3 },
    { id: "japonaise", nom: "🍱 Japonaise", emoji: "🍱", pays: "Japon", description: "Précision, umami, fraîcheur et esthétique épurée", nbPlats: 3 },
    { id: "italienne", nom: "🍝 Italienne", emoji: "🍝", pays: "Italie", description: "Pâtes artisanales, pizzas au feu de bois et risottos crémeux", nbPlats: 3 },
    { id: "marocaine", nom: "🫕 Marocaine", emoji: "🫕", pays: "Maroc", description: "Épices aromatiques, tajines mijotés et pastilla feuilletée", nbPlats: 3 },
    { id: "mexicaine", nom: "🌮 Mexicaine", emoji: "🌮", pays: "Mexique", description: "Piments, guacamole, tacos colorés et saveurs vibrantes", nbPlats: 3 }
  ],
  plats: [
    { id: 1, cuisine: "francaise", nom: "Bœuf Bourguignon", pays: "France", drapeau: "🇫🇷", categorie: "Plat principal", difficulte: 3, temps: "3h", calories: "520 kcal", description: "Le Bœuf Bourguignon est un plat emblématique de la cuisine bourguignonne...", image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80", ingredients: ["Bœuf", "Vin rouge", "Lardons", "Champignons", "Carottes", "Oignons", "Bouquet garni", "Ail"], tags: ["Mijoté", "Vin", "Traditionnel"] },
    { id: 2, cuisine: "francaise", nom: "Soupe à l'oignon", pays: "France", drapeau: "🇫🇷", categorie: "Entrée", difficulte: 2, temps: "1h30", calories: "280 kcal", description: "La soupe à l'oignon gratinée est une spécialité parisienne incontournable...", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80", ingredients: ["Oignons", "Beurre", "Vin blanc", "Bouillon de bœuf", "Baguette", "Gruyère", "Thym"], tags: ["Gratiné", "Réconfortant", "Classique"] },
    { id: 3, cuisine: "francaise", nom: "Crème Brûlée", pays: "France", drapeau: "🇫🇷", categorie: "Dessert", difficulte: 2, temps: "45 min", calories: "350 kcal", description: "La crème brûlée est un dessert classique français...", image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&q=80", ingredients: ["Jaunes d'œufs", "Crème entière", "Sucre", "Vanille", "Sucre roux"], tags: ["Dessert", "Vanille", "Caramel"] },
    { id: 4, cuisine: "japonaise", nom: "Ramen Tonkotsu", pays: "Japon", drapeau: "🇯🇵", categorie: "Plat principal", difficulte: 3, temps: "4h", calories: "680 kcal", description: "Le ramen tonkotsu est un bouillon riche et crémeux à base d'os de porc...", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80", ingredients: ["Nouilles ramen", "Os de porc", "Poitrine de porc", "Œuf", "Menma", "Nori", "Ciboule", "Maïs"], tags: ["Bouillon", "Nouilles", "Umami"] },
    { id: 5, cuisine: "japonaise", nom: "Sushi Omakase", pays: "Japon", drapeau: "🇯🇵", categorie: "Plat principal", difficulte: 4, temps: "1h", calories: "420 kcal", description: "L'omakase est une expérience de confiance totale en le chef sushi...", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80", ingredients: ["Riz vinaigré", "Saumon", "Thon", "Crevettes", "Wasabi", "Gingembre mariné", "Sauce soja", "Nori"], tags: ["Frais", "Artisanal", "Prestige"] },
    { id: 6, cuisine: "japonaise", nom: "Tempura", pays: "Japon", drapeau: "🇯🇵", categorie: "Entrée", difficulte: 2, temps: "30 min", calories: "340 kcal", description: "La tempura est une technique de friture japonaise délicate...", image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=800&q=80", ingredients: ["Crevettes", "Patate douce", "Poivron", "Farine", "Eau glacée", "Œuf", "Sauce dashi", "Daikon"], tags: ["Frit", "Croustillant", "Léger"] },
    { id: 7, cuisine: "italienne", nom: "Risotto au Truffe", pays: "Italie", drapeau: "🇮🇹", categorie: "Plat principal", difficulte: 3, temps: "40 min", calories: "550 kcal", description: "Le risotto est un plat emblématique de la cuisine italienne...", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80", ingredients: ["Riz Arborio", "Truffe noire", "Parmesan", "Beurre", "Oignon", "Vin blanc", "Bouillon", "Huile d'olive"], tags: ["Crémeux", "Luxe", "Truffe"] },
    { id: 8, cuisine: "italienne", nom: "Pizza Margherita", pays: "Italie", drapeau: "🇮🇹", categorie: "Plat principal", difficulte: 2, temps: "1h", calories: "700 kcal", description: "Créée en 1889 à Naples en hommage à la reine Margherita...", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", ingredients: ["Pâte à pizza", "Tomates San Marzano", "Mozzarella di bufala", "Basilic", "Huile d'olive", "Sel"], tags: ["Four à bois", "Classique", "Naples"] },
    { id: 9, cuisine: "italienne", nom: "Tiramisu", pays: "Italie", drapeau: "🇮🇹", categorie: "Dessert", difficulte: 2, temps: "30 min + repos", calories: "430 kcal", description: "Le tiramisu est le dessert le plus célèbre d'Italie...", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80", ingredients: ["Mascarpone", "Biscuits savoyards", "Espresso", "Marsala", "Œufs", "Sucre", "Cacao"], tags: ["Dessert", "Café", "Crémeux"] },
    { id: 10, cuisine: "marocaine", nom: "Tajine Agneau-Pruneaux", pays: "Maroc", drapeau: "🇲🇦", categorie: "Plat principal", difficulte: 2, temps: "2h", calories: "620 kcal", description: "Le tajine d'agneau aux pruneaux est un trésor de la gastronomie marocaine...", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=800&q=80", ingredients: ["Agneau", "Pruneaux", "Amandes", "Oignons", "Ras el hanout", "Cannelle", "Miel", "Gingembre", "Safran"], tags: ["Épicé", "Sucré-salé", "Traditionnel"] },
    { id: 11, cuisine: "marocaine", nom: "Couscous Royal", pays: "Maroc", drapeau: "🇲🇦", categorie: "Plat principal", difficulte: 3, temps: "3h", calories: "780 kcal", description: "Le couscous est le plat national du Maroc...", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80", ingredients: ["Semoule", "Agneau", "Poulet", "Merguez", "Courgettes", "Carottes", "Pois chiches", "Harissa"], tags: ["Familial", "Traditionnel", "Complet"] },
    { id: 12, cuisine: "marocaine", nom: "Pastilla au Poulet", pays: "Maroc", drapeau: "🇲🇦", categorie: "Entrée", difficulte: 4, temps: "2h30", calories: "480 kcal", description: "La pastilla est un chef-d'œuvre de la cuisine marocaine...", image: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=800&q=80", ingredients: ["Pâte warka", "Poulet", "Amandes", "Œufs", "Cannelle", "Sucre glace", "Oignons", "Persil", "Safran"], tags: ["Feuilleté", "Festif", "Sucré-salé"] },
    { id: 13, cuisine: "mexicaine", nom: "Tacos al Pastor", pays: "Mexique", drapeau: "🇲🇽", categorie: "Plat principal", difficulte: 2, temps: "1h", calories: "520 kcal", description: "Les tacos al pastor sont préparés avec du porc mariné dans une sauce achiote...", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&q=80", ingredients: ["Porc", "Achiote", "Chiles guajillo", "Ananas", "Tortillas de maïs", "Coriandre", "Oignon", "Citron vert"], tags: ["Épicé", "Grillé", "Street food"] },
    { id: 14, cuisine: "mexicaine", nom: "Guacamole & Chips", pays: "Mexique", drapeau: "🇲🇽", categorie: "Entrée", difficulte: 1, temps: "15 min", calories: "210 kcal", description: "Le guacamole est l'ambassadeur de la cuisine mexicaine dans le monde...", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80", ingredients: ["Avocats", "Citron vert", "Coriandre", "Jalapeño", "Tomates", "Oignon rouge", "Ail", "Sel"], tags: ["Frais", "Végétarien", "Rapide"] },
    { id: 15, cuisine: "mexicaine", nom: "Mole Negro", pays: "Mexique", drapeau: "🇲🇽", categorie: "Plat principal", difficulte: 5, temps: "5h", calories: "690 kcal", description: "Le mole negro est considéré comme le plat le plus complexe de la cuisine mexicaine...", image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=800&q=80", ingredients: ["Piments mulato", "Piments negro", "Chocolat noir", "Tomates", "Poulet", "Sésame", "Ail", "Épices"], tags: ["Complexe", "Chocolat", "Piments"] }
  ]
};

let filtreActif = "tous";

function init() {
  const urlParams = new URLSearchParams(window.location.search);
  const cuisineParam = urlParams.get('cuisine');
  if (cuisineParam) filtreActif = cuisineParam;

  renderPage();
  renderFilterBar();
  renderPlats(filtreActif);
  setupMobileMenu();
  setupModal();
  updateHeader();
}

function renderPage() {
  document.getElementById('app').innerHTML = `
    <nav class="navbar" id="navbar">
      <div class="logo">🌍 Saveurs du Monde</div>
      <ul class="nav-links">
        <li><a href="index.html">Accueil</a></li>
        <li><a href="cuisines.html">Cuisines</a></li>
        <li><a href="plats.html" class="active">Plats</a></li>
      </ul>
      <button class="nav-menu-btn" id="menuBtn" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </nav>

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
      <a href="cuisines.html" class="bottom-nav-item">
        <span class="nav-icon">🌍</span>
        <span>Cuisines</span>
      </a>
      <a href="plats.html" class="bottom-nav-item active">
        <span class="nav-icon">🍽</span>
        <span>Plats</span>
      </a>
    </nav>
  `;
}

function updateHeader() {
  const cuisine = DATA.cuisines.find(c => c.id === filtreActif);
  const label = document.getElementById("platsTagLabel");
  const title = document.getElementById("platsSectionTitle");
  const desc = document.getElementById("platsSectionDesc");
  if (cuisine) {
    if (label) label.textContent = cuisine.pays;
    if (title) title.textContent = `Cuisine ${cuisine.pays}`;
    if (desc) desc.textContent = cuisine.description;
  }
}

function renderFilterBar() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;
  const btnActive = filtreActif === 'tous' ? 'active' : '';
  const allBtn = `<button class="filter-btn ${btnActive}" data-cuisine="tous" onclick="reinitialiserFiltre()">🌍 Tous les plats</button>`;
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
  updateHeader();
  renderPlats(cuisineId);
}

function reinitialiserFiltre() {
  filtreActif = "tous";
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const btnTous = document.querySelector('.filter-btn[data-cuisine="tous"]');
  if (btnTous) btnTous.classList.add('active');
  
  const label = document.getElementById("platsTagLabel");
  const title = document.getElementById("platsSectionTitle");
  const desc = document.getElementById("platsSectionDesc");
  if (label) label.textContent = "Tous les plats";
  if (title) title.textContent = "Nos Plats Vedettes";
  if (desc) desc.textContent = "Une sélection de plats incontournables à travers le monde";
  
  renderPlats("tous");
}

function renderPlats(cuisineId) {
  const grid = document.getElementById("platsGrid");
  if (!grid) return;
  const filtered = cuisineId === "tous" ? DATA.plats : DATA.plats.filter(p => p.cuisine === cuisineId);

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

function setupModal() {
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
}

function ouvrirModal(platId) {
  const plat = DATA.plats.find(p => p.id === platId);
  if (!plat) return;

  const content = document.getElementById("modalContent");
  if (!content) return;
  const stars = Array.from({length: plat.difficulte}, () => "⭐").join('');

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
        <div class="detail-item">
          <label>⏱ Temps de préparation</label>
          <span>${plat.temps}</span>
        </div>
        <div class="detail-item">
          <label>🔥 Calories</label>
          <span>${plat.calories}</span>
        </div>
        <div class="detail-item">
          <label>🎯 Difficulté</label>
          <span>${stars} (${plat.difficulte}/5)</span>
        </div>
        <div class="detail-item">
          <label>🍽 Catégorie</label>
          <span>${plat.categorie}</span>
        </div>
      </div>
      <div class="modal-ingredients">
        <h4>🧂 Ingrédients principaux</h4>
        <div class="ingredients-list">
          ${plat.ingredients.map(i => `<span class="ingredient-chip">${i}</span>`).join('')}
        </div>
      </div>
    </div>
  `;

  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function fermerModal() {
  const overlay = document.getElementById("modalOverlay");
  if (overlay) overlay.classList.remove("open");
  document.body.style.overflow = "";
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
