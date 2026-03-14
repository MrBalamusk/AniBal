import mongoose from "mongoose";

const episodeSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    script: { type: String, default: "" },
    scenePrompt: { type: String, default: "" },
    voiceTrackUrl: { type: String, default: "" },
    subtitleTrackUrl: { type: String, default: "" },
    renderStatus: {
      type: String,
      enum: ["draft", "queued", "rendering", "ready"],
      default: "draft",
    },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    synopsis: { type: String, default: "" },
    type: { type: String, enum: ["movie", "series", "scene"], default: "series" },
    genre: { type: String, default: "" },
    visibility: { type: String, enum: ["private", "public"], default: "private" },
    episodes: { type: [episodeSchema], default: [] },
    assets: {
      backgrounds: { type: [String], default: [] },
      characters: { type: [String], default: [] },
      videos: { type: [String], default: [] },
      music: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);