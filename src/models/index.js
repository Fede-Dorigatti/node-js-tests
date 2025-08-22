const { Sequelize } = require('sequelize');
const ProjectModel = require('./project');
const TaskModel = require('./task');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST,
  dialect: 'mysql',
  logging: false
});

const Project = ProjectModel(sequelize);
const Task = TaskModel(sequelize);

Project.hasMany(Task, { foreignKey: 'projectId', as: 'tasks' });
Task.belongsTo(Project, { foreignKey: 'projectId', as: 'project' });

module.exports = { sequelize, Project, Task };
