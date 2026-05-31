const router = require("express").Router();
const controller = require("./task.controller");

const { authMiddleware } = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/role.middleware");

router.post("/", authMiddleware, allowRoles("ADMIN", "MANAGER"), controller.createTask);

router.get("/", authMiddleware, controller.getTasks);

router.patch("/:id/status", authMiddleware, controller.updateTaskStatus);

router.delete("/:id", authMiddleware, allowRoles("ADMIN"), controller.deleteTask);

module.exports = router;