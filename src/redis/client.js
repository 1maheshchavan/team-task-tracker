const client = require("../../redis/client");

exports.getTasks = async (req, res) => {
  const key = `tasks:${req.user.id}`;

  const cached = await client.get(key);

  if (cached) {
    return res.json(JSON.parse(cached));
  }

  const tasks = await prisma.task.findMany({
    where: { assigneeId: req.user.id }
  });

  await client.setEx(key, 60, JSON.stringify(tasks));

  res.json(tasks);
};