import express from 'express';
import { verifyToken } from '@/middlewares/jwt-auth.js';
import { userRegister, userLogin, refreshToken, userLogout } from '@/module/User/controllers/users-controllers.js';

const router = express.Router();

router.post('/user/register', userRegister);
router.post('/user/login', userLogin);
router.post('/user/refreshToken', refreshToken)
router.post('/user/logout', verifyToken, userLogout)

export default router;