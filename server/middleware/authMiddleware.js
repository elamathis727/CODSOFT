const { verifyToken } = require('../config/jwt');

const protect = (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        res.status(401);
        return next(new Error('Not authorized, no token'));
    }

    const decoded = verifyToken(token);
    
    if (!decoded) {
        res.status(401);
        return next(new Error('Not authorized, token failed'));
    }

    req.user = { id: decoded.id };
    next();
};

module.exports = { protect };
