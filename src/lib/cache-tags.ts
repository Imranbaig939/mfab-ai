import { revalidatePath, revalidateTag } from "next/cache";

export const PRODUCT_CACHE_TAG = "products";

/** Invalidate cached product HTML after admin edits. Look and layout stay the same. */
export function revalidatePublicContent(slug?: string) {
  revalidateTag(PRODUCT_CACHE_TAG);
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath("/home-2");
  revalidatePath("/home-3");
  if (slug) {
    revalidatePath(`/work/${slug}`);
  }
}
