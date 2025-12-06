const matchContainer = document.getElementById("match-container");
const matchRuso = document.getElementById("match-ruso");
const matchEs = document.getElementById("match-es");
const matchCheck = document.getElementById("match-check");
const matchResult = document.getElementById("match-result");

let matchPairs = [];
let selectedRuso = null;
let selectedEs = null;

function crearListasMatch() {
  matchRuso.innerHTML = "";
  matchEs.innerHTML = "";

  const rusos = matchPairs.map(p => p.ru);
  const esp = matchPairs.map(p => p.es);

  const rusosDesordenados = shuffleArray(rusos);
  const espDesordenados = shuffleArray(esp);

  rusosDesordenados.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    li.style.cssText = "padding: 8px 12px; background:#fffaf0; margin-bottom: 8px; border: 1px solid #b99963; border-radius: 8px; cursor: pointer; font-family: Georgia, serif;";
    li.addEventListener("click", () => seleccionar("ruso", li));
    matchRuso.appendChild(li);
  });

  espDesordenados.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    li.style.cssText = "padding: 8px 12px; background:#fffaf0; margin-bottom: 8px; border: 1px solid #b99963; border-radius: 8px; cursor: pointer; font-family: Georgia, serif;";
    li.addEventListener("click", () => seleccionar("es", li));
    matchEs.appendChild(li);
  });
}

function seleccionar(tipo, li) {
  if (tipo === "ruso") {
    if (selectedRuso) selectedRuso.style.backgroundColor = "#fffaf0";
    selectedRuso = li;
    li.style.backgroundColor = "#d7f0bc";
  } else {
    if (selectedEs) selectedEs.style.backgroundColor = "#fffaf0";
    selectedEs = li;
    li.style.backgroundColor = "#d7f0bc";
  }

  if (selectedRuso && selectedEs) {
    selectedRuso.matches = selectedEs;
    selectedEs.matches = selectedRuso;

    selectedRuso.style.backgroundColor = "#a7c789";
    selectedEs.style.backgroundColor = "#a7c789";

    selectedRuso = null;
    selectedEs = null;
    matchCheck.disabled = false;
  }
}

matchCheck.addEventListener("click", () => {
  let correctas = 0;

  Array.from(matchRuso.children).forEach(li => {
    if (!li.matches) return;
    const textoRuso = li.textContent;
    const textoEsp = li.matches.textContent;

    const pair = matchPairs.find(p => p.ru === textoRuso && p.es === textoEsp);
    if (pair) correctas++;
  });

  matchResult.textContent = `Emparejaste correctamente ${correctas} de ${matchPairs.length} palabras.`;

  matchCheck.disabled = true;
  startMatchBtn.style.display = "inline-block";
  matchContainer.style.display = "none";
});

function shuffleArray(arr) {
  return arr
    .map(v => ({ v, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ v }) => v);
}

function iniciarEmparejamiento() {
  if (palabras.length === 0) return alert("Aún no se cargan las palabras.");
  matchPairs = shuffleArray(palabras).slice(0, 8);
  startMatchBtn.style.display = "none";
  matchContainer.style.display = "block";
  matchResult.textContent = "";
  matchCheck.disabled = true;
  crearListasMatch();
}

window.iniciarEmparejamiento = iniciarEmparejamiento;
