import { Request, Response } from 'express';
import Student from '../models/Student';
import ClassGroup from '../models/ClassGroup';
import AttendanceRecord from '../models/AttendanceRecord';
import User from '../models/User';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password }); // Mock plain text comparison
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    res.json({
      id: user._id,
      email: user.email,
      name: user.name,
      role: user.role
    });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
};

export const getStudents = async (req: Request, res: Response) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch students' });
  }
};

export const createStudent = async (req: Request, res: Response) => {
  try {
    const { name, rollNumber, email } = req.body;
    if (!name || !rollNumber || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = `s-${Date.now()}`;
    const newStudent = new Student({
      id,
      name,
      rollNumber,
      email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
    });

    await newStudent.save();
    res.status(201).json(newStudent);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create student' });
  }
};

export const deleteStudent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await Student.findOneAndDelete({ id });
    // Also remove student from any classes they are in
    await ClassGroup.updateMany(
      { students: id },
      { $pull: { students: id } }
    );
    // Also remove their attendance records
    await AttendanceRecord.deleteMany({ studentId: id });
    
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student' });
  }
};

export const getClassGroups = async (req: Request, res: Response) => {
  try {
    const classes = await ClassGroup.find();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch classes' });
  }
};

export const createClassGroup = async (req: Request, res: Response) => {
  try {
    const { name, schedule, teacher } = req.body;
    if (!name || !schedule || !teacher) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = `c-${Date.now()}`;
    const newClass = new ClassGroup({
      id,
      name,
      schedule,
      teacher,
      students: [], // Start with no students
    });

    await newClass.save();
    res.status(201).json(newClass);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create class' });
  }
};

export const updateClassStudents = async (req: Request, res: Response) => {
  try {
    const { classId } = req.params;
    const { studentIds } = req.body;

    if (!Array.isArray(studentIds)) {
      return res.status(400).json({ error: 'studentIds must be an array' });
    }

    const updatedClass = await ClassGroup.findOneAndUpdate(
      { id: classId },
      { students: studentIds },
      { new: true }
    );

    if (!updatedClass) {
      return res.status(404).json({ error: 'Class not found' });
    }

    res.json(updatedClass);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update class students' });
  }
};

export const getAttendanceRecords = async (req: Request, res: Response) => {
  try {
    const { classId, date, studentId } = req.query;
    const filter: any = {};
    if (classId) filter.classId = classId;
    if (date) filter.date = date;
    if (studentId) filter.studentId = studentId;

    const records = await AttendanceRecord.find(filter);
    res.json(records);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch attendance records' });
  }
};

export const markAttendance = async (req: Request, res: Response) => {
  try {
    const { classId, studentId, date, status } = req.body;
    
    if (!classId || !studentId || !date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const id = `${classId}-${studentId}-${date}`;
    const record = await AttendanceRecord.findOneAndUpdate(
      { id },
      { id, classId, studentId, date, status },
      { upsert: true, new: true }
    );
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
};

export const seedDatabase = async (req: Request, res: Response) => {
  try {
    await Student.deleteMany({});
    await ClassGroup.deleteMany({});
    await AttendanceRecord.deleteMany({});
    await User.deleteMany({});

    // Seed Admin
    await User.create({
      email: 'admin@school.edu',
      password: 'admin',
      name: 'Admin User',
      role: 'admin'
    });

    const studentsData = Array.from({ length: 20 }, (_, i) => ({
      id: `s-${i + 1}`,
      name: `Student ${i + 1}`,
      rollNumber: `2024-${100 + i}`,
      email: `student${i + 1}@school.edu`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
    }));

    await Student.insertMany(studentsData);

    const classesData = [
      {
        id: 'c-1',
        name: 'Advanced Mathematics',
        schedule: 'Mon, Wed, Fri 10:00 AM',
        teacher: 'Dr. Smith',
        students: studentsData.map(s => s.id),
      },
      {
        id: 'c-2',
        name: 'Physics 101',
        schedule: 'Tue, Thu 2:00 PM',
        teacher: 'Prof. Johnson',
        students: studentsData.slice(0, 15).map(s => s.id),
      },
    ];

    await ClassGroup.insertMany(classesData);

    res.json({ message: 'Database seeded successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to seed database' });
  }
};
