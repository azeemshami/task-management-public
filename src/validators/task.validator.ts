import { z } from "zod";
import { TaskStatus, TaskPriority } from "../types";

export const createTaskSchema = z.object({
  body: z.object({
    test: z.object({}).optional(),
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(TaskPriority).optional(),
    dueDate: z
      .string()
      .optional()
      .transform((val) => (val ? new Date(val) : undefined)),
  }),
});

export const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    description: z.string().min(1).optional(),
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(TaskPriority).optional(),
    dueDate: z
      .string()
      .optional()
      .transform((val) => (val ? new Date(val) : undefined)),
  }),
  params: z.object({
    id: z.string().min(1, "Task ID is required"),
  }),
});

export const getTaskSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Task ID is required"),
  }),
});

export const listTasksSchema = z.object({
  query: z.object({
    status: z.nativeEnum(TaskStatus).optional(),
    priority: z.nativeEnum(TaskPriority).optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

export const toggleTaskStatusSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Task ID is required"),
  }),
  body: z.object({
    status: z.nativeEnum(TaskStatus).optional(),
  }),
});

export const restoreTaskSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Task ID is required"),
  }),
});
