import { z } from "zod";

import { PUSH_NOTIFICATION_CATEGORIES } from "../types/push-notifications.types";

export const pushNotificationSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Enter a notification title.")
    .max(100, "Title must not exceed 100 characters."),

  message: z
    .string()
    .trim()
    .min(1, "Enter a notification message.")
    .max(250, "Message must not exceed 250 characters."),

  url: z
    .string()
    .trim()
    .max(2048, "URL must not exceed 2048 characters.")
    .optional()
    .refine(
      (value) => !value || z.url().safeParse(value).success,
      "Enter a valid URL including https://.",
    ),

  category: z.enum(PUSH_NOTIFICATION_CATEGORIES),
});

export type PushNotificationFormValues = z.infer<
  typeof pushNotificationSchema
>;