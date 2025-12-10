import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import mocksRouter from "./routes/mocks.router.js";
import userRouter from "./routes/users.router.js";
import petsRouter from "./routes/pets.router.js";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());

app.use("/api/mocks", mocksRouter);
app.use("/api/users", userRouter);
app.use("/api/pets", petsRouter);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Servidor listo en puerto ${PORT}`));