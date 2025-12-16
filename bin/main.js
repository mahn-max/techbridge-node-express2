"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PORT = 3000;
var ROOT = "/tasks";
var data_1 = require("./data");
var express = require("express");
var server = express();
server.use(express.json());
/* Get Full Task List */
server.get(ROOT, function (req, res) {
    console.log("Retrieving task list...");
    res.json(data_1.Task.getAll());
});
/* Create New Task */
server.post(ROOT, function (req, res) {
    console.log("Creating new task...");
    console.log(req.body);
    var newtask = new data_1.Task(req.body.title || "Default Task Title", req.body.state || false);
    res.status(201).json(newtask);
});
/* Get Specific Task */
server.get(ROOT + "/:id", function (req, res) {
    console.log("Getting task [".concat(req.params.id, "]..."));
    var task = data_1.Task.getByID(req.params.id);
    if (!task) {
        console.log("Failed to find task [".concat(req.params.id, "]!"));
        res.sendStatus(404);
        return;
    }
    console.log("Found task [".concat(req.params.id, "]."));
    res.json(task);
});
/* Update Specific Task */
server.put(ROOT + "/:id", function (req, res) {
    console.log("Updating task [".concat(req.params.id, "]..."));
    var task = data_1.Task.getByID(req.params.id);
    if (!task) {
        console.log("Failed to find task [".concat(req.params.id, "]!"));
        res.sendStatus(404);
        return;
    }
    console.log("Found task [".concat(req.params.id, "]."));
    task.title = req.body.title || task.title;
    task.state = req.body.state || task.state;
    res.json(task);
});
server.delete(ROOT + "/:id", function (req, res) {
    console.log("Deleting task [".concat(req.params.id, "]..."));
    if (data_1.Task.Remove(req.params.id)) {
        console.log("Task removed.");
        res.sendStatus(204);
    }
    else {
        console.log("Failed to find task [".concat(req.params.id, "]!"));
        res.sendStatus(404);
    }
});
server.listen(PORT, function () { return console.log("Server listening of port ".concat(PORT, ".")); });
