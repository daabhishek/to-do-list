/* ==================== 1. TO-DO LIST LOGIC ==================== */
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const categorySelect = document.getElementById("category-select");
const todoList = document.getElementById("todo-list");
const taskCounter = document.getElementById("task-counter");
const clearCompletedBtn = document.getElementById("clear-completed");
const filterPills = document.querySelectorAll(".pill");
const dateDisplay = document.getElementById("date-display");
const now = new Date();
const weekday = now.toLocaleDateString("en-US", { weekday: "short" });
const day = now.getDate();
const month = now.toLocaleDateString("en-US", { month: "short" });
const year = now.getFullYear();

dateDisplay.textContent = `${weekday}, ${day} ${month} ${year}`;

let tasks = JSON.parse(localStorage.getItem("apple_glass_todos")) || [
  { id: 1, text: "Review Python data structures", category: "Study", completed: false },
  { id: 2, text: "Practice NumPy array operations", category: "Learning New Skill", completed: false },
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

/* ==================== 2. STOPWATCH LOGIC ==================== */
const swDisplay = document.getElementById("sw-display");
const swStartBtn = document.getElementById("sw-start");
const swLapBtn = document.getElementById("sw-lap");
const swResetBtn = document.getElementById("sw-reset");
const swLaps = document.getElementById("sw-laps");

let swInterval = null;
let swElapsed = 0;
let swStartTime = 0;
let swRunning = false;
let lapCount = 0;

function formatStopwatch(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  const centiseconds = String(Math.floor((ms % 1000) / 10)).padStart(2, "0");
  return `${minutes}:${seconds}.${centiseconds}`;
}

swStartBtn.addEventListener("click", () => {
  if (!swRunning) {
    swRunning = true;
    swStartTime = Date.now() - swElapsed;
    swInterval = setInterval(() => {
      swElapsed = Date.now() - swStartTime;
      swDisplay.textContent = formatStopwatch(swElapsed);
    }, 30);
    swStartBtn.textContent = "Pause";
    swStartBtn.classList.replace("btn-primary", "btn-pause");
    swLapBtn.disabled = false;
  } else {
    swRunning = false;
    clearInterval(swInterval);
    swStartBtn.textContent = "Resume";
    swStartBtn.classList.replace("btn-pause", "btn-primary");
    swLapBtn.disabled = true;
  }
});

swLapBtn.addEventListener("click", () => {
  if (!swRunning) return;
  lapCount++;
  const li = document.createElement("li");
  li.innerHTML = `<span>Lap ${lapCount}</span><span>${formatStopwatch(swElapsed)}</span>`;
  swLaps.prepend(li);
});

swResetBtn.addEventListener("click", () => {
  swRunning = false;
  clearInterval(swInterval);
  swElapsed = 0;
  lapCount = 0;
  swDisplay.textContent = "00:00.00";
  swLaps.innerHTML = "";
  swStartBtn.textContent = "Start";
  swStartBtn.classList.remove("btn-pause");
  swStartBtn.classList.add("btn-primary");
  swLapBtn.disabled = true;
});

/* ==================== 3. COUNTDOWN TIMER LOGIC ==================== */
const timerDisplay = document.getElementById("timer-display");
const timerStatus = document.getElementById("timer-status");
const timerStartBtn = document.getElementById("timer-start");
const timerResetBtn = document.getElementById("timer-reset");
const presetPills = document.querySelectorAll(".preset-pill");
const customMinsInput = document.getElementById("custom-mins");
const setCustomBtn = document.getElementById("set-custom-btn");

let timerDefaultSeconds = 25 * 60;
let timerRemaining = timerDefaultSeconds;
let timerInterval = null;
let timerRunning = false;

function formatTimer(sec) {
  const mins = String(Math.floor(sec / 60)).padStart(2, "0");
  const secs = String(sec % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.7);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.7);
  } catch (e) {}
}

function setTimerMinutes(mins) {
  clearInterval(timerInterval);
  timerRunning = false;
  timerDefaultSeconds = mins * 60;
  timerRemaining = timerDefaultSeconds;
  timerDisplay.textContent = formatTimer(timerRemaining);
  timerStatus.textContent = "Focus Session";
  timerStartBtn.textContent = "Start";
  timerStartBtn.classList.remove("btn-pause");
  timerStartBtn.classList.add("btn-orange");
}

presetPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    presetPills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    setTimerMinutes(Number(pill.dataset.mins));
  });
});

setCustomBtn.addEventListener("click", () => {
  const val = Number(customMinsInput.value);
  if (val >= 1 && val <= 180) {
    presetPills.forEach((p) => p.classList.remove("active"));
    setTimerMinutes(val);
    customMinsInput.value = "";
  }
});

timerStartBtn.addEventListener("click", () => {
  if (!timerRunning) {
    if (timerRemaining <= 0) timerRemaining = timerDefaultSeconds;
    timerRunning = true;
    timerStatus.textContent = "Running...";
    timerStartBtn.textContent = "Pause";
    timerStartBtn.classList.replace("btn-orange", "btn-pause");

    timerInterval = setInterval(() => {
      timerRemaining--;
      timerDisplay.textContent = formatTimer(timerRemaining);

      if (timerRemaining <= 0) {
        clearInterval(timerInterval);
        timerRunning = false;
        timerStatus.textContent = "Time's Up!";
        timerStartBtn.textContent = "Start";
        timerStartBtn.classList.replace("btn-pause", "btn-orange");
        playBeep();
      }
    }, 1000);
  } else {
    timerRunning = false;
    clearInterval(timerInterval);
    timerStatus.textContent = "Paused";
    timerStartBtn.textContent = "Resume";
    timerStartBtn.classList.replace("btn-pause", "btn-orange");
  }
});

timerResetBtn.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerRunning = false;
  timerRemaining = timerDefaultSeconds;
  timerDisplay.textContent = formatTimer(timerRemaining);
  timerStatus.textContent = "Focus Session";
  timerStartBtn.textContent = "Start";
  timerStartBtn.classList.remove("btn-pause");
  timerStartBtn.classList.add("btn-orange");
});