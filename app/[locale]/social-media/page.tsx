import { getTranslations } from "next-intl/server";
import Sidebar from "@/components/layout/Sidebar";
import SocialMediaGenerator from "@/components/social-media/SocialMediaGenerator";

export default async function SocialMediaPage() {
  const t = await getTranslations("socialMedia");

  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">{t("title")}</h1>
            <p className="text-zinc-600 dark:text-zinc-400">{t("subtitle")}</p>
          </div>

          <SocialMediaGenerator />
        </div>
      </div>
    </>
  );
}
