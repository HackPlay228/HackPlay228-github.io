import AbstractComponent from '../framework/view/abstract-component.js';

const createHeaderTemplate = () => `
  <header class="board-app__header">
    <h1>Моя доска задач</h1>
  </header>
`;

export default class HeaderComponent extends AbstractComponent {
  getTemplate() {
    return createHeaderTemplate();
  }
}
