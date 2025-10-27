// src/models/form.model.ts
import mongoose, { Schema, Document } from 'mongoose';
import { nanoid } from 'nanoid';
import { IUser } from './user.model';

// This interface defines the structure of a single field in our form
export interface IFormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'textarea' | 'file';
  fileType?: 'image' | 'any';
}

export interface IForm extends Document {
  user: IUser['_id'];
  title: string;
  jsonSchema: IFormField[];
  publicId: string;
}

const formSchema: Schema<IForm> = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      default: 'Untitled Form',
    },
    // We store the AI-generated schema as a flexible array of objects
    jsonSchema: {
      type: Schema.Types.Mixed, // Allows us to store our IFormField[] structure
      required: true,
    },
    publicId: {
      type: String,
      required: true,
      unique: true,
      default: () => nanoid(10), // Generates a 10-char unique ID
      index: true,
    },
  },
  { timestamps: true }
);

const Form = mongoose.model<IForm>('Form', formSchema);
export default Form;