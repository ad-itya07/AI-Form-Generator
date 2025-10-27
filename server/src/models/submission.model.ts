// src/models/submission.model.ts
import mongoose, { Schema, Document } from 'mongoose';
import { IForm } from './form.model';

export interface ISubmission extends Document {
  form: IForm['_id'];
  data: Record<string, any>; // Flexible key-value store for submission data
}

const submissionSchema: Schema<ISubmission> = new Schema(
  {
    form: {
      type: Schema.Types.ObjectId,
      ref: 'Form',
      required: true,
    },
    // e.g., { "full_name": "John Doe", "profile_pic": "http://cloudinary.url/..." }
    data: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  { timestamps: true }
);

const Submission = mongoose.model<ISubmission>('Submission', submissionSchema);
export default Submission;