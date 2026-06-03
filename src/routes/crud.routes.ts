import express from "express";
import { ZodObject } from "zod";
import { createCrudController } from "../controllers/crud.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authorizeRoles } from "../middleware/role.middleware";
import { createCrudService } from "../services/crud.service";

type RouteConfig = {
  delegate:
  | "department"
  | "doctor"
  | "nurse"
  | "patient"
  | "room"
  | "admission"
  | "treatment"
  | "bill"
  | "nurseRoomAssignment";
  idField: string;
  createSchema: ZodObject<any>;
  updateSchema?: ZodObject<any>;
  include?: Record<string, boolean>;
};

export const createAdminCrudRouter = (config: RouteConfig) => {
  const router = express.Router();
  const service = createCrudService({
    delegate: config.delegate,
    idField: config.idField,
    include: config.include,
  });
  const controller = createCrudController({
    service,
    createSchema: config.createSchema,
    updateSchema: config.updateSchema ?? config.createSchema.partial(),
    idParam: config.idField,
  });

  router.use(authMiddleware, authorizeRoles("ADMIN"));

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get(`/:${config.idField}`, controller.findById);
  router.patch(`/:${config.idField}`, controller.update);
  router.delete(`/:${config.idField}`, controller.remove);

  return router;
};
