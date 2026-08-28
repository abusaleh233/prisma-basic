import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { StatusCodes } from "http-status-codes";
import type { Application } from "express";
import { env } from "./config";



const app: Application = express();

// Core middlewares
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true, // needed so browser sends/receives cookies
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

export default app;