"use strict";

/* =========================
   ELEMENTOS DEL HTML
========================= */

const conceptList = document.getElementById("conceptList");

const detailNumber = document.getElementById("detailNumber");
const detailName = document.getElementById("detailName");
const detailCategory = document.getElementById("detailCategory");
const detailDefinition = document.getElementById("detailDefinition");
const detailImage = document.getElementById("detailImage");
const detailAnalogy = document.getElementById("detailAnalogy");
const detailQuestions = document.getElementById("detailQuestions");

const currentCounter = document.getElementById("currentCounter");
const totalCounter = document.getElementById("totalCounter");

const conceptHeader = document.querySelector(".concept-header");
const conceptBody = document.querySelector(".concept-body");


/* =========================
   ESTADO DE LA APLICACIÓN
========================= */

let selectedIndex = 0;


/* =========================
   FUNCIONES AUXILIARES
========================= */

function formatNumber(number, digits = 3) {
  return String(number).padStart(digits, "0");
}


function createQuestionCard(item) {
  const card = document.createElement("article");
  card.className = "question-card";

  const question = document.createElement("p");
  question.className = "question-title";
  question.textContent = item.pregunta;

  const answer = document.createElement("p");
  answer.className = "question-answer";
  answer.textContent = item.respuesta;

  card.appendChild(question);
  card.appendChild(answer);

  return card;
}


/* =========================
   MOSTRAR CONCEPTO
========================= */

function showConcept(index) {
  const concept = conceptos[index];

  if (!concept) {
    return;
  }

  selectedIndex = index;

  /*
    Animación breve antes de cambiar el contenido.
  */
  conceptHeader.classList.add("content-changing");
  conceptBody.classList.add("content-changing");

  window.setTimeout(() => {
    detailNumber.textContent =
      `Concepto #${formatNumber(concept.id)}`;

    detailName.textContent = concept.nombre;
    detailCategory.textContent = concept.categoria;

    detailDefinition.textContent = concept.definicion;

    detailImage.src = concept.imagen;
    detailImage.alt =
      `Representación Pokémon de ${concept.nombre}`;

    detailAnalogy.textContent = concept.analogia;

    detailQuestions.innerHTML = "";

    concept.preguntas.forEach((item) => {
      detailQuestions.appendChild(
        createQuestionCard(item)
      );
    });

    currentCounter.textContent =
      formatNumber(index + 1, 2);

    updateActiveButton();

    /*
      Regresa el panel izquierdo al inicio cuando
      se selecciona otro concepto.
    */
    conceptBody.scrollTop = 0;

    conceptHeader.classList.remove("content-changing");
    conceptBody.classList.remove("content-changing");
  }, 130);
}


/* =========================
   CREAR BOTÓN DEL MENÚ
========================= */

function createConceptButton(concept, index) {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "concept-button";
  button.dataset.index = index;

  button.setAttribute(
    "aria-label",
    `Mostrar concepto: ${concept.nombre}`
  );

  const pokeball = document.createElement("img");
  pokeball.src = "assets/pokeball.webp";
  pokeball.alt = "";

  const number = document.createElement("span");
  number.className = "concept-button-number";
  number.textContent = formatNumber(concept.id, 2);

  const name = document.createElement("span");
  name.className = "concept-button-name";
  name.textContent = concept.nombre;

  button.appendChild(pokeball);
  button.appendChild(number);
  button.appendChild(name);

  button.addEventListener("click", () => {
    showConcept(index);
  });

  return button;
}


/* =========================
   RENDERIZAR MENÚ
========================= */

function renderConceptList() {
  conceptList.innerHTML = "";

  const fragment = document.createDocumentFragment();

  conceptos.forEach((concept, index) => {
    fragment.appendChild(
      createConceptButton(concept, index)
    );
  });

  conceptList.appendChild(fragment);

  totalCounter.textContent =
    formatNumber(conceptos.length, 2);
}


/* =========================
   MARCAR BOTÓN ACTIVO
========================= */

function updateActiveButton() {
  const buttons =
    conceptList.querySelectorAll(".concept-button");

  buttons.forEach((button, index) => {
    const isActive = index === selectedIndex;

    button.classList.toggle("active", isActive);

    button.setAttribute(
      "aria-current",
      isActive ? "true" : "false"
    );
  });

  const activeButton = buttons[selectedIndex];

  activeButton?.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}


/* =========================
   NAVEGACIÓN CON TECLADO
========================= */

document.addEventListener("keydown", (event) => {
  const target = event.target;

  /*
    Evita intervenir si el usuario está usando
    un campo de texto.
  */
  if (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement
  ) {
    return;
  }

  if (event.key === "ArrowDown") {
    event.preventDefault();

    const nextIndex = Math.min(
      selectedIndex + 1,
      conceptos.length - 1
    );

    showConcept(nextIndex);
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();

    const previousIndex = Math.max(
      selectedIndex - 1,
      0
    );

    showConcept(previousIndex);
  }
});


/* =========================
   MANEJO DE ERRORES DE IMAGEN
========================= */

detailImage.addEventListener("error", () => {
  detailImage.removeAttribute("src");

  detailImage.alt =
    "No se encontró la imagen. Revisa el nombre del archivo en la carpeta assets.";
});


/* =========================
   INICIAR APLICACIÓN
========================= */

function initializeApp() {
  if (
    typeof conceptos === "undefined" ||
    !Array.isArray(conceptos) ||
    conceptos.length === 0
  ) {
    console.error(
      "No se encontraron conceptos en conceptos.js"
    );

    return;
  }

  renderConceptList();
  showConcept(0);
}

initializeApp();