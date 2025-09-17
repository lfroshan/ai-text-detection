import type {
  DetectionResult,
  SearchResult,
  DetectRequest,
  SearchRequest,
  ApiError,
} from "../types";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const errorData: ApiError = await response.json().catch(() => ({
          error: `HTTP ${response.status}: ${response.statusText}`,
          status: response.status,
        }));

        throw new Error(
          errorData.error || `Request failed with status ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Network error occurred");
    }
  }

  async detectAI(text: string): Promise<DetectionResult> {
    const requestData: DetectRequest = { text };

    return this.request<DetectionResult>("/detect", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
  }

  async searchSimilar(query: string): Promise<SearchResult> {
    const requestData: SearchRequest = { query };

    return this.request<SearchResult>("/search-similar", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
  }

  async checkHealth(): Promise<{ message: string; status: string }> {
    return this.request<{ message: string; status: string }>("/system-health");
  }
}

// Export singleton instance
export const apiService = new ApiService();

// Export class for testing
export default ApiService;
