import Product from '../../models/productModel.js';
import mongoose from 'mongoose';

export const getProducts = async (req, res) => {
    const filter = {isActive: true};
    try {
        if(req.query.category){
            if(!mongoose.isValidObjectId(req.query.category)){
                return res.status(400).json({success:false,message:"Invalid category ID"});
            }
            filter.category = req.query.category;  
        }
        if(req.query.search){
            const search = req.query.search.trim().slice(0,100);
            filter.title = {$regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i'};
        }
        const products = await Product.find(filter)
        .populate('category')
        .populate('seller', 'name')
        .sort({ createdAt: -1 })

        res.status(200).json({ message: "Products retrieved successfully",products: products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
// get single product
export const getProductById = async (req, res,next) => {
    try{
        const id = req.params.id;
        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({success:false,message:"Invalid product ID"});
        }
        const product = await Product.findById(id).populate('category').populate('seller', 'name');
        if(!product){
            return res.status(404).json({success:false,message:"Product not found"});
        }
        res.status(200).json({ message: "Product retrieved successfully", product: product });

    }catch(error){
        next(error);
    }
}