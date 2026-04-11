"use client";

import React, { useEffect } from "react";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { redirect } from "next/navigation";

const CreateUser = () => {
  const profile = useQuery(api.profile.getProfile);
  const createProfile = useMutation(api.profile.createProfile);

  useEffect(() => {
    if (profile) {
      redirect("/dashboard");
    }
    if (profile === undefined) return;

    // If no profile exists, create one
    if (profile === null) {
      createProfile({
        jobTitle: "",
      });
    }
  }, [profile, createProfile]);

  return (
    <div
      className="flex justify-center items-center h-[calc(100vh-var(--header-h))]
      text-2xl font-semibold"
    >
      <span className="animate-bounce" style={{ animationDelay: "0ms" }}>
        Clo
      </span>
      <span className="animate-bounce" style={{ animationDelay: "150ms" }}>
        ck
      </span>
      <span className="animate-bounce" style={{ animationDelay: "300ms" }}>
        fo
      </span>
      <span className="animate-bounce" style={{ animationDelay: "400ms" }}>
        lio
      </span>
      <span className="animate-bounce" style={{ animationDelay: "500ms" }}>
        ...
      </span>
    </div>
  );
};

export default CreateUser;
