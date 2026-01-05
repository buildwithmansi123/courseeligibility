import express, { type Request, type Response, type NextFunction } from "express"; 
import jwt from 'jsonwebtoken';
import { Router } from "express";

const router: Router = Router();

router.post('/login', (req: Request, res: Response, next: NextFunction) => {
    try {
        const { username, password } = req.body;

        const userPayload = {
            username: username,
            role: 'admin'
        };

        const token = jwt.sign(userPayload, 'YOUR_SECRET_KEY', {
            expiresIn: '1h'
        });

        res.status(200).json({
            success: true,
            token: `Bearer ${token}`
        });
    } catch (error) {
        next(error);
    }
});

export default router;