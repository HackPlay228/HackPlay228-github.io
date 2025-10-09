import HeaderComponent from './view/header-component.js';
import FormAddTaskComponent from './view/form-add-task-component.js';
import BoardComponent from './view/board-component.js';
import TaskListComponent from './view/task-list-component.js';
import TaskComponent from './view/task-component.js';
import {render, RenderPosition} from './framework/render.js';

const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.add-task');
const boardContainer = document.querySelector('.taskboard');


render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);


render(new FormAddTaskComponent(), formContainer);


const boardComponent = new BoardComponent();
render(boardComponent, boardContainer);


const listTitles = ['Бэклог', 'В процессе', 'Готово', 'Корзина'];
const boardElement = boardComponent.getElement();

listTitles.forEach((title) => {
  const taskListComponent = new TaskListComponent();
  const taskListElement = taskListComponent.getElement();
  

  const titleElement = taskListElement.querySelector('.taskboard__group-title');
  titleElement.textContent = title;
  

  render(taskListComponent, boardElement);
  

  const tasksContainer = taskListElement.querySelector('.taskboard__tasks');
  for (let i = 1; i <= 4; i++) {
    const taskComponent = new TaskComponent();
    const taskElement = taskComponent.getElement();
    

    const taskTextElement = taskElement.querySelector('.task');
    taskTextElement.textContent = `Задача ${i}`;
    

    render(taskComponent, tasksContainer);
  }
});