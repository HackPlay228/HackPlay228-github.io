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


export const STATUS_KEYS = Object.values(TaskStatus);
