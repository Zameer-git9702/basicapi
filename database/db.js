import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Use environment variables (IMPORTANT for Render)
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    port: 3307,
    logging: false,
  }
);

// Function to test connection
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

export default sequelize;
