export const generateVoiceover = async ({ text, language = "ja", emotion = "intense" }) => {
  return {
    provider: "tts-adapter",
    language,
    emotion,
    voiceUrl: "https://example.com/mock-voice-track.mp3",
    subtitleText: text,
  };
};