// API Response Types
export interface DetectionResult {
  likely_ai: boolean;
  confidence: number;
  rationale: string;
  error?: string;
  raw?: string;
}

export interface SearchResult {
  query: string;
  results: Array<{
    content: string;
    metadata: Record<string, unknown>;
  }>;
}

// API Request Types
export interface DetectRequest {
  text: string;
}

export interface SearchRequest {
  query: string;
}

// Component Props Types
export interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxLength?: number;
  disabled?: boolean;
}

export interface ResultDisplayProps {
  result: DetectionResult | null;
  isLoading: boolean;
  error: string | null;
}

export interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

// Application State Types
export interface AppState {
  inputText: string;
  result: DetectionResult | null;
  isLoading: boolean;
  error: string | null;
}

// API Error Types
export interface ApiError {
  error: string;
  status?: number;
}

// UI Component Types
export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "success" | "warning" | "danger" | "info";
  size?: "sm" | "md";
}

export interface ConfidenceMeterProps {
  confidence: number;
  isAI: boolean;
}
