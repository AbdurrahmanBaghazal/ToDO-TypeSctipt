import { Request, Response } from "express";
import mongoose from "mongoose";
import Task from "../models/taskModel";
import { TaskBody, TaskUpdateBody } from "../types/task";

type IdParam = {
  id: string;
};

export const getTasks = async (_req: Request, res: Response): Promise<void> => {
  const tasks = await Task.find({}).sort({ createdAt: -1 });
  res.status(200).json(tasks);
};

export const getTask = async (
  req: Request<IdParam>,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ error: "No such task" });
    return;
  }

  const task = await Task.findById(id);

  if (!task) {
    res.status(404).json({ error: "No such task" });
    return;
  }

  res.status(200).json(task);
};

export const createTask = async (
  req: Request<{}, {}, TaskBody>,
  res: Response
): Promise<void> => {
  const { title, description, start_date, end_date, completed } = req.body;

  const emptyFields: string[] = [];

  if (!title) emptyFields.push("title");
  if (!description) emptyFields.push("description");
  if (!start_date) emptyFields.push("start_date");
  if (!end_date) emptyFields.push("end_date");

  if (emptyFields.length > 0) {
    res.status(400).json({ error: "Please fill all the fields", emptyFields });
    return;
  }

  try {
    const task = await Task.create({
      title,
      description,
      start_date,
      end_date,
      completed: completed ?? false,
    });

    res.status(200).json(task);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(400).json({ error: message });
  }
};

export const deleteTask = async (
  req: Request<IdParam>,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(404).json({ error: "No such task" });
    return;
  }

  const task = await Task.findOneAndDelete({ _id: id });

  if (!task) {
    res.status(400).json({ error: "No such task" });
    return;
  }

  res.status(200).json(task);
};

export const updateTask = async (
  req: Request<IdParam, {}, TaskUpdateBody>,
  res: Response
): Promise<void> => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400).json({ error: "No such task" });
    return;
  }

  const task = await Task.findOneAndUpdate(
    { _id: id },
    { ...req.body },
    { new: true }
  );

  if (!task) {
    res.status(400).json({ error: "No such task" });
    return;
  }

  res.status(200).json(task);
};