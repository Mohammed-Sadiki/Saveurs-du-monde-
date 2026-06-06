// =============================================
//  SAVEURS DU MONDE — V1 — données statiques
// =============================================

export const DATA = {
  cuisines: [
    {
      id: "francaise",
      nom: "🥐 Française",
      emoji: "🥐",
      pays: "France",
      description: "Haute gastronomie, sauces raffinées et pâtisseries élaborées",
      couleur: "#4a90d9",
      nbPlats: 3
    },
    {
      id: "japonaise",
      nom: "🍱 Japonaise",
      emoji: "🍱",
      pays: "Japon",
      description: "Précision, umami, fraîcheur et esthétique épurée",
      couleur: "#e74c3c",
      nbPlats: 3
    },
    {
      id: "italienne",
      nom: "🍝 Italienne",
      emoji: "🍝",
      pays: "Italie",
      description: "Pâtes artisanales, pizzas au feu de bois et risottos crémeux",
      couleur: "#2ecc71",
      nbPlats: 3
    },
    {
      id: "marocaine",
      nom: "🫕 Marocaine",
      emoji: "🫕",
      pays: "Maroc",
      description: "Épices aromatiques, tajines mijotés et pastilla feuilletée",
      couleur: "#e67e22",
      nbPlats: 3
    },
    {
      id: "mexicaine",
      nom: "🌮 Mexicaine",
      emoji: "🌮",
      pays: "Mexique",
      description: "Piments, guacamole, tacos colorés et saveurs vibrantes",
      couleur: "#9b59b6",
      nbPlats: 3
    }
  ],

  plats: [
    // FRANÇAISE
    {
      id: 1,
      cuisine: "francaise",
      nom: "Bœuf Bourguignon",
      pays: "France",
      drapeau: "🇫🇷",
      categorie: "Plat principal",
      difficulte: 3,
      temps: "3h",
      calories: "520 kcal",
      description: "Le Bœuf Bourguignon est un plat emblématique de la cuisine bourguignonne, mijoté longuement dans du vin rouge de Bourgogne avec des lardons, des champignons et des carottes. Ce plat réconfortant symbolise le savoir-faire de la cuisine française traditionnelle.",
      image: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=800&q=80",
      ingredients: ["Bœuf", "Vin rouge", "Lardons", "Champignons", "Carottes", "Oignons", "Bouquet garni", "Ail"],
      tags: ["Mijoté", "Vin", "Traditionnel"]
    },
    {
      id: 2,
      cuisine: "francaise",
      nom: "Soupe à l'oignon",
      pays: "France",
      drapeau: "🇫🇷",
      categorie: "Entrée",
      difficulte: 2,
      temps: "1h30",
      calories: "280 kcal",
      description: "La soupe à l'oignon gratinée est une spécialité parisienne incontournable. Les oignons caramélisés dans du beurre, cuits dans un bouillon riche, sont couverts de gruyère fondu sur une tranche de pain grillé.",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80",
      ingredients: ["Oignons", "Beurre", "Vin blanc", "Bouillon de bœuf", "Baguette", "Gruyère", "Thym"],
      tags: ["Gratiné", "Réconfortant", "Classique"]
    },
    {
      id: 3,
      cuisine: "francaise",
      nom: "Crème Brûlée",
      pays: "France",
      drapeau: "🇫🇷",
      categorie: "Dessert",
      difficulte: 2,
      temps: "45 min",
      calories: "350 kcal",
      description: "La crème brûlée est un dessert classique français composé d'une crème onctueuse à la vanille, surmontée d'une fine couche de sucre caramélisé au chalumeau. Le contraste entre le croquant du caramel et la douceur de la crème est inoubliable.",
      image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&q=80",
      ingredients: ["Jaunes d'œufs", "Crème entière", "Sucre", "Vanille", "Sucre roux"],
      tags: ["Dessert", "Vanille", "Caramel"]
    },

    // JAPONAISE
    {
      id: 4,
      cuisine: "japonaise",
      nom: "Ramen Tonkotsu",
      pays: "Japon",
      drapeau: "🇯🇵",
      categorie: "Plat principal",
      difficulte: 3,
      temps: "4h",
      calories: "680 kcal",
      description: "Le ramen tonkotsu est un bouillon riche et crémeux à base d'os de porc mijotés pendant des heures. Servi avec des nouilles fines, un œuf mollet mariné, du chashu (porc confit) et nori, c'est le comfort food ultime du Japon.",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
      ingredients: ["Nouilles ramen", "Os de porc", "Poitrine de porc", "Œuf", "Menma", "Nori", "Ciboule", "Maïs"],
      tags: ["Bouillon", "Nouilles", "Umami"]
    },
    {
      id: 5,
      cuisine: "japonaise",
      nom: "Sushi Omakase",
      pays: "Japon",
      drapeau: "🇯🇵",
      categorie: "Plat principal",
      difficulte: 4,
      temps: "1h",
      calories: "420 kcal",
      description: "L'omakase est une expérience de confiance totale en le chef sushi. Le poisson frais du jour est sélectionné et préparé avec art — nigiri, maki et sashimi. La fraîcheur des ingrédients et la technique du chef déterminent chaque bouchée exceptionnelle.",
      image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
      ingredients: ["Riz vinaigré", "Saumon", "Thon", "Crevettes", "Wasabi", "Gingembre mariné", "Sauce soja", "Nori"],
      tags: ["Frais", "Artisanal", "Prestige"]
    },
    {
      id: 6,
      cuisine: "japonaise",
      nom: "Tempura",
      pays: "Japon",
      drapeau: "🇯🇵",
      categorie: "Entrée",
      difficulte: 2,
      temps: "30 min",
      calories: "340 kcal",
      description: "La tempura est une technique de friture japonaise délicate où crevettes et légumes sont enveloppés d'une fine pâte légère et croustillante. Servie avec une sauce tentsuyu et du daikon râpé, la tempura est un chef-d'œuvre de légèreté.",
      image: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=800&q=80",
      ingredients: ["Crevettes", "Patate douce", "Poivron", "Farine", "Eau glacée", "Œuf", "Sauce dashi", "Daikon"],
      tags: ["Frit", "Croustillant", "Léger"]
    },

    // ITALIENNE
    {
      id: 7,
      cuisine: "italienne",
      nom: "Risotto au Truffe",
      pays: "Italie",
      drapeau: "🇮🇹",
      categorie: "Plat principal",
      difficulte: 3,
      temps: "40 min",
      calories: "550 kcal",
      description: "Le risotto est un plat emblématique de la cuisine italienne. Ce risotto à la truffe noire est un luxe abordable : le riz Arborio libère progressivement son amidon pour créer une texture crémeuse incomparable, sublimée par les lamelles de truffe.",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=800&q=80",
      ingredients: ["Riz Arborio", "Truffe noire", "Parmesan", "Beurre", "Oignon", "Vin blanc", "Bouillon", "Huile d'olive"],
      tags: ["Crémeux", "Luxe", "Truffe"]
    },
    {
      id: 8,
      cuisine: "italienne",
      nom: "Pizza Margherita",
      pays: "Italie",
      drapeau: "🇮🇹",
      categorie: "Plat principal",
      difficulte: 2,
      temps: "1h",
      calories: "700 kcal",
      description: "Créée en 1889 à Naples en hommage à la reine Margherita, cette pizza incarne la simplicité italienne. Sauce tomate San Marzano, mozzarella di bufala fondante et basilic frais sur une pâte au levain cuite dans un four à bois traditionnel.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
      ingredients: ["Pâte à pizza", "Tomates San Marzano", "Mozzarella di bufala", "Basilic", "Huile d'olive", "Sel"],
      tags: ["Four à bois", "Classique", "Naples"]
    },
    {
      id: 9,
      cuisine: "italienne",
      nom: "Tiramisu",
      pays: "Italie",
      drapeau: "🇮🇹",
      categorie: "Dessert",
      difficulte: 2,
      temps: "30 min + repos",
      calories: "430 kcal",
      description: "Le tiramisu (\"tire-moi vers le haut\") est le dessert le plus célèbre d'Italie. Des biscuits imbibés d'espresso et de marsala, alternés avec une crème mascarpone légère au cacao, créent un équilibre parfait entre amertume et douceur.",
      image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
      ingredients: ["Mascarpone", "Biscuits savoyards", "Espresso", "Marsala", "Œufs", "Sucre", "Cacao"],
      tags: ["Dessert", "Café", "Crémeux"]
    },

    // MAROCAINE
    {
      id: 10,
      cuisine: "marocaine",
      nom: "Tajine Agneau-Pruneaux",
      pays: "Maroc",
      drapeau: "🇲🇦",
      categorie: "Plat principal",
      difficulte: 2,
      temps: "2h",
      calories: "620 kcal",
      description: "Le tajine d'agneau aux pruneaux est un trésor de la gastronomie marocaine. L'agneau mijoté dans des épices (ras el hanout, cannelle, gingembre) avec des pruneaux et des amandes grillées crée une alliance incomparable entre salé et sucré.",
      image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=800&q=80",
      ingredients: ["Agneau", "Pruneaux", "Amandes", "Oignons", "Ras el hanout", "Cannelle", "Miel", "Gingembre", "Safran"],
      tags: ["Épicé", "Sucré-salé", "Traditionnel"]
    },
    {
      id: 11,
      cuisine: "marocaine",
      nom: "Couscous Royal",
      pays: "Maroc",
      drapeau: "🇲🇦",
      categorie: "Plat principal",
      difficulte: 3,
      temps: "3h",
      calories: "780 kcal",
      description: "Le couscous est le plat national du Maroc, servi chaque vendredi en famille. Le couscous royal associe viande d'agneau, poulet, merguez et légumes de saison dans un bouillon parfumé. La semoule est cuite à la vapeur trois fois pour une légèreté incomparable.",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
      ingredients: ["Semoule", "Agneau", "Poulet", "Merguez", "Courgettes", "Carottes", "Pois chiches", "Harissa"],
      tags: ["Familial", "Traditionnel", "Complet"]
    },
    {
      id: 12,
      cuisine: "marocaine",
      nom: "Pastilla au Poulet",
      pays: "Maroc",
      drapeau: "🇲🇦",
      categorie: "Entrée",
      difficulte: 4,
      temps: "2h30",
      calories: "480 kcal",
      description: "La pastilla est un chef-d'œuvre de la cuisine marocaine : un feuilleté croustillant de pâte warka garni de poulet épicé aux amandes et aux œufs. Le mélange sucré-salé, saupoudré de sucre glace et de cannelle, est une explosion de saveurs.",
      image: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=800&q=80",
      ingredients: ["Pâte warka", "Poulet", "Amandes", "Œufs", "Cannelle", "Sucre glace", "Oignons", "Persil", "Safran"],
      tags: ["Feuilleté", "Festif", "Sucré-salé"]
    },

    // MEXICAINE
    {
      id: 13,
      cuisine: "mexicaine",
      nom: "Tacos al Pastor",
      pays: "Mexique",
      drapeau: "🇲🇽",
      categorie: "Plat principal",
      difficulte: 2,
      temps: "1h",
      calories: "520 kcal",
      description: "Les tacos al pastor, héritage de la communauté libanaise au Mexique, sont préparés avec du porc mariné dans une sauce achiote et adobo, cuit à la broche. Servis sur des tortillas de maïs avec ananas frais, coriandre et oignon, c'est une explosion de saveurs.",
      image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=800&q=80",
      ingredients: ["Porc", "Achiote", "Chiles guajillo", "Ananas", "Tortillas de maïs", "Coriandre", "Oignon", "Citron vert"],
      tags: ["Épicé", "Grillé", "Street food"]
    },
    {
      id: 14,
      cuisine: "mexicaine",
      nom: "Guacamole & Chips",
      pays: "Mexique",
      drapeau: "🇲🇽",
      categorie: "Entrée",
      difficulte: 1,
      temps: "15 min",
      calories: "210 kcal",
      description: "Le guacamole est l'ambassadeur de la cuisine mexicaine dans le monde. Des avocats mûrs écrasés avec du citron vert, coriandre fraîche, jalapeño et tomate créent une sauce onctueuse à la fois fraîche et piquante. Servi avec des chips de tortilla croustillantes.",
      image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80",
      ingredients: ["Avocats", "Citron vert", "Coriandre", "Jalapeño", "Tomates", "Oignon rouge", "Ail", "Sel"],
      tags: ["Frais", "Végétarien", "Rapide"]
    },
    {
      id: 15,
      cuisine: "mexicaine",
      nom: "Mole Negro",
      pays: "Mexique",
      drapeau: "🇲🇽",
      categorie: "Plat principal",
      difficulte: 5,
      temps: "5h",
      calories: "690 kcal",
      description: "Le mole negro est considéré comme le plat le plus complexe de la cuisine mexicaine, pouvant contenir jusqu'à 30 ingrédients. Ce mole oaxacan combinant plusieurs variétés de piments séchés, chocolat noir et épices est servi sur du poulet. Une symphonie de saveurs profondes.",
      image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=800&q=80",
      ingredients: ["Piments mulato", "Piments negro", "Chocolat noir", "Tomates", "Poulet", "Sésame", "Ail", "Épices"],
      tags: ["Complexe", "Chocolat", "Piments"]
    }
  ]
};

// =============================================
//  APPLICATION
// =============================================

let filtreActif = "tous";

function init() {
  const urlParams = new URLSearchParams(window.location.search);
  const cuisineParam = urlParams.get('cuisine');
  if (cuisineParam) filtreActif = cuisineParam;

  if (document.getElementById("cuisinesGrid")) renderCuisines();
  if (document.getElementById("filterBar")) renderFilterBar();
  if (document.getElementById("platsGrid")) {
    if (cuisineParam) {
      filtrerParCuisineLocal(cuisineParam);
    } else {
      renderPlats("tous");
    }
  }
  if (document.getElementById("modalClose")) setupModal();
}

// --- CUISINES ---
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
  if (!document.getElementById("platsGrid")) {
    window.location.href = `plats.html?cuisine=${cuisineId}`;
    return;
  }
  filtrerParCuisineLocal(cuisineId);
}

function filtrerParCuisineLocal(cuisineId) {
  filtreActif = cuisineId;
  // Mettre à jour l'état actif
  document.querySelectorAll('.cuisine-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`cuisine-${cuisineId}`);
  if (card) card.classList.add('active');
  // Synchroniser les filtres
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.cuisine === cuisineId);
  });
  // Mettre à jour le titre
  const cuisine = DATA.cuisines.find(c => c.id === cuisineId);
  const label = document.getElementById("platsTagLabel");
  const title = document.getElementById("platsSectionTitle");
  const desc = document.getElementById("platsSectionDesc");
  if (label) label.textContent = cuisine ? cuisine.pays : "Tous les plats";
  if (title) title.textContent = `Cuisine ${cuisine ? cuisine.pays : "Mondiale"}`;
  if (desc) desc.textContent = cuisine ? cuisine.description : "";
  // Filtrer et rendre
  renderPlats(cuisineId);
}

// --- FILTER BAR ---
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

function reinitialiserFiltre() {
  if (!document.getElementById("platsGrid")) {
    window.location.href = `plats.html`;
    return;
  }
  filtreActif = "tous";
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const btnTous = document.querySelector('.filter-btn[data-cuisine="tous"]');
  if (btnTous) btnTous.classList.add('active');
  document.querySelectorAll('.cuisine-card').forEach(c => c.classList.remove('active'));
  
  const label = document.getElementById("platsTagLabel");
  const title = document.getElementById("platsSectionTitle");
  const desc = document.getElementById("platsSectionDesc");
  if (label) label.textContent = "Tous les plats";
  if (title) title.textContent = "Nos Plats Vedettes";
  if (desc) desc.textContent = "Une sélection de plats incontournables à travers le monde";
  
  renderPlats("tous");
}

// --- PLATS ---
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

// --- MODAL ---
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

// =============================================
document.addEventListener("DOMContentLoaded", init);
