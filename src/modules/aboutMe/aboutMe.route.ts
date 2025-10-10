import { Router } from "express";
import { AboutMeController } from "./aboutMe.controller";

const router = Router();

router.post("/", AboutMeController.createAboutMe);
router.get("/", AboutMeController.getAboutMe);
router.patch("/update", AboutMeController.updateAboutMe);
router.delete("/delete", AboutMeController.deleteAboutMe);

export const aboutMeRouter = router;
