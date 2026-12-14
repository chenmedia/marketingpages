"use client";

import { useEffect } from "react";
import SiteStatus from "@/components/SiteStatus";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <SiteStatus kind="error" onRetry={reset} />;
}
