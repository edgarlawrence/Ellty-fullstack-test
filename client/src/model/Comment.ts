export interface Comment {
  id: number;
  postId: number;
  parentId: number | null;
  authorId: number;
  authorName: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CommentNode extends Comment {
  children: CommentNode[];
}
