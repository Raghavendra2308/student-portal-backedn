import { ApiError } from '../../utils/ApiError';
import * as enrollmentRepo from './enrollment.repository';

// Helper: Convert "HH:MM" (24-hr) to minutes from midnight
const timeToMinutes = (timeStr: string): number => {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + (minutes || 0);
};

// Helper: Format Date object to "YYYY-MM-DD"
const formatDateKey = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const enrollInCourseService = async (studentId: number, courseId: number) => {
  // 1. Check if course exists
  const targetCourse = await enrollmentRepo.findCourseWithSchedules(courseId);
  if (!targetCourse) {
    throw new ApiError(404, 'Course not found');
  }

  // 2. Check if student already enrolled in this exact course
  const alreadyEnrolled = await enrollmentRepo.findSpecificEnrollment(studentId, courseId);
  if (alreadyEnrolled) {
    throw new ApiError(409, 'You have already selected this course');
  }

  // 3. Fetch ONLY existing schedules on matching dates (High Scalability!)
  const targetDates = targetCourse.schedules.map((s) => s.date);
  const matchingExistingSchedules = await enrollmentRepo.findStudentSchedulesOnDates(
    studentId,
    targetDates
  );

  // 4. Time-Clash Detection Algorithm
  for (const existingSlot of matchingExistingSchedules) {
    const existingDate = formatDateKey(existingSlot.date);
    const existingStart = timeToMinutes(existingSlot.startTime);
    const existingEnd = existingSlot.endTime
      ? timeToMinutes(existingSlot.endTime)
      : existingStart + 60;

    for (const newSlot of targetCourse.schedules) {
      const newDate = formatDateKey(newSlot.date);

      if (existingDate === newDate) {
        const newStart = timeToMinutes(newSlot.startTime);
        const newEnd = newSlot.endTime
          ? timeToMinutes(newSlot.endTime)
          : newStart + 60;

        // Check interval overlap: (StartA < EndB) && (EndA > StartB)
        const isOverlapping = newStart < existingEnd && newEnd > existingStart;

        if (isOverlapping) {
          throw new ApiError(
            409,
            `Schedule clash on ${newDate} at ${newSlot.startTime} with your enrolled course "${existingSlot.course.courseName}"`
          );
        }
      }
    }
  }

  // 5. No clashes found -> Enroll student
  return enrollmentRepo.createEnrollment(studentId, courseId);
};

export const getMyCoursesService = async (studentId: number) => {
  const enrollments = await enrollmentRepo.findStudentEnrollments(studentId);
  return enrollments.map((item) => ({
    enrollmentId: item.id,
    enrolledAt: item.enrolledAt,
    ...item.course,
  }));
};

export const dropCourseService = async (studentId: number, courseId: number) => {
  const existing = await enrollmentRepo.findSpecificEnrollment(studentId, courseId);
  if (!existing) {
    throw new ApiError(404, 'You are not enrolled in this course');
  }

  await enrollmentRepo.deleteEnrollment(studentId, courseId);
};
