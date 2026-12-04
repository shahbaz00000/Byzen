import jwt from 'jsonwebtoken';

export const isAuthenticated = (req, res, next) => {
    const header = req.headers.authorization;
    const bearerToken = header && header.startsWith('Bearer ')
        ? header.slice('Bearer '.length)
        : null;
    const token = req.cookies?.accessToken || bearerToken;

    if (!token) {
        return res.status(401).json({ success: false, errorMessage: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        if (!decoded.id || !decoded.userType) {
            return res.status(401).json({ success: false, errorMessage: 'Unauthorized' });
        }

        req.userId = decoded.id;
        req.userType = decoded.userType;
        next();
    } catch {
        return res.status(401).json({ success: false, errorMessage: 'Unauthorized' });
    }
}

export const isSeller = (req, res, next) => {
    if (req.userType !== 'seller') {
        return res.status(403).json({ success: false, errorMessage: 'Forbidden: Access is allowed only for sellers' });
    }
    next();
}

export const isCustomer = (req, res, next) => {
    if (req.userType !== 'customer') {
        return res.status(403).json({ success: false, message: 'Forbidden: Access is allowed only for customers' });
    }
    next();
}