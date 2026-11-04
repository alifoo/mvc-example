import express from "express";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { taskRouter } from "./routes/taskRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.set("view engine", "ejs");
app.set("views", join(__dirname, ""));

app.get("/", taskRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
