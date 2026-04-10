import { getTranslations } from "next-intl/server";
import Sidebar from "@/components/layout/Sidebar";
import ActiveTimer from "@/components/dashboard/ActiveTimer";
import TodayStats from "@/components/dashboard/TodayStats";
import WeeklyChart from "@/components/dashboard/WeeklyChart";
import QuickActions from "@/components/dashboard/QuickActions";
import RecentActivity from "@/components/dashboard/RecentActivity";

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");

  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold mb-8">{t("title")}</h1>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Timer & Stats */}
            <div className="lg:col-span-2 space-y-6">
              <ActiveTimer />
              <TodayStats />
              <WeeklyChart />
            </div>

            {/* Right Column - Quick Actions & Activity */}
            <div className="space-y-6">
              <QuickActions />
              <RecentActivity />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
