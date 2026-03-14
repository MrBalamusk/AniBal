import { GenerationJob } from "../models/GenerationJob.js";
import { generateScriptWithOpenAI } from "../services/ai/openaiService.js";
import { generateAnimeImage } from "../services/ai/stableDiffusionService.js";
import { generateVoiceover } from "../services/ai/ttsService.js";
import { composeAnimeVideo, generateVideoScene } from "../services/ai/videoService.js";
import { generateAnimeMusic, generateSoundEffects } from "../services/ai/musicService.js";
import { generateDubbingTracks, generateSubtitles } from "../services/ai/localizationService.js";

const createJob = async (req, kind, prompt) => {
  return GenerationJob.create({
    ownerId: req.user.userId,
    kind,
    prompt,
    status: "processing",
    progress: 35,
  });
};

const finalizeJob = async (job, output) => {
  job.status = "completed";
  job.progress = 100;
  job.output = output;
  await job.save();
};

export const scriptGeneration = async (req, res) => {
  const { concept, episodes, tone } = req.body;
  const job = await createJob(req, "script", concept || "");
  const result = await generateScriptWithOpenAI({ concept, episodes, tone });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const sceneGeneration = async (req, res) => {
  const { prompt } = req.body;
  const job = await createJob(req, "scene", prompt || "");
  const result = await generateAnimeImage({ prompt });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const characterGeneration = async (req, res) => {
  const { name, hairStyle, eyeColor, outfit, personality, powers } = req.body;
  const prompt = `${name}, ${hairStyle}, ${eyeColor}, ${outfit}, ${personality}, ${powers}`;
  const job = await createJob(req, "character", prompt);
  const result = await generateAnimeImage({ prompt, style: "character sheet" });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const voiceGeneration = async (req, res) => {
  const { text, language, emotion } = req.body;
  const job = await createJob(req, "voice", text || "");
  const result = await generateVoiceover({ text, language, emotion });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const videoGeneration = async (req, res) => {
  const { prompt, duration } = req.body;
  const job = await createJob(req, "video", prompt || "");
  const result = await generateVideoScene({ prompt, duration });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const composeVideo = async (req, res) => {
  const { projectId, sceneUrls, voiceUrls, musicUrl } = req.body;
  const job = await createJob(req, "video", `compose:${projectId}`);
  const result = await composeAnimeVideo({ projectId, sceneUrls, voiceUrls, musicUrl });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const musicGeneration = async (req, res) => {
  const { mood, bpm, cue } = req.body;
  const job = await createJob(req, "music", mood || cue || "");
  const music = await generateAnimeMusic({ mood, bpm });
  const sfx = await generateSoundEffects({ cue: cue || "impact hit" });
  await finalizeJob(job, { music, sfx });
  return res.json({ job, result: { music, sfx } });
};

export const dubGeneration = async (req, res) => {
  const { text, languages } = req.body;
  const job = await createJob(req, "dub", text || "");
  const result = await generateDubbingTracks({ text, languages });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const subtitleGeneration = async (req, res) => {
  const { transcript, format } = req.body;
  const job = await createJob(req, "subtitle", transcript || "");
  const result = await generateSubtitles({ transcript, format });
  await finalizeJob(job, result);
  return res.json({ job, result });
};

export const getMyJobs = async (req, res) => {
  const jobs = await GenerationJob.find({ ownerId: req.user.userId }).sort({ createdAt: -1 }).limit(50);
  return res.json(jobs);
};