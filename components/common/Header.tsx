"use client";

import React from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import MobileSidebar from "@/components/layout/MobileSidebar";
import { Link } from "@/i18n/navigation";
import { Clock } from "lucide-react";

const Header = () => {
  const t = useTranslations("navbar");
  const pathname = usePathname();

  // Check if we're on an app page (dashboard, time-log, etc.)
  const isAppPage =
    pathname &&
    (pathname.includes("/dashboard") ||
      pathname.includes("/time-log") ||
      pathname.includes("/summary") ||
      pathname.includes("/artifacts") ||
      pathname.includes("/social-media") ||
      pathname.includes("/settings"));

  return (
    <nav
      className="w-full flex items-center justify-between h-(--header-h) b-[var(--header-h)] px-(--page-px) border-b fixed top-0 inset-x-0 z-50 backdrop-blur-md
        bg-white/60 dark:bg-black/40 border-white/30 dark:border-white/10 shadow-lg"
    >
      <div className="flex items-center gap-4">
        {isAppPage && <MobileSidebar />}
        <div className="w-10 h-10 bg-linear-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
          <Clock className="w-6 h-6 text-white" />
        </div>
        <Link href="/" className="text-2xl md:text-3xl font-bold">
          Clock
          <span className="text-indigo-600 dark:text-indigo-500">folio</span>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        {!isAppPage && (
          <>
            <Button variant="link" className="hidden sm:flex">
              {t("login")}
            </Button>
            <Button variant="link" className="hidden sm:flex">
              {t("signup")}
            </Button>
          </>
        )}
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </nav>
  );
};
export default Header;
