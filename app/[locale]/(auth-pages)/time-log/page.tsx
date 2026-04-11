"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Filter, Plus, Download, Edit2, Trash2 } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import { MotionDiv } from "@/components/animations";
import Link from "next/link";

interface WorkSession {
  id: string;
  date: string;
  project: string;
  duration: number;
  description: string;
  tags: string[];
  startTime: string;
  endTime: string;
}

const mockSessions: WorkSession[] = [
  {
    id: "1",
    date: "2026-02-01",
    project: "Payment API",
    duration: 180,
    description: "Implemented refund endpoint with validation",
    tags: ["backend", "api", "java"],
    startTime: "09:00",
    endTime: "12:00",
  },
  {
    id: "2",
    date: "2026-02-01",
    project: "Payment API",
    duration: 120,
    description: "Fixed authentication middleware bug",
    tags: ["backend", "bugfix"],
    startTime: "14:00",
    endTime: "16:00",
  },
  {
    id: "3",
    date: "2026-01-31",
    project: "Dashboard UI",
    duration: 240,
    description: "Built responsive charts component",
    tags: ["frontend", "react", "typescript"],
    startTime: "10:00",
    endTime: "14:00",
  },
  {
    id: "4",
    date: "2026-01-31",
    project: "Code Review",
    duration: 60,
    description: "Reviewed PRs and provided feedback",
    tags: ["review", "collaboration"],
    startTime: "15:00",
    endTime: "16:00",
  },
  {
    id: "5",
    date: "2026-01-30",
    project: "Payment API",
    duration: 300,
    description: "Database schema optimization",
    tags: ["backend", "database", "postgres"],
    startTime: "09:00",
    endTime: "14:00",
  },
];

export default function TimeLogPage() {
  const t = useTranslations("timeLog");
  const [sessions, setSessions] = useState<WorkSession[]>(mockSessions);
  const [selectedProject, setSelectedProject] = useState<string>("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");

  const projects = [
    "all",
    ...Array.from(new Set(sessions.map((s) => s.project))),
  ];
  const allTags = Array.from(new Set(sessions.flatMap((s) => s.tags)));

  const filteredSessions = sessions.filter((session) => {
    const projectMatch =
      selectedProject === "all" || session.project === selectedProject;
    const tagMatch =
      selectedTags.length === 0 ||
      selectedTags.some((tag) => session.tags.includes(tag));
    const dateMatch =
      (!dateFrom || session.date >= dateFrom) &&
      (!dateTo || session.date <= dateTo);
    return projectMatch && tagMatch && dateMatch;
  });

  const totalHours =
    filteredSessions.reduce((acc, s) => acc + s.duration, 0) / 60;
  const totalSessions = filteredSessions.length;

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MotionDiv
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white mb-2">
              {t("title")}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{t("subtitle")}</p>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8"
          >
            <div className="bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {t("totalHours")}
              </div>
              <div className="text-3xl font-bold text-black dark:text-white">
                {totalHours.toFixed(1)}h
              </div>
            </div>
            <div className="bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {t("sessions")}
              </div>
              <div className="text-3xl font-bold text-black dark:text-white">
                {totalSessions}
              </div>
            </div>
            <div className="bg-linear-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {t("avgSession")}
              </div>
              <div className="text-3xl font-bold text-black dark:text-white">
                {totalSessions > 0
                  ? (totalHours / totalSessions).toFixed(1)
                  : "0"}
                h
              </div>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              <h2 className="text-lg font-semibold text-black dark:text-white">
                {t("filters")}
              </h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t("fromDate")}
                  </label>
                  <input
                    type="date"
                    name="fromDate"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t("toDate")}
                  </label>
                  <input
                    type="date"
                    name="toDate"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("project")}
                </label>
                <select
                  value={selectedProject}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-gray-400"
                >
                  {projects.map((project) => (
                    <option key={project} value={project}>
                      {project === "all" ? t("allProjects") : project}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("tags")}
                </label>
                <div className="flex flex-wrap gap-2">
                  {allTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                        selectedTags.includes(tag)
                          ? "bg-black dark:bg-white text-white dark:text-black"
                          : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </MotionDiv>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-6"
          >
            <button className="flex items-center gap-2 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-xl font-medium hover:scale-105 transition-transform">
              <Plus className="w-5 h-5" />
              {t("addSession")}
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded-xl font-medium hover:scale-105 transition-transform">
              <Download className="w-5 h-5" />
              {t("exportCSV")}
            </button>
          </MotionDiv>

          <MotionDiv
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-3"
          >
            {filteredSessions.length === 0 ? (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                {t("noSessions")}
              </div>
            ) : (
              filteredSessions.map((session) => (
                <MotionDiv
                  key={session.id}
                  variants={item}
                  className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all cursor-pointer hover:border-gray-300 dark:hover:border-gray-600"
                >
                  <Link href={`/time-log/${session.id}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {session.date}
                          </div>
                          <div className="text-sm font-medium text-black dark:text-white">
                            {session.startTime} - {session.endTime}
                          </div>
                          <div className="px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium text-black dark:text-white">
                            {formatDuration(session.duration)}
                          </div>
                        </div>
                        <h3 className="text-lg font-semibold text-black dark:text-white mb-2">
                          {session.project}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-3">
                          {session.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {session.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </button>
                        <button
                          type="button"
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-5 h-5 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                  </Link>
                </MotionDiv>
              ))
            )}
          </MotionDiv>
        </div>
      </div>
    </>
  );
}
