import { Router } from 'express';
import { SellerRegisteration, UserLogin, UserRegisteration, verifyUser } from '../controller/auth.controller.js';
const router = Router();
router.post('/user-register', UserRegisteration);
router.post('/seller-register', SellerRegisteration);
router.post('/verify-user', verifyUser);
router.post('/user-login',UserLogin);
export default router;

