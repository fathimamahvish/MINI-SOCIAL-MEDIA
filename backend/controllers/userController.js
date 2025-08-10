const User = require('../models/user');

exports.createUser = async (req, res) => {
  const { username, bio } = req.body;
  try {
    const user = new User({ username, bio });
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
