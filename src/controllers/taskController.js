const taskService = require('../services/taskService');

module.exports = {
  create: async (req, res) => {
    const task = await taskService.create({ ...req.body, projectId: req.params.projectId });
    res.json(task);
  },
  update: async (req, res) => {
    await taskService.update(req.params.id, req.body);
    res.json({ message: 'Task updated' });
  },
  delete: async (req, res) => {
    await taskService.delete(req.params.id);
    res.json({ message: 'Task deleted' });
  }
};
