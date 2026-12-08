import { writeFile, mkdir, unlink } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const PDF_TYPES = new Set(["application/pdf"]);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_PDF_BYTES = 15 * 1024 * 1024;

export type UploadResult =
  | { success: true; path: string }
  | {
      success: false;
      errorCode: string;
      technicalDetails: string;
      userMessage: string;
    };

function publicUrl(subdir: string, filename: string): string {
  return `/uploads/${subdir}/${filename}`;
}

function diskPath(subdir: string, filename: string): string {
  return path.join(process.cwd(), "public", "uploads", subdir, filename);
}

export async function saveImageUpload(
  file: File | null | undefined,
): Promise<UploadResult | null> {
  if (!file || file.size === 0) return null;

  const ext = path.extname(file.name).toLowerCase();
  if (!IMAGE_TYPES.has(file.type) || !IMAGE_EXTS.has(ext)) {
    return {
      success: false,
      errorCode: "INVALID_IMAGE_TYPE",
      technicalDetails: `type=${file.type} ext=${ext}`,
      userMessage: "Images must be JPEG, PNG, or WebP.",
    };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      success: false,
      errorCode: "IMAGE_TOO_LARGE",
      technicalDetails: `size=${file.size}`,
      userMessage: "Images must be 5 MB or smaller.",
    };
  }

  const filename = `${randomUUID()}${ext === ".jpeg" ? ".jpg" : ext}`;
  const subdir = "products";
  await mkdir(path.join(process.cwd(), "public", "uploads", subdir), {
    recursive: true,
  });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(diskPath(subdir, filename), buffer);
  return { success: true, path: publicUrl(subdir, filename) };
}

export async function saveBrochureUpload(
  file: File | null | undefined,
): Promise<UploadResult | null> {
  if (!file || file.size === 0) return null;

  const ext = path.extname(file.name).toLowerCase();
  if (!PDF_TYPES.has(file.type) || ext !== ".pdf") {
    return {
      success: false,
      errorCode: "INVALID_BROCHURE_TYPE",
      technicalDetails: `type=${file.type} ext=${ext}`,
      userMessage: "Brochures must be PDF files.",
    };
  }
  if (file.size > MAX_PDF_BYTES) {
    return {
      success: false,
      errorCode: "BROCHURE_TOO_LARGE",
      technicalDetails: `size=${file.size}`,
      userMessage: "Brochures must be 15 MB or smaller.",
    };
  }

  const filename = `${randomUUID()}.pdf`;
  const subdir = "brochures";
  await mkdir(path.join(process.cwd(), "public", "uploads", subdir), {
    recursive: true,
  });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(diskPath(subdir, filename), buffer);
  return { success: true, path: publicUrl(subdir, filename) };
}

export async function deleteUploadIfManaged(
  publicPath: string | null | undefined,
): Promise<void> {
  if (!publicPath || !publicPath.startsWith("/uploads/")) return;
  const absolute = path.join(process.cwd(), "public", publicPath);
  try {
    await unlink(absolute);
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn("Could not delete upload", absolute, error);
    }
  }
}
