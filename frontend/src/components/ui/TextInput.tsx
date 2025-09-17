import { useState } from "react";
import { cn } from "../../utils/cn";
import type { TextInputProps } from "../../types";

export const TextInput = ({
  value,
  onChange,
  placeholder = "Enter your text here...",
  maxLength = 10000,
  disabled = false,
}: TextInputProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const wordCount = value
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
  const charCount = value.length;

  return (
    <div className="space-y-2">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          maxLength={maxLength}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={cn(
            "w-full min-h-[200px] p-4 border rounded-lg resize-y",
            "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
            "disabled:bg-gray-100 disabled:cursor-not-allowed",
            "transition-all duration-200",
            isFocused ? "border-primary-300" : "border-gray-300",
            "placeholder:text-gray-400"
          )}
          rows={8}
        />
        {isFocused && (
          <div className="absolute -top-2 left-3 bg-white px-1 text-xs text-primary-600 font-medium">
            Text to Analyze
          </div>
        )}
      </div>

      <div className="flex justify-between items-center text-xs text-gray-500">
        <span>{wordCount} words</span>
        <span
          className={cn(
            charCount > maxLength * 0.9 ? "text-warning-600" : "text-gray-500"
          )}
        >
          {charCount}/{maxLength} characters
        </span>
      </div>
    </div>
  );
};
