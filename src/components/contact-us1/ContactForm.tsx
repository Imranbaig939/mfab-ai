"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  submitContactMessageAction,
} from "@/lib/contact-actions";
import type { ActionResult } from "@/lib/admin-actions";

const initialState: ActionResult | null = null;

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContactMessageAction,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={formAction} noValidate>
      <div className="row">
        <div className="col-lg-6">
          <div className="wionmain-field">
            <h6>Name</h6>
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              required
              autoComplete="given-name"
              disabled={pending}
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="wionmain-field">
            <div className="mt-34">
              <input
                type="text"
                name="lastName"
                placeholder="Last name"
                autoComplete="family-name"
                disabled={pending}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-6">
          <div className="wionmain-field">
            <h6>Email</h6>
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              autoComplete="email"
              disabled={pending}
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="wionmain-field">
            <h6>Phone</h6>
            <input
              type="text"
              name="phone"
              placeholder="Phone number"
              autoComplete="tel"
              disabled={pending}
            />
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-lg-12">
          <div className="wionmain-field">
            <h6>Subject</h6>
            <input
              type="text"
              name="subject"
              placeholder="Subject description"
              required
              disabled={pending}
            />
          </div>
        </div>
      </div>
      <div className="wionmain-field-textarea">
        <h6>Message</h6>
        <textarea
          className="button-text"
          name="message"
          placeholder="Let us know about your project"
          required
          disabled={pending}
        />
      </div>

      {state?.userMessage ? (
        <p
          className="mt-30"
          role="status"
          style={{
            color: state.success ? "#1a7f37" : "#b42318",
            fontWeight: 500,
          }}
        >
          {state.userMessage}
        </p>
      ) : null}

      <button
        className="wiondefault-btn submit-btn mt-50"
        type="submit"
        disabled={pending}
      >
        {pending ? "Sending…" : "Submit message"}
        <span className="wionbutton-icon">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="arry1"
            src="/assets/images/svg/arrow-right.png"
            alt=""
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="arry2"
            src="/assets/images/svg/arrow-right.png"
            alt=""
          />
        </span>
      </button>
    </form>
  );
}
