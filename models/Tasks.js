const { v4: uuidv4 } = require('uuid');

const tasksDB = [
  {
    id: '0',
    title: 'Go to shoping',
    isDone: false,
  },
  {
    id: '1',
    title: 'Go to gym',
    isDone: false,
  },
  {
    id: '2',
    title: 'Go to work',
    isDone: false,
  },
  {
    id: '3',
    title: 'Cooking',
    isDone: false,
  },
];

class TasksDB {
  constructor (arr) {
    this.tasks = [...arr];
  }

  getTasks () {
    return this.tasks;
  }

  createTask (newTask) {
    this.tasks.push({ ...newTask, id: uuidv4(), isDone: false });
    return this.tasks[this.tasks.length - 1];
  }

  getTaskById (id) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);
    return foundIndex === -1 ? null : this.tasks[foundIndex];
  }

  updateTask (id, value) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);
    if (foundIndex !== -1) {
      this.tasks[foundIndex] = {
        ...this.tasks[foundIndex],
        ...value,
      };
    }
    return foundIndex === -1 ? null : this.contacts[foundIndex];
  }

  deleteTask (id) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);
    return foundIndex === -1 ? null : this.tasks.splic[(foundIndex, 1)];
  }
}

const tasksDbInstance = new TasksDB(tasksDB);

module.exports = tasksDbInstance;
