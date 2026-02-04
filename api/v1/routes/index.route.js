const tasksRoutes = require("./task.route");
const usersRoutes = require("./user.route");

const authMiddleWare = require("../middleware/auth.middleware.js");

module.exports = (app) => {
    const version = "/api/v1";

    app.use(version + "/tasks",authMiddleWare.requireAuth, tasksRoutes);

    app.use(version + "/users", usersRoutes);
};