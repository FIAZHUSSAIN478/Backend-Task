import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import authRoutes from "./routes/auth.routes";
import hospitalRoutes from "./routes/hospital.routes";

const app = express();
const swaggerDocument = YAML.load("swagger.yaml");

app.use(cors());
app.use(express.json());

app.get("/api-docs.json", (_req, res) => {
  res.json(swaggerDocument);
});
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use("/api/auth", authRoutes);
app.use("/api", hospitalRoutes);

app.get("/", (req, res) => {
  res.send("Hospital Management API Running");
});

export default app;
