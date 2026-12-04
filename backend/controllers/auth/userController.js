import User from '../../models/userModel.js';
import { generateAccessToken, generateRefreshToken } from '../../utils/token.js';
import { hashPassword, comparePassword} from '../../utils/password.js';
import { setAuthCookies,clearAuthCookies } from '../../utils/cookies.js';
import {hashToken} from "../../utils/tokenHash.js";
import jwt from "jsonwebtoken";

// register user controller
export const registerUser = async (req, res, next) => {
    try{
        const {username,email,password,userType} = req.body;
        if(!username || !email || !password){
            return res.status(400).json({success:false,errorMessage:"All fields are required"});
        }
        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({email: normalizedEmail});
        if(existingUser){
            return res.status(400).json({success:false,errorMessage:"User already exists"});
        }

        const hashedPassword = await hashPassword(password);
        const user = await new User({
            username,
            email: normalizedEmail,
            password: hashedPassword,
            userType
        });
 
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        const hashedRefreshToken = await hashToken(refreshToken);
        user.refreshTokenHash = hashedRefreshToken;
        user.isVerified = true; // Set isVerified to true for new users
        await user.save();

        await setAuthCookies(res, accessToken, refreshToken);

        res.status(201).json({
          success: true,
          message: "User registered successfully",
          userType: user.userType,
          accessToken: accessToken,
        });
      }catch(error){
        next(error);
    }
};

// login user controller
export const login = async (req, res, next) => {
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({success:false,errorMessage:"All fields are required"});
        }
        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({email: normalizedEmail}).select("+password +refreshTokenHash");
        if(!user){
            return res.status(400).json({success:false,errorMessage:"Invalid credentials"});
        }
        const isMatch = await comparePassword(password, user.password);
        if(!isMatch){
            return res.status(400).json({success:false,errorMessage:"Invalid credentials"});
        }

        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);
        const hashedRefreshToken = await hashToken(refreshToken);
        user.refreshTokenHash = hashedRefreshToken;
        user.isVerified = true; // Set isVerified to true upon successful login
        await user.save();
        await setAuthCookies(res, accessToken, refreshToken);
        res.status(200).json({
          success: true,
          message: "User logged in successfully",
          userType: user.userType,
          accessToken: accessToken,
        });
    } catch(error){
        next(error);
    }
}

// refresh acces token
export const refreshAccessToken = async (req, res, next) => {
  console.log("Refresh token endpoint hit");
  try {
    const refreshToken = req.cookies.refreshToken;
    console.log("Refresh token from cookies:", refreshToken);

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        errorMessage: "Refresh token missing",
      });
    }
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET
    );

    const user = await User.findById(decoded.id)
      .select("+refreshTokenHash");

    if (!user || user.refreshTokenHash !== hashToken(refreshToken)) {
      clearAuthCookies(res);

      return res.status(401).json({
        success: false,
        errorMessage: "Invalid or expired session",
      });
    }

    // Rotate both tokens
    const newAccessToken = generateAccessToken(user);
    const newRefreshToken = generateRefreshToken(user);

    const refreshTokenHash = hashToken(newRefreshToken);

    await User.findByIdAndUpdate(user._id, {
      $set: { refreshTokenHash }, 
    }, { new: true });

    await user.save();

    setAuthCookies(res, newAccessToken, newRefreshToken);

    return res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      userType: user.userType,
      accessToken: newAccessToken,
    });

  } catch (error) {
    clearAuthCookies(res);

    if (
      error.name === "TokenExpiredError" ||
      error.name === "JsonWebTokenError"
    ) {
      return res.status(401).json({
        success: false,
        errorMessage: "Invalid or expired refresh token",
      });
    }

    next(error);
  }
};

export const logout = async (req, res, next) => {
  console.log("Logout endpoint hit");
  try{
    const id = req.userId
    const refreshToken = req.cookies.refreshToken;
    console.log("User ID from request:", id);
    console.log("Refresh token from cookies:", refreshToken);
    if(!id || !refreshToken){
      return res.status(501).json({success:false,errorMessage:"userId and refresh token are required"})
    }

    const user = await User.findById(id).select("+refreshTokenHash");

    if(!user){
      return res.status(404).json({success:false,errorMessage:"User not found"})
    }

    if(user.refreshTokenHash === hashToken(refreshToken)){
      await User.findByIdAndUpdate(id, {
        $unset: { refreshTokenHash: 1 }
      }, { new: true });
      clearAuthCookies(res);
    }

    res.status(200).json({success:true,message:"Logged out successfully"})
  
  }catch(error){
    console.log(error.message)
    next(error)
  }

}