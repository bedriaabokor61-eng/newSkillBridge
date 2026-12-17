import express from "express";
import {
  createProject,
  getProjects,
  updateProject,
  deleteProject,
} from "../controllers/project.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware.verifyToken,
  authMiddleware.authorizeRole("jobseeker"),
  createProject,
);

router.get(
  "/",
  authMiddleware.verifyToken,
  authMiddleware.authorizeRole("jobseeker"),
  getProjects,
);

router.put(
  "/:id",
  authMiddleware.verifyToken,
  authMiddleware.authorizeRole("jobseeker"),
  updateProject,
);

router.delete(
  "/:id",
  authMiddleware.verifyToken,
  authMiddleware.authorizeRole("jobseeker"),
  deleteProject,
);

export default router;
