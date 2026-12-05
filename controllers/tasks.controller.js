const { de } = require('date-fns/locale');
const { TaskDB } = require('./../models');

module.exports.getTasks = (req, res) => {
  const tasks = TaskDB.getTasks();
  if (tasks) {
    res.status(200).send(tasks);
  }
  res.status(404).send('Tasks not found');
};

module.exports.createTask = (req, res) => {
  const { body } = req;
  const newTask = TaskDB.createTask(body);
  res.status(200).send(newTask);
};

module.exports.getTaskById = (req, res) => {
  const { id } = req.params;
  const foundTask = TaskDB.getTaskById(id);
  if (foundTask) {
    return res.status(200).send(foundTask);
  }
  res.status(404).send('Task not found');
};

module.exports.updateTaskByID = (req, res) => {
  const {
    params: { id },
    body,
  } = req;

  const updateTask = TaskDB.updateTask(id, body);
  if (updateTask) {
    return res.status(200).send(updateTask);
  }
  res.status(404).send('Task not found');
};

module.exports.deleteTaskById = (req, res) => {
  const { id } = req.params;

  const deleteTask = TaskDB.deleteTask(id);
  if (deleteTask) {
    res.status(200).send();
  }
  res.status(404).send('Task not found');
};
