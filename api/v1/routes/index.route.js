const tasksRoutes = require("./task.route");
const usersRoutes = require("./user.route");

module.exports = (app) => {
    const version = "/api/v1";

    app.use(version + "/tasks", tasksRoutes);

    app.use(version + "/users", usersRoutes);
};