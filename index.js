//This is to create an express server to host a database, I'll create several ways of saving the data
/*
The database will be able to

create
fetch
update
delete


Only one route and thats db
with several controllers 

create
update
delete
query
 */

const express = require("express");
const projectsRouter = require("./routes/projects.routes");
const collectionRouter = require('./routes/collection.routes')

const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/' , (req, res) => {
    res.json({'message': 'Database has started'})
});

app.use(projectsRouter);
app.use(collectionRouter);

app.listen(PORT, () => {
  console.log(`Database Server Running on port ${PORT}`);
});


// const myFS = require("./fileSystem");
// myFS.createFile("./Database/db.json", {
//   name: "somto",
//   date: "1/1/1",
// });

// console.log(myFS.readDir("./Database"));

