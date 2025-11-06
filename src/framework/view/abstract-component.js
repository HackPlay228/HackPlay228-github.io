import { createElement } from '../render.js';

export default class AbstractComponent {
  #element = null;

  get element() {
    if (!this.#element) {
      this.#element = createElement(this.getTemplate());
    }
    return this.#element;
  }

  getTemplate() {
    throw new Error('Abstract method not implemented: getTemplate');
  }

  removeElement() {
    this.#element = null;
  }
}
