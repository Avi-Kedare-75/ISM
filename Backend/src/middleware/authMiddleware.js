const jwt = require('jsonwebtoken');
const {User} = require('../schema/userSchema')

async function authMiddleware(req, res, next) {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                msg: "Login required"
            });
        }

        const decoded = jwt.verify(
            token,
            process.env.SECRET
        );
        const user = await User.findById(decoded._id).select("-password");

        if(!user)
        {
             return res.status(401).json({msg: "User not found"});
        }
        req.user=user;

        next();

    } catch (error) {
        return res.status(401).json({
            msg: "Invalid or expired token"
        });
    }
}

module.exports = authMiddleware;
