import { getTranslations } from "next-intl/server";
import Sidebar from "@/components/layout/Sidebar";
import SettingsTabs from "@/components/settings/SettingsTabs";

export default async function SettingsPage() {
  const t = await getTranslations("settings");

  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black pt-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-8">{t("title")}</h1>
          <SettingsTabs />
        </div>
      </div>
    </>
  );
}
