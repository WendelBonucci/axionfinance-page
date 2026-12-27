"use client";

import { useEffect, useState } from "react";

export function PageProgress() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const finish = () => setLoading(false);
    if (document.readyState === "complete") {
      finish();
      return;
    }
    window.addEventListener("load", finish, { once: true });
    return () => window.removeEventListener("load", finish);
  }, []);

  if (!loading) return null;

  return <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden h-1 bg-success motion-safe:animate-pulse [@media(scripting:enabled)]:block" />;
}
