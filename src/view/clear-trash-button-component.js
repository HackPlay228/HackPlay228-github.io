import {createElement} from '../framework/render.js';

function createClearTrashButtonComponentTemplate() {
  return (
    `<div class="clear-trash-container">
      <button class="clear-trash-btn" disabled>
        ✕ Очистить корзину
      </button>
    </div>`
  );
}

export default class ClearTrashButtonComponent {
  getTemplate() {
    return createClearTrashButtonComponentTemplate();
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