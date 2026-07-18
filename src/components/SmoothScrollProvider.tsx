"use client";

import { ReactNode } from "react";
import { useLenis } from "@/hooks/useLenis";

export function SmoothScrollProvider({
  children,
  enabled = true,
}: {
  children: ReactNode;
  enabled?: boolean;
}) {
  useLenis(enabled);
  return <>{children}</>;
}
