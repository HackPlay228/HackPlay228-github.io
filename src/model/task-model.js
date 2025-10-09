export default class TaskModel {
  #tasks = [];

  constructor(tasks = []) {
    this.#tasks = tasks;
  }


  getTasks() {
    return this.#tasks;
  }


  getTasksByStatus(status) {
    return this.#tasks.filter(task => task.status === status);
  }


  getTaskById(id) {
    return this.#tasks.find(task => task.id === id);
  }
}