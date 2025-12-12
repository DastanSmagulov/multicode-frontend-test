import z from "zod";

export const userSchema = z.object({
  id: z.string().optional(),
  fullName: z
    .string()
    .min(2, "ФИО должно содержать минимум 2 символа")
    .max(100, "Максимум 100 символов"),
  email: z.string().email("Введите корректный email"),
  phone: z
    .string()
    .regex(/^\+?[0-9]{10,15}$/, "Формат: +77001234567 (10-15 цифр)"),
});
