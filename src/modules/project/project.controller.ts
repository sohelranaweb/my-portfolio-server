import { Request, Response } from "express";
import { ProjectService } from "./project.service";

const createProject = async (req: Request, res: Response) => {
  try {
    const projectData = await ProjectService.createProject(req.body);
    res.status(201).json(projectData);
  } catch (error) {
    res.status(500).send(error);
  }
};
const getProject = async (req: Request, res: Response) => {
  try {
    const projectData = await ProjectService.getProject();
    res.status(201).json(projectData);
  } catch (error) {
    res.status(500).send(error);
  }
};
const getProjectById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const projectData = await ProjectService.getProjectById(id);
    res.status(201).json(projectData);
  } catch (error) {
    res.status(500).send(error);
  }
};
const updateProjectById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const projectData = await ProjectService.updateProjectById(id, req.body);
    res.status(201).json(projectData);
  } catch (error) {
    res.status(500).send(error);
  }
};

export const ProjectController = {
  createProject,
  getProject,
  getProjectById,
  updateProjectById,
};
