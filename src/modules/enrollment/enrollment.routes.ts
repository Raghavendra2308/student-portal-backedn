import { Router } from 'express';
import { protect, authorizeRoles } from '../../middlewares/auth.middleware';
import { validate } from '../../middlewares/validate.middleware';
import { enrollCourseSchema } from './enrollment.validator';
import * as enrollmentController from './enrollment.controller';

const router = Router();

// All enrollment routes are strictly for STUDENT role
router.use(protect, authorizeRoles('STUDENT'));

router.get('/my-courses', enrollmentController.getMyCourses);
router.post('/select', validate(enrollCourseSchema), enrollmentController.enrollCourse);
router.delete('/drop/:courseId', enrollmentController.dropCourse);

export default router;
