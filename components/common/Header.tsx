"use client";

import React from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import MobileSidebar from "@/components/layout/MobileSidebar";
import { Link } from "@/i18n/navigation";
import { Menu } from "lucide-react";
import ClockFolio from "@/components/ClockFolio";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

const Header = () => {
  const t = useTranslations("navbar");

  const authUser = useQuery(api.user.authUser);
  const isAuthenticated = !!authUser;

  return (
    <nav
      className="w-full flex items-center justify-between h-(--header-h) b-[var(--header-h)] px-(--page-px) border-b fixed top-0 inset-x-0 z-50 backdrop-blur-md
        bg-white/60 dark:bg-black/40 border-white/30 dark:border-white/10 shadow-lg"
    >
      <div className="flex items-center gap-4">
        <MobileSidebar />
        <ClockFolio />
        <Link href="/" className="text-2xl md:text-3xl font-bold">
          Clock
          <span className="text-indigo-600 dark:text-indigo-500">folio</span>
        </Link>
      </div>
      <div className="flex items-center gap-2">
        <div
          className={`${!isAuthenticated ? "flex" : "hidden"} items-center gap-2`}
        >
          <Button variant="link" className="hidden sm:flex" asChild>
            <Link href="/auth/login">{t("login")}</Link>
          </Button>
          <Button variant="link" className="hidden sm:flex" asChild>
            <Link href="/auth/signup">{t("signup")}</Link>
          </Button>
          <div className="sm:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="top" className="flex flex-col gap-4 pt-12">
                <Link
                  href="/auth/login"
                  className="text-lg font-medium px-4 py-2 hover:bg-accent rounded-md"
                >
                  {t("login")}
                </Link>
                <Link
                  href="/auth/signup"
                  className="text-lg font-medium px-4 py-2 hover:bg-accent rounded-md"
                >
                  {t("signup")}
                </Link>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </nav>
  );
};
export default Header;
