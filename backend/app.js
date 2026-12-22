import dotenv from 'dotenv';
dotenv.config();

// internal imports
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

// external imports
import connectDB from './config/db.js';
import sellerRoutes from './routes/seller/productRoute.js';
import authRoutes from "./routes/auth/userRoute.js"
import productRoutes from './routes/customer/productRoute.js';
import cartRoutes from './routes/customer/cartRoutes.js';
import categoryRoutes from './routes/seller/categoryRoute.js';
import addressRoutes from './routes/customer/addressRoutes.js';
import orderRoutes from './routes/customer/orderRoutes.js';

// middlewares
const app = express();
app.use(cors({
  origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());

// Request logging
app.use(morgan("dev"));

// Parse JSON request body
app.use(express.json({ limit: "10mb" }));

// Parse URL-encoded data
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());

// Basic rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
});

app.use("/api/v1", limiter);
app.use("/api/v1", sellerRoutes);
app.use("/api/v1", authRoutes);
app.use("/api/v1", productRoutes);
app.use("/api/v1", cartRoutes);
app.use("/api/v1", categoryRoutes);
app.use("/api/v1", addressRoutes);
app.use("/api/v1", orderRoutes);
// test routes
app.get('/test', (req, res) => {
    res.send('API is working');
});

// server start 
const serverStart = async () => {
    try {
        // coonet to database
        await connectDB();
        // server start
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
        });
        }catch (error) {
        console.error('Error starting the server:', error);
        process.exit(1); // Exit the process with an error code
    }
}
serverStart();



