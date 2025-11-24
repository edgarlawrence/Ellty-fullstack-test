import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db/Connection";

export class Comment extends Model {
  declare id: number;
  declare postId: number;
  declare parentId: number | null;
  declare authorId: number;
  declare authorName: string;
  declare content: string;
}

Comment.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    postId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    parentId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: true },
    authorId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    authorName: { type: DataTypes.STRING(50), allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
  },
  { sequelize, tableName: "comments" }
);
