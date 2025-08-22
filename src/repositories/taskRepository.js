const { Task } = require('../models');

module.exports = {
  create: (data) => Task.create(data),
  update: (id, data) => Task.update(data, { where: { id } }),
  delete: (id) => Task.destroy({ where: { id } })
};
