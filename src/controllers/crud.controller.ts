import { Request, Response } from "express";
import { ZodObject } from "zod";
import { getErrorMessage } from "../utils/errors";

type CrudService = {
  create: (data: unknown) => Promise<unknown>;
  findAll: () => Promise<unknown>;
  findById: (id: string) => Promise<unknown>;
  update: (id: string, data: unknown) => Promise<unknown>;
  remove: (id: string) => Promise<unknown>;
};


type ControllerConfig = {
  service: CrudService;
  createSchema: ZodObject<any>;
  updateSchema: ZodObject<any>;
  idParam: string;
};

const getParam = (req: Request, key: string) => {
  const value = req.params[key];

  if (typeof value !== "string") {
    throw new Error("Invalid id parameter");
  }

  return value;
};

export const createCrudController = ({
  service,
  createSchema,
  updateSchema,
  idParam,
}: ControllerConfig) => ({
  create: async (req: Request, res: Response) => {
    try {
      const payload = createSchema.parse(req.body ?? {});
      const data = await service.create(payload);
      res.status(201).json({ success: true, data });
    } catch (error) {
      res.status(400).json({ success: false, message: getErrorMessage(error) });
    }
  },

  findAll: async (_req: Request, res: Response) => {
    try {
      const data = await service.findAll();

      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(400).json({ success: false, message: getErrorMessage(error) });
    }
  },

  findById: async (req: Request, res: Response) => {
    try {
      const data = await service.findById(getParam(req, idParam));

      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(404).json({ success: false, message: getErrorMessage(error) });
    }
  },

  update: async (req: Request, res: Response) => {
    try {
      const payload = updateSchema.parse(req.body ?? {});
      const data = await service.update(getParam(req, idParam), payload);

      res.status(200).json({ success: true, data });
    } catch (error) {
      res.status(400).json({ success: false, message: getErrorMessage(error) });
    }
  },

  remove: async (req: Request, res: Response) => {
    try {
      await service.remove(getParam(req, idParam));

      res.status(200).json({ success: true, message: "Record deleted successfully" });
    } catch (error) {
      res.status(400).json({ success: false, message: getErrorMessage(error) });
    }
  },
});
