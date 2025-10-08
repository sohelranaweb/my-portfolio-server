import express from "express";
import { AuthController } from "./auth.controller";

const router = express.Router();

router.post("/login", AuthController.credentialLogin);
router.post("/google", AuthController.credentialLogin);

export const authRouter = router;
