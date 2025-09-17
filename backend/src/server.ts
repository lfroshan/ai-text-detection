import app from "./app";
import config from "./config";

if (config.openAPIKey) {
  app.listen(config.port, () => {
    console.log(`Server started listening at PORT: ${config.port}`);
  });
} else {
  console.error(`No open API key found!`);

  process.exit(1);
}
