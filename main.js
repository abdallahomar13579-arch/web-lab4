import { fetchTasks } from "./api.js";
import { Task, TaskManager } from "./taskManager.js";

const loadTasksBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

const taskManager = new TaskManager();

