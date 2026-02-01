import React from "react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const Header = () => {
  return (
    <nav
      className="w-full flex items-center justify-between h-[var(--header-h)] b-[var(--header-h)] px-4 border-b fixed top-0 inset-x-0 z-50 backdrop-blur-md
        bg-white/60 dark:bg-black/40 border-white/30 dark:border-white/10 shadow-lg"
    >
      <div className="text-3xl font-bold">Co-Worker</div>
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </nav>
  );
};
export default Header;
