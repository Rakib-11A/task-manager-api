import { NextFunction, Request, Response } from "express";
import { JwtUtil } from "../utils/jwt.utils";

declare global {
    namespace Express {
        interface Request {
            user?: {
                userId: number;
                email: string;
                role: string;
            }
        }
    }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const token = req.headers.authorization?.replace('Bearer ','');
        if(!token){
            return res.status(401).json({
                success: false,
                message: 'Authentication failed',
            })
        }

        const decoded = JwtUtil.verifyToken(token);
        req.user = decoded;
        next();
    }catch(error){
        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token',
        });
    }
}