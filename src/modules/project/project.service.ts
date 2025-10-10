import { Prisma, Project } from "@prisma/client";
import { prisma } from "../../config/db";

const createProject = async (
  payload: Prisma.ProjectCreateInput
): Promise<Project> => {
  const projectData = await prisma.project.create({
    data: {
      title: payload.title,
      description: payload.description,
      thumbnail: payload.thumbnail,
      techStack: payload.techStack,
      urls: payload.urls,
      featured: payload.featured,
    },
  });
  return projectData;
};

const getProject = async () => {
  const result = await prisma.project.findMany();
  if (!result || result.length === 0) {
    throw new Error("No projects found");
  }
  return result;
};
const getProjectById = async (id: number) => {
  const result = await prisma.project.findUnique({
    where: { id },
  });
  if (!result) {
    throw new Error("No project found");
  }
  return result;
};
const updateProjectById = async (
  id: number,
  payload: Prisma.ProjectUpdateInput
) => {
  const existingProject = await prisma.project.findUnique({
    where: { id },
  });

  if (!existingProject) {
    throw new Error("No project found");
  }

  // Update the project
  const updatedProject = await prisma.project.update({
    where: { id },
    data: {
      title: payload.title,
      description: payload.description,
      thumbnail: payload.thumbnail,
      techStack: payload.techStack,
      urls: payload.urls,
      featured: payload.featured,
    },
  });

  return updatedProject;
};

export const ProjectService = {
  createProject,
  getProject,
  getProjectById,
  updateProjectById,
};
