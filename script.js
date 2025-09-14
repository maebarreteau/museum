// Tableau des répliques du guide (HTML autorisé pour italique, emphase, etc.)
const dialogues = [
  // Première bulle
  "Le succès de la Renaissance — l’invention de l’imprimerie : La Renaissance n’est pas une simple sortie de l’obscurité ! Déjà au Moyen Âge, il y a eu des mini-renaissances. Au 15ᵉ siècle, la pensée humaniste remplace la scolastique médiévale. Mais surtout… l’imprimerie de Gutenberg révolutionne la diffusion des savoirs. En 1500, on compte plus de 200 imprimeries en Allemagne, et près de 20 millions de livres circulent en Europe. Et puis, les artistes voyagent : c’est le fameux Grand Tour !",

  // Deuxième bulle
  "L’invention d’une période : La Renaissance évoque une période artistique et non pas historique (on parle des Temps Modernes). Le terme de Renaissance apparaît pour la première fois dans les <i>Vies</i> de Vasari (1568), où il établit un mythe des artistes et parle du génie individuel de l’artiste. En 1500, les lettrés ont l’impression qu’on change d’époque. À partir de 1824, on utilise le terme pour une période historique, mais c’est un abus de langage. La Renaissance se distingue par l’avènement de l’humanisme et l’invention de la perspective mathématique."
];

let currentDialogue = 0;

// Sélecteurs
const dialogueDiv = document.getElementById("dialogue");
const pagination = document.getElementById("pagination");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

// Affiche un dialogue selon l'index
function showDialogue(index) {
  dialogueDiv.innerHTML = dialogues[index]; // innerHTML pour balises italique etc.
  updatePagination(index);
}

// Crée les ronds de pagination
function initPagination() {
  pagination.innerHTML = "";
  dialogues.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    dot.addEventListener("click", () => {
      currentDialogue = i;
      showDialogue(currentDialogue);
    });
    pagination.appendChild(dot);
  });
}

// Met à jour les ronds actifs
function updatePagination(index) {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

// Événements des boutons
nextBtn.addEventListener("click", () => {
  if (currentDialogue < dialogues.length - 1) {
    currentDialogue++;
    showDialogue(currentDialogue);
  }
});

prevBtn.addEventListener("click", () => {
  if (currentDialogue > 0) {
    currentDialogue--;
    showDialogue(currentDialogue);
  }
});

// Initialisation
initPagination();
showDialogue(currentDialogue);
