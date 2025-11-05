
export default class TaskModel {
  #tasks = [];
  #observers = [];

  constructor(tasks = []) {
    this.#tasks = Array.isArray(tasks) ? tasks.slice() : [];
  }

  get tasks() {
    return this.#tasks.slice();
  }

  getTasksByStatus(status) {
    return this.#tasks.filter((t) => t.status === status);
  }

  addTask(task) {
    this.#tasks.push(task);
    this.#notify(); 
  }

  clearDone() {
    this.#tasks = this.#tasks.filter((t) => t.status !== 'done');
    this.#notify();
  }

  clearTrash() {
    this.#tasks = this.#tasks.filter((t) => t.status !== 'trash');
    this.#notify();
  }

  addObserver(fn) {
    this.#observers.push(fn);
  }

  #notify() {
    this.#observers.forEach((fn) => fn());
  }
}
