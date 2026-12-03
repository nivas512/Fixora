import { z } from "zod";

export const registerschema = z.object({
    name: z.string().min(3, "Name must contain at least 3 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Password must contain at least 6 characters"),
    age: z.number().min(18, "Age is required")
});