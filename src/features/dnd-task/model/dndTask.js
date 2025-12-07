import { taskApi } from "../../../entities/task/api/taskApi.js";
import { renderTasks } from "../../../widgets/task-list/model/loadTasks.js";

export async function handleTaskDrop(taskId, newStatus) {
  await taskApi.update(taskId, { status: newStatus });
  renderTasks();
}
