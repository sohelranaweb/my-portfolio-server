import express from "express";
import { PostController } from "./post.controller";

const router = express.Router();
router.post("/", PostController.createPost);
router.get("/stats", PostController.getBlogStat);
router.get("/", PostController.getAllPosts);
router.get("/:id", PostController.getPostById);
router.delete("/delete/:id", PostController.deletePostById);
router.patch("/:id", PostController.updatePostById);

export const postRouter = router;
