import User from '../models/User.js';

const publicUser = (user) => ({
  _id: user._id,
  username: user.username,
  email: user.email,
  avatar: user.avatar,
  createdAt: user.createdAt
});

export const getProfile = (req, res) => {
  res.json(publicUser(req.user));
};

export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');
  const { username, email, currentPassword, newPassword } = req.body;

  if (email && email !== user.email) {
    const exists = await User.findOne({ email });
    if (exists) return res.status(409).json({ message: 'Email is already in use' });
    user.email = email;
  }

  if (username) user.username = username;
  if (req.file) user.avatar = `/uploads/${req.file.filename}`;

  if (newPassword) {
    if (!currentPassword || !(await user.matchPassword(currentPassword))) {
      return res.status(400).json({ message: 'Current password is incorrect' });
    }
    user.password = newPassword;
  }

  await user.save();
  res.json(publicUser(user));
};
