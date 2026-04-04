export const TaskStatus = {
  BACKLOG: 'backlog',
  IN_PROGRESS: 'inprogress',
  DONE: 'done',
  TRASH: 'trash'
};

export const ColumnTitles = {
  [TaskStatus.BACKLOG]: 'Бэклог',
  [TaskStatus.IN_PROGRESS]: 'В процессе',
  [TaskStatus.DONE]: 'Готово',
  [TaskStatus.TRASH]: 'Корзина'
};

export const UserAction = {
  UPDATE_TASK: 'UPDATE_TASK',
  ADD_TASK: 'ADD_TASK',
  DELETE_TASK: 'DELETE_TASK',
};

export const UpdateType = {
  INIT: 'INIT',
  PATCH: 'PATCH',
  MINOR: 'MINOR',
  MAJOR: 'MAJOR',
};

export const StatusAliases = {
  processing: TaskStatus.IN_PROGRESS,
  basket: TaskStatus.TRASH,
  inprogress: TaskStatus.IN_PROGRESS,
  trash: TaskStatus.TRASH,
};

export const STATUS_KEYS = Object.values(TaskStatus);
