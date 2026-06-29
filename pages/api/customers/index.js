const dbConnect = require('../../../utils/dbConnect');
const Customer = require('../../../models/Customer');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  if (req.method === 'GET') {
    const customers = await Customer.find().sort({ createdAt: -1 });
    return res.status(200).json(customers);
  }

  if (req.method === 'POST') {
    const { name, contactPerson, phone, email, address } = req.body;
    const customer = await Customer.create({ name, contactPerson, phone, email, address });
    return res.status(201).json(customer);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
