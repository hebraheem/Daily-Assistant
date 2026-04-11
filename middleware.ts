import { convexAuthNextjsMiddleware } from "@convex-dev/auth/nextjs/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleIntl = createMiddleware(routing);

export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/auth")) {
    return;
  }

  // Skip next-intl for API routes that aren't /api/auth (if any)
  if (pathname.startsWith("/api")) {
    return;
  }

  const isAuthenticated = await convexAuth.isAuthenticated();
  console.log("isAuthenticated", isAuthenticated);

  // If authenticated and on auth pages, redirect to the dashboard
  if (
    isAuthenticated &&
    (pathname.includes("/auth/login") || pathname.includes("/auth/signup"))
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return Response.redirect(url);
  }

  return handleIntl(request);
});

export const config = {
  // The matcher should include /api/auth as well
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
