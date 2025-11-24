import type React from "react";
import type { CommentNode } from "../../model/Comment";
import CommentForm from "./CommentForm";

export interface CommentTreeProps {
  nodes: CommentNode[];
  disabled: boolean;
  getReplyValue: (commentId: number) => string;
  onReplyChange: (commentId: number, value: string) => void;
  onReplySubmit: (commentId: number, e: React.FormEvent) => void;
}

function CommentTree({
  nodes,
  disabled,
  getReplyValue,
  onReplyChange,
  onReplySubmit,
}: CommentTreeProps) {
  const renderNode = (node: CommentNode, depth: number) => (
    <div
      key={node.id}
      style={{
        marginLeft: depth * 20,
        borderLeft: depth ? "1px solid #ddd" : "none",
        paddingLeft: depth ? 10 : 0,
        marginTop: 6,
      }}
    >
      <div style={{ fontSize: 13 }}>
        <strong>{node.authorName}</strong>: {node.content}
      </div>

      <CommentForm
        disabled={disabled}
        value={getReplyValue(node.id)}
        placeholder={disabled ? "Login to reply" : "Reply..."}
        onChange={(val) => onReplyChange(node.id, val)}
        onSubmit={(e) => onReplySubmit(node.id, e)}
      />

      {node.children.map((child) => renderNode(child, depth + 1))}
    </div>
  );

  if (!nodes.length) {
    return (
      <div style={{ fontSize: 13, color: "#777", marginTop: 4 }}>
        No comments yet.
      </div>
    );
  }

  return <div>{nodes.map((n) => renderNode(n, 0))}</div>;
}

export default CommentTree;
