// src/model/task-model.js
export default class TaskModel {
  #tasks = [];

  constructor(tasks = []) {
    this.#tasks = Array.isArray(tasks) ? tasks.slice() : [];
  }

  get tasks() {
    return this.#tasks.slice();
  }

  getTasksByStatus(status) {
    return this.#tasks.filter(t => t.status === status);
  }

  clearDone() {
    this.#tasks = this.#tasks.filter(t => t.status !== "done");
  }
}
