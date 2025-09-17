import dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT ?? 3000,
  openAPIKey: process.env.OPENAI_API_KEY,
  gptModel: process.env.GPT_MODEL ?? "gpt-4.1-nano",
};

// Validate required environment variables
if (!config.openAPIKey) {
  console.error("Missing required environment variable: OPENAI_API_KEY");
  process.exit(1);
}

console.log({
  port: config.port,
  gptModel: config.gptModel,
  hasOpenAIKey: !!config.openAPIKey,
});

export default config;
