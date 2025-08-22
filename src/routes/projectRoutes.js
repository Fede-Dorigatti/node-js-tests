const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');

router.post('/', projectController.create);
router.get('/', projectController.findAll);
router.get('/:id', projectController.findById);
router.put('/:id', projectController.update);
router.delete('/:id', projectController.delete);
router.get('/:id/github/:username', projectController.fetchGithubRepos);

module.exports = router;
