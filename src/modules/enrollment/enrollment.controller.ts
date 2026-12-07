import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import * as enrollmentService from './enrollment.service';

export const enrollCourse = asyncHandler(async (req: Request, res: Response) => {
  const studentId = req.user!.id;
  const { courseId } = req.body;

  const enrollment = await enrollmentService.enrollInCourseService(studentId, courseId);
  res.status(201).json(new ApiResponse(201, 'Course selected successfully', enrollment));
});

export const getMyCourses = asyncHandler(async (req: Request, res: Response) => {
  const studentId = req.user!.id;
  const courses = await enrollmentService.getMyCoursesService(studentId);
  res.status(200).json(new ApiResponse(200, 'Selected courses fetched', courses));
});

export const dropCourse = asyncHandler(async (req: Request, res: Response) => {
  const studentId = req.user!.id;
  const courseId = Number(req.params.courseId);

  await enrollmentService.dropCourseService(studentId, courseId);
  res.status(200).json(new ApiResponse(200, 'Course dropped successfully'));
});
