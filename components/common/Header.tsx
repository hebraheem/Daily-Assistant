import React from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Button } from "@/components/ui/button";
import { getTranslations } from "next-intl/server";

const Header = async () => {
  const t = await getTranslations("navbar");
  return (
    <nav
      className="w-full flex items-center justify-between h-(--header-h) b-[var(--header-h)] px-(--page-px) border-b fixed top-0 inset-x-0 z-50 backdrop-blur-md
        bg-white/60 dark:bg-black/40 border-white/30 dark:border-white/10 shadow-lg"
    >
      <div className="text-3xl font-bold">
        Clock<span className="text-blue-500">Folio</span>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="link">{t("login")}</Button>
        <Button variant="link">{t("signup")}</Button>
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </nav>
  );
};
export default Header;
