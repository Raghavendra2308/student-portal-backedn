import { Router } from 'express';
import { protect, authorizeRoles } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { createCourseSchema, updateCourseSchema } from './course.validator';
import * as courseController from './course.controller';

const router = Router();

// Both Admin & Student can view courses (must be logged in)
router.get('/', protect, courseController.getAllCourses);
router.get('/:id', protect, courseController.getCourseById);

// Only Admin can create, update, or delete courses
router.post(
  '/',
  protect,
  authorizeRoles('ADMIN'),
  validate(createCourseSchema),
  courseController.createCourse
);

router.put(
  '/:id',
  protect,
  authorizeRoles('ADMIN'),
  validate(updateCourseSchema),
  courseController.updateCourse
);

router.delete(
  '/:id',
  protect,
  authorizeRoles('ADMIN'),
  courseController.deleteCourse
);

export default router;
