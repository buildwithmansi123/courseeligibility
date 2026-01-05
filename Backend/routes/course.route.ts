import { Router } from "express";
import { createCourse, deleteCourse, getCourses, updateCourse } from "../Controller/Course.controller.js";
import { adminAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.get("/", getCourses);
router.post("/", adminAuth, createCourse);
router.put("/:id", adminAuth, updateCourse);
router.delete("/:id", adminAuth, deleteCourse);

export default router;
