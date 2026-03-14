export const generateVideoScene = async ({ prompt, duration = 8 }) => {
  return {
    provider: "video-generation-adapter",
    duration,
    prompt,
    videoUrl: "https://example.com/mock-scene.mp4",
  };
};

export const composeAnimeVideo = async ({ projectId, sceneUrls = [], voiceUrls = [], musicUrl = "" }) => {
  return {
    provider: "composition-adapter",
    projectId,
    finalVideoUrl: "https://example.com/mock-final-video.mp4",
    sceneCount: sceneUrls.length,
    voiceCount: voiceUrls.length,
    musicUrl,
  };
};