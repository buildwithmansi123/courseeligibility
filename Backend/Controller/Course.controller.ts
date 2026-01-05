import {  type Request, type Response } from "express";
import CourseModel from "../Models/Course.model.js";


export const getCourses = async (req: Request, res: Response) => {
  const { country, level, maxFee } = req.query;

  const filter: any = {};
  if (country) filter.country = country;
  if (level) filter.level = level;
  if (maxFee) filter.fee = { $lte: Number(maxFee) };

  const courses = await CourseModel.find(filter).populate("university");
  res.json(courses);
};

export const createCourse = async (req: Request, res: Response) => {
  const course = await CourseModel.create(req.body);
  res.status(201).json(course);
};

export const updateCourse = async (req: Request, res: Response) => {
  const course = await CourseModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(course);
};

export const deleteCourse = async (req: Request, res: Response) => {
  await CourseModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
