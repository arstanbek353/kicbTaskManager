import { taskApi } from "../../../entities/task/api/taskApi.js";
import { renderTasks } from "../../../widgets/task-list/model/loadTasks.js";

export async function deleteTask(id) {
  await taskApi.delete(id);
  renderTasks();
}
