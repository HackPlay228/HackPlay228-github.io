
import HeaderComponent from './view/header-component.js';
import FormAddTaskComponent from './view/form-add-task-component.js';
import BoardComponent from './view/board-component.js';
import TaskListComponent from './view/task-list-component.js';
import TaskComponent from './view/task-component.js';
import {render, RenderPosition} from './framework/render.js';

const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.add-task');
const boardContainer = document.querySelector('.taskboard');

// Отрисовываем заголовок
render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);

// Отрисовываем форму добавления задачи
render(new FormAddTaskComponent(), formContainer);

// Отрисовываем доску
const boardComponent = new BoardComponent();
render(boardComponent, boardContainer);

// Отрисовываем 4 списка задач
const listTitles = ['Бэклог', 'В процессе', 'Готово', 'Корзина'];
const boardElement = boardComponent.getElement();

listTitles.forEach((title) => {
  const taskListComponent = new TaskListComponent();
  const taskListElement = taskListComponent.getElement();
  
  // Устанавливаем заголовок для списка
  const titleElement = taskListElement.querySelector('.taskboard__group-title');
  titleElement.textContent = title;
  
  // Отрисовываем список на доске
  render(taskListComponent, boardElement);
  
  // Отрисовываем 4 задачи в каждом списке
  const tasksContainer = taskListElement.querySelector('.taskboard__tasks');
  for (let i = 1; i <= 4; i++) {
    const taskComponent = new TaskComponent();
    const taskElement = taskComponent.getElement();
    
    // Устанавливаем текст задачи (только номер, без дублирования названия колонки)
    const taskTextElement = taskElement.querySelector('.task');
    taskTextElement.textContent = `Задача ${i}`;
    
    // Отрисовываем задачу в списке
    render(taskComponent, tasksContainer);
  }
});