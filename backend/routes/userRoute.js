import {Router} from "express";
import { getProfile, login, register } from "../controllers/userController.js";
import { authenticate } from "../middlewares/authenticateMiddleware.js";

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile',authenticate, getProfile);

export default router;