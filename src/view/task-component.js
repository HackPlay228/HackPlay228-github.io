import {createElement} from '../framework/render.js';

function createTaskComponentTemplate() {
  return (
    `<div class="taskboard__task">
      <div class="task">Текст задачи</div>
    </div>`
  );
}

export default class TaskComponent {
  getTemplate() {
    return createTaskComponentTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }

    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}