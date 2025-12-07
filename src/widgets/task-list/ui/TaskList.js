import { renderTasks } from "../model/loadTasks.js";
import { initTaskDnD } from "../../../features/dnd-task/ui/dndProvider.js";
import { Sidebar } from "../../../entities/sidebar/ui/index.js";
import { Nav } from "../../../entities/nav/ui/index.js";

export function TaskList() {
  renderTasks();
  initTaskDnD();
  Sidebar();
  Nav();
}
