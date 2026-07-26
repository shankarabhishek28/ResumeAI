const userModel = require("../models/user.model");
const refreshTokenModel = require("../models/refreshToken.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { generateRefreshToken, generateAccessToken } = require("../utils/token.util");

const isProduction = process.env.NODE_ENV === "production" || !!process.env.RENDER;

const getCookieOptions = (maxAge) => ({
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    ...(maxAge ? { maxAge } : {})
});

/**
 * 
 * @name registerUserController
 * @description Register a new user
 * @access Public
 */

const registerUserController = async (req, res) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({
            message: "Please fill the credentials"
        })
    }
    const isUserAlreadyExist = await userModel.findOne({
        $or: [{ username }, { email }]
    })
    if (isUserAlreadyExist) {
        return res.status(400).json({
            message: "Account Already Exist with this Email or Username!"
        })
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await userModel.create({
        username,
        email,
        password: hash
    })
    const accessToken = generateAccessToken({ id: user._id, username: user.username })
    const refreshToken = generateRefreshToken({ id: user._id });
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await refreshTokenModel.deleteMany({ userId: user._id });
    await refreshTokenModel.create({
        userId: user._id,
        token: hashedRefreshToken
    });
    res.cookie("accessToken", accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie("refreshToken", refreshToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));
    res.status(201).json({
        user: {
            id: user._id, username: user.username, email: user.email
        }
    })
}

/**
 * @name loginHandler
 * @description login a user 
 * @access public 
 */
const loginHandler = async (req, res) => {
    const { email, password } = req.body
    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
        return res.status(400).json({
            message: "Invalid Password!"
        })
    }
    const accessToken = generateAccessToken({id:user._id,username:user.username});
    const refreshToken = generateRefreshToken({id:user._id});
    await refreshTokenModel.deleteMany({ userId: user._id });
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10)
    await refreshTokenModel.create({
        userId: user._id,
        token: hashedRefreshToken
    });
    res.cookie("accessToken", accessToken, getCookieOptions(15 * 60 * 1000));
    res.cookie("refreshToken", refreshToken, getCookieOptions(7 * 24 * 60 * 60 * 1000));
    res.status(201).json({
        message: "User Logged In Successfully", user: {
            id: user._id, username: user.username, email: user.email
        }
    });
}


async function logoutHandler(req, res) {
    const token0 = req.cookies?.refreshToken;
    try {
        const token = jwt.verify(token0, process.env.JWT_REFRESH_SECRET);
        await refreshTokenModel.deleteOne({userId:token.id});
    } catch (err) {
        return res.status(401).json({message:"Unauthorized Request!"})
    }
    res.clearCookie("accessToken", getCookieOptions());
    res.clearCookie("refreshToken", getCookieOptions());
    res.status(200).json({
        message: "Logout SuccessFul!"
    })
}

/**
 * @name refreshTokenHandler
 * @description Refresh the access token
 * @access Public
 */
const refreshTokenHandler = async (req, res) => {
    console.log("Refresh endpoint hit");

    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken){
        console.log('refresh token ni mila')
        return res.status(401).json({message:"Unauthrised Request!"})
    }
    try {
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const tokenData  = await refreshTokenModel.findOne({userId:decoded.id});
        if(!tokenData){
            console.log('token data ni mila')
            return res.status(401).json({message:"Unauthorized Request!"})
        }
        const isRefreshTokenCorrect = await bcrypt.compare(refreshToken,tokenData.token);
        if(!isRefreshTokenCorrect){
            console.log('isRefreshTOKen correct is false')
            return res.status(401).json({message:"Unauthorized Request!"})
        }
        const user = await userModel.findById(tokenData.userId);
        if(!user){
            console.log('user not found')
            return res.status(401).json({message:"Unauthorized Request!"})
        }
        const accessToken = generateAccessToken({id:user._id,username:user.username});
        res.cookie("accessToken", accessToken, getCookieOptions(15 * 60 * 1000));
        res.status(200).json({message:"Access Token Refreshed Successfully!"})
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired refresh token" });
    }    
}

/**
 * @name getMeHandler
 * @description Return the currently logged-in user (requires valid JWT cookie).
 * `req.user` is set by `authUser` middleware before this runs.
 */
async function getMeHandler(req, res) {
    const user = await userModel.findById(req.user.id);
    res.status(200).json({
        user: {
            id: user._id,
            username: user.username,
            email: user.email

        }
    })

}

module.exports = { registerUserController, loginHandler, logoutHandler, getMeHandler, refreshTokenHandler };