import { z } from "zod";

const uuid = z.string().uuid();
const dateValue = z.coerce.date();

export const departmentSchema = z.object({
  name: z.string().min(1),
  location: z.string().min(1),
  contact_phone: z.string().min(1),
});

export const doctorSchema = z.object({
  user_id: uuid,
  full_name: z.string().min(1),
  specialization: z.string().min(1),
  years_of_experience: z.coerce.number().int().nonnegative(),
  contact_number: z.string().min(1),
  department_id: uuid,
});

export const nurseSchema = z.object({
  user_id: uuid,
  name: z.string().min(1),
  shift_timing: z.string().min(1),
  contact_number: z.string().min(1),
  department_id: uuid,
});

export const patientSchema = z.object({
  user_id: uuid,
  name: z.string().min(1),
  date_of_birth: dateValue,
  gender: z.string().min(1),
  address: z.string().min(1),
  phone_number: z.string().min(1),
});

export const roomSchema = z.object({
  room_type: z.string().min(1),
  daily_charge_rate: z.coerce.number().nonnegative(),
});

export const admissionSchema = z.object({
  admission_date: dateValue,
  discharge_date: dateValue.optional().nullable(),
  patient_id: uuid,
  room_number: uuid,
});

export const treatmentSchema = z.object({
  treatment_date: dateValue,
  diagnosis: z.string().min(1),
  prescribed_medication: z.string().min(1),
  doctor_id: uuid,
  patient_id: uuid,
});

export const billSchema = z.object({
  total_amount: z.coerce.number().nonnegative(),
  payment_status: z.string().min(1),
  date_issued: dateValue,
  patient_id: uuid,
});

export const nurseRoomAssignmentSchema = z.object({
  nurse_id: uuid,
  room_number: uuid,
});
