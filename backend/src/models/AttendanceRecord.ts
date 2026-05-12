import mongoose, { Schema, Document } from 'mongoose';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface IAttendanceRecord extends Document {
  id: string;
  studentId: string;
  classId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  note?: string;
}

const AttendanceRecordSchema: Schema = new Schema({
  id: { type: String, required: true, unique: true },
  studentId: { type: String, required: true },
  classId: { type: String, required: true },
  date: { type: String, required: true },
  status: { type: String, required: true, enum: ['present', 'absent', 'late', 'excused'] },
  note: { type: String },
});

export default mongoose.model<IAttendanceRecord>('AttendanceRecord', AttendanceRecordSchema);
