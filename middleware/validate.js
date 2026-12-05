const {
  contactsValidation: {
    CREATE_CONTACT_VALIDATION_SCHEMA,
    UPDATE_CONTACT_VALIDATION_SCHEMA,
  },
  tasksValidation: {
    CREATE_TASK_VALIDATION_SCHEMA,
    UPDATE_TASK_VALIDATION_SCHEMA,
  },
} = require('../utils/validationSchemas');

module.exports.validateContactOnCreate = async (req, res, next) => {
  const { body } = req;

  try {
    const validatedContact = await CREATE_CONTACT_VALIDATION_SCHEMA.validate(
      body
    );
    req.body = validatedContact;
    next();
  } catch (e) {
    // res.status(422).send({ message: e.errors[0] });
    next(e);
  }
};

//прописати мідлвар на оновлення
module.exports.validateContactOnUpdate = async (req, res, next) => {
  const { body } = req;

  try {
    const validatedContact = await UPDATE_CONTACT_VALIDATION_SCHEMA.validate(
      body
    );
    req.body = validatedContact;
    next();
  } catch (e) {
    // res.status(422).send({ message: e.errors[0] });
    next(e);
  }
};

module.exports.validateTaskOnCreate = async (req, res, next) => {
  const { body } = req;
  try {
    const validateTask = await CREATE_TASK_VALIDATION_SCHEMA.validate(body);
    req.body = validateTask;
    next();
  } catch (e) {
    next(e);
  }
};

module.exports.validateTaskOnUpdate = async (req, res, next) => {
  const { body } = req;

  try {
    const validateTask = await UPDATE_TASK_VALIDATION_SCHEMA.validate(body);
    req.body = validateTask;
    next();
  } catch (e) {
    next(e);
  }
};
