const dbConnect = require('../../../utils/dbConnect');
const SalaryRecord = require('../../../models/SalaryRecord');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  if (req.method === 'GET') {
    const records = await SalaryRecord.find().sort({ createdAt: -1 });
    return res.status(200).json(records);
  }

  if (req.method === 'POST') {
    const { employeeId, employeeName, month, basic, allowances, deductions, netPay, status } = req.body;
    const record = await SalaryRecord.create({ employeeId, employeeName, month, basic, allowances, deductions, netPay, status });
    return res.status(201).json(record);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
