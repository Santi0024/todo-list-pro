// Seleccionamos elementos
const formulario = document.querySelector("#formulario");
const input = document.querySelector("#nueva-tarea");
const lista = document.querySelector("#lista-tareas");
const contador = document.querySelector("#contador");

// Función para crear un elemento de tarea
function crearElementoTarea(texto, completada = false) {
  const item = document.createElement("li");
  if (completada) {
    item.classList.add("completada");
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = completada;

  const span = document.createElement("span");
  span.textContent = texto;

  const boton = document.createElement("button");
  boton.innerHTML = "🗑️";

  // Evento: marcar/desmarcar
  checkbox.addEventListener("change", function() {
    if (checkbox.checked) {
      item.classList.add("completada");
    } else {
      item.classList.remove("completada");
    }
    guardarTareas();
    actualizarContador();
  });

  // Evento: eliminar
  boton.addEventListener("click", function() {
    item.remove();
    guardarTareas();
    actualizarContador();
  });

  item.appendChild(checkbox);
  item.appendChild(span);
  item.appendChild(boton);
  return item;
}

// Función para actualizar el contador
function actualizarContador() {
  const pendientes = document.querySelectorAll("#lista-tareas li:not(.completada)").length;
  contador.textContent = `Tareas pendientes: ${pendientes}`;
}

// Función para guardar tareas en localStorage
function guardarTareas() {
  const tareas = [];
  document.querySelectorAll("#lista-tareas li").forEach(item => {
    const span = item.querySelector("span");
    const checkbox = item.querySelector("input[type='checkbox']");
    tareas.push({
      texto: span.textContent,
      completada: checkbox.checked
    });
  });
  localStorage.setItem("tareas", JSON.stringify(tareas));
}

// Función para cargar tareas desde localStorage
function cargarTareas() {
  try {
    const tareasGuardadas = JSON.parse(localStorage.getItem("tareas")) || [];
    tareasGuardadas.forEach(tarea => {
      const item = crearElementoTarea(tarea.texto, tarea.completada);
      lista.appendChild(item);
    });
    actualizarContador();
  } catch (error) {
    console.error("Error al cargar tareas:", error);
    localStorage.removeItem("tareas"); // limpia datos corruptos
  }
}

// Evento: añadir nueva tarea
formulario.addEventListener("submit", function(e) {
  e.preventDefault();
  const texto = input.value.trim();

  if (texto === "") {
    alert("Por favor, escribe una tarea válida.");
    input.focus();
    return;
  }

  const item = crearElementoTarea(texto);
  lista.appendChild(item);

  input.value = "";
  input.focus();
  guardarTareas();
  actualizarContador();
});

// Cargar tareas al iniciar
cargarTareas();