import "dotenv/config";
import express, { Express } from "express";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import { env } from "./config/validate-env";
import { connectDatabase } from "./database/db";
import authRoutes from "./auth/auth.routes";
import usersRoutes from "./users/users.routes";
import chatRoutes from "./chat/chat.routes";
import { initializeChatSocket } from "./chat/chat.socket";
import {
  ClientToServerEvents,
  ServerToClientEvents,
  SocketData,
} from "./chat/types/socket.types";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error-handler";

const app: Express = express();
const httpServer = createServer(app);
const PORT = env.PORT;

const io = new Server<
  ClientToServerEvents,
  ServerToClientEvents,
  object,
  SocketData
>(httpServer, {
  cors: {
    origin: env.FRONTEND_ORIGIN,
    methods: ["GET", "POST"],
  },
});

app.use(
  cors({
    origin: env.FRONTEND_ORIGIN,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

async function bootstrap() {
  await connectDatabase();

  app.use("/api/auth", authRoutes);
  app.use("/api/users", usersRoutes);
  app.use("/api/chat", chatRoutes);

  initializeChatSocket(io);

  app.use(notFoundHandler);
  app.use(errorHandler);

  httpServer.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`WebSocket server is ready`);
  });
}

bootstrap();
