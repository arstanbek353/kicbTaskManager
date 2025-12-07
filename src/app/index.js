import { AddTaskForm } from "../features/add-task/ui/addTaskForm.js";
import { TaskList } from "../widgets/task-list/ui/TaskList.js";

const app = document.getElementById("app");
const sidebar = document.getElementById("sidebar");

sidebar.appendChild(AddTaskForm());
TaskList();
