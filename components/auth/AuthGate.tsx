"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { redirect } from "next/navigation";
import React from "react";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const user = useQuery(api.user.authUser);

  if (user === undefined) return null;

  if (!user) {
    redirect("/auth/login");
  }

  return <>{children}</>;
}
