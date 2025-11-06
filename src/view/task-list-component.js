import AbstractComponent from '../framework/view/abstract-component.js';

const createTaskListComponentTemplate = (status = '') => `
  <section class="task-list" data-status="${status}">
    <div class="task-list__inner"></div>
  </section>
`;

export default class TaskListComponent extends AbstractComponent {
  constructor(status) {
    super();
    this._status = status;
  }

  getTemplate() {
    return createTaskListComponentTemplate(this._status);
  }

  get element() {
    const el = super.element;
    return el;
  }
}
