import express from "express";
import {
  createTask,
  getTask,
  getTasks,
  deleteTask,
  updateTask,
} from "../controllers/taskController";

const router = express.Router();

router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", createTask);
router.delete("/:id", deleteTask);
router.patch("/:id", updateTask);

export default router;
