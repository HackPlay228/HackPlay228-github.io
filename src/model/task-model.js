import Observable from '../framework/observable.js';
import { UserAction, UpdateType, TaskStatus, StatusAliases } from '../const.js';
import { generateID } from '../utils.js';

export default class TaskModel extends Observable {
  #tasksApiService = null;
  #tasks = [];

  constructor(arg) {
    super();
    if (arg && typeof arg === 'object' && !Array.isArray(arg)) {
      this.#tasksApiService = arg.tasksApiService || null;
      this.#tasks = [];
    } else if (Array.isArray(arg)) {
      this.#tasks = arg.slice();
      this.#tasksApiService = null;
    } else {
      this.#tasks = [];
      this.#tasksApiService = null;
    }
  }

  get tasks() {
    return this.#tasks;
  }

  async init() {
    if (this.#tasksApiService && typeof this.#tasksApiService.getTasks === 'function') {
      try {
        const tasks = await this.#tasksApiService.getTasks();
        this.#tasks = (tasks || []).map((t) => ({
          ...t,
          status: StatusAliases[t.status] || t.status || TaskStatus.BACKLOG,
        }));
      } catch (err) {
        this.#tasks = [];
      }
    }
    this._notify(UpdateType.INIT);
  }

  getTasksByStatus(status) {
    return this.#tasks.filter((task) => task.status === status);
  }

  async addTask(payload) {
    if (this.#tasksApiService && typeof this.#tasksApiService.addTask === 'function') {
      const title = (typeof payload === 'string') ? payload : payload.title;
      const newTask = { title, status: TaskStatus.BACKLOG };
      const created = await this.#tasksApiService.addTask(newTask);
      this.#tasks.push(created);
      this._notify(UserAction.ADD_TASK, created);
      return created;
    } else {
      const taskObj = (typeof payload === 'object' && payload !== null)
        ? { ...payload }
        : { id: generateID(), title: String(payload), status: TaskStatus.BACKLOG };
      if (!taskObj.id) taskObj.id = generateID();
      this.#tasks.push(taskObj);
      this._notify(UserAction.ADD_TASK, taskObj);
      return taskObj;
    }
  }

  async updateTask(task) {
    if (!task || !task.id) throw new Error('Task object with id required');
    if (this.#tasksApiService && typeof this.#tasksApiService.updateTask === 'function') {
      const updated = await this.#tasksApiService.updateTask(task);
      const idx = this.#tasks.findIndex((t) => String(t.id) === String(updated.id));
      if (idx !== -1) this.#tasks[idx] = updated;
      this._notify(UserAction.UPDATE_TASK, updated);
      return updated;
    } else {
      const idx = this.#tasks.findIndex((t) => String(t.id) === String(task.id));
      if (idx !== -1) {
        this.#tasks[idx] = { ...this.#tasks[idx], ...task };
        this._notify(UserAction.UPDATE_TASK, this.#tasks[idx]);
        return this.#tasks[idx];
      }
      return null;
    }
  }

  async updateTaskStatus(id, newStatus) {
    const task = this.#tasks.find((t) => String(t.id) === String(id));
    if (!task) return null;
    const updated = { ...task, status: newStatus };
    return this.updateTask(updated);
  }

  async deleteTask(id) {
    if (this.#tasksApiService && typeof this.#tasksApiService.deleteTask === 'function') {
      await this.#tasksApiService.deleteTask(id);
      this.#tasks = this.#tasks.filter((t) => String(t.id) !== String(id));
      this._notify(UserAction.DELETE_TASK, { id });
    } else {
      this.#tasks = this.#tasks.filter((t) => String(t.id) !== String(id));
      this._notify(UserAction.DELETE_TASK, { id });
    }
  }

  async clearTrash() {
    const trashTasks = this.#tasks.filter((t) => t.status === TaskStatus.TRASH || t.status === 'basket');
    if (this.#tasksApiService && typeof this.#tasksApiService.deleteTask === 'function') {
      for (const t of trashTasks) {
        try {
          await this.#tasksApiService.deleteTask(t.id);
        } catch (err) {}
      }
    }
    this.#tasks = this.#tasks.filter((t) => !(t.status === TaskStatus.TRASH || t.status === 'basket'));
    this._notify(UpdateType.MINOR);
  }

  async clearDone() {
    const doneTasks = this.#tasks.filter((t) => t.status === TaskStatus.DONE);
    if (this.#tasksApiService && typeof this.#tasksApiService.deleteTask === 'function') {
      for (const t of doneTasks) {
        try {
          await this.#tasksApiService.deleteTask(t.id);
        } catch (err) {}
      }
    }
    this.#tasks = this.#tasks.filter((t) => t.status !== TaskStatus.DONE);
    this._notify(UpdateType.MINOR);
  }
}
