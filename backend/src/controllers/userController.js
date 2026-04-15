const userService = require("../services/userService");
const prisma = require("../lib/prisma");

async function getUsers(_req, res) {
  try {
    const data = await userService.listUsers();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function patchUserRole(req, res) {
  try {
    const data = await userService.updateUserRole({ id: req.params.id, role: req.body.role });
    return res.status(200).json(data);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

async function getMe(req, res) {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { id: true, name: true, email: true, role: true },
    });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
}

module.exports = {
  getMe,
  getUsers,
  patchUserRole,
};
