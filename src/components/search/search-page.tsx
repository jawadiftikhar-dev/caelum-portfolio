"use client";

import { useRouter } from "next/navigation";
import { SearchOverlay } from "@/components/layout/search-overlay";

export function SearchPageClient() {
  const router = useRouter();

  return <SearchOverlay onClose={() => router.push("/")} />;
}
