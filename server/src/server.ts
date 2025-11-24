import { ConnectDB, sequelize } from "./db/Connection";
import "./models";
import app from "./app";

const start = async () => {
  await ConnectDB();
  await sequelize.sync({ alter: true });
  app.listen(process.env.PORT, () =>
    console.log("Server running at http://localhost:4000")
  );
};

start();
