import { z } from "zod";

export const registerSchema = z.object({
  full_name: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["ADMIN", "DOCTOR", "NURSE", "PATIENT"]),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});