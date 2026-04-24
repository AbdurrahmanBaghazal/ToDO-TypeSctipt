import mongoose, { Schema, InferSchemaType } from "mongoose";

const taskSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    start_date: { type: Date, required: true },
    end_date: { type: Date, required: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export type TaskDocument = InferSchemaType<typeof taskSchema>;
export default mongoose.model("Task", taskSchema);
