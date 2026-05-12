import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app';
import Student from '../src/models/Student';
import ClassGroup from '../src/models/ClassGroup';
import AttendanceRecord from '../src/models/AttendanceRecord';

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (mongoServer) {
    await mongoServer.stop();
  }
});

beforeEach(async () => {
  await Student.deleteMany({});
  await ClassGroup.deleteMany({});
  await AttendanceRecord.deleteMany({});
});

describe('API Endpoints', () => {
  it('should get an empty list of students initially', async () => {
    const res = await request(app).get('/api/students');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual([]);
  });

  it('should seed the database', async () => {
    const res = await request(app).post('/api/seed');
    expect(res.statusCode).toEqual(200);
    expect(res.body.message).toEqual('Database seeded successfully');

    const students = await Student.find();
    expect(students.length).toBe(20);
  });

  it('should mark attendance', async () => {
    const data = {
      classId: 'c-1',
      studentId: 's-1',
      date: '2024-03-01',
      status: 'present'
    };

    const res = await request(app)
      .post('/api/attendance')
      .send(data);

    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual('present');
    expect(res.body.id).toEqual('c-1-s-1-2024-03-01');

    // Verify it was saved
    const records = await AttendanceRecord.find();
    expect(records.length).toBe(1);
    expect(records[0].status).toBe('present');
  });
});
