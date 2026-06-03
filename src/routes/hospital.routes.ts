import express from "express";
import { createAdminCrudRouter } from "./crud.routes";
import {
  admissionSchema,
  billSchema,
  departmentSchema,
  doctorSchema,
  nurseRoomAssignmentSchema,
  nurseSchema,
  patientSchema,
  roomSchema,
  treatmentSchema,
} from "../validations/hospital.validation";

const router = express.Router();

router.use(
  "/departments",
  createAdminCrudRouter({
    delegate: "department",
    idField: "department_id",
    createSchema: departmentSchema,
    include: { doctors: true, nurses: true },
  })
);

router.use(
  "/doctors",
  createAdminCrudRouter({
    delegate: "doctor",
    idField: "doctor_id",
    createSchema: doctorSchema,
    include: { user: true, department: true, treatments: true },
  })
);

router.use(
  "/nurses",
  createAdminCrudRouter({
    delegate: "nurse",
    idField: "nurse_id",
    createSchema: nurseSchema,
    include: { user: true, department: true, assignments: true },
  })
);

router.use(
  "/patients",
  createAdminCrudRouter({
    delegate: "patient",
    idField: "patient_id",
    createSchema: patientSchema,
    include: { user: true, admissions: true, bills: true, treatments: true },
  })
);

router.use(
  "/rooms",
  createAdminCrudRouter({
    delegate: "room",
    idField: "room_number",
    createSchema: roomSchema,
    include: { admissions: true, assignments: true },
  })
);

router.use(
  "/admissions",
  createAdminCrudRouter({
    delegate: "admission",
    idField: "admission_id",
    createSchema: admissionSchema,
    include: { patient: true, room: true },
  })
);

router.use(
  "/treatments",
  createAdminCrudRouter({
    delegate: "treatment",
    idField: "treatment_id",
    createSchema: treatmentSchema,
    include: { doctor: true, patient: true },
  })
);

router.use(
  "/bills",
  createAdminCrudRouter({
    delegate: "bill",
    idField: "bill_number",
    createSchema: billSchema,
    include: { patient: true },
  })
);

router.use(
  "/nurse-room-assignments",
  createAdminCrudRouter({
    delegate: "nurseRoomAssignment",
    idField: "assignment_id",
    createSchema: nurseRoomAssignmentSchema,
    include: { nurse: true, room: true },
  })
);

export default router;
