const express = require('express');
const controller = require('../controllers/projects.controller')


const router = express.Router();

router.get('/projects', controller.getAllProjects ); //Get All projects
router.get('/projects/:id', controller.getProject)
router.post('/projects/:id', controller.createProject); //Create Project
router.delete('/projects/:id', controller.deleteProject); //Delete Project


module.exports = router;