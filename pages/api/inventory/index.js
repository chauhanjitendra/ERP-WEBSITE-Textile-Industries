const dbConnect = require('../../../utils/dbConnect');
const InventoryItem = require('../../../models/InventoryItem');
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
    const items = await InventoryItem.find().sort({ updatedAt: -1 });
    return res.status(200).json(items);
  }

  if (method === 'POST') {
    const { name, sku, quantity, unitPrice, category } = req.body;
    const item = await InventoryItem.create({ name, sku, quantity, unitPrice, category });
    return res.status(201).json(item);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
