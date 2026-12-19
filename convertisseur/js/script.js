// ===== 1. Sélection des éléments du DOM =====
const categoryEl = document.getElementById("category");
const inputValueEl = document.getElementById("input-value");
const fromUnitEl = document.getElementById("from-unit");
const toUnitEl = document.getElementById("to-unit");
const swapBtn = document.getElementById("swap-btn");
const convertBtn = document.getElementById("convert-btn");
const resultOutputEl = document.getElementById("result-output");
const historyListEl = document.getElementById("history-list");
const clearHistoryBtn = document.getElementById("clear-history-btn");

// ===== 2. Définition des unités et facteurs (vers unité de base) =====
const UNITES = {
  longueur: {
    mm: { nom: "Millimètres (mm)", facteur: 0.001 },
    cm: { nom: "Centimètres (cm)", facteur: 0.01 },
    m: { nom: "Mètres (m)", facteur: 1 },
    km: { nom: "Kilomètres (km)", facteur: 1000 },
    mi: { nom: "Miles (mi)", facteur: 1609.344 },
    ft: { nom: "Pieds (ft)", facteur: 0.3048 },
    in: { nom: "Pouces (in)", facteur: 0.0254 },
  },
  masse: {
    mg: { nom: "Milligrammes (mg)", facteur: 0.001 },
    g: { nom: "Grammes (g)", facteur: 1 },
    kg: { nom: "Kilogrammes (kg)", facteur: 1000 },
    t: { nom: "Tonnes (t)", facteur: 1000000 },
    lb: { nom: "Livres (lb)", facteur: 453.59237 },
    oz: { nom: "Onces (oz)", facteur: 28.349523125 },
  },
  temperature: {
    C: { nom: "Celsius (°C)" },
    F: { nom: "Fahrenheit (°F)" },
    K: { nom: "Kelvin (K)" },
  },
};

// ===== 3. Remplir les menus déroulants selon la catégorie =====
function chargerUnites() {
  const categorie = categoryEl.value;
  const unitesCat = UNITES[categorie];

  fromUnitEl.innerHTML = "";
  toUnitEl.innerHTML = "";

  Object.entries(unitesCat).forEach(([code, info]) => {
    const optFrom = document.createElement("option");
    optFrom.value = code;
    optFrom.textContent = info.nom;
    fromUnitEl.appendChild(optFrom);

    const optTo = document.createElement("option");
    optTo.value = code;
    optTo.textContent = info.nom;
    toUnitEl.appendChild(optTo);
  });

  // Sélectionner deux unités différentes par défaut
  if (toUnitEl.options.length > 1) {
    toUnitEl.selectedIndex = 1;
  }

  convertir(false);
}

// ===== 4. Formules de conversion =====
function convertirTemperature(valeur, de, vers) {
  if (de === vers) return valeur;

  // Étape 1 : convertir en Celsius
  let celsius = valeur;
  if (de === "F") {
    celsius = (valeur - 32) * (5 / 9);
  } else if (de === "K") {
    celsius = valeur - 273.15;
  }

  // Étape 2 : convertir de Celsius vers l'unité cible
  if (vers === "F") return celsius * (9 / 5) + 32;
  if (vers === "K") return celsius + 273.15;
  return celsius;
}

function convertir(ajouterAHistorique = true) {
  const valeur = parseFloat(inputValueEl.value);

  if (Number.isNaN(valeur)) {
    resultOutputEl.textContent = "Veuillez entrer un nombre valide.";
    return;
  }

  const categorie = categoryEl.value;
  const de = fromUnitEl.value;
  const vers = toUnitEl.value;
  let resultat;

  if (categorie === "temperature") {
    resultat = convertirTemperature(valeur, de, vers);
  } else {
    const unitesCat = UNITES[categorie];
    const valeurEnBase = valeur * unitesCat[de].facteur;
    resultat = valeurEnBase / unitesCat[vers].facteur;
  }

  // Arrondir proprement à 4 décimales maximum
  const resultatFormate = Number(resultat.toFixed(4));
  const texte = `${valeur} ${de} = ${resultatFormate} ${vers}`;
  resultOutputEl.textContent = texte;

  if (ajouterAHistorique) {
    ajouterHistorique(texte);
  }
}

// ===== 5. Inverser les unités =====
function inverserUnites() {
  const temp = fromUnitEl.value;
  fromUnitEl.value = toUnitEl.value;
  toUnitEl.value = temp;
  convertir(false);
}

// ===== 6. Historique des conversions =====
function ajouterHistorique(texte) {
  const li = document.createElement("li");
  li.textContent = texte;
  historyListEl.prepend(li);

  // Limiter à 8 entrées max
  if (historyListEl.children.length > 8) {
    historyListEl.removeChild(historyListEl.lastElementChild);
  }
}

// ===== 7. Écouteurs d'événements =====
categoryEl.addEventListener("change", chargerUnites);
inputValueEl.addEventListener("input", () => convertir(false));
fromUnitEl.addEventListener("change", () => convertir(false));
toUnitEl.addEventListener("change", () => convertir(false));
swapBtn.addEventListener("click", inverserUnites);
convertBtn.addEventListener("click", () => convertir(true));
clearHistoryBtn.addEventListener("click", () => {
  historyListEl.innerHTML = "";
});

// Initialisation au chargement de la page
chargerUnites();