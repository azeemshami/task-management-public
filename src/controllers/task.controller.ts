import { Request, Response, NextFunction } from "express";
import { TaskService } from "../services/task.service";
import { sendSuccess } from "../utils/response";

const taskService = new TaskService();

export const createTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    const task = await taskService.createTask({
      ...req.body,
      userId,
    });
    sendSuccess(res, task, 201);
  } catch (error: any) {
    next(error);
  }
};

export const getAllTasks = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    type TaskQuery = {
      status?: string;
      priority?: string;
      page?: number;
      limit?: number;
    };
    const { status, priority, page, limit } = req.query as TaskQuery;
    const tasks = await taskService.getAllTasks(userId, {
      status,
      priority,
      page,
      limit,
    });
    sendSuccess(res, tasks);
  } catch (error: any) {
    next(error);
  }
};

export const getTaskById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    const task = await taskService.getTaskById(req.params.id, userId);
    sendSuccess(res, task);
  } catch (error: any) {
    next(error);
  }
};

export const updateTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    const task = await taskService.updateTask(req.params.id, userId, req.body);
    sendSuccess(res, task);
  } catch (error: any) {
    next(error);
  }
};

export const deleteTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    await taskService.deleteTask(req.params.id, userId);
    sendSuccess(res, { message: "Task deleted successfully" });
  } catch (error: any) {
    next(error);
  }
};

export const restoreTask = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    const task = await taskService.restoreTask(req.params.id, userId);
    sendSuccess(res, task);
  } catch (error: any) {
    next(error);
  }
};

export const toggleTaskStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.userId!;
    const task = await taskService.toggleTaskStatus(
      req.params.id,
      userId,
      req.body.status
    );
    sendSuccess(res, task);
  } catch (error: any) {
    next(error);
  }
};
