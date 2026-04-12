import mongoose, { Document, Schema } from 'mongoose';

export interface IEmployee extends Document {
  name: string;
  role: string;
  cpf: string;
  phone?: string;
  salary?: number;
  hireDate: Date;
  isActive: boolean;
}

const employeeSchema = new Schema<IEmployee>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    cpf: { type: String, required: true, unique: true, trim: true },
    phone: { type: String, trim: true },
    salary: { type: Number, min: 0 },
    hireDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export const employeeModel = mongoose.model<IEmployee>('Employee', employeeSchema);
