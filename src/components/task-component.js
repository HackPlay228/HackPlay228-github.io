import AbstractComponent from '../framework/view/abstract-component.js';

const escapeHtml = (str) => {
  if (typeof str !== 'string') return '';
  return str.replaceAll('&', '&amp;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;')
            .replaceAll('"', '&quot;')
            .replaceAll("'", '&#39;');
};

const createTaskTemplate = (task) => `
  <article class="task" data-id="${escapeHtml(String(task.id))}" draggable="true">
    <div class="task__body">
      <h4 class="task__title">${escapeHtml(task.title)}</h4>
    </div>
  </article>
`;

export default class TaskComponent extends AbstractComponent {
  constructor({ task } = {}) {
    super();
    this._task = task || { id: '', title: '', status: '' };
    this._handlersBound = false;
  }

  getTemplate() {
    return createTaskTemplate(this._task);
  }

  _bindHandlers(el) {
    el.draggable = true;
    el.addEventListener('dragstart', (evt) => {
      try {
        evt.dataTransfer.setData('text/plain', String(this._task.id));
      } catch (e) {}
    });
  }

  get element() {
    const el = super.element;
    if (!this._handlersBound) {
      this._bindHandlers(el);
      this._handlersBound = true;
    }
    return el;
  }
}
