import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import * as authService from './auth.service';

export const register = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.registerStudentService(req.body);
    res.status(201).json(new ApiResponse(201, 'Registration successful', result));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
    const result = await authService.loginUserService(req.body);
    res.status(200).json(new ApiResponse(200, 'Login successful', result));
});
