const dbConnect = require('../../../utils/dbConnect');
const SalesOrder = require('../../../models/SalesOrder');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  if (req.method === 'GET') {
    const orders = await SalesOrder.find().sort({ createdAt: -1 });
    return res.status(200).json(orders);
  }

  if (req.method === 'POST') {
    const { customer, item, quantity, unitPrice, status } = req.body;
    const order = await SalesOrder.create({ customer, item, quantity, unitPrice, status });
    return res.status(201).json(order);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
