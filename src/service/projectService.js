const axios = require('axios');
const projectRepo = require('../repositories/projectRepository');
require('dotenv').config();

module.exports = {
  create: (data) => projectRepo.create(data),
  findAll: () => projectRepo.findAll(),
  findById: (id) => projectRepo.findById(id),
  update: (id, data) => projectRepo.update(id, data),
  delete: (id) => projectRepo.delete(id),

  fetchGithubRepos: async (projectId, username) => {
    const url = `https://api.github.com/users/${username}/repos?per_page=5`;
    const headers = process.env.GITHUB_TOKEN ? { Authorization: `token ${process.env.GITHUB_TOKEN}` } : {};
    const response = await axios.get(url, { headers });
    const repos = response.data.map(r => ({ name: r.name, url: r.html_url }));
    await projectRepo.update(projectId, { githubRepos: repos });
    return repos;
  }
};
