import { Router } from "express";
import { getAllPosts, createPost } from "../controller/PostController";
import { authRequired } from "../middleware/authMiddleware";

const router = Router();

router.get("/", getAllPosts);
router.post("/", authRequired, createPost);

export default router;
