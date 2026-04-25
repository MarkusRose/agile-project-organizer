const sqlite = require("node:sqlite");
const db = new sqlite.DatabaseSync(":memory:");

db.exec(`
  CREATE TABLE tasks (
    TaskID TEXT PRIMARY KEY,
    Title TEXT,
    Description TEXT,
    Status INTEGER
  ) STRICT
`);

const query_all = db.prepare('SELECT * FROM tasks ORDER BY TaskID');
const query_id = db.prepare('SELECT * FROM tasks WHERE TaskID==? ORDER BY TaskID');

const insert_new = db.prepare('INSERT INTO tasks (Title, Description, Status, TaskID) VALUES (?, ?, ?, ?)')
const update_id = db.prepare('UPDATE tasks SET Title = ?, Description = ? WHERE TaskID = ?')
const update_status = db.prepare('UPDATE tasks SET status = ? WHERE taskid = ?')
const delete_task = db.prepare('DELETE FROM tasks WHERE TaskID = ?')

function queryAll() {
  return query_all.all();
}

function queryOne(id) {
  return query_id.all(id);
}

function createTask(id, title, description, taskStatus) {
  return insert_new.run(title, description, taskStatus, id);
}

function updateTask(id, title, description) {
  return update_id(title, description, id);
}

function updateTaskStatus(id, taskStatus) {
  return update_status(taskStatus, id);
}

function deleteTask(id) {
  return delete_task(id);
}

module.exports = { queryAll, queryOne, createTask, updateTask, updateTaskStatus, deleteTask };
