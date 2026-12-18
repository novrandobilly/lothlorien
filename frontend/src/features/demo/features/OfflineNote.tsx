"use client";

import { useEffect, useState } from "react";

interface OfflineNoteProps {
  label: string;
}

// The same worker covers the demo in both languages. The rest of the site stays outside its scope.
const SCOPES = ["/demo", "/id/demo"];

/** Saves the demo on the device and says so once it can be opened without internet. */
export function OfflineNote({ label }: OfflineNoteProps) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const onMessage = (event: MessageEvent) => {
      if (event.data === "demo-saved") setIsReady(true);
    };
    navigator.serviceWorker.addEventListener("message", onMessage);

    const save = async () => {
      const [registration] = await Promise.all(
        SCOPES.map((scope) => navigator.serviceWorker.register("/demo-sw.js", { scope, updateViaCache: "none" })),
      );
      const worker = registration.active ?? registration.waiting ?? registration.installing;
      worker?.postMessage("save-demo");
    };
    // Offline support is a bonus: a browser that refuses it still runs the demo.
    save().catch(() => undefined);

    return () => navigator.serviceWorker.removeEventListener("message", onMessage);
  }, []);

  return (
    <p role="status" className="min-h-6 text-(--soft)">
      {isReady ? label : null}
    </p>
  );
}
