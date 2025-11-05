
import { AbstractComponent } from "../framework/view/abstract-component.js";
import { ColumnTitles } from "../const.js";

export default class EmptyListComponent extends AbstractComponent {
  #status;

  constructor({ status }) {
    super();
    this.#status = status;
  }

  get template() {
    return `
      <div class="taskboard__task" style="opacity: 0.7; text-align: center;">
        <p>Нет задач в разделе "${ColumnTitles[this.#status] || this.#status}"</p>
      </div>
    `;
  }
}
