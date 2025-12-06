import { NextFunction, Request, Response } from "express"

export const authorize = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if(!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Authentication failed',
            });
        }
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                success: false,
                message: 'You do not have permission to perform this action',
            })
        }
        next();
    }

}