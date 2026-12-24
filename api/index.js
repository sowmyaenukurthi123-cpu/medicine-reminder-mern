import app from "../server/app.js";
import { connectToDatabase } from "../server/config/db.js";

let databaseReady;

export default async function handler(request, response) {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    response.status(500).json({
      message: "JWT_SECRET must be set to a secret of at least 32 characters."
    });
    return;
  }

  if (!databaseReady) {
    databaseReady = connectToDatabase().catch((error) => {
      databaseReady = undefined;
      throw error;
    });
  }

  await databaseReady;
  return app(request, response);
}
