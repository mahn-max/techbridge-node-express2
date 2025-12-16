

const PORT:number = 3000;
const ROOT:string = "/tasks";

import { Task } from "./data";

import express = require("express");
const server = express();

server.use(express.json());



/* Get Full Task List */
server.get(ROOT, (req, res) => {
  console.log("Retrieving task list...");
  res.json(Task.getAll());
});


/* Create New Task */
server.post(ROOT, (req, res) => {
  console.log("Creating new task...");
  console.log(req.body);
  const newtask:Task = new Task(
      req.body.title || "Default Task Title",
      req.body.state || false);
  res.status(201).json(newtask);
});


/* Get Specific Task */
server.get(ROOT + "/:id", (req, res) => {
  console.log(`Getting task [${req.params.id}]...`);
  const task:Task = Task.getByID(req.params.id);
  if (!task)
  {
    console.log(`Failed to find task [${req.params.id}]!`);
    res.sendStatus(404);
    return;
  }
  console.log(`Found task [${req.params.id}].`);
  res.json(task);
});


/* Update Specific Task */
server.put(ROOT + "/:id", (req, res) => {
  console.log(`Updating task [${req.params.id}]...`);
  const task:Task = Task.getByID(req.params.id);
  if (!task)
  {
    console.log(`Failed to find task [${req.params.id}]!`);
    res.sendStatus(404);
    return;
  }
  console.log(`Found task [${req.params.id}].`);
  task.title = req.body.title || task.title;
  task.state = req.body.state || task.state;
  res.json(task);
});


server.delete(ROOT + "/:id", (req, res) => {
  console.log(`Deleting task [${req.params.id}]...`);
  if (Task.Remove(req.params.id)) {
    console.log("Task removed.")
    res.sendStatus(204);
  } else {
    console.log(`Failed to find task [${req.params.id}]!`);
    res.sendStatus(404);
  }
});



server.listen(PORT, () => console.log(`Server listening of port ${PORT}.`));

