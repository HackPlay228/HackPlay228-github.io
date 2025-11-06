import AbstractComponent from '../framework/view/abstract-component.js';

const createClearTrashTemplate = () => `
  <div class="clear-trash-container">
    <button class="clear-trash-btn">Очистить</button>
  </div>
`;

export default class ClearTrashButtonComponent extends AbstractComponent {
  constructor({ onClear } = {}) {
    super();
    this._onClear = onClear;
  }

  getTemplate() {
    return createClearTrashTemplate();
  }

  _setHandlers() {
    const btn = this.element.querySelector('.clear-trash-btn');
    if (btn) {
      btn.addEventListener('click', (evt) => {
        evt.preventDefault();
        if (typeof this._onClear === 'function') this._onClear();
      });
    }
  }

  get element() {
    const el = super.element;
    this._setHandlers();
    return el;
  }
}
