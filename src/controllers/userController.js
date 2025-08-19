const { getUserById } = require('../models/userModel');
const { getCachedUser, cacheUser } = require('../services/cacheService');

async function fetchUser(req, res) {
  const id = req.params.id;

  try {
    let user = await getCachedUser(id);
    if (!user) {
      user = await getUserById(id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      await cacheUser(id, user);
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = { fetchUser };