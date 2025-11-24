import { Request, Response } from "express";
import { Post } from "../models/Post";
import { Comment } from "../models/Comment";
import { User } from "../models/User";
import { AuthRequest } from "../middleware/authMiddleware";

export const getAllPosts = async (_req: Request, res: Response) => {
  const posts = await Post.findAll({ order: [["createdAt", "DESC"]] });
  const comments = await Comment.findAll({ order: [["createdAt", "ASC"]] });
  res.json({ posts, comments });
};

export const createPost = async (req: AuthRequest, res: Response) => {
  const user = await User.findByPk(req.userId!);

  if (!user) return res.status(401).json({ error: "Invalid user" });

  const post = await Post.create({
    authorId: user.id,
    authorName: user.username,
    content: req.body.content,
  });

  res.json(post);
};
