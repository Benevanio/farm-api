import mongoose, { Document, Schema } from 'mongoose';

export interface IAnimal extends Document {
  tagId: string;
  name?: string;
  species: 'bovino' | 'suino' | 'ovino' | 'caprino' | 'equino' | 'aves' | 'outro';
  sex: 'M' | 'F';
  birthDate: Date;
  weightKg: number;
  status: 'ativo' | 'tratamento' | 'vendido' | 'morto';
  pasture?: string;
  notes?: string;
}

const animalSchema = new Schema<IAnimal>(
  {
    tagId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, trim: true },
    species: {
      type: String,
      enum: ['bovino', 'suino', 'ovino', 'caprino', 'equino', 'aves', 'outro'],
      required: true,
    },
    sex: { type: String, enum: ['M', 'F'], required: true },
    birthDate: { type: Date, required: true },
    weightKg: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ['ativo', 'tratamento', 'vendido', 'morto'],
      default: 'ativo',
    },
    pasture: { type: String, trim: true },
    notes: { type: String, trim: true },
  },
  { timestamps: true },
);

export const animalModel = mongoose.model<IAnimal>('Animal', animalSchema);
