import Product from '../../models/productModel.js';
import { uploadToCloudinary } from '../../services/cloudinary.js';
import products from '../../config/sampleProductData.js';
import mongoose from 'mongoose';

// create product
export const createProduct = async (req, res, next) => {
    console.log("hit the create product route");
    console.log('Request body:', req.body); // Log the request body for debugging
    console.log('Request files:', req.files); // Log the request files for debugging
    const uploadedImages = [];
    try {
        const sellerId = req.userId;
        const {title,description,price,discountPrice,category,stock,brand} = req.body;

        // Check if files are uploaded
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ success: false, message: 'No images uploaded' });
        }

        // Upload images to Cloudinary
        for (const file of req.files) {
            console.log('Uploading file:', file.originalname); // Log the file being uploaded
            console.log
            const result = await uploadToCloudinary(file.buffer);
            console.log('Uploaded image URL:', result.url); // Log the uploaded image URL
            uploadedImages.push({
                urls: result.url,
                publicIds: result.public_id
            });
        }

        const product = new Product({title,description,price,discountPrice,category,seller:sellerId,stock,brand,images:uploadedImages});
        await product.save();

        const inserSapleData = async () => {
            try {
                await Product.deleteMany(); // Clear existing products before inserting sample data
                await Product.insertMany(products);
                console.log('Sample products inserted successfully');
            } catch (error) {
                console.error('Error inserting sample products:', error);
            }
        }
        await inserSapleData();
        res.status(201).json({ success: true, product });
        
                
    } catch (error) {
        next(error);
    }
};

// get all products
export const getAllProducts = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(
      15,
      Math.max(1, Number(req.query.limit) || 10)
    );
    const skip = (page - 1) * limit;
    const filter = {
      isActive: true,
    };

    if (req.query.category) {
      if (!mongoose.isValidObjectId(req.query.category)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category ID",
        });
      }

      filter.category = req.query.category;
    }

    if (req.query.search) {
      const searchValue = Array.isArray(req.query.search)
        ? req.query.search[0]
        : String(req.query.search);
      const search = searchValue.trim().slice(0, 100);
      if (search) {
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const searchRegex = { $regex: escapedSearch, $options: "i" };
        filter.$or = [
          { title: searchRegex },
          { description: searchRegex },
          { brand: searchRegex },
          { sku: searchRegex },
        ];
      }
    }
    const products = await Product.find(filter)
        .populate("category")
        .populate("seller", "name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean();

    return res.status(200).json({
      success: true,
      products,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(await Product.countDocuments(filter) / limit),
        totalProducts: await Product.countDocuments(filter),
        limit,
      },
    });

  } catch (error) {
    next(error);
  }
};

// get single product
export const getSingleProduct = async (req, res, next) => {
    console.log("hit the get single product route");
    try {
        const { id } = req.params;
        if(!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid product ID' });
        }
        const product = await Product.findById(id).populate("category").populate("seller", "name");
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.status(200).json({ success: true, product });
    } catch (error) {
        next(error);
    }
};

// update product
export const updateProduct = async (req, res, next) => {
    const uploadedImages = [];
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid product ID' });
        }
        const { title, description, price, discountPrice, category, stock, brand } = req.body;
        if(!title || !description || !price || !discountPrice || !category || !stock || !brand) {
            return res.status(400).json({ success: false, message: 'All fields are required' });
        }
        if(req.files && req.files.length > 0) {
            for (const file of req.files) {
                const result = await uploadToCloudinary(file.buffer);
                uploadedImages.push(result.secure_url);
            }
        }
        const product = await Product.findByIdAndUpdate(id, { title, description, price, discountPrice, category, stock, brand, images: uploadedImages }, { new: true });
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.status(200).json({ success: true, product });
    } catch (error) {
        next(error);
    }
}

// delete product
export const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ success: false, message: 'Invalid product ID' });
        }
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }
        res.status(200).json({ success: true, message: 'Product deleted successfully' });
    } catch (error) {
        next(error);
    }
}
