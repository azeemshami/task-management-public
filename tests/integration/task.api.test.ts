import request from 'supertest';
import app from '../../src/app';
import { Task } from '../../src/models/Task';
import { User } from '../../src/models/User';
import mongoose from 'mongoose';

jest.mock('../../src/models/Task');
jest.mock('../../src/models/User');
jest.mock('../../src/middleware/auth', () => ({
  authenticate: (req: any, res: any, next: any) => {
    req.userId = '507f1f77bcf86cd799439011';
    next();
  },
}));

describe('Task API Integration Tests', () => {
  let authToken: string;
  let userId: string;

  beforeAll(async () => {
    userId = '507f1f77bcf86cd799439011';
    authToken = 'mock-jwt-token';
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const mockTask = {
        _id: '507f1f77bcf86cd799439012',
        title: 'New Task',
        description: 'Task Description',
        status: 'pending',
        priority: 'medium',
        createdBy: userId,
        belongsTo: userId,
        populate: jest.fn().mockReturnThis(),
      };

      (Task.create as jest.Mock).mockResolvedValue(mockTask);
      (Task.findById as jest.Mock).mockReturnValue({
        populate: jest.fn().mockReturnValue(mockTask),
      });

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'New Task',
          description: 'Task Description',
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toBeDefined();
    });
  });

  describe('GET /api/tasks', () => {
    it('should get all tasks', async () => {
      const mockTasks = [
        {
          _id: '507f1f77bcf86cd799439012',
          title: 'Task 1',
          belongsTo: userId,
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

      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data.items)).toBe(true);
      expect(response.body.data.pagination).toMatchObject({
        page: 1,
        limit: 10,
        total: mockTasks.length,
      });
    });
  });
});

