"use server";

import { AuthError } from "next-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { revalidatePublicContent } from "@/lib/cache-tags";
import { auth, signIn, signOut } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { checkLoginRateLimit } from "@/lib/rate-limit";
import { slugify } from "@/lib/utils";
import {
  deleteUploadIfManaged,
  saveBrochureUpload,
  saveImageUpload,
} from "@/lib/uploads";

export type ActionResult = {
  success: boolean;
  errorCode?: string;
  technicalDetails?: string;
  userMessage?: string;
};

async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/admin/login");
  }
  return session;
}

export async function loginAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") || "");
  const callbackUrl = String(formData.get("callbackUrl") || "/admin");

  try {
    const headerStore = await headers();
    const ip =
      headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      headerStore.get("x-real-ip") ||
      "unknown";
    const rate = checkLoginRateLimit(`login:${ip}`);
    if (!rate.allowed) {
      return {
        success: false,
        errorCode: "RATE_LIMITED",
        technicalDetails: `ip=${ip}`,
        userMessage: "Too many login attempts. Please try again in 15 minutes.",
      };
    }

    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl.startsWith("/admin") ? callbackUrl : "/admin",
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        success: false,
        errorCode: "INVALID_CREDENTIALS",
        technicalDetails: error.type,
        userMessage: "Invalid email or password.",
      };
    }
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}

export async function createCategoryAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  try {
    const name = String(formData.get("name") || "").trim();
    if (!name) {
      return {
        success: false,
        errorCode: "NAME_REQUIRED",
        technicalDetails: "empty name",
        userMessage: "Category name is required.",
      };
    }
    const baseSlug = slugify(name);
    let slug = baseSlug || `category-${Date.now()}`;
    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      slug = `${slug}-${Date.now()}`;
    }
    const maxSort = await prisma.category.aggregate({ _max: { sortOrder: true } });
    await prisma.category.create({
      data: {
        name,
        slug,
        sortOrder: (maxSort._max.sortOrder || 0) + 1,
      },
    });
    revalidatePath("/admin/categories");
    revalidatePublicContent();
    return { success: true };
  } catch (error) {
    return {
      success: false,
      errorCode: "CATEGORY_CREATE_FAILED",
      technicalDetails: String(error),
      userMessage: "Could not create category.",
    };
  }
}

export async function updateCategoryAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const sortOrder = Number(formData.get("sortOrder") || 0);
  if (!id || !name) {
    throw new Error("Category name is required.");
  }
  await prisma.category.update({
    where: { id },
    data: { name, sortOrder },
  });
  revalidatePath("/admin/categories");
  revalidatePublicContent();
}

export async function deleteCategoryAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) {
    throw new Error("Reassign or remove products before deleting this category.");
  }
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categories");
  revalidatePublicContent();
}

function boolFromForm(formData: FormData, key: string): boolean {
  return formData.get(key) === "on" || formData.get(key) === "true";
}

function clampInt(
  value: FormDataEntryValue | null,
  min: number,
  max: number,
  fallback: number,
): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(max, Math.max(min, Math.round(parsed)));
}

export async function saveProductAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  try {
    const id = String(formData.get("id") || "");
    const title = String(formData.get("title") || "").trim();
    let slug = String(formData.get("slug") || "").trim() || slugify(title);
    if (!title || !slug) {
      return {
        success: false,
        errorCode: "TITLE_REQUIRED",
        technicalDetails: "missing title/slug",
        userMessage: "Title is required.",
      };
    }
    slug = slugify(slug);

    const features = String(formData.get("features") || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
    const relatedSlugs = String(formData.get("relatedSlugs") || "")
      .split(",")
      .map((line) => slugify(line.trim()))
      .filter(Boolean);

    const categoryIdRaw = String(formData.get("categoryId") || "");
    const categoryId = categoryIdRaw || null;

    const coverResult = await saveImageUpload(
      formData.get("coverImage") as File | null,
    );
    if (coverResult && !coverResult.success) {
      return coverResult;
    }

    const brochureResult = await saveBrochureUpload(
      formData.get("brochure") as File | null,
    );
    if (brochureResult && !brochureResult.success) {
      return brochureResult;
    }

    const galleryFiles = formData.getAll("galleryImages") as File[];
    const galleryPaths: string[] = [];
    for (const file of galleryFiles) {
      const result = await saveImageUpload(file);
      if (result && !result.success) {
        return result;
      }
      if (result?.success) {
        galleryPaths.push(result.path);
      }
    }

    const removeBrochure = formData.get("removeBrochure") === "on";
    const existing = id
      ? await prisma.product.findUnique({
          where: { id },
          include: { images: true },
        })
      : null;

    if (id && !existing) {
      return {
        success: false,
        errorCode: "PRODUCT_NOT_FOUND",
        technicalDetails: id,
        userMessage: "Product not found.",
      };
    }

    const data = {
      title,
      slug,
      description: String(formData.get("description") || "").trim() || null,
      dateLabel: String(formData.get("dateLabel") || "").trim() || null,
      projectType: String(formData.get("projectType") || "").trim(),
      industry: String(formData.get("industry") || "").trim(),
      timeline: String(formData.get("timeline") || "").trim(),
      liveUrl: String(formData.get("liveUrl") || "").trim() || null,
      overview: String(formData.get("overview") || ""),
      challenge: String(formData.get("challenge") || ""),
      approach: String(formData.get("approach") || ""),
      featuresIntro: String(formData.get("featuresIntro") || "").trim() || null,
      featuresJson: JSON.stringify(features),
      result: String(formData.get("result") || ""),
      relatedSlugsJson: JSON.stringify(relatedSlugs),
      dataAosDelay: Number(formData.get("dataAosDelay") || 300),
      cls: String(formData.get("cls") || ""),
      showOnHome: boolFromForm(formData, "showOnHome"),
      showOnHome2: boolFromForm(formData, "showOnHome2"),
      showOnHome3: boolFromForm(formData, "showOnHome3"),
      showInCatalog: boolFromForm(formData, "showInCatalog"),
      published: boolFromForm(formData, "published"),
      categoryId,
      imageMaxHeight: clampInt(formData.get("imageMaxHeight"), 160, 1200, 480),
      titleFontSize: clampInt(formData.get("titleFontSize"), 14, 72, 28),
      bodyFontSize: clampInt(formData.get("bodyFontSize"), 12, 32, 16),
      heroMaxHeight: clampInt(formData.get("heroMaxHeight"), 240, 1600, 640),
      ...(coverResult?.success
        ? { coverImage: coverResult.path }
        : {}),
      ...(brochureResult?.success
        ? { brochurePath: brochureResult.path }
        : removeBrochure
          ? { brochurePath: null }
          : {}),
    };

    let productId = id;
    if (existing) {
      if (coverResult?.success && existing.coverImage) {
        await deleteUploadIfManaged(existing.coverImage);
      }
      if (
        (brochureResult?.success || removeBrochure) &&
        existing.brochurePath
      ) {
        await deleteUploadIfManaged(existing.brochurePath);
      }
      await prisma.product.update({ where: { id }, data });
    } else {
      const maxSort = await prisma.product.aggregate({
        _max: { sortOrder: true },
      });
      const created = await prisma.product.create({
        data: {
          ...data,
          sortOrder: (maxSort._max.sortOrder || 0) + 1,
          coverImage: coverResult?.success ? coverResult.path : null,
          brochurePath: brochureResult?.success ? brochureResult.path : null,
        },
      });
      productId = created.id;
    }

    if (galleryPaths.length) {
      const currentCount = await prisma.productImage.count({
        where: { productId },
      });
      await prisma.productImage.createMany({
        data: galleryPaths.map((path, index) => ({
          productId,
          path,
          sortOrder: currentCount + index,
          alt: title,
        })),
      });
    }

    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${productId}`);
    revalidatePublicContent(slug);
    return { success: true, technicalDetails: productId };
  } catch (error) {
    return {
      success: false,
      errorCode: "PRODUCT_SAVE_FAILED",
      technicalDetails: String(error),
      userMessage: "Could not save product. Check slug uniqueness and try again.",
    };
  }
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const product = await prisma.product.findUnique({
    where: { id },
    include: { images: true },
  });
  if (!product) return;

  await deleteUploadIfManaged(product.coverImage);
  await deleteUploadIfManaged(product.brochurePath);
  for (const image of product.images) {
    await deleteUploadIfManaged(image.path);
  }
  await prisma.product.delete({ where: { id } });
  revalidatePath("/admin/products");
  revalidatePublicContent(product.slug);
}

export async function deleteProductImageAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const image = await prisma.productImage.findUnique({ where: { id } });
  if (!image) return;
  await deleteUploadIfManaged(image.path);
  await prisma.productImage.delete({ where: { id } });
  revalidatePath(`/admin/products/${image.productId}`);
  revalidatePublicContent();
}

export async function deleteOrphanUploadAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const publicPath = String(formData.get("path") || "");
  if (!publicPath.startsWith("/uploads/")) {
    throw new Error("Only managed uploads can be deleted.");
  }
  await deleteUploadIfManaged(publicPath);
  revalidatePath("/admin/assets");
}

export async function toggleProductPublishedAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return;
  await prisma.product.update({
    where: { id },
    data: { published: !product.published },
  });
  revalidatePath("/admin/products");
  revalidatePublicContent(product.slug);
}

export async function markContactMessageReadAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  const isRead = String(formData.get("isRead") || "true") === "true";
  await prisma.contactMessage.update({
    where: { id },
    data: { isRead },
  });
  revalidatePath("/admin/messages");
  revalidatePath(`/admin/messages/${id}`);
  revalidatePath("/admin");
}

export async function deleteContactMessageAction(
  formData: FormData,
): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") || "");
  await prisma.contactMessage.delete({ where: { id } });
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
  redirect("/admin/messages");
}
