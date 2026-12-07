import { prisma } from '../../config/db';
import { CreateCourseInput, UpdateCourseInput } from './course.validator';

export const createCourseWithSchedules = async (data: CreateCourseInput) => {
  return prisma.course.create({
    data: {
      courseName: data.courseName,
      description: data.description,
      noOfDays: data.noOfDays,
      schedules: {
        create: data.schedules.map((s) => ({
          date: new Date(s.date),
          startTime: s.startTime,
          endTime: s.endTime || null,
        })),
      },
    },
    include: { schedules: true },
  });
};

export const findAllCourses = async (search: string, skip: number, take: number) => {
  const where = search
    ? {
        OR: [
          { courseName: { contains: search, mode: 'insensitive' as const } },
          { description: { contains: search, mode: 'insensitive' as const } },
        ],
      }
    : {};

  const [courses, total] = await prisma.$transaction([
    prisma.course.findMany({
      where,
      skip,
      take,
      orderBy: { createdAt: 'desc' },
      include: {
        schedules: { orderBy: { date: 'asc' } },
      },
    }),
    prisma.course.count({ where }),
  ]);

  return { courses, total };
};

export const findCourseById = async (id: number) => {
  return prisma.course.findUnique({
    where: { id },
    include: { schedules: { orderBy: { date: 'asc' } } },
  });
};

export const updateCourseById = async (id: number, data: UpdateCourseInput) => {
  return prisma.$transaction(async (tx) => {
    if (data.schedules) {
      await tx.courseSchedule.deleteMany({ where: { courseId: id } });
    }

    return tx.course.update({
      where: { id },
      data: {
        ...(data.courseName && { courseName: data.courseName }),
        ...(data.description && { description: data.description }),
        ...(data.noOfDays && { noOfDays: data.noOfDays }),
        ...(data.schedules && {
          schedules: {
            create: data.schedules.map((s) => ({
              date: new Date(s.date),
              startTime: s.startTime,
              endTime: s.endTime || null,
            })),
          },
        }),
      },
      include: { schedules: true },
    });
  });
};

export const deleteCourseById = async (id: number) => {
  return prisma.course.delete({ where: { id } });
};
