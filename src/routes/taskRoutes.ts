import { Router } from "express";
import { TaskController } from "../controllers/TaskController.js";

export const taskRouter = Router();

taskRouter.get("/", TaskController.list);
