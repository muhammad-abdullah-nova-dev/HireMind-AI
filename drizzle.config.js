import "dotenv/config";

/** @type {import("drizzle-kit").Config} */
export default {
  schema: "./utils/schema.js",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL || process.env.DRIZZLE_DB_URL,
  },
};
