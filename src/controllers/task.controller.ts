import e, { Request, Response } from "express";
import { TaskService } from "../services/task.service";
import { asyncHandler } from "../utils/asyncHandler";

const taskService = new TaskService();

export const createTask = asyncHandler(async (req: Request, res: Response) => {
    const task = await taskService.createTask(req.user!.userId, req.body);
    res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: task
    })
});

export const getAllTask = asyncHandler( async (req: Request, res: Response) => {
    const tasks = await taskService.getAllTask(req.user!.userId, req.user!.role);
    res.status(200).json({
        success: true,
        message: 'Tasks retrieved successfully',
        data: tasks,
    });
});

export const getTaskById = asyncHandler(async (req: Request, res: Response) => {
    const task = await taskService.getTaskById(
        Number(req.params.id),
        req.user!.userId,
        req.user!.role
    );

    if(!task){
        return res.status(404).json({
            success: false,
            message: 'Task not found',
        });
    }

    res.status(200).json({
        success: true,
        message: 'Task retrieved successfully',
        data: task,
    })
});

export const updateTask = asyncHandler(async (req: Request, res: Response) => {
    const task = await taskService.updateTask(
        Number(req.params.id),
        req.user!.userId,
        req.user!.role,
        req.body
    )

    res.status(200).json({
        success: true,
        message: 'Task updated successfully',
        data: task
    })
});

export const deleteTask = asyncHandler(async (req: Request, res: Response) => {
    const deleted = await taskService.deleteTask(
        Number(req.params.id),
        req.user!.userId,
        req.user!.role
    );

    if(!deleted) {
        return res.status(404).json({
            success: false,
            message: 'Task not found or you do not have permission',
        });
    }

    res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
    });
});