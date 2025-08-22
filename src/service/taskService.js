const taskRepo = require('../repositories/taskRepository');

module.exports = {
  create: (data) => taskRepo.create(data),
  update: (id, data) => taskRepo.update(id, data),
  delete: (id) => taskRepo.delete(id)
};
