import OpenAI from "openai";

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export const generateScriptWithOpenAI = async ({ concept, episodes = 1, tone = "cinematic" }) => {
  if (!openai) {
    return {
      provider: "mock",
      script: `Episode 01 - ${concept}\n\nScene 1: The team assembles under neon lights.\nDialogue: "Tonight we reclaim the skyline."`,
    };
  }

  const completion = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: `You are an anime head writer. Create a ${tone} anime script concept with ${episodes} episode(s). Idea: ${concept}`,
  });

  return {
    provider: "openai",
    script: completion.output_text,
  };
};