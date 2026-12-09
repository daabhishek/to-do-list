const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const categorySelect = document.getElementById("category-select");
const todoList = document.getElementById("todo-list");
const taskCounter = document.getElementById("task-counter");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterPills = document.querySelectorAll(".pill");
const dateDisplay = document.getElementById("date-display");

// Show today's date in Apple-style format
dateDisplay.textContent = new Date().toLocaleDateString("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
});

// Load saved tasks from browser localStorage
let tasks = JSON.parse(localStorage.getItem("apple_glass_todos")) || [
  { id: 1, text: "Review Python data structures", category: "Study", completed: false },
  { id: 2, text: "Finish daily project tasks", category: "Work", completed: true },
];

let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("apple_glass_todos", JSON.stringify(tasks));
}

function renderTasks() {
  todoList.innerHTML = "";

  const filtered = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = `todo-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
      <div class="todo-left">
        <div class="check-circle" onclick="toggleTask(${task.id})"></div>
        <span class="todo-text">${escapeHTML(task.text)}</span>
      </div>
      <span class="tag tag-${task.category}">${task.category}</span>
      <button class="delete-btn" onclick="deleteTask(${task.id})" title="Delete">×</button>
    `;
    todoList.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.completed).length;
  taskCounter.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} remaining`;
}

function addTask(e) {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  tasks.unshift({
    id: Date.now(),
    text,
    category: categorySelect.value,
    completed: false,
  });

  todoInput.value = "";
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

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  saveTasks();
  renderTasks();
});

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentFilter = pill.dataset.filter;
    renderTasks();
  });
});

function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

todoForm.addEventListener("submit", addTask);
renderTasks();