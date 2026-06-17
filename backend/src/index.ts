import "dotenv/config";
import app from "./app";
import { connectMongoDB } from "./lib/mongodb";

const PORT = process.env.PORT || 3001;

async function start(): Promise<void> {
  await connectMongoDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
