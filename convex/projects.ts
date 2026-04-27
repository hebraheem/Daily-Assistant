import { mutation, query } from "@/convex/_generated/server";
import { Id } from "@/convex/_generated/dataModel";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { paginationOptsValidator } from "convex/server";

export type Project = {
  profile: Id<"projects">;
  name: string;
  company: string;
  workLogs: Id<"worklogs">[];
  createdAt: number;
  updatedAt?: number;
  _id: Id<"projects">;
};

// @ts-expect-error ctx has any property
const validateData = async (ctx) => {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("Unauthorized");
  }
  const profile = await ctx.db
    .query("profile")
    // @ts-expect-error q has any property
    .withIndex("by_user", (q) => q.eq("user", userId))
    .unique();

  if (!profile) {
    throw new Error("Profile not found for loggedIn user");
  }
  return { profile, userId };
};

export const createProject = mutation({
  args: {
    name: v.string(),
    company: v.string(),
  },
  handler: async (ctx, args) => {
    const { profile } = await validateData(ctx);
    return await ctx.db.insert("projects", {
      createdAt: Date.now(),
      updatedAt: Date.now(),
      name: args.name,
      company: args.company,
      profile: profile._id,
      workLogs: [],
    });
  },
});

export const updateProject = mutation({
  args: {
    name: v.optional(v.string()),
    company: v.optional(v.string()),
    id: v.id("projects"),
  },
  handler: async (ctx, args) => {
    const { profile } = await validateData(ctx);

    const project = await ctx.db.get(args.id);

    if (!project) {
      throw new Error("Project not found");
    }

    if (project.profile !== profile._id) {
      throw new Error("Permission denied");
    }

    return await ctx.db.patch(args.id, {
      name: args.name || project.name,
      company: args.company || project.company,
      updatedAt: Date.now(),
    });
  },
});

export const getProject = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const { profile, userId } = await validateData(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }
    const project = await ctx.db.get(args.id);

    if (!project) {
      throw new Error("Project not found");
    }

    if (project.profile !== profile._id) {
      throw new Error("Permission denied");
    }
    return project;
  },
});

export const getProjects = query({
  args: {
    search: v.optional(v.string()),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    const { profile } = await validateData(ctx);

    let q;

    if (args.search) {
      q = ctx.db
        .query("projects")
        .withSearchIndex("search_name", (q) =>
          q.search("name", args.search!).eq("profile", profile._id),
        );
    } else {
      q = ctx.db
        .query("projects")
        .withIndex("by_profile", (q) => q.eq("profile", profile._id))
        .order("desc");
    }

    return await q.paginate(args.paginationOpts);
  },
});

export const deleteProject = mutation({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const { profile, userId } = await validateData(ctx);

    if (!userId) {
      throw new Error("Unauthorized");
    }
    const project = await ctx.db.get(args.id);

    if (!project) {
      throw new Error("Project not found");
    }

    if (project.profile !== profile._id) {
      throw new Error("Permission denied");
    }
    return await ctx.db.delete(args.id);
  },
});
