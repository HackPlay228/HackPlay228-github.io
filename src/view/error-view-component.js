import AbstractComponent from '../framework/view/abstract-component.js';

const createErrorTemplate = (message, withRetry) => `
  <section class="error-view">
    <p class="error-view__message">${message}</p>
    ${withRetry ? '<button class="error-view__retry">Повторить</button>' : ''}
  </section>
`;

export default class ErrorViewComponent extends AbstractComponent {
  constructor(message = 'Произошла ошибка', { onRetry = null } = {}) {
    super();
    this._message = message;
    this._onRetry = onRetry;
  }

  getTemplate() {
    return createErrorTemplate(this._message, !!this._onRetry);
  }

  setRetryHandler(handler) {
    this._onRetry = handler;
    const btn = this.element.querySelector('.error-view__retry');
    if (btn) {
      btn.addEventListener('click', (evt) => {
        evt.preventDefault();
        if (typeof this._onRetry === 'function') this._onRetry();
      });
    }
  }
}
