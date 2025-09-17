import { NextFunction, Request, Response } from "express";
import { AIDetectionService } from "../util/aiDetection.service.js";

interface DetectRequest {
  text: string;
}

export const verifyText = async (
  req: Request<{}, {}, DetectRequest>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { text } = req.body;

    // Validate input
    if (!text) {
      return res.status(400).json({
        error: "Missing text field in request body",
      });
    }

    if (typeof text !== "string") {
      return res.status(400).json({
        error: "Text field must be a string",
      });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({
        error: "Text field cannot be empty",
      });
    }

    if (text.length > 10000) {
      return res.status(400).json({
        error: "Text field is too long (maximum 10,000 characters)",
      });
    }

    // Get AI detection service instance
    const aiDetectionService = AIDetectionService.getInstance();

    // Perform AI detection
    const result = await aiDetectionService.detectAIText(text);

    // Return result
    res.json(result);
  } catch (err) {
    console.error("Error in verifyText controller:", err);
    res.status(500).json({
      error: "Internal server error during text analysis",
    });
    next(err);
  }
};

export const searchSimilar = async (
  req: Request<{}, {}, { query: string }>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { query } = req.body;

    if (!query || typeof query !== "string") {
      return res.status(400).json({
        error: "Missing or invalid query field",
      });
    }

    const aiDetectionService = AIDetectionService.getInstance();
    const similarContent = await aiDetectionService.searchSimilarContent(query);

    res.json({
      query,
      results: similarContent,
    });
  } catch (err) {
    console.error("Error in searchSimilar controller:", err);
    res.status(500).json({
      error: "Internal server error during similarity search",
    });
    next(err);
  }
};
