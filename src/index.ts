import express from "express";
import { usersRouter } from "./routes/users.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ name: "sandbox-api", version: "1.0.0" });
});

app.use("/users", usersRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
