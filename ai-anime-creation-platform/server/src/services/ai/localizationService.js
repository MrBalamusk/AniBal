export const generateDubbingTracks = async ({ text, languages = ["en", "ja", "es"] }) => {
  return {
    provider: "dubbing-adapter",
    dubs: languages.map((language) => ({
      language,
      text,
      audioUrl: `https://example.com/mock-dub-${language}.mp3`,
    })),
  };
};

export const generateSubtitles = async ({ transcript, format = "srt" }) => {
  return {
    provider: "subtitle-adapter",
    format,
    subtitleUrl: "https://example.com/mock-subtitles.srt",
    transcript,
  };
};