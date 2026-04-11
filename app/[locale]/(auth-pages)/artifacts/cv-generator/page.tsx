"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Download, Sparkles, Copy, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { MotionDiv } from "@/components/animations";

interface CVData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    location: string;
  };
  summary: string;
  experience: Array<{
    title: string;
    bullets: string[];
    period: string;
  }>;
  skills: string[];
  totalHours: number;
}

export default function CVGeneratorPage() {
  const t = useTranslations("artifacts");
  const [dateFrom, setDateFrom] = useState<string>("2025-01-01");
  const [dateTo, setDateTo] = useState<string>("2026-02-01");
  const [isGenerating, setIsGenerating] = useState(false);
  const [cvData, setCvData] = useState<CVData | null>({
    personalInfo: {
      name: "John Developer",
      title: "Senior Software Engineer",
      email: "john@example.com",
      location: "Berlin, Germany",
    },
    summary:
      "Results-driven software engineer with over 620 hours of documented experience in backend and frontend development. Specialized in building scalable APIs, optimizing system performance, and delivering high-quality code across multiple projects.",
    experience: [
      {
        title: "Backend Software Engineer",
        period: "2025 - 2026",
        bullets: [
          "Designed and implemented scalable REST APIs using Java and Spring Boot",
          "Developed database schemas and optimized queries in PostgreSQL, improving performance by 40%",
          "Built comprehensive test suites achieving 85% code coverage",
          "Delivered features across 620+ tracked development hours",
        ],
      },
      {
        title: "Frontend Developer",
        period: "2025 - 2026",
        bullets: [
          "Created responsive dashboards using React and TypeScript",
          "Implemented real-time data visualization components",
          "Collaborated with UX team to improve user experience",
          "Maintained consistent design system across applications",
        ],
      },
    ],
    skills: [
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
      "React",
      "TypeScript",
      "Git",
      "REST APIs",
      "Microservices",
      "CI/CD",
    ],
    totalHours: 620,
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <MotionDiv
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/artifacts"
            className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Artifacts
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
            {t("cvGenerator.title")}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t("cvGenerator.description")}
          </p>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 mb-6"
        >
          <h2 className="text-lg font-semibold text-black dark:text-white mb-4">
            Select Time Period
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                From
              </label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                To
              </label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 animate-pulse" />
                Generating CV...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                {t("cvGenerator.cta")}
              </>
            )}
          </button>
        </MotionDiv>

        {cvData && (
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:scale-105 transition-transform">
                <Download className="w-5 h-5" />
                Download PDF
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded-xl font-medium hover:scale-105 transition-transform">
                <Copy className="w-5 h-5" />
                Copy Text
              </button>
            </div>

            {/* CV Preview */}
            <div className="bg-white dark:bg-gray-900 p-8 md:p-12 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-xl">
              {/* Header */}
              <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
                <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
                  {cvData.personalInfo.name}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-3">
                  {cvData.personalInfo.title}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span>{cvData.personalInfo.email}</span>
                  <span>•</span>
                  <span>{cvData.personalInfo.location}</span>
                  <span>•</span>
                  <span>{cvData.totalHours}+ hours tracked</span>
                </div>
              </div>

              {/* Professional Summary */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                  Professional Summary
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {cvData.summary}
                </p>
              </div>

              {/* Experience */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                  Professional Experience
                </h2>
                <div className="space-y-6">
                  {cvData.experience.map((exp, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold text-black dark:text-white">
                          {exp.title}
                        </h3>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {exp.bullets.map((bullet, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-gray-700 dark:text-gray-300"
                          >
                            <span className="text-indigo-600 dark:text-indigo-400 mt-1">
                              •
                            </span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
                  Technical Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {cvData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-black dark:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </MotionDiv>
        )}
      </div>
    </div>
  );
}
