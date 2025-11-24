import { User } from "./User";
import { Post } from "./Post";
import { Comment } from "./Comment";

// User → Posts
User.hasMany(Post, { foreignKey: "authorId" });
Post.belongsTo(User, { foreignKey: "authorId" });

// User → Comments
User.hasMany(Comment, { foreignKey: "authorId" });
Comment.belongsTo(User, { foreignKey: "authorId" });

// Post → Comments
Post.hasMany(Comment, { foreignKey: "postId" });
Comment.belongsTo(Post, { foreignKey: "postId" });

// Nested Comments
Comment.hasMany(Comment, { as: "children", foreignKey: "parentId" });
Comment.belongsTo(Comment, { as: "parent", foreignKey: "parentId" });

export { User, Post, Comment };
