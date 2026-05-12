"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const mongoose_1 = __importDefault(require("mongoose"));
const mongodb_memory_server_1 = require("mongodb-memory-server");
const app_1 = __importDefault(require("../src/app"));
const Student_1 = __importDefault(require("../src/models/Student"));
const ClassGroup_1 = __importDefault(require("../src/models/ClassGroup"));
const AttendanceRecord_1 = __importDefault(require("../src/models/AttendanceRecord"));
let mongoServer;
beforeAll(async () => {
    mongoServer = await mongodb_memory_server_1.MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    await mongoose_1.default.connect(uri);
});
afterAll(async () => {
    if (mongoose_1.default.connection.readyState !== 0) {
        await mongoose_1.default.disconnect();
    }
    if (mongoServer) {
        await mongoServer.stop();
    }
});
beforeEach(async () => {
    await Student_1.default.deleteMany({});
    await ClassGroup_1.default.deleteMany({});
    await AttendanceRecord_1.default.deleteMany({});
});
describe('API Endpoints', () => {
    it('should get an empty list of students initially', async () => {
        const res = await (0, supertest_1.default)(app_1.default).get('/api/students');
        expect(res.statusCode).toEqual(200);
        expect(res.body).toEqual([]);
    });
    it('should seed the database', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/api/seed');
        expect(res.statusCode).toEqual(200);
        expect(res.body.message).toEqual('Database seeded successfully');
        const students = await Student_1.default.find();
        expect(students.length).toBe(20);
    });
    it('should mark attendance', async () => {
        const data = {
            classId: 'c-1',
            studentId: 's-1',
            date: '2024-03-01',
            status: 'present'
        };
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/api/attendance')
            .send(data);
        expect(res.statusCode).toEqual(200);
        expect(res.body.status).toEqual('present');
        expect(res.body.id).toEqual('c-1-s-1-2024-03-01');
        // Verify it was saved
        const records = await AttendanceRecord_1.default.find();
        expect(records.length).toBe(1);
        expect(records[0].status).toBe('present');
    });
});
