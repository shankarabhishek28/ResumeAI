const {Router} = require('express');
const authController = require('../controllers/auth.controller');
const { authUser } = require('../middlewares/auth.middleware');
const authRouter = Router();
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register",authController.registerUserController);

/**
 * @route Login
 * @description Api that lets you hit login endpoint
 * @access public 
 */


authRouter.post("/login",authController.loginHandler);


/**
 * @route GET /api/auth/logout
 * @description Api that lets you hit logout endpoint add token in blackList
 * @access public 
 */


authRouter.post("/logout",authController.logoutHandler);
/**
 * @route POST /api/auth/refresh-token
 * @description Refresh the access token
 * @access Public
 */
authRouter.post("/refresh-token",authController.refreshTokenHandler);
/**
 * @route GET /api/auth/get-me
 * @description Returns the logged-in user's profile (requires `token` cookie + valid JWT).
 * @access Private (protected by authUser middleware)
 */

authRouter.get("/get-me", authUser, authController.getMeHandler);

module.exports = authRouter