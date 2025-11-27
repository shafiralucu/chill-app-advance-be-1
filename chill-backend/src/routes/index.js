import { Router } from "express";
import { authRouter } from "./auth.routes.js";
import { router as movieRoutes } from "./movie.routes.js";
import { uploadRouter } from "./upload.routes.js";

export const router = Router();

router.use("/", authRouter);      // -> /api/register
router.use("/", movieRoutes);     // -> /api/movies
router.use("/", uploadRouter);    // -> /api/upload
