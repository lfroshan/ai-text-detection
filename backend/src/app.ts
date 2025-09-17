import express, { Request, Response } from "express";

import genAIRouter from "./route/genAI.route";

const app = express();

app.use(express.json());

app.get("/api/v1/system-health", async (req: Request, res: Response) => {
  res.status(200).json({
    message: "system is up and running",
    status: "200",
  });
});

app.use("/api/v1", genAIRouter);

export default app;
