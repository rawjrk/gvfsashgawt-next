import { ValueOf } from "@/types/utils";

export const ImageType = {
  APNG: "apng",
  AVIF: "avif",
  BMP: "bmp",
  GIF: "gif",
  JPEG: "jpeg",
  PNG: "png",
  TIFF: "tiff",
  WEBP: "webp",
};
export type ImageType = ValueOf<typeof ImageType>;

export const SUPPORTED_IMAGE_TYPES = (Object.values(ImageType) as string[])
  .concat("jpg")
  .map((ext) => `.${ext}`);

export type ImageMimeType = `image/${ImageType}`;
