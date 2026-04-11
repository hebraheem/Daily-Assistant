import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

export const authUser = query({
  args: {},
  handler: async (ctx) => {
    // const userId = await getAuthUserId(ctx);
    // const t = await ctx.auth.getUserIdentity();
    //
    // console.log("userId", t);
    //
    // if (userId === null) {
    //   const identity = await ctx.auth.getUserIdentity();
    //   console.log(
    //     "userId is null, identity from ctx.auth.getUserIdentity():",
    //     identity,
    //   );
    //   return null;
    // }
    // return await ctx.db.get(userId);
    return await ctx.auth.getUserIdentity();
  },
});
