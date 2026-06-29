const dbConnect = require('../../../utils/dbConnect');
const InventoryItem = require('../../../models/InventoryItem');
const Employee = require('../../../models/Employee');
const PurchaseOrder = require('../../../models/PurchaseOrder');
const SalesOrder = require('../../../models/SalesOrder');
const ProductionOrder = require('../../../models/ProductionOrder');
const Invoice = require('../../../models/Invoice');
const { verifyToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  await dbConnect();
  const token = req.headers.authorization?.split(' ')[1];
  const user = verifyToken(token);
  if (!user) return res.status(401).json({ message: 'Unauthorized' });

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const [inventoryCount, employeeCount, purchaseCount, salesCount, productionCount, invoiceCount] = await Promise.all([
    InventoryItem.countDocuments(),
    Employee.countDocuments(),
    PurchaseOrder.countDocuments(),
    SalesOrder.countDocuments(),
    ProductionOrder.countDocuments(),
    Invoice.countDocuments(),
  ]);

  const salesValue = await SalesOrder.aggregate([
    { $group: { _id: null, total: { $sum: { $multiply: ['$quantity', '$unitPrice'] } } } },
  ]);

  const purchaseValue = await PurchaseOrder.aggregate([
    { $group: { _id: null, total: { $sum: { $multiply: ['$quantity', '$unitPrice'] } } } },
  ]);

  return res.status(200).json({
    inventoryCount,
    employeeCount,
    purchaseCount,
    salesCount,
    productionCount,
    invoiceCount,
    salesValue: salesValue[0]?.total || 0,
    purchaseValue: purchaseValue[0]?.total || 0,
  });
}
