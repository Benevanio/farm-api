import mongoose, { Document, Schema } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
}

const userSchema = new Schema<IUser>(
  {
    name:     { type: String, required: true, minlength: 3, maxlength: 30 },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

export const userModel = mongoose.model<IUser>('User', userSchema);
