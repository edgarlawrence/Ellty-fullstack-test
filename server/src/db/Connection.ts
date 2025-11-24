import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import path from "path";

// Load .env from the folder where you run `npm run dev`
const envPath = path.resolve(process.cwd(), ".env");
dotenv.config({ path: envPath });

// const nodeEnv: string = process.env.ENV_PATH as string;
// const dbUser: string = process.env.DB_USER as string;
// console.log("nodeEnv Result", nodeEnv);

// console.log("TEST VAR", process.env.TEST_VAR);

console.log("ENV DEBUG =>", {
  ENV_PATH: envPath,
  CWD: process.cwd(),
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASS: process.env.DB_PASS,
  DB_HOST: process.env.DB_HOST,
});

export const sequelize = new Sequelize(
  process.env.DB_NAME || "",
  process.env.DB_USER || "",
  process.env.DB_PASS || "",
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

export const ConnectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL connected.");
  } catch (err) {
    console.error("DB connection error:", err);
  }
};
