import { addTask } from "../model/addTask.js";
import { closeSidebar } from "../../../entities/sidebar/ui/index.js";

export function AddTaskForm() {
  const div = document.createElement("div");
  div.className = "add-task";

  div.innerHTML = `
        <p class="add-task__title">Add Task</p>
        <form class="add-task__form">
          <input type="text" id="taskTitle" class="base-input add-task__input" placeholder="Task Title" />
          <textarea class="base-textarea add-task__textarea"  id="taskDescription" placeholder="Task Description"></textarea>
        </form>
        <button class="add-task__button" id="addBtn">+ Add Task</button>
  `;

  div.querySelector("#addBtn").addEventListener("click", () => {
    const taskTitleInput = div.querySelector("#taskTitle");
    const taskDescriptionInput = div.querySelector("#taskDescription");
    addTask(taskTitleInput.value, taskDescriptionInput.value, 'backlog');
    taskTitleInput.value = "";
    taskDescriptionInput.value = "";
    closeSidebar();
  });

  return div;
}
