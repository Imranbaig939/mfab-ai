"use server";

import { prisma } from "@/lib/db";
import type { ActionResult } from "@/lib/admin-actions";

function clean(value: FormDataEntryValue | null, max = 500): string {
  return String(value || "")
    .trim()
    .slice(0, max);
}

export async function submitContactMessageAction(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  try {
    const firstName = clean(formData.get("firstName"), 80);
    const lastName = clean(formData.get("lastName"), 80);
    const email = clean(formData.get("email"), 160).toLowerCase();
    const phone = clean(formData.get("phone"), 40);
    const subject = clean(formData.get("subject"), 200);
    const message = clean(formData.get("message"), 4000);

    if (!firstName) {
      return {
        success: false,
        errorCode: "FIRST_NAME_REQUIRED",
        technicalDetails: "firstName empty",
        userMessage: "Please enter your first name.",
      };
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return {
        success: false,
        errorCode: "EMAIL_INVALID",
        technicalDetails: `email=${email}`,
        userMessage: "Please enter a valid email address.",
      };
    }

    if (!subject) {
      return {
        success: false,
        errorCode: "SUBJECT_REQUIRED",
        technicalDetails: "subject empty",
        userMessage: "Please enter a subject.",
      };
    }

    if (!message || message.length < 10) {
      return {
        success: false,
        errorCode: "MESSAGE_TOO_SHORT",
        technicalDetails: `len=${message.length}`,
        userMessage: "Please tell us a bit more about your project (at least 10 characters).",
      };
    }

    await prisma.contactMessage.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        subject,
        message,
      },
    });

    return {
      success: true,
      userMessage: "Thanks — your message was sent. We’ll get back to you soon.",
    };
  } catch (error) {
    const technicalDetails =
      error instanceof Error ? error.message : String(error);
    console.error("[submitContactMessageAction]", technicalDetails);
    return {
      success: false,
      errorCode: "CONTACT_SAVE_FAILED",
      technicalDetails,
      userMessage: "Something went wrong saving your message. Please try again.",
    };
  }
}
