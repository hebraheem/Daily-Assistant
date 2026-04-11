import { mutation, query } from "@/convex/_generated/server";
import { Id } from "@/convex/_generated/dataModel";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export type Profile = {
  jobTitle: string;
  user: Id<"users">;
  artifacts?: {
    cvs: string[];
    workReference: string[];
    workReports: string[];
    portfolio: string[];
  }[];
  projects?: Id<"projects">[];
  createdAt: number;
  updatedAt?: number;
};

export const createProfile = mutation({
  args: {
    jobTitle: v.string(),
    profile: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    if (args.profile) {
      return;
    }
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }
    return ctx.db.insert("profile", {
      jobTitle: args.jobTitle,
      projects: [],
      user: userId,
      createdAt: Date.now(),
      artifacts: {
        cvs: [],
        workReference: [],
        workReports: [],
        portfolio: [],
      },
      updatedAt: Date.now(),
    });
  },
});

export const updateProfile = mutation({
  args: {
    jobTitle: v.string(),
    id: v.id("profile"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }
    const profile = ctx.db.get(args.id);
    if (!profile) {
      throw new Error("Profile not found for the user");
    }
    return ctx.db.patch(args.id, {
      ...profile,
      jobTitle: args.jobTitle,
      updatedAt: Date.now(),
    });
  },
});

export const getProfile = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }
    return await ctx.db
      .query("profile")
      .withIndex("by_user", (q) => q.eq("user", userId))
      .unique();
  },
});
