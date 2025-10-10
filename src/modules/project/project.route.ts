import { Router } from "express";
import { ProjectController } from "./project.controller";

const router = Router();
router.post("/", ProjectController.createProject);
router.get("/", ProjectController.getProject);
router.get("/:id", ProjectController.getProjectById);
router.patch("/update/:id", ProjectController.updateProjectById);
export const projectRouter = router;
