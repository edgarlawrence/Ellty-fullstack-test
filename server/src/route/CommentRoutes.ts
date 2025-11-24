import { Router } from "express";
import { createComment } from "../controller/CommentController";
import { authRequired } from "../middleware/authMiddleware";

const router = Router();

router.post("/", authRequired, createComment);

export default router;
