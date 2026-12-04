import mongoose from "mongoose";

const connectDB = async (next)=>{
    try{
        const connection = await mongoose.connect('mongodb://127.0.0.1:27017/byzen');
        console.log(`MongoDB Connected:${connection.connection.host}`);
    }catch(error){
        console.error("Error connecting to MongoDB:", error);
        throw error; // Rethrow the error to be handled by the caller
    }
}

export default connectDB;