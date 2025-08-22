const { Project } = require('../models');

module.exports = {
  create: (data) => Project.create(data),
  findAll: () => Project.findAll({ include: 'tasks' }),
  findById: (id) => Project.findByPk(id, { include: 'tasks' }),
  update: (id, data) => Project.update(data, { where: { id } }),
  delete: (id) => Project.destroy({ where: { id } })
};
