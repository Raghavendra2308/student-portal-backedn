import { Request, Response } from 'express';
import { asyncHandler } from '../../utils/asyncHandler';
import { ApiResponse } from '../../utils/ApiResponse';
import * as courseService from './course.service';

export const createCourse = asyncHandler(async (req: Request, res: Response) => {
  const course = await courseService.createCourseService(req.body);
  res.status(201).json(new ApiResponse(201, 'Course created successfully', course));
});

export const getAllCourses = asyncHandler(async (req: Request, res: Response) => {
  const search = (req.query.search as string) || '';
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;

  const result = await courseService.getCoursesService(search, page, limit);
  res.status(200).json(new ApiResponse(200, 'Courses fetched successfully', result));
});

export const getCourseById = asyncHandler(async (req: Request, res: Response) => {
  const course = await courseService.getCourseByIdService(Number(req.params.id));
  res.status(200).json(new ApiResponse(200, 'Course details fetched', course));
});

export const updateCourse = asyncHandler(async (req: Request, res: Response) => {
  const course = await courseService.updateCourseService(Number(req.params.id), req.body);
  res.status(200).json(new ApiResponse(200, 'Course updated successfully', course));
});

export const deleteCourse = asyncHandler(async (req: Request, res: Response) => {
  await courseService.deleteCourseService(Number(req.params.id));
  res.status(200).json(new ApiResponse(200, 'Course deleted successfully'));
});
