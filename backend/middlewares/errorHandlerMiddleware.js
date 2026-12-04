const errorHandler = (err,req,res,next)=>{
    const statusCode = err.statusCode || 500;
    console.error(err.stack);
    res.status(statusCode).json({
        success: false,
        errorMessage: err.message,
        stack: process.env.NODE_ENV === 'production' ? null : err.stack
    });
}

export default errorHandler;