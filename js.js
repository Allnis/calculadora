// PEGANDO ELEMENTOS

// visor da calculadora
const display = document.getElementById("display");

// container de todos os botões
const keys = document.querySelector(".keys");

// FUNÇÕES PRINCIPAIS

// adiciona número ou operador no visor
function appendToDisplay(value) {
  display.value += value;
}

// limpa tudo
function clearDisplay() {
  display.value = "";
}

// apaga último caractere
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// faz o cálculo da expressão
function calculate() {
  const expression = display.value;

  // evita calcular vazio
  if (!expression.trim()) return;

  // permite apenas números e operadores
  const regex = /^[0-9+\-*/().\s]+$/;
  if (!regex.test(expression)) {
    display.value = "Erro";
    return;
  }

  try {
    // executa a conta
    const result = Function('"use strict"; return (' + expression + ")")();
    display.value = result;
  } catch (e) {
    display.value = "Erro";
  }
}

// EVENTO DE CLIQUE (BOTÕES)

keys.addEventListener("click", (event) => {
  const target = event.target;

  // pega os atributos do botão
  const value = target.dataset.value;
  const action = target.dataset.action;

  // garante que clicou em um botão
  if (!target.matches("button")) return;

  // decide o que fazer
  if (value) {
    appendToDisplay(value);
  } else if (action === "clear") {
    clearDisplay();
  } else if (action === "delete") {
    deleteLast();
  } else if (action === "equals") {
    calculate();
  }
});

// SUPORTE AO TECLADO

document.addEventListener("keydown", (event) => {
  const key = event.key;

  // números e operadores
  if ("0123456789+-*/().".includes(key)) {
    appendToDisplay(key);

  // enter = calcular
  } else if (key === "Enter") {
    event.preventDefault();
    calculate();

  // apagar último
  } else if (key === "Backspace") {
    deleteLast();

  // limpar tudo (tecla C)
  } else if (key.toLowerCase() === "c") {
    clearDisplay();
  }
});