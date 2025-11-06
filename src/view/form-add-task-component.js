import AbstractComponent from '../framework/view/abstract-component.js';

const createFormAddTaskTemplate = () => `
  <form class="add-task__form">
    <input class="add-task__input" placeholder="Новая задача" />
    <button class="add-task__button">Добавить</button>
  </form>
`;

export default class FormAddTaskComponent extends AbstractComponent {
  getTemplate() {
    return createFormAddTaskTemplate();
  }

  _setHandlers() {
    // если нужны локальные обработчики — добавь их здесь
  }

  get element() {
    const el = super.element;
    this._setHandlers();
    return el;
  }
}
