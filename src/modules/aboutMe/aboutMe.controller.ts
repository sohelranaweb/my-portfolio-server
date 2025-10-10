import { Request, Response } from "express";
import { AboutMeService } from "./aboutMe.service";

const createAboutMe = async (req: Request, res: Response) => {
  try {
    // console.log("back contr", req.body);
    const result = await AboutMeService.createAboutMe(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};
const getAboutMe = async (req: Request, res: Response) => {
  try {
    // console.log("back contr", req.body);
    const result = await AboutMeService.getAboutMe();
    res.status(201).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};
const updateAboutMe = async (req: Request, res: Response) => {
  try {
    const result = await AboutMeService.updateAboutMe(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};
const deleteAboutMe = async (req: Request, res: Response) => {
  try {
    const result = await AboutMeService.deleteAboutMe();
    res.status(200).json({ message: "Post Deleted" });
  } catch (error) {
    res.status(500).send(error);
  }
};

export const AboutMeController = {
  createAboutMe,
  getAboutMe,
  updateAboutMe,
  deleteAboutMe,
};
