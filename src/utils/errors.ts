import { ZodError } from "zod";

export const getErrorMessage = (error: unknown) => {
  if (error instanceof ZodError) {
    return error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join(", ");
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong";
};
