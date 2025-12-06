import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { asyncHandler } from "../utils/asyncHandler";

const authService = new AuthService;

// export class AuthController {
    export const register = asyncHandler(async (req: Request, res: Response)=> {
    const result = await authService.register(req.body);
        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            data: result
        });
    });
    export const login = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.login(req.body);
        res.status(200).json({
            success: true,
            message: 'Login successfully',
            data: result,
        });
    });
    export const getProfile = asyncHandler(async (req: Request, res: Response) => {
        res.status(200).json({
            success: true,
            message: 'Profile retrieved successfully',
            data: req.user,
        });
    });
// }
