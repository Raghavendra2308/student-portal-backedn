import { z } from 'zod';

export const enrollCourseSchema = z.object({
  courseId: z.coerce.number().int().positive('Valid courseId is required'),
});

export type EnrollCourseInput = z.infer<typeof enrollCourseSchema>;
