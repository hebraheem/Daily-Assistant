import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,
  profile: defineTable({
    jobTitle: v.string(),
    user: v.id("users"),
    artifacts: v.optional(
      v.object({
        cvs: v.array(v.string()),
        workReference: v.array(v.string()),
        workReports: v.array(v.string()),
        portfolio: v.array(v.string()),
      }),
    ),
    projects: v.optional(v.array(v.id("projects"))),
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
  }).index("by_user", ["user"]),

  projects: defineTable({
    profile: v.id("profile"),
    name: v.string(),
    company: v.string(),
    workLogs: v.array(v.id("worklogs")),
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
  })
    .index("by_name", ["name"])
    .index("by_profile", ["profile"])
    .searchIndex("search_name", {
      searchField: "name",
      filterFields: ["profile"],
    }),

  worklogs: defineTable({
    project: v.id("projects"),
    startDate: v.number(),
    endDate: v.optional(v.number()),
    description: v.string(),
    durationInMinutes: v.number(),
    startTime: v.number(),
    endTime: v.number(),
    status: v.union(v.literal("inProgress"), v.literal("completed")),
    createdAt: v.number(),
    updatedAt: v.optional(v.number()),
    searchField: v.optional(v.string()),
  })
    .index("by_project", ["project"])
    .index("by_status", ["status"])
    .searchIndex("search_name", {
      searchField: "searchField",
    }),

  socialAccounts: defineTable({
    user: v.id("users"),
    provider: v.union(
      v.literal("linkedIn"),
      v.literal("twitter"),
      v.literal("facebook"),
      v.literal("instagram"),
    ),
    isAllowed: v.boolean(),
    providerId: v.string(),
    accessToken: v.string(),
    refreshToken: v.optional(v.string()),
    expiresAt: v.number(),
  }),
});

export default schema;
