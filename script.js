let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((t, i) => {
    list.innerHTML += `
      <div class="task ${t.done ? "completed" : ""} ${t.priority}">
        <div>
          <strong>${t.title}</strong><br/>
          <small>${t.desc}</small><br/>
          <em>${t.date}</em>
        </div>
        <div>
          <button onclick="toggleTask(${i})">✔</button>
          <button onclick="deleteTask(${i})">❌</button>
        </div>
      </div>`;
  });
  updateProgress();
}

function addTask() {
  const title = document.getElementById("taskTitle").value;
  const desc = document.getElementById("taskDesc").value;
  const date = document.getElementById("taskDate").value;
  const priority = document.getElementById("taskPriority").value;
  if (title) {
    tasks.push({ title, desc, date, priority, done: false });
    saveTasks();
    renderTasks();
  }
}

function toggleTask(i) {
  tasks[i].done = !tasks[i].done;
  saveTasks();
  renderTasks();
}

function deleteTask(i) {
  tasks.splice(i, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateProgress() {
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;
  document.getElementById("progress").innerText = `✅ ${done}/${total} completed`;
}

// Export tasks
function exportTasks() {
  const blob = new Blob([JSON.stringify(tasks)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "tasks.json";
  a.click();
}

// Import tasks
function importTasks(event) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = function (e) {
    tasks = JSON.parse(e.target.result);
    saveTasks();
    renderTasks();
  };
  reader.readAsText(file);
}

// Voice input
function startVoice() {
  if (!("webkitSpeechRecognition" in window)) {
    alert("Speech API not supported");
    return;
  }
  let recognition = new webkitSpeechRecognition();
  recognition.lang = "en-US";
  recognition.onresult = function (event) {
    document.getElementById("taskTitle").value =
      event.results[0][0].transcript;
  };
  recognition.start();
}

// Theme toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

renderTasks();
