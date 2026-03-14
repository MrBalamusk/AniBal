export const generateAnimeMusic = async ({ mood = "epic", bpm = 120 }) => {
  return {
    provider: "music-ai-adapter",
    mood,
    bpm,
    musicUrl: "https://example.com/mock-soundtrack.mp3",
  };
};

export const generateSoundEffects = async ({ cue = "sword clash" }) => {
  return {
    provider: "sfx-ai-adapter",
    cue,
    sfxUrl: "https://example.com/mock-sfx.wav",
  };
};