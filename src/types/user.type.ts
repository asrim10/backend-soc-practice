import z from "zod";

export const UserSchema = z.object({
  id: z.string().min(1, { message: "User ID is reqired" }),
  username: z.string().min(1, { message: "Email is reqired" }),
  email: z.string().min(1, { message: "email is reqired" }),
  name: z.string().min(1, { message: "name is reqired" }),
  age: z.int().optional(),
});

export type User = z.infer<typeof UserSchema>;
