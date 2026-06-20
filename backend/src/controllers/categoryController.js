import Category from '../models/Category.js';

export const getCategories = async (req, res) => {
  const categories = await Category.find({ userId: req.user._id }).sort({ name: 1 });
  res.json(categories);
};

export const createCategory = async (req, res) => {
  const category = await Category.create({ name: req.body.name, userId: req.user._id });
  res.status(201).json(category);
};
