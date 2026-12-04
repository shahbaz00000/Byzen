import { Readable } from "stream";
import cloudinary  from "../config/cloudinary.js";

export const uploadToCloudinary = async (fileBuffer) => {
  try {
    const result = await new Promise((resolve, reject) => {

      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "byzen/products" },
        (error, response) => {
          if (error) {
            return reject(error);
          }

          resolve({
            url: response.url,
            public_id: response.public_id,
          });
        }
      );

      // Send image buffer to Cloudinary
      Readable.from(fileBuffer).pipe(uploadStream);
    });

    return result;

  } catch (error) {
    throw new Error(`Cloudinary upload failed: ${error.message}`);
  }
};