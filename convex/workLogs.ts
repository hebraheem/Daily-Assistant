import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const createWorkLog = mutation({
  args: {
    projectId: v.id("projects"),
    description: v.string(),
    durationInMinutes: v.number(),
    startTime: v.number(),
    endTime: v.number(),
    status: v.union(v.literal("inProgress"), v.literal("completed")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const project = await ctx.db.get(args.projectId);
    if (!project) {
      throw new Error("Project not found");
    }

    const workLogId = await ctx.db.insert("worklogs", {
      project: args.projectId,
      description: args.description,
      durationInMinutes: args.durationInMinutes,
      startTime: args.startTime,
      endTime: args.endTime,
      startDate: args.startTime,
      endDate: args.endTime,
      status: args.status,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      searchField: args.description,
    });

    const workLogs = project.workLogs || [];
    await ctx.db.patch(args.projectId, {
      workLogs: [...workLogs, workLogId],
      updatedAt: Date.now(),
    });

    return workLogId;
  },
});

export const getActiveWorkLog = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      return null;
    }

    // Find any in-progress worklog for any of the user's projects
    const profile = await ctx.db
      .query("profile")
      .withIndex("by_user", (q) => q.eq("user", userId))
      .unique();

    if (!profile) {
      return null;
    }

    const projects = await ctx.db
      .query("projects")
      .withIndex("by_profile", (q) => q.eq("profile", profile._id))
      .collect();

    if (projects.length === 0) {
      return null;
    }

    const projectIds = projects.map((p) => p._id);

    // Convex doesn't support "in" queries easily without custom indexes,
    // so let's find the active worklog from the projects' worklogs.
    for (const project of projects) {
      const activeLog = await ctx.db
        .query("worklogs")
        .withIndex("by_project", (q) => q.eq("project", project._id))
        .filter((q) => q.eq(q.field("status"), "inProgress"))
        .order("desc")
        .first();

      if (activeLog) {
        return { ...activeLog, projectName: project.name };
      }
    }

    return null;
  },
});

export const updateWorkLog = mutation({
  args: {
    workLogId: v.id("worklogs"),
    endTime: v.number(),
    status: v.literal("completed"),
    durationInMinutes: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const workLog = await ctx.db.get(args.workLogId);
    if (!workLog) {
      throw new Error("Worklog not found");
    }

    await ctx.db.patch(args.workLogId, {
      endTime: args.endTime,
      endDate: args.endTime,
      status: args.status,
      durationInMinutes: args.durationInMinutes,
      updatedAt: Date.now(),
    });

    return args.workLogId;
  },
});
