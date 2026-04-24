import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import tasksRoutes from "./routes/tasks";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || true,
    credentials: true,
  })
);

app.use(express.json());

mongoose.set("bufferCommands", false);

declare global {
  // eslint-disable-next-line no-var
  var _mongoose:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

let cached = global._mongoose;

if (!cached) {
  cached = global._mongoose = { conn: null, promise: null };
}

async function connectDB(): Promise<typeof mongoose> {
  if (cached?.conn) return cached.conn;

  if (!cached?.promise) {
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/todo2_ts";
    cached!.promise = mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 20000,
      connectTimeoutMS: 20000,
    });
  }

  cached!.conn = await cached!.promise;
  return cached!.conn;
}

app.use(async (_req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown DB connection error";
    res.status(500).json({ error: "DB connection failed", details: message });
  }
});

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/tasks", tasksRoutes);

const port = Number(process.env.PORT) || 4000;

if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(port, () => {
        console.log(`Listening on http://localhost:${port}`);
      });
    })
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}

export default app;
