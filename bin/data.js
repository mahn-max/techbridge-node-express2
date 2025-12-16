"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Task = void 0;
var ID_BASE = 16;
var Task = /** @class */ (function () {
    function Task(title, state) {
        this.title = title;
        this.state = state;
        var id = Task.newID();
        Task.tasks.set(id, this);
    }
    Task.newID = function () {
        var max_id = Array.from(Task.tasks.keys()).reduce(function (acc, val) {
            var vint = Number.parseInt(val, ID_BASE);
            return vint > acc ? vint : acc;
        }, 0);
        return (max_id + 1).toString(ID_BASE);
    };
    Task.getAll = function () {
        return Array.from(Task.tasks.values());
    };
    Task.getByID = function (id) {
        if (Task.tasks.has(id))
            return Task.tasks.get(id);
        return null;
    };
    /* Returns true on success and false on failure */
    Task.Remove = function (id) {
        if (!Task.tasks.has(id))
            return false;
        Task.tasks.delete(id);
        return true;
    };
    Task.tasks = new Map();
    return Task;
}());
exports.Task = Task;
