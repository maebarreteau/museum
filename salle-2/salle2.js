const dialogues = [
  "La Renaissance naît en Italie, principalement à Florence et à Vienne. Le XVeme siècle correspond au Quattrocento (1400-1499) et le XVIeme s au Cinquecento (1500 – 1599). On parle des primitifs italiens.",

  "Nous allons étudier dans un premier temps la pré-Renaissance pendant le Duecento et Trecento. Y apparaît à cette époque le gothique international,",
  

    ];
let currentDialogue = 0;


const dialogueDiv = document.getElementById("dialogue");
const pagination = document.getElementById("pagination");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");


function showDialogue(index) {
  dialogueDiv.innerHTML = dialogues[index]; 
  updatePagination(index);
}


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

function updatePagination(index) {
  const dots = document.querySelectorAll(".dot");
  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}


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


initPagination();
showDialogue(currentDialogue);
