import { Router } from "express";
// import { AuthController } from "../controllers/auth.controller";
import * as authController from '../controllers/auth.controller'
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();
// const authController = new AuthController

router.post('/register', authController.register)
router.post('/login', authController.login);
router.get('/profile', authenticate, authController.getProfile)

export default router;