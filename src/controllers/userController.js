const prisma = require('../prisma/client');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError');

exports.getUsers = catchAsync(async (req, res, next) => {
  const { page = 1, limit = 10, role, sort = 'createdAt' } = req.query;

  const users = await prisma.user.findMany({
    where: role ? { role } : {},
    skip: (page - 1) * limit,
    take: parseInt(limit),
    orderBy: { [sort]: 'asc' }
  });

  res.status(200).json({ status: 'success', results: users.length, data: users });
});

exports.updateUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const data = req.body;

  const user = await prisma.user.update({
    where: { id: parseInt(id) },
    data
  });

  res.status(200).json({ status: 'success', data: user });
});

exports.deleteUser = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  await prisma.user.delete({ where: { id: parseInt(id) } });
  res.status(204).json({ status: 'success', data: null });
});