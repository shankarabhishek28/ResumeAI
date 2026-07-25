const jwt = require("jsonwebtoken");




async function authUser(req, res, next) {
    const token = req.cookies.accessToken
    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        })
    }
    // const isTokenBlackListed = await tokenBlackListModel.findOne({ token });
    // if (isTokenBlackListed) {
    //     return res.status(401).json({
    //         message: 'Invalid Token'
    //     })
    // }
    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        req.user = decoded
        next()
    } catch (err) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }

}

module.exports = { authUser };