import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db/Connection";

export class Post extends Model {
  declare id: number;
  declare authorId: number;
  declare authorName: string;
  declare content: string;
}

Post.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    authorId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    authorName: { type: DataTypes.STRING(50), allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
  },
  { sequelize, tableName: "posts" }
);
