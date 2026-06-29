const dbConnect = require('../../../utils/dbConnect');
const Invoice = require('../../../models/Invoice');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  if (req.method === 'GET') {
    const invoices = await Invoice.find().sort({ createdAt: -1 });
    return res.status(200).json(invoices);
  }

  if (req.method === 'POST') {
    const { invoiceNumber, orderType, reference, gstRate, totalAmount, gstAmount, netAmount, status } = req.body;
    const invoice = await Invoice.create({ invoiceNumber, orderType, reference, gstRate, totalAmount, gstAmount, netAmount, status });
    return res.status(201).json(invoice);
  }

  return res.status(405).json({ message: 'Method not allowed' });
}
