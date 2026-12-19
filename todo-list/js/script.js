// ===== 1. Sélection des éléments du DOM =====
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoListEl = document.getElementById("todo-list");
const filterButtons = document.querySelectorAll(".filter-btn");
const tasksCountEl = document.getElementById("tasks-count");
const emptyMessageEl = document.getElementById("empty-message");
const clearCompletedBtn = document.getElementById("clear-completed-btn");


const STORAGE_KEY = "donya_todo_tasks";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";


function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}


function renderTasks() {
  todoListEl.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `todo-item${task.completed ? " completed" : ""}`;

    const leftDiv = document.createElement("div");
    leftDiv.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = task.text;
    span.addEventListener("click", () => toggleTask(task.id));

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.setAttribute("aria-label", `Supprimer la tâche ${task.text}`);
    deleteBtn.addEventListener("click", () => deleteTask(task.id));

    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    todoListEl.appendChild(li);
  });


  emptyMessageEl.style.display = filteredTasks.length === 0 ? "block" : "none";


  const remaining = tasks.filter((task) => !task.completed).length;
  tasksCountEl.textContent = `${remaining} restante${remaining > 1 ? "s" : ""}`;
}

// ===== 5. Actions CRUD =====
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  tasks.unshift({
    id: Date.now(),
    text: trimmed,
    completed: false,
  });

  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
}


todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTask(todoInput.value);
  todoInput.value = "";
  todoInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

clearCompletedBtn.addEventListener("click", clearCompleted);

renderTasks();