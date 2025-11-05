import { TaskStatus, ColumnTitles, STATUS_KEYS } from "../const.js";
import TaskComponent from "../components/task-component.js";
import ClearButtonComponent from "../components/clear-button.js";
import EmptyListComponent from "../components/empty-list-component.js";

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

  this.#model.addObserver(() => this.#reRender());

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

      group.appendChild(title);
      group.appendChild(tasksContainer);
      board.appendChild(group);
    });

    this.#container.innerHTML = "";
    this.#container.appendChild(board);
    this.#board = board;
  }


  #renderAllLists() {
    STATUS_KEYS.forEach((status) => this.#renderTasksList(status));
  }


  #renderTasksList(status) {
    const container = this.#board.querySelector(
      `.taskboard__group[data-status="${status}"] .taskboard__tasks`
    );
    container.innerHTML = "";

    const tasks = this.#model.getTasksByStatus(status);

    if (tasks.length === 0) {
      this.#renderEmpty(status, container);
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
    container.appendChild(taskComponent.element);
  }


  #renderClearButton(container) {

  const column = container.closest('.taskboard__group');


  const oldButton = column.querySelector('.clear-trash-container');
  if (oldButton) oldButton.remove();


  const clearButton = new ClearButtonComponent({
    onClear: () => {
      this.#model.clearDone();
      this.#renderTasksList('done');
    },
  });


  container.after(clearButton.element);
}



  #renderEmpty(status, container) {
    const emptyComponent = new EmptyListComponent({ status });
    container.appendChild(emptyComponent.element);
  }

  #reRender() {
  this.#renderAllLists();
}

#renderClearTrashButton(container) {
  const column = container.closest('.taskboard__group');

  const oldButton = column.querySelector('.clear-trash-container');
  if (oldButton) oldButton.remove();

  const clearButton = new ClearButtonComponent({
    onClear: () => {
      this.#model.clearTrash();
      this.#renderTasksList('trash');
    },
  });

  const button = clearButton.element.querySelector('.clear-trash-btn');
  button.textContent = 'Очистить корзину';
  button.disabled = this.#model.getTasksByStatus('trash').length === 0;

  container.after(clearButton.element);
}



}
