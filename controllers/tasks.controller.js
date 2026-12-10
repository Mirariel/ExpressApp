const createError = require('http-errors');

const { TaskDB } = require('./../models');

module.exports.getTasks = (req, res, next) => {
  const { page = 1, results = 5 } = req.query;
  const tasks = TaskDB.getTasks(parseInt(page), parseInt(results));
  if (tasks) {
    return res.status(200).send(tasks);
  }

  next(createError(404, 'Tasks not found'));
};

module.exports.createTask = (req, res) => {
  const { body } = req;
  const newTask = TaskDB.createTask(body);
  res.status(200).send(newTask);
};

module.exports.getTaskById = (req, res, next) => {
  const { id } = req.params;
  const foundTask = TaskDB.getTaskById(id);
  if (foundTask) {
    return res.status(200).send(foundTask);
  }
  next(createError(404, 'Tasks not found'));
};

module.exports.updateTaskByID = (req, res, next) => {
  const {
    params: { id },
    body,
  } = req;

  const updateTask = TaskDB.updateTask(id, body);
  if (updateTask) {
    return res.status(200).send(updateTask);
  }
  next(createError(404, 'Tasks not found'));
};

module.exports.deleteTaskById = (req, res, next) => {
  const { id } = req.params;

  const deleteTask = TaskDB.deleteTask(id);
  if (deleteTask) {
    return res.status(204).send();
  }
  next(createError(404, 'Tasks not found'));
};
