import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();

app.use(
  express.json({
    limit: "16kb",
  })
);
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    Credentials: true,
  })
);
app.use(
  express.urlencoded({
    extended: true,
    limit: "16kb",
  })
);
app.use(express.static("public"));
app.use(cookieParser());

// routes import

import userRouter from "./routes/user.route.js";

// route declaration

app.get("/", (req, res) => {
  res.send("Server running!");
});

app.use("/api/v1/users", userRouter);

export default app;
