import { handleTaskDrop } from "../model/dndTask.js";

export function initTaskDnD() {
  const columns = document.querySelectorAll("[data-column]");
  
  columns.forEach(column => {
    column.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    column.addEventListener("drop", async (e) => {
      
      const taskId = e.dataTransfer.getData("task-id");
      const newStatus = column.dataset.column;

      await handleTaskDrop(taskId, newStatus);
    });
  });
}
