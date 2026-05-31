const swaggerUi = require("swagger-ui-express");

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "Team Task Tracker API",
    version: "1.0.0"
  },
  paths: {
    "/auth/login": {
      post: { summary: "Login user" }
    },
    "/tasks": {
      get: { summary: "Get tasks" }
    }
  }
};

module.exports = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};