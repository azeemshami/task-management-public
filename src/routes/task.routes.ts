import { Router } from "express";
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
  restoreTask,
  toggleTaskStatus,
} from "../controllers/task.controller";
import { authenticate } from "../middleware/auth";
import { validate } from "../middleware/validation";
import {
  createTaskSchema,
  updateTaskSchema,
  getTaskSchema,
  toggleTaskStatusSchema,
  restoreTaskSchema,
  listTasksSchema,
} from "../validators/task.validator";

const router = Router();

router.use(authenticate);

router.post("/", validate(createTaskSchema), createTask);
router.get("/", validate(listTasksSchema), getAllTasks);
router.get("/:id", validate(getTaskSchema), getTaskById);
router.put("/:id", validate(updateTaskSchema), updateTask);
router.delete("/:id", validate(getTaskSchema), deleteTask);
router.post("/:id/restore", validate(restoreTaskSchema), restoreTask);
router.patch("/:id/status", validate(toggleTaskStatusSchema), toggleTaskStatus);

export default router;
