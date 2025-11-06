import { TaskStatus, ColumnTitles, STATUS_KEYS } from "../const.js";
import TaskComponent from "../components/task-component.js";
import ClearButtonComponent from "../components/clear-button.js";
import EmptyListComponent from "../components/empty-list-component.js";

const getNode = (component) => {
  if (!component) return document.createElement('div');
  if (component instanceof Node) return component;
  if (typeof component.getElement === 'function') {
    try {
      const el = component.getElement();
      if (el instanceof Node) return el;
      if (el && el.element instanceof Node) return el.element;
    } catch (e) {}
  }
  if (component.element instanceof Node) return component.element;
  if (typeof component.getTemplate === 'function') {
    try {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = component.getTemplate().trim();
      if (wrapper.firstChild) return wrapper.firstChild;
    } catch (e) {}
  }
  if (typeof component.getTemplate === 'string') {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = component.getTemplate().trim();
    if (wrapper.firstChild) return wrapper.firstChild;
  }
  return document.createElement('div');
};

export default class TasksBoardPresenter {
  #container;
  #model;
  #board;

  constructor({ boardContainer, taskModel }) {
    this.#container = boardContainer;
    this.#model = taskModel;
  }

  init() {
    if (this.#board) return;
    if (this.#model && typeof this.#model.addObserver === 'function') {
      this.#model.addObserver(() => this.#reRender());
    } else {
      console.warn('Model does not implement addObserver; presenter will not receive model push updates.');
    }
    this.#renderBoard();
    this.#renderAllLists();
  }

  #renderBoard() {
    const board = document.createElement("div");
    board.className = "taskboard";

    STATUS_KEYS.forEach((key) => {
      const group = document.createElement("div");
      group.className = "taskboard__group";
      group.dataset.status = key;

      const title = document.createElement("div");
      title.className = "taskboard__group-title";
      title.textContent = ColumnTitles[key] || key;

      const tasksContainer = document.createElement("div");
      tasksContainer.className = "taskboard__tasks";

      tasksContainer.addEventListener("dragover", (evt) => {
        evt.preventDefault();
        tasksContainer.classList.add("drag-over");
      });

      tasksContainer.addEventListener("dragleave", () => {
        tasksContainer.classList.remove("drag-over");
      });

      tasksContainer.addEventListener("drop", async (evt) => {
        evt.preventDefault();
        tasksContainer.classList.remove("drag-over");
        try {
          const taskId = evt.dataTransfer.getData("text/plain");
          if (!taskId) return;
          const maybePromise = this.#model.updateTaskStatus
            ? this.#model.updateTaskStatus(taskId, key)
            : this.#model.updateTask
            ? this.#model.updateTask({ id: taskId, status: key })
            : null;
          if (maybePromise && typeof maybePromise.then === "function") {
            await maybePromise;
          }
          this.#renderAllLists();
        } catch (err) {
          console.error("Ошибка при изменении статуса задачи:", err);
        }
      });

      group.appendChild(title);
      group.appendChild(tasksContainer);
      board.appendChild(group);
    });

    this.#container.innerHTML = "";
    this.#container.appendChild(board);
    this.#board = board;
  }

  #renderAllLists() {
    if (!this.#board) return;
    STATUS_KEYS.forEach((status) => this.#renderTasksList(status));
  }

  #renderTasksList(status) {
    const container = this.#board.querySelector(
      `.taskboard__group[data-status="${status}"] .taskboard__tasks`
    );
    if (!container) return;
    container.innerHTML = "";

    const tasks = (typeof this.#model.getTasksByStatus === "function")
      ? this.#model.getTasksByStatus(status)
      : (this.#model.tasks || []).filter((t) => t.status === status);

    if (!tasks || tasks.length === 0) {
      this.#renderEmpty(status, container);
      if (status === TaskStatus.DONE) this.#renderClearButton(container);
      if (status === TaskStatus.TRASH) this.#renderClearTrashButton(container);
      return;
    }

    tasks.forEach((task) => this.#renderTask(task, container));

    if (status === TaskStatus.DONE) {
      this.#renderClearButton(container);
    }
    if (status === TaskStatus.TRASH) {
      this.#renderClearTrashButton(container);
    }
  }

  #renderTask(task, container) {
    const taskComponent = new TaskComponent({ task });
    const el = getNode(taskComponent);
    el.draggable = true;
    el.addEventListener("dragstart", (evt) => {
      evt.dataTransfer.setData("text/plain", String(task.id));
    });
    container.appendChild(el);
  }

  #renderClearButton(container) {
    const column = container.closest(".taskboard__group");

    const oldButton = column.querySelector(".clear-trash-container");
    if (oldButton) oldButton.remove();

    const clearButton = new ClearButtonComponent({
      onClear: async () => {
        try {
          const maybe = this.#model.clearDone ? this.#model.clearDone() : null;
          if (maybe && typeof maybe.then === "function") {
            await maybe;
          } else {
            if (typeof this.#model.deleteTask === "function") {
              const doneTasks = this.#model.getTasksByStatus
                ? this.#model.getTasksByStatus("done")
                : (this.#model.tasks || []).filter((t) => t.status === "done");
              for (const t of doneTasks) {
                if (typeof this.#model.deleteTask === "function") {
                  await this.#model.deleteTask(t.id);
                }
              }
            }
          }
          this.#renderTasksList("done");
        } catch (err) {
          console.error("Ошибка при очистке выполненных задач:", err);
        }
      },
    });

    const el = getNode(clearButton);
    container.after(el);
  }

  #renderEmpty(status, container) {
    const emptyComponent = new EmptyListComponent({ status });
    const el = getNode(emptyComponent);
    container.appendChild(el);
  }

  #reRender() {
    this.#renderAllLists();
  }

  #renderClearTrashButton(container) {
    const column = container.closest(".taskboard__group");

    const oldButton = column.querySelector(".clear-trash-container");
    if (oldButton) oldButton.remove();

    const clearButton = new ClearButtonComponent({
      onClear: async () => {
        try {
          const maybe = this.#model.clearTrash ? this.#model.clearTrash() : null;
          if (maybe && typeof maybe.then === "function") {
            await maybe;
          } else {
            const trashTasks = this.#model.getTasksByStatus
              ? this.#model.getTasksByStatus("trash")
              : (this.#model.tasks || []).filter((t) => t.status === "trash");
            for (const t of trashTasks) {
              if (typeof this.#model.deleteTask === "function") {
                await this.#model.deleteTask(t.id);
              }
            }
          }
          this.#renderTasksList("trash");
        } catch (err) {
          console.error("Ошибка при очистке корзины:", err);
        }
      },
    });

    const el = getNode(clearButton);
    const button = el.querySelector('.clear-trash-btn');
    if (button) {
      button.textContent = "Очистить корзину";
      button.disabled = (this.#model.getTasksByStatus
        ? this.#model.getTasksByStatus("trash").length === 0
        : ((this.#model.tasks || []).filter((t) => t.status === "trash").length === 0));
    }

    container.after(el);
  }
}
