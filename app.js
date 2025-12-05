import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import sequelize from "./database/db.js";

import userRoutes from "./routes/userRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";

dotenv.config();

const app = express();

// Use Render / local port
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(bodyParser.json());

// Routes
app.use("/crud", userRoutes);
app.use("/cs", customerRoutes);

app.get("/", (req, res) => {
  res.send("Hello");
});

// Sync database + start server
sequelize
  .sync({ force: false })
  .then(() => {
    console.log("All models synchronized with the database.");

    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync database:", err);
  });
