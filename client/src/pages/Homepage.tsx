import React, { useEffect, useMemo, useState } from "react";
import api, { setAuthToken } from "../utils/Axios";
import type { AuthState } from "../model/Auth";
import type { Post } from "../model/Post";
import type { Comment, CommentNode } from "../model/Comment";

import AuthForm from "../component/Authform/Authform";
import NewPostForm from "../component/Post/NewPostForm";
import PostList from "../component/Post/PostList";

const HomePage: React.FC = () => {
  const [auth, setAuth] = useState<AuthState>({ token: null, username: null });

  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authUsername, setAuthUsername] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [posts, setPosts] = useState<Post[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);

  const [newPostContent, setNewPostContent] = useState("");

  // comment text per postId
  const [newCommentByPostId, setNewCommentByPostId] = useState<
    Record<number, string>
  >({});

  // reply text per commentId
  const [replyByCommentId, setReplyByCommentId] = useState<
    Record<number, string>
  >({});

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.get<{ posts: Post[]; comments: Comment[] }>(
        "/posts"
      );
      setPosts(res.data.posts);
      setComments(res.data.comments);
    } catch (err) {
      console.error("Error loading posts:", err);
    } finally {
      setLoading(false);
    }
  };

  // build nested tree per postId
  const commentsByPostId: Record<number, CommentNode[]> = useMemo(() => {
    const byPost: Record<number, CommentNode[]> = {};
    const map = new Map<number, CommentNode>();

    comments.forEach((c) => map.set(c.id, { ...c, children: [] }));

    map.forEach((node) => {
      if (node.parentId != null) {
        const parent = map.get(node.parentId);
        if (parent) parent.children.push(node);
      } else {
        if (!byPost[node.postId]) byPost[node.postId] = [];
        byPost[node.postId].push(node);
      }
    });

    return byPost;
  }, [comments]);

  // initial auth from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("auth");
    if (stored) {
      const parsed: AuthState = JSON.parse(stored);
      setAuth(parsed);
      setAuthToken(parsed.token);
    }
    loadData();
  }, []);

  useEffect(() => {
    localStorage.setItem("auth", JSON.stringify(auth));
  }, [auth]);

  // ---------- Auth handlers ----------
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    try {
      const path = authMode === "login" ? "/auth/login" : "/auth/register";
      const res = await api.post(path, {
        username: authUsername,
        password: authPassword,
      });

      const data: AuthState = {
        token: res.data.token,
        username: res.data.username,
      };
      setAuth(data);
      setAuthToken(data.token);
      setAuthUsername("");
      setAuthPassword("");
    } catch (err: any) {
      console.error("Auth error:", err);
      setAuthError(err?.response?.data?.error ?? "Authentication failed");
    }
  };

  const handleLogout = () => {
    setAuth({ token: null, username: null });
    setAuthToken(null);
  };

  // ---------- Post handlers ----------
  const handleNewPostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.token || !newPostContent.trim()) return;
    try {
      await api.post("/posts", { content: newPostContent });
      setNewPostContent("");
      loadData();
    } catch (err) {
      console.error("Create post error:", err);
    }
  };

  // ---------- Comment handlers ----------
  const getNewCommentValue = (postId: number) =>
    newCommentByPostId[postId] ?? "";

  const handleNewCommentChange = (postId: number, value: string) => {
    setNewCommentByPostId((prev) => ({ ...prev, [postId]: value }));
  };

  const handleNewCommentSubmit = async (postId: number, e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.token) return;
    const text = newCommentByPostId[postId]?.trim();
    if (!text) return;

    try {
      await api.post("/comments", {
        postId,
        parentId: null,
        content: text,
      });
      setNewCommentByPostId((prev) => ({ ...prev, [postId]: "" }));
      loadData();
    } catch (err) {
      console.error("Create comment error:", err);
    }
  };

  // replies
  const getReplyValue = (commentId: number) =>
    replyByCommentId[commentId] ?? "";

  const handleReplyChange = (commentId: number, value: string) => {
    setReplyByCommentId((prev) => ({ ...prev, [commentId]: value }));
  };

  const handleReplySubmit = async (commentId: number, e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.token) return;
    const text = replyByCommentId[commentId]?.trim();
    if (!text) return;

    const comment = comments.find((c) => c.id === commentId);
    if (!comment) return;

    try {
      await api.post("/comments", {
        postId: comment.postId,
        parentId: commentId,
        content: text,
      });
      setReplyByCommentId((prev) => ({ ...prev, [commentId]: "" }));
      loadData();
    } catch (err) {
      console.error("Reply error:", err);
    }
  };

  return (
    <div style={{ padding: 20, background: "#f5f5f5", minHeight: "100vh" }}>
      <h1>Posts & Comments</h1>

      {/* Auth UI */}
      <AuthForm
        auth={auth}
        mode={authMode}
        username={authUsername}
        password={authPassword}
        error={authError}
        onChangeMode={setAuthMode}
        onChangeUsername={setAuthUsername}
        onChangePassword={setAuthPassword}
        onSubmit={handleAuthSubmit}
        onLogout={handleLogout}
      />

      {/* New post UI */}
      <div style={{ marginTop: 16, marginBottom: 16 }}>
        <NewPostForm
          value={newPostContent}
          disabled={!auth.token}
          onChange={setNewPostContent}
          onSubmit={handleNewPostSubmit}
        />
      </div>

      {/* Posts & comments */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <PostList
          posts={posts}
          commentsByPostId={commentsByPostId}
          disabled={!auth.token}
          getNewCommentValue={getNewCommentValue}
          onNewCommentChange={handleNewCommentChange}
          onNewCommentSubmit={handleNewCommentSubmit}
          getReplyValue={getReplyValue}
          onReplyChange={handleReplyChange}
          onReplySubmit={handleReplySubmit}
        />
      )}
    </div>
  );
};

export default HomePage;
