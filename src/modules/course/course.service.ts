import { ApiError } from '../../utils/ApiError';
import { CreateCourseInput, UpdateCourseInput } from './course.validator';
import * as courseRepo from './course.repository';

export const createCourseService = async (input: CreateCourseInput) => {
  return courseRepo.createCourseWithSchedules(input);
};

export const getCoursesService = async (search = '', page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  const { courses, total } = await courseRepo.findAllCourses(search, skip, limit);

  return {
    courses,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getCourseByIdService = async (id: number) => {
  const course = await courseRepo.findCourseById(id);
  if (!course) {
    throw new ApiError(404, 'Course not found');
  }
  return course;
};

export const updateCourseService = async (id: number, input: UpdateCourseInput) => {
  await getCourseByIdService(id);
  return courseRepo.updateCourseById(id, input);
};

export const deleteCourseService = async (id: number) => {
  await getCourseByIdService(id);
  await courseRepo.deleteCourseById(id);
};
