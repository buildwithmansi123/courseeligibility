import { type Request, type Response } from "express";
import UniversityModel from "../Models/University.model.js";


export const getUniversities = async (_: Request, res: Response) => {
  const data = await UniversityModel.find();
  res.json(data);
};

export const createUniversity = async (req: Request, res: Response) => {
  const uni = await UniversityModel.create(req.body);
  res.status(201).json(uni);
};

export const updateUniversity = async (req: Request, res: Response) => {
  const uni = await UniversityModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(uni);
};

export const deleteUniversity = async (req: Request, res: Response) => {
  await UniversityModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
