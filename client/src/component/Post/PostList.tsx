import type React from "react";
import type { Post } from "../../model/Post";
import type { CommentNode } from "../../model/Comment";
import CommentForm from "../Comments/CommentForm";
import CommentTree from "../Comments/CommentTree";

export interface PostListProps {
  posts: Post[];
  commentsByPostId: Record<number, CommentNode[]>;
  disabled: boolean;

  // top-level comment state
  getNewCommentValue: (postId: number) => string;
  onNewCommentChange: (postId: number, value: string) => void;
  onNewCommentSubmit: (postId: number, e: React.FormEvent) => void;

  // reply state (for nested comments)
  getReplyValue: (commentId: number) => string;
  onReplyChange: (commentId: number, value: string) => void;
  onReplySubmit: (commentId: number, e: React.FormEvent) => void;
}

function PostList({
  posts,
  commentsByPostId,
  disabled,
  getNewCommentValue,
  onNewCommentChange,
  onNewCommentSubmit,
  getReplyValue,
  onReplyChange,
  onReplySubmit,
}: PostListProps) {
  if (!posts.length) {
    return <div>No posts yet. Be the first to post!</div>;
  }

  return (
    <div>
      {posts.map((post) => {
        const nodes = commentsByPostId[post.id] ?? [];

        return (
          <div
            key={post.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: 6,
              padding: 12,
              marginBottom: 12,
              background: "#fff",
            }}
          >
            <div style={{ marginBottom: 6 }}>
              <strong>{post.authorName}</strong>
            </div>
            <div style={{ marginBottom: 6 }}>{post.content}</div>
            <small style={{ color: "#777" }}>
              {new Date(post.createdAt).toLocaleString()}
            </small>

            {/* Top-level comment form */}
            <CommentForm
              disabled={disabled}
              value={getNewCommentValue(post.id)}
              placeholder={disabled ? "Login to comment" : "Add a comment..."}
              onChange={(val) => onNewCommentChange(post.id, val)}
              onSubmit={(e) => onNewCommentSubmit(post.id, e)}
            />

            {/* Nested comments */}
            <CommentTree
              nodes={nodes}
              disabled={disabled}
              getReplyValue={getReplyValue}
              onReplyChange={onReplyChange}
              onReplySubmit={onReplySubmit}
            />
          </div>
        );
      })}
    </div>
  );
}

export default PostList;
