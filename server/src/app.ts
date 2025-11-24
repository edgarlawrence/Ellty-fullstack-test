import express from "express";
import cors from "cors";
import authRoutes from "./route/AuthRoutes";
import postRoutes from "./route/PostRoutes";
import commentRoutes from "./route/CommentRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

export default app;
