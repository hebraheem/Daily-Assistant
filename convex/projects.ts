import { mutation, query } from "@/convex/_generated/server";
import { Id } from "@/convex/_generated/dataModel";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";
import { GenericMutationCtx, paginationOptsValidator } from "convex/server";

export type Project = {
  profile: Id<"projects">;
  name: string;
  company: string;
  workLogs: Id<"worklogs">[];
  createdAt: number;
  updatedAt?: number;
};

const validateData = async (ctx: GenericMutationCtx<any>) => {
  const userId = await getAuthUserId(ctx);
  if (!userId) {
    throw new Error("Unauthorized");
  }
  const profile = await ctx.db
    .query("profile")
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
    name: v.string(),
    company: v.string(),
    id: v.id("projects"),
  },
  handler: async (ctx, args) => {
    const { profile } = await validateData(ctx);
    return await ctx.db.patch(args.id, {
      ...profile,
      updatedAt: Date.now(),
      name: args.name ?? profile.name,
      company: args.company ?? profile.company,
    });
  },
});

export const getProject = query({
  args: { id: v.id("projects") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }
    return await ctx.db.get(args.id);
  },
});

export const getProjects = query({
  args: {
    search: v.optional(v.string()),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    let q;

    if (args.search) {
      q = ctx.db
        .query("projects")
        .withSearchIndex("search_name", (q) => q.search("name", args.search!));
    } else {
      q = ctx.db.query("projects").order("desc");
    }

    return await q.paginate(args.paginationOpts);
  },
});
