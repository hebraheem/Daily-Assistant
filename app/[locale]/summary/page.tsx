"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Calendar, Sparkles, Download, Copy, RefreshCw } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import { MotionDiv } from "@/components/animations";

interface Summary {
  headline: string;
  overview: string;
  activities: string[];
  techStack: string[];
  timeAllocation: {
    featureDevelopment: number;
    bugFixing: number;
    meetings: number;
    codeReview: number;
  };
  totalHours: number;
  period: {
    from: string;
    to: string;
  };
}

export default function SummaryPage() {
  const t = useTranslations("summary");
  const [dateFrom, setDateFrom] = useState<string>("2026-01-25");
  const [dateTo, setDateTo] = useState<string>("2026-02-01");
  const [isGenerating, setIsGenerating] = useState(false);
  const [summary, setSummary] = useState<Summary | null>({
    headline: "Weekly Development Summary",
    overview:
      "Focused on backend API development and system stability. Implemented critical payment features and resolved authentication issues.",
    activities: [
      "Implemented and tested refund API endpoints with comprehensive validation",
      "Refactored authentication middleware for improved security",
      "Built responsive dashboard charts component with real-time data",
      "Conducted thorough code reviews and mentored junior developers",
      "Optimized database queries reducing response time by 40%",
    ],
    techStack: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
    ],
    timeAllocation: {
      featureDevelopment: 62,
      bugFixing: 21,
      meetings: 10,
      codeReview: 7,
    },
    totalHours: 38,
    period: {
      from: "2026-01-25",
      to: "2026-02-01",
    },
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  const copyToClipboard = () => {
    if (!summary) return;
    const text = `${summary.headline}\n\n${summary.overview}\n\nKey Activities:\n${summary.activities.map((a) => `• ${a}`).join("\n")}`;
    navigator.clipboard.writeText(text);
  };

  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MotionDiv>
            <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
              {t("title")}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{t("subtitle")}</p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 mb-6"
          >
            <h2 className="text-lg font-semibold text-black dark:text-white mb-4">
              {t("selectRange")}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("from")}
                </label>
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("to")}
                </label>
                <input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
                />
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl font-medium hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  {t("loading")}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {t("generate")}
                </>
              )}
            </button>
          </MotionDiv>

          {summary && (
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <div className="flex gap-4 mb-6">
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded-xl font-medium hover:scale-105 transition-transform"
                >
                  <Copy className="w-5 h-5" />
                  Copy
                </button>
                <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded-xl font-medium hover:scale-105 transition-transform">
                  <Download className="w-5 h-5" />
                  {t("export")}
                </button>
              </div>

              <div className="bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-8 rounded-2xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <Calendar className="w-4 h-4" />
                  {summary.period.from} - {summary.period.to} •{" "}
                  {summary.totalHours}h total
                </div>

                <h2 className="text-2xl md:text-3xl font-bold text-black dark:text-white mb-4">
                  {summary.headline}
                </h2>

                <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
                  {summary.overview}
                </p>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                    {t("activities")}
                  </h3>
                  <ul className="space-y-3">
                    {summary.activities.map((activity, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-gray-700 dark:text-gray-300"
                      >
                        <span className="text-black dark:text-white mt-1">
                          •
                        </span>
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                    {t("techStack")}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {summary.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-black dark:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-black dark:text-white mb-4">
                    {t("timeAllocation")}
                  </h3>
                  <div className="space-y-3">
                    {Object.entries(summary.timeAllocation).map(
                      ([key, value]) => (
                        <div key={key}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-700 dark:text-gray-300 capitalize">
                              {key.replace(/([A-Z])/g, " $1").trim()}
                            </span>
                            <span className="font-medium text-black dark:text-white">
                              {value}%
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div
                              className="bg-black dark:bg-white h-2 rounded-full transition-all duration-500"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </MotionDiv>
          )}

          {!summary && !isGenerating && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              {t("noSummary")}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
