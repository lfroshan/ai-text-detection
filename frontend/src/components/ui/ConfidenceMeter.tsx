import { cn } from "../../utils/cn";
import type { ConfidenceMeterProps } from "../../types";

export const ConfidenceMeter = ({ confidence, isAI }: ConfidenceMeterProps) => {
  const getColor = (confidence: number, isAI: boolean) => {
    if (confidence >= 80) {
      return isAI ? "bg-danger-500" : "bg-accent-500";
    } else if (confidence >= 60) {
      return "bg-warning-500";
    } else {
      return "bg-gray-400";
    }
  };

  const getLabel = (confidence: number, isAI: boolean) => {
    if (confidence >= 80) {
      return isAI ? "Highly likely AI" : "Highly likely Human";
    } else if (confidence >= 60) {
      return isAI ? "Possibly AI" : "Possibly Human";
    } else {
      return "Uncertain";
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-700">
          {getLabel(confidence, isAI)}
        </span>
        <span className="text-sm font-bold text-gray-900">{confidence}%</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-1000 ease-out",
            getColor(confidence, isAI)
          )}
          style={{ width: `${confidence}%` }}
        />
      </div>

      <div className="text-xs text-gray-500 text-center">Confidence Level</div>
    </div>
  );
};
