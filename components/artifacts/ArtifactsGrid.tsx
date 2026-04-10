import { useTranslations } from "next-intl";
import {
  FileText,
  Award,
  Briefcase,
  FileBarChart,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { StaggerContainer, StaggerItem } from "@/components/animations";

const artifacts = [
  {
    icon: FileText,
    key: "cvGenerator",
    gradient: "from-blue-500 to-cyan-500",
    link: "/artifacts/cv-generator",
  },
  {
    icon: Award,
    key: "certificates",
    gradient: "from-purple-500 to-pink-500",
    link: "/artifacts/certificates",
  },
  {
    icon: Briefcase,
    key: "portfolio",
    gradient: "from-orange-500 to-red-500",
    link: "/artifacts/portfolio",
  },
  {
    icon: FileBarChart,
    key: "reports",
    gradient: "from-green-500 to-emerald-500",
    link: "/artifacts/reports",
  },
];

export function ArtifactsGrid() {
  const t = useTranslations("artifacts");

  return (
    <>
      <div className="mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
          {t("title")}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          {t("subtitle")}
        </p>
      </div>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {artifacts.map((artifact) => {
          const Icon = artifact.icon;
          return (
            <StaggerItem key={artifact.key}>
              <Link href={artifact.link}>
                <div className="group relative bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden">
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${artifact.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  />

                  <div
                    className={`inline-flex p-4 rounded-xl bg-linear-to-br ${artifact.gradient} mb-6`}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h2 className="text-2xl font-bold text-black dark:text-white mb-3">
                    {t(`${artifact.key}.title`)}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                    {t(`${artifact.key}.description`)}
                  </p>

                  <div className="flex items-center gap-2 text-black dark:text-white font-medium group-hover:gap-4 transition-all">
                    {t(`${artifact.key}.cta`)}
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <div className="mt-12 bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-black dark:text-white mb-4">
          How It Works
        </h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="shrink-0 w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-1">
                Select Your Work Period
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Choose the timeframe you want to generate an artifact for
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="shrink-0 w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-1">
                AI Analyzes Your Work
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Our AI processes your tracked sessions, projects, and
                achievements
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="shrink-0 w-8 h-8 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-semibold text-black dark:text-white mb-1">
                Get Professional Output
              </h4>
              <p className="text-gray-600 dark:text-gray-400">
                Download or copy your generated CV, certificate, or report
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
