const express = require("express");
const router = express.Router();

const controller = require("./auth.controller");
const { authMiddleware } = require("../../middlewares/auth.middleware");
const { allowRoles } = require("../../middlewares/role.middleware");

router.post("/register", controller.register);
router.post("/login", controller.login);

router.get(
  "/me",
  authMiddleware,
  allowRoles("ADMIN", "MANAGER", "MEMBER"),
  (req, res) => {
    res.json(req.user);
  }
);

module.exports = router;