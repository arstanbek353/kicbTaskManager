import { http } from "../../../shared/api/httpClient.js";

export const taskApi = {
  getAll() {
    return http.get("/tasks");
  },
  getBacklog() {
    return http.get("/tasks?status=backlog");
  },
  getActive() {
    return http.get("/tasks?status=active");
  },
  getComplated() {
    return http.get("/tasks?status=complated");
  },
  add(task) {
    return http.post("/tasks", task);
  },
  update(id, data) {
    return http.patch(`/tasks/${id}`, data);
  },
  delete(id) {
    return http.delete(`/tasks/${id}`);
  }
};