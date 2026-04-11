"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github } from "lucide-react";
import { useAuthActions } from "@convex-dev/auth/react";
import { redirect } from "next/navigation";
import { convexServer } from "@/lib/convexServer";
import { api } from "@/convex/_generated/api";
import { router } from "next/client";

export function LoginForm() {
  const { signIn } = useAuthActions();
  const t = useTranslations("auth.login");

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">{t("title")}</CardTitle>
        <CardDescription>{t("subtitle")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-4"
          onSubmit={async (e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const email = formData.get("email") as string;
            const password = formData.get("password") as string;
            await signIn("password", {
              email,
              password,
              flow: "signIn",
              redirectTo: "/dashboard",
            });
            redirect("/dashboard");
          }}
        >
          <div className="space-y-2">
            <Label htmlFor="email">{t("email")}</Label>
            <Input
              id="email"
              type="email"
              name="email"
              placeholder="m@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">{t("password")}</Label>
              <Link
                href="/auth/forgot-password"
                className="text-sm text-primary hover:underline"
              >
                {t("forgotPassword")}
              </Link>
            </div>
            <Input id="password" type="password" name="password" required />
          </div>
          <Button className="w-full" type="submit">
            {t("submit")}
          </Button>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full"
            type="button"
            onClick={async () => {
              await signIn("github", {
                redirectTo: "/create-user",
              });
            }}
          >
            <Github className="mr-2 h-4 w-4" />
            GitHub
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-wrap items-center justify-center gap-2">
        <div className="text-sm text-muted-foreground">
          {t("noAccount")}{" "}
          <Link
            href="/auth/signup"
            className="text-primary hover:underline font-medium"
          >
            {t("signup")}
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
