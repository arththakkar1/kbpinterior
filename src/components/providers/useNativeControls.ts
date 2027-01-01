"use client";

import { usePathname } from "next/navigation";

// Pointer events stop at iframe boundaries. Keep the OS pointer and native
// wheel handling on both sides so neither document has to track the other.
export function useNativeControls() {
  const path = usePathname();
  return path === "/admin" || path.startsWith("/admin/") ||
    path.startsWith("/preview/") ||
    (typeof window !== "undefined" && window.parent !== window);
}
