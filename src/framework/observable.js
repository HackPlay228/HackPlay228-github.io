export default class Observable {
  #observers = new Set();

  addObserver(observer) {
    this.#observers.add(observer);
  }

  removeObserver(observer) {
    this.#observers.delete(observer);
  }

  _notify(event, payload) {
    this.#observers.forEach((observer) => {
      try {
        observer(event, payload);
      } catch (e) {
      }
    });
  }
}
