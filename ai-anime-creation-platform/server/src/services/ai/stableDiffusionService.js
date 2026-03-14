export const generateAnimeImage = async ({ prompt, style = "anime cinematic" }) => {
  return {
    provider: "stable-diffusion-adapter",
    prompt,
    style,
    imageUrl: "https://placehold.co/1024x1024/0f172a/a78bfa?text=AniBal+Scene",
    note: "Connect this adapter to your Stable Diffusion endpoint or Replicate workflow.",
  };
};