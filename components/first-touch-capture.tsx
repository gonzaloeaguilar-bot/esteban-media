"use client";

import { useEffect } from "react";

import { captureFirstTouch, installLeadFirstTouch } from "@/lib/first-touch";

/** Mount once. Records the session's first touch and attaches it to every lead POST. */
export function FirstTouchCapture() {
  useEffect(() => {
    captureFirstTouch(window);
    installLeadFirstTouch(window);
  }, []);
  return null;
}
