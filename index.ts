import express, {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";
import dotenv from "dotenv";
import leegalityRoutes from "./src/routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/leegality", leegalityRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

const globalErrorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error(err);

  res.status((err as any).status || 500).json({
    message: err.message || "Internal Server Error",
  });
};

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
