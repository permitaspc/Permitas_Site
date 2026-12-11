"use client";

export default function LoadingScreen({ logo: _logo }: { logo?: string | null }) {
  // Disabled blocking 2.8s curtain overlay to preserve instant LCP/FCP for users and search crawlers.
  return null;
}
