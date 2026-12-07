import { z } from 'zod';

const scheduleItemSchema = z.object({
  date: z.string().min(1, 'Date is required'), // Format: "YYYY-MM-DD"
  startTime: z.string().min(1, 'Start time is required'), // Format: "HH:MM" (24-hr, e.g., "10:00")
  endTime: z.string().optional(), // Optional: e.g., "11:00"
});

export const createCourseSchema = z.object({
  courseName: z.string().trim().min(2, 'Course name must be at least 2 characters'),
  description: z.string().trim().min(5, 'Description must be at least 5 characters'),
  noOfDays: z.coerce.number().int().min(1, 'Number of days must be at least 1'),
  schedules: z.array(scheduleItemSchema).min(1, 'At least one schedule date & time is required'),
});

export const updateCourseSchema = createCourseSchema.partial();

export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
