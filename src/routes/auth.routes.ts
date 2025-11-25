import { Router } from "express";
import { register, login, getSelf } from "../controllers/auth.controller";
import { validate } from "../middleware/validation";
import { registerSchema, loginSchema } from "../validators/auth.validator";
import { authenticate } from "../middleware/auth";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/self", authenticate, getSelf);

export default router;
