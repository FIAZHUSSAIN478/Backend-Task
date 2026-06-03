import prisma from "../config/prisma";

type DelegateName =
  | "department"
  | "doctor"
  | "nurse"
  | "patient"
  | "room"
  | "admission"
  | "treatment"
  | "bill"
  | "nurseRoomAssignment";

type CrudConfig = {
  delegate: DelegateName;
  idField: string;
  include?: Record<string, boolean>;
};

const getDelegate = (delegate: DelegateName) => (prisma as any)[delegate];

export const createCrudService = ({ delegate, idField, include }: CrudConfig) => {
  const model = getDelegate(delegate);

  return {
    create: (data: unknown) =>
      model.create({
        data,
        ...(include ? { include } : {}),
      }),

    findAll: () =>
      model.findMany({
        ...(include ? { include } : {}),
      }),

    findById: async (id: string) => {
      const record = await model.findUnique({
        where: { [idField]: id },
        ...(include ? { include } : {}),
      });

      if (!record) {
        throw new Error("Record not found");
      }

      return record;
    },

    update: (id: string, data: unknown) =>
      model.update({
        where: { [idField]: id },
        data,
        ...(include ? { include } : {}),
      }),

    remove: (id: string) =>
      model.delete({
        where: { [idField]: id },
      }),
  };
};
