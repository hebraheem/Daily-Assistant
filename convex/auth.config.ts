if (!process.env.NEXT_PUBLIC_CONVEX_SITE_URL) {
  throw new Error(
    "Missing NEXT_PUBLIC_CONVEX_SITE_URL environment variable. " +
      "Please add it to your Convex dashboard settings: https://dashboard.convex.dev",
  );
}

export default {
  providers: [
    {
      domain: process.env.NEXT_PUBLIC_CONVEX_SITE_URL,
      applicationID: "convex",
    },
  ],
};
