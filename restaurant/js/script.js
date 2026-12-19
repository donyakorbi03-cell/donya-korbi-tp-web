// ===== 1. Menu hamburger responsive =====
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Ouvrir / fermer le menu au clic sur le bouton hamburger
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Fermer le menu automatiquement quand on clique sur un lien
const liens = navLinks.querySelectorAll("a");
liens.forEach((lien) => {
  lien.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== 2. Validation du formulaire de réservation =====
const form = document.getElementById("reservation-form");
const nomInput = document.getElementById("nom");
const dateInput = document.getElementById("date");
const personnesInput = document.getElementById("personnes");
const formMessage = document.getElementById("form-message");

// Empêcher de choisir une date passée dans le calendrier
const aujourdhui = new Date().toISOString().split("T")[0];
dateInput.setAttribute("min", aujourdhui);

form.addEventListener("submit", (event) => {
  // Empêche le rechargement automatique de la page
  event.preventDefault();

  const nom = nomInput.value.trim();
  const date = dateInput.value;
  const personnes = Number(personnesInput.value);

  // Réinitialise le style du message
  formMessage.classList.remove("erreur", "succes");

  // Vérification du nom
  if (nom.length < 2) {
    afficherMessage("Veuillez saisir un nom valide (au moins 2 caractères).", "erreur");
    return;
  }

  // Vérification de la date
  if (!date || date < aujourdhui) {
    afficherMessage("Veuillez choisir une date valide (aujourd'hui ou plus tard).", "erreur");
    return;
  }

  // Vérification du nombre de personnes
  if (Number.isNaN(personnes) || personnes < 1 || personnes > 12) {
    afficherMessage("Le nombre de personnes doit être compris entre 1 et 12.", "erreur");
    return;
  }

  // Si tout est valide : message de confirmation et réinitialisation du formulaire
  afficherMessage(
    `Merci ${nom} ! Votre table pour ${personnes} personne(s) le ${date} est réservée.`,
    "succes"
  );
  form.reset();
  personnesInput.value = "2";
});

// Petite fonction utilitaire pour afficher les messages
function afficherMessage(texte, type) {
  formMessage.textContent = texte;
  formMessage.classList.add(type);
}