import express from "express";
import cors from "cors";
import { userRouter } from "./routes/users";
import { propertyRouter } from "./routes/properties";

const app = express();
const PORT = process.env.PORT ?? 4000;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/users", userRouter);
app.use("/api/properties", propertyRouter);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
