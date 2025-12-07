import { taskApi } from "../../../entities/task/api/taskApi.js";
import { renderTasks } from "../../../widgets/task-list/model/loadTasks.js";

export async function addTask(title, description, status) {
  if (!title.trim() || !description.trim()) return;

  await taskApi.add({
    title,
    description,
    status,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  });

  renderTasks();
}
