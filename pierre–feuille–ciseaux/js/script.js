// ===== 1. Sélection des éléments du DOM =====
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const choiceButtons = document.querySelectorAll(".choice-btn");
const roundDetailsEl = document.getElementById("round-details");
const roundResultEl = document.getElementById("round-result");
const resetBtn = document.getElementById("reset-btn");
const historyListEl = document.getElementById("history-list");

// ===== 2. Variables du jeu =====
const CHOIX = ["pierre", "feuille", "ciseaux"];
const SCORE_GAGNANT = 5;

let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;

const EMOJIS = {
  pierre: "✊",
  feuille: "✋",
  ciseaux: "✌️",
};

// ===== 3. Écouteurs d'événements sur les boutons =====
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    jouerManche(playerChoice);
  });
});

resetBtn.addEventListener("click", reinitialiserJeu);

// ===== 4. Logique d'une manche =====
function jouerManche(playerChoice) {
  // Choix aléatoire de l'ordinateur
  const randomIndex = Math.floor(Math.random() * CHOIX.length);
  const computerChoice = CHOIX[randomIndex];

  roundNumber += 1;

  // Déterminer le résultat
  let resultat = "";
  let message = "";

  if (playerChoice === computerChoice) {
    resultat = "egalite";
    message = "Égalité !";
  } else if (
    (playerChoice === "pierre" && computerChoice === "ciseaux") ||
    (playerChoice === "feuille" && computerChoice === "pierre") ||
    (playerChoice === "ciseaux" && computerChoice === "feuille")
  ) {
    resultat = "gagne";
    message = "Vous avez gagné la manche !";
    playerScore += 1;
  } else {
    resultat = "perdu";
    message = "L'ordinateur gagne la manche !";
    computerScore += 1;
  }

  // Mettre à jour l'affichage
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  roundDetailsEl.textContent = `Vous : ${EMOJIS[playerChoice]}${playerChoice} — Ordinateur : ${EMOJIS[computerChoice]}${computerChoice}`;

  // Réinitialiser puis relancer l'animation CSS
  roundResultEl.className = "round-result";
  void roundResultEl.offsetWidth;
  roundResultEl.textContent = message;
  roundResultEl.classList.add(resultat);

  // Ajouter la manche en haut de l'historique
  ajouterHistorique(roundNumber, playerChoice, computerChoice, message, resultat);

  // Vérifier si quelqu'un a atteint 5 points
  verifierFinPartie();
}

// ===== 5. Historique des manches =====
function ajouterHistorique(num, playerChoice, computerChoice, message, resultat) {
  const li = document.createElement("li");
  li.classList.add(resultat);
  li.textContent = `Manche ${num} :${EMOJIS[playerChoice]} vs ${EMOJIS[computerChoice]} —${message}`;
  historyListEl.prepend(li);
}

// ===== 6. Fin de partie (premier à 5 points) =====
function verifierFinPartie() {
  if (playerScore === SCORE_GAGNANT || computerScore === SCORE_GAGNANT) {
    choiceButtons.forEach((button) => {
      button.disabled = true;
    });

    if (playerScore === SCORE_GAGNANT) {
      roundResultEl.textContent = "Bravo ! Vous remportez la partie (5 points) !";
    } else {
      roundResultEl.textContent = "Partie terminée : l'ordinateur remporte la victoire.";
    }
  }
}

// ===== 7. Réinitialiser le jeu =====
function reinitialiserJeu() {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;

  playerScoreEl.textContent = "0";
  computerScoreEl.textContent = "0";
  roundDetailsEl.textContent = "Faites votre choix pour commencer !";
  roundResultEl.textContent = "";
  roundResultEl.className = "round-result";
  historyListEl.innerHTML = "";

  choiceButtons.forEach((button) => {
    button.disabled = false;
  });
}