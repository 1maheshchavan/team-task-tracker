const express = require("express");
const app = express();
require("./docs/swagger")(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const authRoutes = require("./modules/auth/auth.routes");
const taskRoutes = require("./modules/tasks/task.routes");

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

module.exports = app;