const express = require('express');
const controller = require('../controllers/collection.controller')


const router = express.Router();

router.get('/projects/:id/:collection', controller.getAllDocs); //Get All docs in a collection
router.get('/projects/:id/:collection/:docId', controller.getDoc) //Get a doc from a collection
router.post('/projects/:id/:collection', controller.createCollection ); //Create collection
router.post('/projects/:id/:collection/:docId', controller.createDoc); //Create a document to a collection
router.put('/projects/:id/:collection/:docId', controller.updateDoc)
router.delete('/projects/:id/:collection', controller.deleteCollection); //Delete a Collection
router.delete('//projects/:id/:collection/:docId', controller.deleteDoc); //Delete a document from a collection


module.exports = router;