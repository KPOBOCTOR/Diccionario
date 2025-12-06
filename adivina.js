
// Código de adivina.js (sin eventListener del botón)
// Solo exportar iniciarQuiz y funciones internas

let quizIndice = 0;
let quizPuntajeCount = 0;
let quizPalabras = [];

const quizContainer = document.getElementById("quiz-container");
const quizPregunta = document.getElementById("quiz-pregunta");
const quizOpciones = document.getElementById("quiz-opciones");
const quizSiguiente = document.getElementById("quiz-siguiente");
const quizFeedback = document.getElementById("quiz-feedback");
const quizPuntaje = document.getElementById("quiz-puntaje");

quizSiguiente.addEventListener("click", () => {
  quizIndice++;
  if (quizIndice >= quizPalabras.length) {
    quizPregunta.textContent = "¡Quiz terminado!";
    quizOpciones.innerHTML = "";
    quizFeedback.textContent = `Puntaje final: ${quizPuntajeCount} / ${quizPalabras.length}`;
    quizSiguiente.style.display = "none";
    startQuizBtn.style.display = "inline-block";
  } else {
    mostrarPregunta();
    quizFeedback.textContent = "";
    quizSiguiente.disabled = true;
  }
});

function mostrarPregunta() {
  quizOpciones.innerHTML = "";
  const palabra = quizPalabras[quizIndice];
  quizPregunta.textContent = `¿Qué significa esta palabra en español? \n\n${palabra.ru}`;

  let opciones = [palabra.es];
  while (opciones.length < 4) {
    let aleatoria = palabras[Math.floor(Math.random() * palabras.length)].es;
    if (!opciones.includes(aleatoria)) opciones.push(aleatoria);
  }
  opciones = shuffleArray(opciones);

  opciones.forEach(opcion => {
    const btn = document.createElement("button");
    btn.textContent = opcion;
    btn.style.cssText = "margin:5px; padding:8px 12px; font-family:Georgia, serif; cursor:pointer; border-radius:8px; border:1px solid #b99963; background:#fffaf0; transition:0.3s;";
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      if (opcion === palabra.es) {
        btn.style.backgroundColor = "#a7c789";
        quizFeedback.textContent = "¡Correcto!";
        quizPuntajeCount++;
      } else {
        btn.style.backgroundColor = "#f28b82";
        quizFeedback.textContent = `Incorrecto. La respuesta correcta es: ${palabra.es}`;
      }
      Array.from(quizOpciones.children).forEach(b => b.disabled = true);
      quizSiguiente.disabled = false;
    });
    quizOpciones.appendChild(btn);
  });
}

function shuffleArray(arr) {
  return arr
    .map(v => ({ v, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ v }) => v);
}

function iniciarQuiz() {
  if (palabras.length === 0) return alert("Aún no se cargan las palabras.");
  quizPalabras = shuffleArray(palabras).slice(0, 10);
  quizIndice = 0;
  quizPuntajeCount = 0;
  quizSiguiente.style.display = "inline-block";
  quizSiguiente.disabled = true;
  mostrarPregunta();
  quizPuntaje.textContent = "";
  quizFeedback.textContent = "";
}

window.iniciarQuiz = iniciarQuiz;
