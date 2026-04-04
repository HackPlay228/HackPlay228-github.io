// src/services/tasks-api-service.js

// ApiService — именованный экспорт
export class ApiService {
  constructor(endPoint) {
    this._endPoint = endPoint.replace(/\/+$/, ''); // убираем завершающий слэш
  }

  async _load({ url, method = 'GET', body = null, headers = new Headers() }) {
    const response = await fetch(`${this._endPoint}/${url}`, { method, body, headers });
    if (!response.ok) {
      throw new Error(`${response.status}: ${response.statusText}`);
    }
    return response;
  }

  static parseResponse(response) {
    return response.json();
  }
}

const Method = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  DELETE: 'DELETE',
};

// TasksApiService — дефолтный экспорт
export default class TasksApiService extends ApiService {
  async getTasks() {
    const res = await this._load({ url: 'tasks', method: Method.GET });
    return ApiService.parseResponse(res);
  }

  async addTask(task) {
    const res = await this._load({
      url: 'tasks',
      method: Method.POST,
      body: JSON.stringify(task),
      headers: new Headers({ 'Content-Type': 'application/json' }),
    });
    return ApiService.parseResponse(res);
  }

  async updateTask(task) {
    const res = await this._load({
      url: `tasks/${task.id}`,
      method: Method.PUT,
      body: JSON.stringify(task),
      headers: new Headers({ 'Content-Type': 'application/json' }),
    });
    return ApiService.parseResponse(res);
  }

  async deleteTask(id) {
    await this._load({ url: `tasks/${id}`, method: Method.DELETE });
    return true;
  }
}
