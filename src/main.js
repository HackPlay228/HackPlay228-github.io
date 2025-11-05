import HeaderComponent from './view/header-component.js';
import FormAddTaskComponent from './view/form-add-task-component.js';
import TasksBoardPresenter from './presenter/tasks-board-presenter.js';
import TaskModel from './model/task-model.js';
import { render, RenderPosition } from './framework/render.js';
import tasks from './mock/task.js';
import { generateID } from './utils.js';
import { TaskStatus } from './const.js';

const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.add-task');
const boardContainer = document.querySelector('#app');

const taskModel = new TaskModel(tasks);

render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);

const formComponent = new FormAddTaskComponent();
render(formComponent, formContainer);


const formElement = formComponent.element;
const addButton = formElement.querySelector('.add-task__button');
const inputField = formElement.querySelector('.add-task__input');

addButton.addEventListener('click', (evt) => {
  evt.preventDefault();

  const text = inputField.value.trim();
  if (!text) {
    alert('Введите текст задачи!');
    return;
  }

  const newTask = {
    id: generateID(),
    title: text,
    status: TaskStatus.BACKLOG,
  };

  taskModel.addTask(newTask);
  inputField.value = ''; 
});

const tasksBoardPresenter = new TasksBoardPresenter({
  boardContainer: boardContainer,
  taskModel: taskModel,
});

tasksBoardPresenter.init();
