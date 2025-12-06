const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");
const toggleAprendidas = document.getElementById("checkAprendidas"); // si tienes checkbox

// Palabras del JSON
let palabras = [];

// Palabras aprendidas desde localStorage
let aprendidas = JSON.parse(localStorage.getItem("aprendidas")) || [];

// Preferencia para mostrar palabras aprendidas (true/false)
let mostrarAprendidas = localStorage.getItem("mostrarAprendidas");
mostrarAprendidas = mostrarAprendidas === null ? true : mostrarAprendidas === "true";

// Ajustar estado inicial del checkbox si existe
if(toggleAprendidas) toggleAprendidas.checked = mostrarAprendidas;

// Secciones
const inicioSection = document.getElementById("inicio-section");
const quizSection = document.getElementById("quiz-container");
const matchSection = document.getElementById("match-container");

// Botones juegos y volver
const startQuizBtn = document.getElementById("start-quiz-btn");
const startMatchBtn = document.getElementById("start-match-btn");
const quizVolverBtn = document.getElementById("quiz-volver");
const matchVolverBtn = document.getElementById("match-volver");

// Cargar JSON y mostrar palabras
fetch("./palabras.json")
  .then(res => res.json())
  .then(data => {
    palabras = data;
    mostrarPalabras(palabras);
  })
  .catch(() => alert("Error al cargar palabras."));

// Mostrar/ocultar palabras aprendidas si tienes toggle
if(toggleAprendidas) {
  toggleAprendidas.addEventListener("change", e => {
    mostrarAprendidas = e.target.checked;
    localStorage.setItem("mostrarAprendidas", mostrarAprendidas);
    mostrarPalabras(palabras);
  });
}

function ordenarPorAprendidas(lista) {
  return lista.sort((a, b) => {
    const A = aprendidas.includes(a.ru);
    const B = aprendidas.includes(b.ru);
    return A - B; // aprendidas van abajo
  });
}

function mostrarPalabras(lista) {
  contenedor.innerHTML = "";

  if (!mostrarAprendidas) {
    lista = lista.filter(p => !aprendidas.includes(p.ru));
  }

  lista = ordenarPorAprendidas(lista);

  const fragmento = document.createDocumentFragment();

  lista.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    const esAprendida = aprendidas.includes(p.ru);

    card.innerHTML = `
      <h2>${p.ru} <span>(${p.pron})</span></h2>
      <p><strong>Español:</strong> ${p.es}</p>
      <p><strong>Ejemplo:</strong> ${p.ejemplo || "—"}</p>
      <button class="btnAprender ${esAprendida ? "aprendida" : ""}" data-id="${p.ru}">
        ${esAprendida ? `<span class="check-icon">✔️</span> Aprendida` : "Marcar como aprendida"}
      </button>
    `;

    if (esAprendida) {
      card.style.opacity = "0.6";
      card.style.borderLeft = "4px solid #4CAF50";
    }

    card.querySelector(".btnAprender").addEventListener("click", e => {
      const id = e.target.dataset.id;

      if (!aprendidas.includes(id)) {
        aprendidas.push(id);
      } else {
        aprendidas = aprendidas.filter(x => x !== id);
      }

      localStorage.setItem("aprendidas", JSON.stringify(aprendidas));
      mostrarPalabras(lista);
    });

    fragmento.appendChild(card);
  });

  contenedor.appendChild(fragmento);
}

// Debounce buscador
function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
}

buscador.addEventListener("input", debounce(e => {
  const txt = e.target.value.toLowerCase().trim();

  const filtrado = palabras.filter(p =>
    p.es.toLowerCase().includes(txt) ||
    p.ru.toLowerCase().includes(txt) ||
    p.pron.toLowerCase().includes(txt)
  );

  mostrarPalabras(filtrado);
}, 200));

// Botón volver arriba (opcional)
const btnArriba = document.getElementById("btnArriba");
if(btnArriba){
  window.addEventListener("scroll", () => {
    btnArriba.style.display = window.scrollY > 400 ? "block" : "none";
  });

  btnArriba.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Funciones para mostrar y ocultar secciones
function mostrarInicio() {
  inicioSection.style.display = "block";
  quizSection.style.display = "none";
  matchSection.style.display = "none";
  startQuizBtn.style.display = "inline-block";
  startMatchBtn.style.display = "inline-block";
}

function mostrarQuiz() {
  inicioSection.style.display = "none";
  quizSection.style.display = "block";
  matchSection.style.display = "none";
}

function mostrarMatch() {
  inicioSection.style.display = "none";
  quizSection.style.display = "none";
  matchSection.style.display = "block";
}

// Eventos para los botones juegos
startQuizBtn.addEventListener("click", () => {
  mostrarQuiz();
  if (typeof iniciarQuiz === "function") iniciarQuiz();
});

startMatchBtn.addEventListener("click", () => {
  mostrarMatch();
  if (typeof iniciarEmparejamiento === "function") iniciarEmparejamiento();
});

// Eventos para volver a inicio
quizVolverBtn.addEventListener("click", mostrarInicio);
matchVolverBtn.addEventListener("click", mostrarInicio);

// Mostrar inicio al cargar la página
mostrarInicio();
