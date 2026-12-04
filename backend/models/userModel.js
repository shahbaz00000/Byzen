import mongoose from 'mongoose';

const userSchema = mongoose.Schema({
    username:{
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 30
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/\S+@\S+\.\S+/, 'is invalid']
    },
    password:{
        type: String,
        required: true,
        minlength: 6,
        maxlength: 100,
        select: false // Exclude password from query results by default
    },
    refreshTokenHash:{
        type: String,
        select:false
    },
    avatar:{
        type: String,
    },
    userType:{
        type: String,
        enum:["seller","buyer","customer","admin"],
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    isActive:{
        type: Boolean,
        default: true
    },
    isVerified:{
        type: Boolean,
        default: false
    }
},{
    timestamps: true
});

// creating a compound index on email field to ensure uniqueness and improve query performance
userSchema.index({ email: 1 });

const User = mongoose.model('User', userSchema);
export default User;