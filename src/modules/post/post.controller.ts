import { Request, Response } from "express";
import { PostService } from "./post.service";

const createPost = async (req: Request, res: Response) => {
  try {
    // console.log("back contr", req.body);
    const result = await PostService.createPost(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};
const getAllPosts = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = (req.query.search as string) || "";
    const isFeatured = req.query.isFeatured
      ? req.query.isFeatured === "true"
      : undefined;
    const tags = (req.query.tags as string)
      ? (req.query.tags as string).split(",")
      : [];
    const result = await PostService.getAllPosts({
      page,
      limit,
      search,
      isFeatured,
      tags,
    });
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};

const getPostById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id); // Convert id to number
    const result = await PostService.getPostById(id); // Pass id as number
    res.status(200).json(result);
  } catch (error) {
    res.status(404).send(error);
  }
};

const updatePostById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id); // Convert id to number
    const result = await PostService.updatePostById(id, req.body); // Pass id as number
    res.status(200).json(result);
  } catch (error) {
    res.status(500).send(error);
  }
};
const deletePostById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id); // Convert id to number
    const result = await PostService.deletePostById(id); // Pass id as number
    res.status(200).json({ message: "Post Deleted" });
  } catch (error) {
    res.status(500).send(error);
  }
};
const getBlogStat = async (req: Request, res: Response) => {
  try {
    const result = await PostService.getBlogStat();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats", details: err });
  }
};
export const PostController = {
  createPost,
  getAllPosts,
  getPostById,
  updatePostById,
  deletePostById,
  getBlogStat,
};
