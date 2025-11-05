
import { AbstractComponent } from "../framework/view/abstract-component.js";

export default class ClearButtonComponent extends AbstractComponent {
  #onClear;

  constructor({ onClear }) {
    super();
    this.#onClear = onClear;
  }

  get template() {
    return `
      <div class="clear-trash-container">
        <button class="clear-trash-btn" type="button">Очистить выполненные</button>
      </div>
    `;
  }

  get element() {
    const element = super.element;
    const button = element.querySelector(".clear-trash-btn");

    button.addEventListener("click", () => {
      if (typeof this.#onClear === "function") {
        this.#onClear();
      }
    });

    return element;
  }
}
