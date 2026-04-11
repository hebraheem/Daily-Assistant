"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Clock,
  FileText,
  Award,
  Share2,
  Settings,
  LogOut,
} from "lucide-react";
import { useAuthActions } from "@convex-dev/auth/react";

interface SidebarContentProps {
  onNavigate?: () => void;
}

export default function SidebarContent({ onNavigate }: SidebarContentProps) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const { signOut } = useAuthActions();

  const navigation = [
    { name: t("dashboard"), href: "/dashboard", icon: LayoutDashboard },
    { name: t("timeLog"), href: "/time-log", icon: Clock },
    { name: t("summary"), href: "/summary", icon: FileText },
    { name: t("artifacts"), href: "/artifacts", icon: Award },
    { name: t("socialMedia"), href: "/social-media", icon: Share2 },
  ];

  const isActive = (href: string) => {
    const path = pathname || "";
    return path === href || path.startsWith(`${href}/`);
  };

  return (
    <div className="h-full flex pt-(--header-h) flex-col p-6 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800">
      <nav className="space-y-2 flex-1 pt-6">
        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
              isActive(item.href)
                ? "bg-indigo-600 text-white"
                : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="space-y-2 pt-4 border-t border-zinc-200 dark:border-zinc-800">
        <Link
          href="/settings"
          onClick={onNavigate}
          className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
            isActive("/settings")
              ? "bg-indigo-600 text-white"
              : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">{t("settings")}</span>
        </Link>
        <button
          onClick={() => signOut()}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-all w-full text-left text-red-600 dark:text-red-400"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">{t("logout")}</span>
        </button>
      </div>
    </div>
  );
}
