import mongoose from "mongoose";

const generationJobSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
    kind: {
      type: String,
      enum: ["script", "character", "scene", "voice", "video", "music", "subtitle", "dub"],
      required: true,
    },
    prompt: { type: String, default: "" },
    status: { type: String, enum: ["queued", "processing", "completed", "failed"], default: "queued" },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    output: { type: mongoose.Schema.Types.Mixed, default: {} },
    errorMessage: { type: String, default: "" },
  },
  { timestamps: true }
);

export const GenerationJob = mongoose.model("GenerationJob", generationJobSchema);