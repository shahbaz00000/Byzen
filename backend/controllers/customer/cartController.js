import Product from "../../models/productModel.js";
import Cart from "../../models/cartModel.js";
import mongoose from "mongoose";

// import { calculateCartTotals } from "../utils/calculateTotalOrderPrice.js";

// ADD TO CART
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await Product.findOne({
      _id: productId,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const cartQuantity = Number(quantity);

    if (cartQuantity > product.stock) {
      return res.status(400).json({
        success: false,
        message: "Insufficient product stock",
      });
    }

    let cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      cart = new Cart({
        user: req.user._id,
        items: [],
      });
    }

    const existingItem = cart.items.find((item) =>
      item.product.equals(productId)
    );

    if (existingItem) {
      const newQuantity =
        existingItem.quantity + cartQuantity;

      if (newQuantity > product.stock) {
        return res.status(400).json({
          success: false,
          message: "Requested quantity exceeds available stock",
        });
      }

      existingItem.quantity = newQuantity;
    } else {
      cart.items.push({
        product: product._id,
        quantity: cartQuantity,
      });
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Product added to cart successfully",
      cart,
    });

  } catch (error) {
    next(error);
  }
};


// get cart items
export const getCartItems = async (req, res,next) => {
    try{
        const userId = req.user._id;
        const cart = await Cart.findOne({ customer: userId }).populate('items.product');
        if(!cart){
            return res.status(200).json({success:true,message:"Cart is empty", data: []});
        }
        const { subTotal, totalDiscount, total } = calculateSubAndDiscount(cart.items);

        res.status(200).json({success:true, data: cart.items, subTotal, totalDiscount, total});
    }catch(error){
        next(error);
    }
};

// product remove from cart
export const removeFromCart = async (req, res,next) => {
    try{
        const productId = req.params.productId;
        const userId = req.user._id;

        if(!mongoose.isValidObjectId(productId)){
            return res.status(400).json({success:false,message:"Invalid product ID"});
        }
        const cart = await Cart.findOne({ customer: userId });

        if(!cart){
            return res.status(404).json({success:false,message:"Cart not found"});
        }

        cart.items = cart.items.filter(item => item.product.toString() !== productId);
        await cart.save();
        res.status(200).json({success:true,message:"Product removed from cart successfully"});
    }catch(error){
        next(error);
    }
};
