import Cart from "../../models/cart.js";
import Order from "../../models/order.js";
import Product from "../../models/product.js";
import User from "../../models/user.js";

export const createOrder = async (req,res,next)=>{
    try{
        const userId = req.user._id;
        const cartId = req.params.cartId;

        const {shippingAddress,paymentMethod} = req.body;
        if(!shippingAddress || !paymentMethod){
            return res.status(400).json({message: "Shipping address and payment method are required"});
        }

        const cart = await Cart.findById(cartId).populate("items.product");
        if(!cart){
            return res.status(404).json({message: "Cart not found"});
        }
        
        const {shippingPrice, taxPrice, totalPrice} = calculateTotalOrderPrice(cart.items);

        const orderItems = cart.items.map((item) => ({
            products: item.product._id,
            title: item.product.title,
            price: item.product.price,
            quantity: item.quantity
        }));

        const order = new Order({
            user: userId,
            orderItems,
            shippingAddress,
            paymentMethod,
            shippingPrice,
            taxPrice,
            totalPrice
        });
        order.orderStatus = paymentMethod === 'CashOnDelivery' ? 'pending' : 'processing';

        await order.save();

        // Update product stock
        for (const item of cart.items) {
            const product = await Product.findById(item.product._id);
            if (product) {
                product.stock -= item.quantity;
                await product.save();
            }
        }

        // clear the carts
        await Cart.findByIdAndDelete(cartId);

        res.status(201).json({message: "Order created successfully", order});
      
    }catch(error){
        next(error)
    }
};

// get all orders for a user
export const getUserOrders = async (req,res,next)=>{
    try{
        const userId = req.user._id;
        const orders = await Order.find({user: userId}).populate("orderItems.products");
        res.status(200).json({message: "Orders fetched successfully", orders});
    }catch(error){
        next(error)
    }
};
