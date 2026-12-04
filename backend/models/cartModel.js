import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
        min:1
    },
    },{_id:false});

const cartSchema = new mongoose.Schema(
  {
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    items: [cartItemSchema]
}, {
    timestamps: true
});

// Create a unique index on the customer field to ensure that each customer can have only one cart
cartSchema.index({ customer: 1 }, { unique: true });

const Cart = mongoose.model("Cart", cartSchema);

export default Cart;