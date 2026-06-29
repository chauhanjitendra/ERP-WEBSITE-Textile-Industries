const bcrypt = require('bcryptjs');
const dbConnect = require('../../../utils/dbConnect');
const User = require('../../../models/User');
const { signToken } = require('../../../utils/auth');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  await dbConnect();

  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const existing = await User.findOne({ email });
  if (existing) {
    return res.status(409).json({ message: 'Email already registered' });
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  const token = signToken(user);

  return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
}
