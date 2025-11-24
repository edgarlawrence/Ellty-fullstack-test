import { Response } from "express";
import { Comment } from "../models/Comment";
import { User } from "../models/User";
import { AuthRequest } from "../middleware/authMiddleware";

export const createComment = async (req: AuthRequest, res: Response) => {
  const user = await User.findByPk(req.userId!);
  if (!user) return res.status(401).json({ error: "Invalid user" });

  const { postId, parentId, content } = req.body;

  const comment = await Comment.create({
    postId,
    parentId: parentId || null,
    content,
    authorId: user.id,
    authorName: user.username,
  });

  res.json(comment);
};
