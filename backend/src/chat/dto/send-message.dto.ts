import { z } from "zod";

export const SendMessageSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Message cannot be empty")
    .max(2000, "Message must be at most 2000 characters"),
});

export type SendMessageDto = z.infer<typeof SendMessageSchema>;
