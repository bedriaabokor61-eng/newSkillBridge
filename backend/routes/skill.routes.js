import express from "express";
import {
    createSkill,
    getSkills,
    updateSkill,
    deleteSkill
} from "../controllers/skill.controller.js";

import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

// Only logged-in job seekers can manage skills
router.post("/", authMiddleware.verifyToken,
     authMiddleware.authorizeRole("jobseeker"), createSkill);

router.get("/", authMiddleware.verifyToken,
     authMiddleware.authorizeRole("jobseeker"), getSkills);

router.put("/:id", authMiddleware.verifyToken, 
    authMiddleware.authorizeRole("jobseeker"), updateSkill);

router.delete("/:id", authMiddleware.verifyToken, 
    authMiddleware.authorizeRole("jobseeker"), deleteSkill);

export default router;
