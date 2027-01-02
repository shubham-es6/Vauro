import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import colors from "colors";

import connectDB from "#config/db.config.js";
import productsRoutes from "#routes/product.route.js";
import { errorHandler } from "#middlewares/error.middleware.js";
import userRoutes from "#routes/user.route.js";

dotenv.config();

connectDB();

const port = process.env.PORT || 5000;

const app = express();

app.use(express.json());

app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("Api is running");
});

app.use("/api/v1/products", productsRoutes);
app.use("/api/v1/users", userRoutes);

app.use(errorHandler);

app.listen(port, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${port}`.green.bold,
  );
});
