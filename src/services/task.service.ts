import { Task } from "../models/Task";
import { TaskStatus, TaskPriority, ITask } from "../types";

export class TaskService {
  async createTask(data: {
    title: string;
    description: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
    userId: string;
  }) {
    const task = await Task.create({
      title: data.title,
      description: data.description,
      status: data.status || TaskStatus.PENDING,
      priority: data.priority || TaskPriority.MEDIUM,
      dueDate: data.dueDate,
      createdBy: data.userId,
      belongsTo: data.userId,
    });

    return await Task.findById(task._id)
      .populate("createdBy", "name email")
      .populate("belongsTo", "name email");
  }

  async getAllTasks(
    userId: string,
    filters?: {
      status?: string;
      priority?: string;
      page?: number;
      limit?: number;
    }
  ) {
    const query: any = {
      belongsTo: userId,
      deletedAt: null,
    };

    if (filters?.status) {
      query.status = filters.status;
    }

    if (filters?.priority) {
      query.priority = filters.priority;
    }

    const page = filters?.page && filters.page > 0 ? filters.page : 1;
    const limit = filters?.limit && filters.limit > 0 ? filters.limit : 10;
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Task.find(query)
        .populate("createdBy", "name email")
        .populate("belongsTo", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Task.countDocuments(query),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return {
      items,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    };
  }

  async getTaskById(taskId: string, userId: string) {
    const task = await Task.findOne({
      _id: taskId,
      belongsTo: userId,
      deletedAt: null,
    })
      .populate("createdBy", "name email")
      .populate("belongsTo", "name email");

    if (!task) {
      throw new Error("Task not found");
    }

    return task;
  }

  async updateTask(taskId: string, userId: string, updates: Partial<ITask>) {
    const task = await Task.findOne({
      _id: taskId,
      belongsTo: userId,
      deletedAt: null,
    });

    if (!task) {
      throw new Error("Task not found");
    }

    Object.assign(task, updates);
    await task.save();

    return await Task.findById(task._id)
      .populate("createdBy", "name email")
      .populate("belongsTo", "name email");
  }

  async deleteTask(taskId: string, userId: string) {
    const task = await Task.findOne({
      _id: taskId,
      belongsTo: userId,
      deletedAt: null,
    });

    if (!task) {
      throw new Error("Task not found");
    }

    task.deletedAt = new Date();
    await task.save();

    return task;
  }

  async restoreTask(taskId: string, userId: string) {
    const task = await Task.findOne({
      _id: taskId,
      belongsTo: userId,
      deletedAt: { $ne: null },
    });

    if (!task) {
      throw new Error("Task not found or not deleted");
    }

    task.set("deletedAt", null);
    await task.save();

    return await Task.findById(task._id)
      .populate("createdBy", "name email")
      .populate("belongsTo", "name email");
  }

  async toggleTaskStatus(taskId: string, userId: string, status?: TaskStatus) {
    const task = await Task.findOne({
      _id: taskId,
      belongsTo: userId,
      deletedAt: null,
    });

    if (!task) {
      throw new Error("Task not found");
    }

    if (status) {
      task.status = status;
    } else {
      task.status =
        task.status === TaskStatus.COMPLETED
          ? TaskStatus.PENDING
          : TaskStatus.COMPLETED;
    }

    await task.save();

    return await Task.findById(task._id)
      .populate("createdBy", "name email")
      .populate("belongsTo", "name email");
  }
}
