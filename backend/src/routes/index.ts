import { Router } from 'express';
import {
  login,
  getStudents,
  createStudent,
  deleteStudent,
  getClassGroups,
  createClassGroup,
  updateClassStudents,
  getAttendanceRecords,
  markAttendance,
  seedDatabase
} from '../controllers/apiController';

const router = Router();

router.post('/login', login);
router.get('/students', getStudents);
router.post('/students', createStudent);
router.delete('/students/:id', deleteStudent);
router.get('/classes', getClassGroups);
router.post('/classes', createClassGroup);
router.put('/classes/:classId/students', updateClassStudents);
router.get('/attendance', getAttendanceRecords);
router.post('/attendance', markAttendance);
router.post('/seed', seedDatabase);

export default router;
