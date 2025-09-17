import { Router } from "express";
import { verifyText, searchSimilar } from "../controller/genAI.controller.js";

const genAIRouter = Router();

// Main detection endpoint - matches the original app's /detect route
genAIRouter.post("/detect", verifyText);

// Additional endpoint for searching similar content in the knowledge base
genAIRouter.post("/search-similar", searchSimilar);

export default genAIRouter;
