import HeaderComponent from './view/header-component.js';
import FormAddTaskComponent from './view/form-add-task-component.js';
import TasksBoardPresenter from './presenter/tasks-board-presenter.js';
import TasksModel from './model/task-model.js';
import TasksApiService from './services/tasks-api-service.js';
import LoadingViewComponent from './view/loading-view-component.js';
import ErrorViewComponent from './view/error-view-component.js';
import { render, remove, RenderPosition } from './framework/render.js';
import { generateID } from './utils.js';
import { TaskStatus } from './const.js';

const bodyContainer = document.querySelector('.board-app');
const formContainer = document.querySelector('.add-task');
const boardContainer = document.querySelector('#app');
const ENDPOINT_BASE = 'https://690c7aa3a6d92d83e84deaec.mockapi.io';

render(new HeaderComponent(), bodyContainer, RenderPosition.BEFOREBEGIN);
const formComponent = new FormAddTaskComponent();
render(formComponent, formContainer);

const formElement = formComponent.element;
const addButton = formElement.querySelector('.add-task__button');
const inputField = formElement.querySelector('.add-task__input');

const tasksApiService = new TasksApiService(ENDPOINT_BASE);

let taskModel;
let tasksBoardPresenter;
let loadingComponent;
let errorComponent;

async function startApp() {
  if (loadingComponent) remove(loadingComponent);
  if (errorComponent) remove(errorComponent);
  loadingComponent = new LoadingViewComponent();
  render(loadingComponent, boardContainer, RenderPosition.AFTERBEGIN);

  try {
    taskModel = new TasksModel({ tasksApiService });
    if (typeof taskModel.init === 'function') {
      await taskModel.init();
    }
    tasksBoardPresenter = new TasksBoardPresenter({
      boardContainer: boardContainer,
      taskModel: taskModel,
    });
    if (typeof tasksBoardPresenter.init === 'function') {
      tasksBoardPresenter.init();
    }
    remove(loadingComponent);
  } catch (err) {
    try {
      const tasks = await tasksApiService.getTasks();
      taskModel = new TasksModel(tasks);
      tasksBoardPresenter = new TasksBoardPresenter({
        boardContainer: boardContainer,
        taskModel: taskModel,
      });
      if (typeof tasksBoardPresenter.init === 'function') {
        tasksBoardPresenter.init();
      }
      remove(loadingComponent);
    } catch (innerErr) {
      remove(loadingComponent);
      errorComponent = new ErrorViewComponent('Ошибка загрузки данных. Повторить?', {
        onRetry: () => {
          if (errorComponent) remove(errorComponent);
          startApp();
        }
      });
      render(errorComponent, boardContainer, RenderPosition.AFTERBEGIN);
      errorComponent.setRetryHandler(() => {
        if (errorComponent) remove(errorComponent);
        startApp();
      });
      console.error(innerErr);
    }
  }
}

addButton.addEventListener('click', async (evt) => {
  evt.preventDefault();
  const text = inputField.value.trim();
  if (!text) {
    alert('Введите текст задачи!');
    return;
  }

  if (typeof taskModel.addTask === 'function') {
    try {
      const result = taskModel.addTask.length === 1
        ? taskModel.addTask(text)
        : taskModel.addTask({ id: generateID(), title: text, status: TaskStatus.BACKLOG });
      if (result && typeof result.then === 'function') {
        await result;
      }
      inputField.value = '';
      return;
    } catch (err) {}
  }

  try {
    const newTaskForServer = { title: text, status: TaskStatus.BACKLOG };
    const postResp = await tasksApiService.addTask(newTaskForServer);
    if (typeof taskModel.addTask === 'function') {
      const r = taskModel.addTask(postResp);
      if (r && typeof r.then === 'function') await r;
    }
    inputField.value = '';
  } catch (err) {
    alert('Не удалось добавить задачу. Смотри консоль.');
    console.error(err);
  }
});

startApp().catch((err) => {
  console.error('Ошибка запуска приложения:', err);
  const errNode = document.createElement('div');
  errNode.textContent = 'Ошибка запуска приложения. Проверь консоль.';
  boardContainer.appendChild(errNode);
});
