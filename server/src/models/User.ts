import { DataTypes, Model } from "sequelize";
import { sequelize } from "../db/Connection";

export class User extends Model {
  declare id: number;
  declare username: string;
  declare password: string;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    username: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    password: { type: DataTypes.STRING(255), allowNull: false },
  },
  { sequelize, tableName: "users" }
);
