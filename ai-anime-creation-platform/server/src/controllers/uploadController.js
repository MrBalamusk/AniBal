import { uploadBase64Media } from "../services/storage/cloudinaryService.js";

export const uploadMedia = async (req, res) => {
  const { dataUri, folder } = req.body;

  if (!dataUri) {
    return res.status(400).json({ message: "dataUri is required" });
  }

  const result = await uploadBase64Media({ dataUri, folder });
  return res.json(result);
};