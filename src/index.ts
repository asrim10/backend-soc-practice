import express, { Application } from "express";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.routes";

const app: Application = express();
const PORT: number = 3000;

app.use(bodyParser.json());
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
