import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  id: string;
  name: string;
  rollNumber: string;
  avatar?: string;
  email: string;
}

const StudentSchema: Schema = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  rollNumber: { type: String, required: true },
  avatar: { type: String },
  email: { type: String, required: true },
});

export default mongoose.model<IStudent>('Student', StudentSchema);
