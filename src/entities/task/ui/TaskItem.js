import { deleteTask } from "../../../features/delete-task/model/deleteTask.js";

export function TaskItem(task) {
  const li = document.createElement("li");
  li.className = "task";

  li.draggable = true;
  li.dataset.id = task.id;

  li.innerHTML = `
    <p class="task__title">${task.title}</p>
    <div class="task__description">${task.description}</div>
    <div class="task__footer">
      <span class="task__date">${task.date}</span>
      <button class="task__delete">✖</button>
    </div>
  `;

  // delete
  li.querySelector(".task__delete").addEventListener("click", () => {
    deleteTask(task.id);
  });

  li.addEventListener("dragstart", (e) => {
    const id = li.dataset.id;
    e.dataTransfer.setData("task-id", id);
  });

  return li;
}
