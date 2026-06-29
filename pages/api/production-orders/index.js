const dbConnect = require('../../../utils/dbConnect');
const ProductionOrder = require('../../../models/ProductionOrder');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  if (req.method === 'GET') {
    const orders = await ProductionOrder.find().sort({ startDate: -1 });
    return res.status(200).json(orders);
  }

  if (req.method === 'POST') {
    const { productName, quantity, status, startDate, endDate } = req.body;
    const order = await ProductionOrder.create({ productName, quantity, status, startDate, endDate });
    return res.status(201).json(order);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
