import {createElement} from '../framework/render.js';

function createTaskComponentTemplate(task) {
  const { title } = task;
  
  return (
    `<div class="taskboard__task">
      <div class="task">${title}</div>
    </div>`
  );
}

export default class TaskComponent {
  #task = null;
  #element = null;

  constructor(task) {
    this.#task = task;
  }

  getTemplate() {
    return createTaskComponentTemplate(this.#task);
  }

  getElement() {
    if (!this.#element) {
      this.#element = createElement(this.getTemplate());
    }
    return this.#element;
  }

  removeElement() {
    this.#element = null;
  }
}
