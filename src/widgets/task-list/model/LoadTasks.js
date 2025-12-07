import { taskApi } from "../../../entities/task/api/taskApi.js";
import { TaskItem } from "../../../entities/task/ui/TaskItem.js";

export async function renderTasks() {
  const ulBacklogList = document.getElementById("BacklogList");

  const tasksBacklog = await taskApi.getBacklog();
  ulBacklogList.innerHTML = "";

  tasksBacklog.forEach(task => {
    ulBacklogList.appendChild(TaskItem(task));
  });


  const ulActiveList = document.getElementById("ActiveList");

  const tasksActive = await taskApi.getActive();
  ulActiveList.innerHTML = "";

  tasksActive.forEach(task => {
    ulActiveList.appendChild(TaskItem(task));
  });

  const ulComplatedList = document.getElementById("ComplatedList");

  const tasksComplated = await taskApi.getComplated();
  ulComplatedList.innerHTML = "";

  tasksComplated.forEach(task => {
    ulComplatedList.appendChild(TaskItem(task));
  });
}
