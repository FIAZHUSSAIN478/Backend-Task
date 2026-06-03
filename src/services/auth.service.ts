import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import { generateAccessToken } from "../utils/jwt";

export const registerUser = async (data: any) => {
  const existingUser = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await prisma.user.create({
    data: {
      full_name: data.full_name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    },
  });

  return user;
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordMatched = await bcrypt.compare(
    password,
    user.password
  );

  if (!isPasswordMatched) {
    throw new Error("Invalid credentials");
  }

  const token = generateAccessToken({
    user_id: user.user_id,
    role: user.role,
  });

  return {
    token,
    user,
  };
};