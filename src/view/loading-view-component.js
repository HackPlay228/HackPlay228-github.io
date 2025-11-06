import AbstractComponent from '../framework/view/abstract-component.js';

const createLoadingTemplate = () => `
  <section class="loading">
    <p class="loading__text">Загрузка данных...</p>
  </section>
`;

export default class LoadingViewComponent extends AbstractComponent {
  getTemplate() {
    return createLoadingTemplate();
  }
}
