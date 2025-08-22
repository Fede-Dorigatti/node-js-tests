const projectService = require('../services/projectService');

module.exports = {
  create: async (req, res) => {
    const project = await projectService.create(req.body);
    res.json(project);
  },
  findAll: async (req, res) => {
    const projects = await projectService.findAll();
    res.json(projects);
  },
  findById: async (req, res) => {
    const project = await projectService.findById(req.params.id);
    if (!project) return res.status(404).json({ error: 'Project not found' });
    res.json(project);
  },
  update: async (req, res) => {
    await projectService.update(req.params.id, req.body);
    res.json({ message: 'Project updated' });
  },
  delete: async (req, res) => {
    await projectService.delete(req.params.id);
    res.json({ message: 'Project deleted' });
  },
  fetchGithubRepos: async (req, res) => {
    const repos = await projectService.fetchGithubRepos(req.params.id, req.params.username);
    res.json(repos);
  }
};
