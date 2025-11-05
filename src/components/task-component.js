import { AbstractComponent } from "../framework/view/abstract-component.js";

export default class TaskComponent extends AbstractComponent {
  #task;

  constructor({ task }) {
    super();
    this.#task = task;
  }

  get template() {
  return `
    <div class="taskboard__task">
      <p class="task">${this.#task.title}</p>
    </div>
  `;
    }

}
