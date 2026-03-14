import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadBase64Media = async ({ dataUri, folder = "anibal-studio" }) => {
  if (!process.env.CLOUDINARY_CLOUD_NAME) {
    return {
      provider: "mock",
      secureUrl: "https://placehold.co/1280x720/111827/818cf8?text=Uploaded+Asset",
    };
  }

  const result = await cloudinary.uploader.upload(dataUri, { folder, resource_type: "auto" });
  return {
    provider: "cloudinary",
    secureUrl: result.secure_url,
    publicId: result.public_id,
  };
};