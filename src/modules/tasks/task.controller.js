const prisma = require("../../config/prisma");
const redis = require("../../config/redis");

exports.createTask = async (req, res) => {
  const task = await prisma.task.create({ data: req.body });

  await redis.del(`tasks:${req.user.userId}`);

  res.json(task);
};

exports.getTasks = async (req, res) => {
  const userId = req.user.userId;

  const cached = await redis.get(`tasks:${userId}`);
  if (cached) return res.json(JSON.parse(cached));

  const tasks = await prisma.task.findMany({
    where: req.user.role === "MEMBER"
      ? { assigneeId: userId }
      : {}
  });

  await redis.setex(`tasks:${userId}`, 300, JSON.stringify(tasks));

  res.json(tasks);
};

exports.updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const task = await prisma.task.findUnique({ where: { id } });

  if (!task) {
    return res.status(404).json({ message: "Not found" });
  }

  if (
    req.user.userId !== task.assigneeId &&
    req.user.role !== "MANAGER"
  ) {
    return res.status(403).json({
      status: 403,
      code: "FORBIDDEN",
      message: "Not allowed to update this task"
    });
  }

  const updated = await prisma.task.update({
    where: { id },
    data: { status }
  });

  await redis.del(`tasks:${req.user.userId}`);

  res.json(updated);
};

exports.deleteTask = async (req, res) => {
  await prisma.task.delete({ where: { id: req.params.id } });

  await redis.del(`tasks:${req.user.userId}`);

  res.json({ message: "deleted" });
};