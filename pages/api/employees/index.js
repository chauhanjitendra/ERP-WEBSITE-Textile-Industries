const dbConnect = require('../../../utils/dbConnect');
const Employee = require('../../../models/Employee');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const { method } = req;
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);

  if (!user) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (method === 'GET') {
    const employees = await Employee.find().sort({ joinedAt: -1 });
    return res.status(200).json(employees);
  }

  if (method === 'POST') {
    const { name, role, phone, email } = req.body;
    const employee = await Employee.create({ name, role, phone, email });
    return res.status(201).json(employee);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
