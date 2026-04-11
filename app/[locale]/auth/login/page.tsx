import { LoginForm } from "@/components/auth/LoginForm";
import { setRequestLocale } from "next-intl/server";

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="container flex min-h-[calc(100vh-var(--header-h))] w-full flex-col items-center justify-center px-4">
      <LoginForm />
    </div>
  );
}
