import BoardComponent from '../view/board-component.js';
import TaskListComponent from '../view/task-list-component.js';
import TaskComponent from '../view/task-component.js';
import ClearTrashButtonComponent from '../view/clear-trash-button-component.js';
import { render } from '../framework/render.js';
import { ColumnTitles, TaskStatus } from '../const.js';

export default class TasksBoardPresenter {
  #boardContainer = null;
  #taskModel = null;
  #boardComponent = null;

  constructor({ boardContainer, taskModel }) {
    this.#boardContainer = boardContainer;
    this.#taskModel = taskModel;
  }

  init() {
    this.#boardComponent = new BoardComponent();
    render(this.#boardComponent, this.#boardContainer);

    this.#renderBoard();
  }

  #renderBoard() {
    const boardElement = this.#boardComponent.getElement();
    
    Object.entries(ColumnTitles).forEach(([status, title]) => {
      const tasks = this.#taskModel.getTasksByStatus(status);
      this.#renderTaskList(status, title, tasks, boardElement);
    });
  }

  #renderTaskList(status, title, tasks, container) {
    const taskListComponent = new TaskListComponent();
    const taskListElement = taskListComponent.getElement();
    
    const titleElement = taskListElement.querySelector('.taskboard__group-title');
    titleElement.textContent = title;
    
    render(taskListComponent, container);
    
    const tasksContainer = taskListElement.querySelector('.taskboard__tasks');
    this.#renderTasks(tasks, tasksContainer);

    if (status === TaskStatus.TRASH) {
      this.#renderClearTrashButton(taskListElement);
    }
  }


  #renderTasks(tasks, container) {
    tasks.forEach((task) => {
      const taskComponent = new TaskComponent(task);
      render(taskComponent, container);
    });
  }


  #renderClearTrashButton(container) {
    const clearButtonComponent = new ClearTrashButtonComponent();
    render(clearButtonComponent, container);
  }
}