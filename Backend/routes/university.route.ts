import { Router } from "express";
import { createUniversity, deleteUniversity, getUniversities, updateUniversity } from "../Controller/University.Controller.js";
import { adminAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", getUniversities);
router.post("/", adminAuth, createUniversity);
router.put("/:id", adminAuth, updateUniversity);
router.delete("/:id", adminAuth, deleteUniversity);

export default router;
