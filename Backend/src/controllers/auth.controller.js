const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const tokenBlackListModel = require('../models/blacklist.model')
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
    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(201).json({user:{
        id:user._id,username:user.username,email:user.email
    }})//201 when we make any new resource 
}

/**
 * @name loginHandler
 * @description login a user 
 * @access public 
 */
const loginHandler = async (req, res) => {
    const { email, password } = req.body
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }
    const isPasswordCorrect = await bcrypt.compare(password,user.password);
    if(!isPasswordCorrect){
        return res.status(400).json({
            message:"Invalid Password!"
        })
    }
    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(201).json({message:"User Logged In Successfully", user:{
        id:user._id,username:user.username,email:user.email
    }});
}


async function logoutHandler(req, res) {
    const token = req.cookies?.token;
    if(token){
        await tokenBlackListModel.create({token})
    }
    res.clearCookie("token");
    res.status(200).json({
        message:"Logout SuccessFul!"
    })
}

/**
 * @name getMeHandler
 * @description Return the currently logged-in user (requires valid JWT cookie).
 * `req.user` is set by `authUser` middleware before this runs.
 */
async function getMeHandler(req, res) {
    const user = await userModel.findById(req.user.id);
    res.status(200).json({
        user:{
            id:user._id,
            username:user.username,
            email:user.email

        }
    })
   
}

module.exports = { registerUserController, loginHandler, logoutHandler, getMeHandler };