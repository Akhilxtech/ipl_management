import { Router } from "express";
import * as controller from "../controller/auth.controller.js"
import { authenticate } from "../middleware/auth.middleware.js";
const router=Router();


// public routes
router.post("/register",controller.register);
router.post("/verify-email/:token",controller.verifyEmail);
router.post("/login",controller.login);
router.post("/forgot-password",controller.forgotPassword);
router.post("/reset-password/:token",controller.resetPassword);
router.post("/refresh-token",controller.newAccessToken);

// protected routes
// router.use(authenticate)
router.post("/logout",authenticate,controller.logout);
router.get("/profile",authenticate,controller.getMe);
// router.post("/avatar",upload.single("avatar"), controller.uploadAvatar)

export default router