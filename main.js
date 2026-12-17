import { fetchTasks } from "./api.js";
import { Task, TaskManager } from "./taskManager.js";

const loadTasksBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

const taskManager = new TaskManager();

function renderTasks() {
  taskList.innerHTML = "";

  taskManager.tasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");
    if (task.completed) {
      taskDiv.classList.add("completed");
    }

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("task-actions");

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      taskManager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
      taskManager.removeTask(task.id);
      renderTasks();
    });

    actionsDiv.appendChild(toggleBtn);
    actionsDiv.appendChild(deleteBtn);
    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(actionsDiv);
    taskList.appendChild(taskDiv);
  });
}

async function handleLoadTasks() {
  statusMessage.textContent = "Loading tasks...";
  loadTasksBtn.disabled = true;

  try {
    const rawData = await fetchTasks();
    const jsonString = JSON.stringify(rawData);
    const parsedData = JSON.parse(jsonString);

    const taskInstances = parsedData.map(
      (item) => new Task(item.id, item.title, item.completed)
    );

    taskManager.setTasks(taskInstances);
    renderTasks();
    statusMessage.textContent = "";
  } catch (error) {
    statusMessage.textContent = "Failed to load tasks. Please try again.";
  } finally {
    loadTasksBtn.disabled = false;
  }
}

loadTasksBtn.addEventListener("click", handleLoadTasks);