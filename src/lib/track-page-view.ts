"use server";

import { recordPageView } from "@/lib/analytics";

export async function trackPageViewAction(input: {
  path: string;
  productSlug?: string | null;
  referrer?: string | null;
}) {
  await recordPageView(input);
}
