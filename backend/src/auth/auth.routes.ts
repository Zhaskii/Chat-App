import { Router } from "express";
import { register, login } from "./auth.controller";
import { validateInput } from "../middleware/validate-input";
import { RegisterSchema } from "./dto/register.dto";
import { LoginSchema } from "./dto/login.dto";

const router = Router();

router.post("/register", validateInput(RegisterSchema), register);
router.post("/login", validateInput(LoginSchema), login);

export default router;
