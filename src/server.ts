import "dotenv/config";

import app from "./app.js";

import { db } from "./prisma/db.js";
import { env } from "./config";

async function main() {
  try {
    await db.connect();

    console.log("✅ Database connected");

    app.listen(env.port, () => {
      console.log(
        `🚀 Server running on http://localhost:${env.port}`,
      );
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

main();