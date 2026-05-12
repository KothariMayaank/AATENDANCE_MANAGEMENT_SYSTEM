import mongoose, { Schema, Document } from 'mongoose';

export interface IClassGroup extends Document {
  id: string;
  name: string;
  schedule: string;
  teacher: string;
  students: string[]; // Array of student custom ids
}

const ClassGroupSchema: Schema = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  schedule: { type: String, required: true },
  teacher: { type: String, required: true },
  students: [{ type: String }],
});

export default mongoose.model<IClassGroup>('ClassGroup', ClassGroupSchema);
