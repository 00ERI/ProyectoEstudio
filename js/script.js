// --- VARIABLES PRINCIPALES ---
// Obtenemos las referencias a los elementos del HTML
const taskInput = document.getElementById("taskInput");   // Caja de texto donde el usuario escribe la tarea
const addTaskBtn = document.getElementById("addTaskBtn"); // Botón "Agregar"
const taskList = document.getElementById("taskList");     // Lista donde se mostrarán las tareas
const taskCounter = document.getElementById("taskCounter"); // Texto que muestra cuántas tareas pendientes hay

// --- FUNCIÓN PARA ACTUALIZAR EL CONTADOR ---
function updateCounter() {
  // Seleccionamos todos los checkboxes que NO están marcados dentro de la lista
  const pending = taskList.querySelectorAll("input[type='checkbox']:not(:checked)").length;

  // Mostramos cuántas tareas pendientes hay en el contador
  taskCounter.textContent = `Tareas pendientes: ${pending}`;
}

// --- FUNCIÓN PARA AGREGAR UNA TAREA ---
function addTask() {
  // Tomamos el texto del input y eliminamos espacios al inicio y final
  const text = taskInput.value.trim();

  // Si está vacío, no hacemos nada
  if (text === "") return;

  // Creamos un <li> para la tarea
  const li = document.createElement("li");
  // Le damos clases de Bootstrap para que se vea bonito (estilo de lista con espacio y alineado)
  li.className = "list-group-item d-flex justify-content-between align-items-center";

  // --- IZQUIERDA: checkbox + texto ---
  const leftDiv = document.createElement("div");
  leftDiv.className = "form-check"; // Clase de Bootstrap para agrupar checkbox y texto

  // Creamos el checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox"; // Tipo casilla
  checkbox.className = "form-check-input me-2"; // Clases Bootstrap: casilla + margen derecho
  // Cada vez que cambie (se marque o desmarque), actualizamos el contador
  checkbox.addEventListener("change", updateCounter);

  // Creamos el texto de la tarea
  const span = document.createElement("span");
  span.textContent = text; // Ponemos el texto que escribió el usuario

  // Añadimos checkbox y texto dentro del div izquierdo
  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // --- DERECHA: botón eliminar ---
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm"; // Botón rojo pequeño con Bootstrap
  deleteBtn.textContent = "X"; // Texto del botón
  // Cuando se hace clic, elimina toda la tarea (el <li>)
  deleteBtn.addEventListener("click", () => {
    li.remove();       // Elimina el elemento <li>
    updateCounter();   // Actualiza el contador
  });

  // Añadimos la parte izquierda (checkbox + texto) y el botón a la tarea <li>
  li.appendChild(leftDiv);
  li.appendChild(deleteBtn);

  // Finalmente, añadimos la tarea a la lista en el HTML
  taskList.appendChild(li);

  // Limpiamos el input para escribir otra tarea
  taskInput.value = "";

  // Actualizamos el contador después de agregar la tarea
  updateCounter();
}

// --- EVENTOS ---
// Cuando se hace clic en el botón "Agregar", llamamos a la función addTask()
addTaskBtn.addEventListener("click", addTask);

// También permitimos que al presionar la tecla Enter dentro del input se agregue la tarea
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// --- INICIALIZACIÓN ---
// Cuando cargue la página, mostramos el contador (0 tareas pendientes)
updateCounter();