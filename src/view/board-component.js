import AbstractComponent from '../framework/view/abstract-component.js';

const createTaskBoardTemplate = () => `
  <section class="taskboard-container">
    <div id="app"></div>
  </section>
`;

export default class BoardComponent extends AbstractComponent {
  getTemplate() {
    return createTaskBoardTemplate();
  }
}
