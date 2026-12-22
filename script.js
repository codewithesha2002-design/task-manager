const STORAGE_KEY = "tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const filters = document.getElementById("filters");
const count = document.getElementById("count");
const empty = document.getElementById("empty");

let tasks = loadTasks();
let filter = "all";
let editingId = null;

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.warn("Tasks could not be saved in this browser.");
  }
}

function update() {
  saveTasks();
  render();
}

// textContent and .value keep user input from being run as HTML.
function createElement(tag, props) {
  return Object.assign(document.createElement(tag), props);
}

function createTaskItem(task) {
  const item = createElement("li", { className: task.completed ? "completed" : "" });
  item.dataset.id = task.id;

  const checkbox = createElement("input", { type: "checkbox", checked: task.completed });
  checkbox.setAttribute("aria-label", `Mark "${task.title}" as complete`);

  const isEditing = task.id === editingId;
  const title = isEditing
    ? createElement("input", { className: "edit-input", value: task.title, maxLength: 200 })
    : createElement("span", { textContent: task.title });
  if (isEditing) title.setAttribute("aria-label", "Edit task");

  const editButton = createElement("button", {
    className: isEditing ? "save" : "edit",
    textContent: isEditing ? "Save" : "Edit",
  });
  const deleteButton = createElement("button", { className: "delete", textContent: "Delete" });

  item.append(checkbox, title, editButton, deleteButton);
  return item;
}

function render() {
  const visible = tasks.filter((task) =>
    filter === "all" ? true : task.completed === (filter === "completed")
  );
  list.replaceChildren(...visible.map(createTaskItem));

  const remaining = tasks.filter((task) => !task.completed).length;
  count.textContent = `${remaining} of ${tasks.length} left to do`;

  empty.hidden = visible.length > 0;
  empty.textContent = tasks.length ? `No ${filter} tasks.` : "No tasks yet. Add your first one above.";

  list.querySelector(".edit-input")?.focus();
}

function saveEdit(value) {
  const title = value.trim();
  if (title) {
    tasks = tasks.map((task) => (task.id === editingId ? { ...task, title } : task));
  }
  editingId = null;
  update();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.push({ id: Date.now().toString(), title, completed: false });
  form.reset();
  update();
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  const { id } = item.dataset;

  if (event.target.matches('input[type="checkbox"]')) {
    tasks = tasks.map((task) => (task.id === id ? { ...task, completed: event.target.checked } : task));
    update();
  } else if (event.target.matches(".edit")) {
    editingId = id;
    render();
  } else if (event.target.matches(".save")) {
    saveEdit(item.querySelector(".edit-input").value);
  } else if (event.target.matches(".delete")) {
    tasks = tasks.filter((task) => task.id !== id);
    update();
  }
});

list.addEventListener("keydown", (event) => {
  if (!event.target.matches(".edit-input")) return;
  if (event.key === "Enter") saveEdit(event.target.value);
  if (event.key === "Escape") {
    editingId = null;
    render();
  }
});

filters.addEventListener("click", (event) => {
  const selected = event.target.dataset.filter;
  if (!selected) return;
  filter = selected;
  for (const button of filters.children) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  render();
});

render();