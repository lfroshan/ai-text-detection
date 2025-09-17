import { Brain, User, AlertCircle, CheckCircle } from "lucide-react";
import { Card } from "./ui/Card";
import { Badge } from "./ui/Badge";
import { ConfidenceMeter } from "./ui/ConfidenceMeter";
import { LoadingSpinner } from "./ui/LoadingSpinner";
import type { ResultDisplayProps } from "../types";

export const ResultDisplay = ({
  result,
  isLoading,
  error,
}: ResultDisplayProps) => {
  if (isLoading) {
    return (
      <Card className="text-center py-12">
        <LoadingSpinner size="lg" className="mb-4" />
        <p className="text-gray-600">Analyzing your text...</p>
        <p className="text-sm text-gray-400 mt-2">
          This may take a few seconds
        </p>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-danger-200 bg-danger-50">
        <div className="flex items-center space-x-3">
          <AlertCircle className="h-5 w-5 text-danger-600 flex-shrink-0" />
          <div>
            <h3 className="text-sm font-medium text-danger-800">Error</h3>
            <p className="text-sm text-danger-700 mt-1">{error}</p>
          </div>
        </div>
      </Card>
    );
  }

  if (!result) {
    return (
      <Card className="text-center py-12 border-dashed border-2 border-gray-300">
        <div className="text-gray-400 mb-4">
          <Brain className="h-12 w-12 mx-auto" />
        </div>
        <p className="text-gray-600">Enter some text above to analyze</p>
        <p className="text-sm text-gray-400 mt-2">
          Our AI will help determine if the text was written by a human or AI
        </p>
      </Card>
    );
  }

  const isAI = result.likely_ai;
  const confidence = result.confidence;

  return (
    <Card className="animate-slide-up">
      <div className="space-y-6">
        {/* Main Result */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {isAI ? (
              <Brain className="h-8 w-8 text-danger-600" />
            ) : (
              <User className="h-8 w-8 text-accent-600" />
            )}
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {isAI ? "AI Generated" : "Human Written"}
              </h3>
              <p className="text-sm text-gray-600">Detection Result</p>
            </div>
          </div>

          <Badge variant={isAI ? "danger" : "success"}>
            <CheckCircle className="h-3 w-3 mr-1" />
            {confidence >= 80
              ? "High"
              : confidence >= 60
              ? "Medium"
              : "Low"}{" "}
            Confidence
          </Badge>
        </div>

        {/* Confidence Meter */}
        <ConfidenceMeter confidence={confidence} isAI={isAI} />

        {/* Rationale */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Analysis</h4>
          <p className="text-sm text-gray-700 leading-relaxed">
            {result.rationale}
          </p>
        </div>

        {/* Additional Info */}
        <div className="text-xs text-gray-500 text-center pt-4 border-t border-gray-200">
          Results are based on AI analysis and may not be 100% accurate
        </div>
      </div>
    </Card>
  );
};
