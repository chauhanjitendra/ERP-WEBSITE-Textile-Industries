const { verifyToken } = require('./auth');

function getTokenFromHeader(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.split(' ')[1];
}

async function withAuth(req, res, next) {
  const token = getTokenFromHeader(req);
  const payload = verifyToken(token);

  if (!payload) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  req.user = payload;
  return next();
}

module.exports = withAuth;
