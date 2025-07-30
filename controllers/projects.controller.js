const fs = require('../fileSystem')
const createProject = (req, res) => {
    const {id} = req.params
    console.log(req.body);
    if(!id) return res.status(400).json({
        error: 'Project Id required in param',
    });
    const dir = `./projects/${id}`
    fs.createDir(dir);
    res.status(200).json({
        message: `Project ${id} Created`
    })
}

const getAllProjects = (req, res) => {
    const data = fs.readDir('projects');
    res.status(200).json({
        message: 'All Projects Gotten',
        data
    })
}

const getProject = (req, res) => {
    const {id} = req.params
    if(!id) return res.status(400).json({
        error: 'Project Id required in param',
    });
    const dir = `./projects/${id}`
    fs.createDir(dir);
    res.status(200).json({
        message: 'Project Created'
    })
}

const deleteProject = (req, res) => {
    const {id} = req.params
    console.log(req.body);
    if(!id) return res.status(400).json({
        error: 'Project Id required in body',
    });
    const dir = `./projects/${id}`
    fs.deleteDir(dir);
    res.status(200).json({
        message: 'Project Deleted'
    })
}

module.exports = {
    createProject,
    getAllProjects,
    getProject,
    deleteProject
}