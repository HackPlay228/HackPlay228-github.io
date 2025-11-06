import AbstractComponent from '../framework/view/abstract-component.js';

const createEmptyTemplate = (status) => `
  <div class="empty-list">
    <p class="empty-list__text">
      ${status === 'backlog' ? 'Здесь пока пусто — добавьте задачу.' :
       status === 'inprogress' || status === 'processing' ? 'Нет текущих задач.' :
       status === 'done' ? 'Задачи не найдены.' :
       status === 'trash' ? 'Корзина пуста.' :
       'Пусто.'}
    </p>
  </div>
`;

export default class EmptyListComponent extends AbstractComponent {
  constructor({ status = '' } = {}) {
    super();
    this._status = status;
  }

  getTemplate() {
    return createEmptyTemplate(this._status);
  }
}
