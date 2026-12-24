import "dotenv/config";
import app from "./app.js";
import { connectToDatabase } from "./config/db.js";

const port = Number(process.env.PORT) || 5000;

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must be set to a secret of at least 32 characters in server/.env.");
  }

  await connectToDatabase();
  app.listen(port, () => {
    console.log(`MediTrack API is running at http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Could not start MediTrack API:", error.message);
  process.exitCode = 1;
});
