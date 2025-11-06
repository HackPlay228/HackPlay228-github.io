import AbstractComponent from '../framework/view/abstract-component.js';

const createClearButtonTemplate = () => `
  <div class="clear-trash-container">
    <button class="clear-trash-btn">Очистить</button>
  </div>
`;

export default class ClearButtonComponent extends AbstractComponent {
  constructor({ onClear } = {}) {
    super();
    this._onClear = onClear;
  }

  getTemplate() {
    return createClearButtonTemplate();
  }

  _bindHandlers(el) {
    const btn = el.querySelector('.clear-trash-btn');
    if (btn) {
      btn.addEventListener('click', (evt) => {
        evt.preventDefault();
        if (typeof this._onClear === 'function') this._onClear();
      });
    }
  }

  get element() {
    const el = super.element;
    this._bindHandlers(el);
    return el;
  }
}
