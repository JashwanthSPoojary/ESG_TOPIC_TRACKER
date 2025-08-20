import mongoose, { Schema } from "mongoose";

const topicsSchema = new Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true },
  desc: { type: String, required: true },
  type: { type: String, required: true },
  frameworkReferences: {
    type: [
      {
        code: { type: String },
        desc: { type: String },
        type: { type: String },
      },
    ],
    required: false,
    default: [],
  },
  subtopics: {
    type: [
      {
        name: { type: String },
        code: { type: String },
        desc: { type: String },
      },
    ],
    required: false,
    default: [],
  },
});

export const mongooseModal = mongoose.model("topics", topicsSchema);
