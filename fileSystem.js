const fs = require("fs");

const readFile = (filePath, type = "json") => {
  const raw = fs.readFileSync(filePath);
  if (type == "json") {
    return JSON.parse(raw);
  }
  throw "No file type found";
};

const createFile = (filePath, data, type = "json") => {
  if (type == "json") {
    return fs.writeFileSync(filePath, JSON.stringify(data));
  }
  throw "No file type found";
};


const writeFile = (filePath, data, type = "json") => {
  if (type == "json") {
    return fs.writeFileSync(filePath, JSON.stringify(data));
  }
  throw "No file type found";
};

const updateFile = (filePath, id, data, type = "json") => {
  if (type == "json") {
    const raw = fs.readFileSync(filePath);
    const collection = JSON.parse(raw);
    

    collection[id] = data;
    console.log(collection);

    return fs.writeFileSync(filePath, JSON.stringify(collection));
  }
  throw "No file type found";
}

const deleteFile = (path = "./") => {
  // return fs.mkdirSync(path+dir)
};

const readDir = (dir, path = "./") => {
  return fs.readdirSync(path + dir);
};

const createDir = (dir, path = "./") => {
  return fs.mkdirSync(path + dir);
};

const deleteDir = (dir, path = "./") => {
  return fs.rmdirSync(path + dir);
};

module.exports = {
  readFile,
  updateFile,
  createFile,
  writeFile,
  readDir,
  createDir,
  deleteDir,
};
