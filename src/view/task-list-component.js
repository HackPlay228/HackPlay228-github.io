import {createElement} from '../framework/render.js';

function createTaskListComponentTemplate() {
  return (
    `<div class="taskboard__group">
      <h3 class="taskboard__group-title">Заголовок списка</h3>
      <div class="taskboard__tasks">
        <!-- Задачи будут добавляться сюда -->
      </div>
    </div>`
  );
}

export default class TaskListComponent {
  getTemplate() {
    return createTaskListComponentTemplate();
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
