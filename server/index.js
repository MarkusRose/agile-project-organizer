const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const { queryAll, queryOne, createTask, deleteTask, updateTaskStatus, updateTask } = require("./config/db");

const app = express();
const PORT = 3002;
app.use(cors());
app.use(express.json());


function generateHash(title) {

  const current = new Date();
  const mani_string = title + current.toString();
  let hash = crypto.createHash('sha256').update(mani_string).digest('hex').toString();
  hash = hash.substring(0, 4) + hash.substring(hash.length - 4, hash.length);
  return hash;
}



app.get("/api/get", (req, res) => {
  try {
    const result = queryAll();
    console.log(result);
    res.send(result);
  }
  catch (err) {
    console.error(err);
    res.errored(err);
  }
});


app.get("/api/getFromId/:id", (req, res) => {
  const id = req.params.id;
  try {
    const result = queryOne(id);
    res.send(result);
  }
  catch (err) {
    console.error(err);
    res.errored(err);
  }
});


app.post("/api/create", (req, res) => {
  const title = req.body.Title;
  const description = req.body.Description;
  const status = req.body.Status;
  const id = generateHash(req.body.Title);

  try {
    const result = createTask(id, title, description, status);
    res.send(result);
  } catch (err) {
    console.log(err);
    res.errored(err);
  }
});


app.post("/api/update/:id", (req, res) => {
  const title = req.params.title;
  const description = req.params.description;
  const id = req.params.id;

  try {
    const result = updateTask(id, title, description);
    res.send(result);
  } catch (err) {
    console.error(err);
    res.errored(err);
  }
});


app.post("/api/updateStatus/:id", (req, res) => {
  const status = req.params.status;
  const id = req.params.id;

  try {
    const result = updateTaskStatus(id, status);
    res.send(result);
  } catch (err) {
    console.error(err);
    res.errored(err);
  }

});

app.delete("/api/delete/:id", (req, res) => {
  const id = req.params.id;

  try {
    const response = deleteTask(id);
    res.send(response);
  } catch (err) {
    console.error(err);
    res.errored(err);
  }
});


app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});

