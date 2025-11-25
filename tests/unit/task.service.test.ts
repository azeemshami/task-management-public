import { TaskService } from "../../src/services/task.service";
import { Task } from "../../src/models/Task";
import { TaskStatus, TaskPriority } from "../../src/types";

jest.mock("../../src/models/Task");

describe("TaskService", () => {
  let taskService: TaskService;
  const mockUserId = "507f1f77bcf86cd799439011";

  beforeEach(() => {
    taskService = new TaskService();
    jest.clearAllMocks();
  });

  describe("createTask", () => {
    it("should create a task with default values", async () => {
      const mockTask = {
        _id: "507f1f77bcf86cd799439012",
        title: "Test Task",
        description: "Test Description",
        status: TaskStatus.PENDING,
        priority: TaskPriority.MEDIUM,
        createdBy: mockUserId,
        belongsTo: mockUserId,
        save: jest.fn(),
        populate: jest.fn().mockReturnThis(),
      };

      (Task.create as jest.Mock).mockResolvedValue(mockTask);
      (Task.findById as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue(mockTask),
      });

      const result = await taskService.createTask({
        title: "Test Task",
        description: "Test Description",
        userId: mockUserId,
      });

      expect(Task.create).toHaveBeenCalledWith({
        title: "Test Task",
        description: "Test Description",
        status: TaskStatus.PENDING,
        priority: TaskPriority.MEDIUM,
        createdBy: mockUserId,
        belongsTo: mockUserId,
      });
      expect(result).toBeDefined();
    });
  });

  describe("getAllTasks", () => {
    it("should return all tasks for a user", async () => {
      const mockTasks = [
        {
          _id: "507f1f77bcf86cd799439012",
          title: "Task 1",
          belongsTo: mockUserId,
          deletedAt: null,
        },
      ];

      const mockQuery = {
        populate: jest.fn().mockReturnThis(),
        sort: jest.fn().mockReturnThis(),
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockResolvedValue(mockTasks),
      };

      (Task.find as jest.Mock).mockReturnValue(mockQuery);
      (Task.countDocuments as jest.Mock).mockResolvedValue(mockTasks.length);

      const result = await taskService.getAllTasks(mockUserId, {
        page: 1,
        limit: 10,
      });

      expect(Task.find).toHaveBeenCalledWith({
        belongsTo: mockUserId,
        deletedAt: null,
      });
      expect(mockQuery.sort).toHaveBeenCalledWith({ createdAt: -1 });
      expect(mockQuery.skip).toHaveBeenCalledWith(0);
      expect(mockQuery.limit).toHaveBeenCalledWith(10);
      expect(result.items).toEqual(mockTasks);
      expect(result.pagination).toMatchObject({
        total: mockTasks.length,
        page: 1,
        limit: 10,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      });
    });
  });

  describe("getTaskById", () => {
    it("should return a task by id", async () => {
      const taskId = "507f1f77bcf86cd799439012";
      const mockTask = {
        _id: taskId,
        title: "Test Task",
        belongsTo: mockUserId,
        deletedAt: null,
      };

      const secondPopulate = jest.fn().mockResolvedValue(mockTask);
      const firstPopulate = jest.fn().mockReturnValue({
        populate: secondPopulate,
      });
      (Task.findOne as jest.Mock).mockReturnValue({
        populate: firstPopulate,
      });

      const result = await taskService.getTaskById(taskId, mockUserId);

      expect(result).toEqual(mockTask);
    });

    it("should throw error if task not found", async () => {
      const secondPopulate = jest.fn().mockResolvedValue(null);
      const firstPopulate = jest.fn().mockReturnValue({
        populate: secondPopulate,
      });
      (Task.findOne as jest.Mock).mockReturnValue({
        populate: firstPopulate,
      });

      await expect(
        taskService.getTaskById("invalid", mockUserId)
      ).rejects.toThrow("Task not found");
    });
  });
});
