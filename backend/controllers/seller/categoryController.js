import Category from "../../models/categoryModel.js";

export const addCategory = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: "Category name is required" });
    }
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({ success: false, message: "Category already exists" });
    }
    const category = new Category({ name });
    await category.save();
    res.status(201).json({ success: true, message: "Category added successfully", category });
  } catch (error) {
    next(error);
  }
};

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    
    res.status(200).json({ success: true,message: "Categories retrieved successfully", categories });
  } catch (error) {
    next(error);
  }
};