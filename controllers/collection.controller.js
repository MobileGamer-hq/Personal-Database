const fs = require("../fileSystem");
const getAllDocs = (req, res) => {
  // This function will handle fetching all documents in a collection
  // Example: GET /projects/:id/:collection
  const { id, collection } = req.params;
  if (!id || !collection) {
    return res
      .status(400)
      .json({ error: "Project ID and collection name are required" });
  }
  const data = fs.readFile(`./projects/${id}/${collection}.json`);
  return res.json({
    message: `Fetching all documents in collection ${collection} for project ${id}`,
    data,
  });
};

const getDoc = (req, res) => {
  const { id, collection, docId } = req.params;

  if (!id || !collection || !docId) {
    return res
      .status(400)
      .json({ error: "Project ID, collection name and doc id are required" });
  }
  const path = `./projects/${id}/${collection}.json`;
  console.log(path);
  const data = fs.readFile(path);
  data[docId];
  return res.json({
    message: `Fetching doc ${docId} in collection ${collection} for project ${id}`,
    data,
  });
};
const createCollection = (req, res) => {
  const { id, collection } = req.params;
  if (!id || !collection) {
    return res
      .status(400)
      .json({ error: "Project ID and collection name are required" });
  }
  fs.createFile(`./projects/${id}/${collection}.json`, {});
  return res.json({
    message: `Created collection ${collection} for project ${id}`,
  });
};
const createDoc = (req, res) => {
  const { id, collection, docId } = req.params;
  const doc = req.body;
  if (!id || !collection) {
    return res
      .status(400)
      .json({ error: "Project ID and collection name are required" });
  }
  const path = `./projects/${id}/${collection}.json`;
  fs.updateFile(path, docId, doc);
  return res.json({
    message: `Added document ${docId} to collection ${collection} for project ${id}`,
    doc,
  });
};

const updateDoc = (req, res) => {
  const { id, collection, docId } = req.params;
  const updatedDoc = req.body;
  if (!id || !collection) {
    return res
      .status(400)
      .json({ error: "Project ID and collection name are required" });
  }
  const path = `./projects/${id}/${collection}.json`;
  const data = fs.readFile(path);

  data[docId] = updatedDoc;
  fs.writeFile(path, data);
  return res.json({
    message: `Updated document ${docId} to collection ${collection} for project ${id}`,
    data,
  });
};

const deleteCollection = (req, res) => {};
const deleteDoc = (req, res) => {};

module.exports = {
  getAllDocs,
  getDoc,
  createCollection,
  createDoc,
  updateDoc,
  deleteCollection,
  deleteDoc,
};
