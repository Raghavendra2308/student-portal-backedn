import { prisma } from '../../config/db';

export const findCourseWithSchedules = async (courseId: number) => {
  return prisma.course.findUnique({
    where: { id: courseId },
    include: { schedules: true },
  });
};

export const findStudentEnrollments = async (studentId: number) => {
  return prisma.studentCourse.findMany({
    where: { studentId },
    orderBy: { enrolledAt: 'desc' },
    include: {
      course: {
        include: {
          schedules: { orderBy: { date: 'asc' } },
        },
      },
    },
  });
};

export const findSpecificEnrollment = async (studentId: number, courseId: number) => {
  return prisma.studentCourse.findUnique({
    where: {
      studentId_courseId: { studentId, courseId },
    },
  });
};

export const createEnrollment = async (studentId: number, courseId: number) => {
  return prisma.studentCourse.create({
    data: { studentId, courseId },
    include: {
      course: {
        include: { schedules: true },
      },
    },
  });
};

export const deleteEnrollment = async (studentId: number, courseId: number) => {
  return prisma.studentCourse.delete({
    where: {
      studentId_courseId: { studentId, courseId },
    },
  });
};



export const findStudentSchedulesOnDates = async (studentId: number, dates: Date[]) => {
  return prisma.courseSchedule.findMany({
    where: {
      date: { in: dates },
      course: {
        students: {
          some: { studentId },
        },
      },
    },
    include: {
      course: {
        select: { id: true, courseName: true },
      },
    },
  });
};
