export const RenderPosition = {
  AFTERBEGIN: 'afterbegin',
  BEFOREEND: 'beforeend',
  BEFOREBEGIN: 'beforebegin',
  AFTEREND: 'afterend'
};

export const createElement = (template) => {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = template.trim();
  return wrapper.firstChild;
};

const getElementFromComponent = (component) => {
  if (!component) return null;
  if (component instanceof Element) return component;
  if (component.element) return component.element;
  if (typeof component.getElement === 'function') return component.getElement();
  if (typeof component.getTemplate === 'function') return createElement(component.getTemplate());
  return null;
};

export const render = (component, container, place = RenderPosition.BEFOREEND) => {
  const parent = (typeof container === 'string') ? document.querySelector(container) : container;
  const element = getElementFromComponent(component);
  if (!parent || !element) return;
  switch (place) {
    case RenderPosition.AFTERBEGIN:
      parent.insertAdjacentElement('afterbegin', element);
      break;
    case RenderPosition.BEFOREEND:
      parent.insertAdjacentElement('beforeend', element);
      break;
    case RenderPosition.BEFOREBEGIN:
      parent.insertAdjacentElement('beforebegin', element);
      break;
    case RenderPosition.AFTEREND:
      parent.insertAdjacentElement('afterend', element);
      break;
    default:
      parent.appendChild(element);
  }
};

export const replace = (newChild, oldChild) => {
  const newEl = getElementFromComponent(newChild);
  const oldEl = getElementFromComponent(oldChild);
  const parent = oldEl ? oldEl.parentElement : null;
  if (!parent || !newEl || !oldEl) return;
  parent.replaceChild(newEl, oldEl);
};

export const remove = (component) => {
  if (!component) return;
  const el = getElementFromComponent(component);
  if (el && el.parentElement) el.parentElement.removeChild(el);
  if (component && typeof component.removeElement === 'function') component.removeElement();
};
