"use client";

import React, { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTranslations } from "next-intl";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogTimeSheet } from "./LogTimeSheet";
import { CreateProjectSheet } from "./CreateProjectSheet";
import { Id } from "@/convex/_generated/dataModel";
import { Plus, Clock, ChevronLeft, ChevronRight } from "lucide-react";

const ITEMS_PER_PAGE = 5;

export const ProjectList = () => {
  const t = useTranslations("dashboard.projects");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const projectsData = useQuery(api.projects.getProjects, {
    paginationOpts: {
      numItems: ITEMS_PER_PAGE,
      cursor: history[history.length - 1] ?? null,
    },
  });

  const [selectedProject, setSelectedProject] = useState<{
    id: Id<"projects">;
    name: string;
  } | null>(null);

  if (projectsData === undefined) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 bg-zinc-200 dark:bg-zinc-800 rounded" />
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="h-12 bg-zinc-100 dark:bg-zinc-900 rounded-lg w-full"
            />
          ))}
        </div>
      </div>
    );
  }

  const projects = projectsData.page;

  const handleNextPage = () => {
    if (projectsData.continueCursor) {
      setHistory([...history, projectsData.continueCursor]);
    }
  };

  const handlePreviousPage = () => {
    setHistory(history.slice(0, -1));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{t("title")}</h2>
          <p className="text-muted-foreground">{t("subtitle")}</p>
        </div>
        <Button
          size="sm"
          className="gap-2"
          onClick={() => setIsCreateOpen(true)}
        >
          <Plus className="h-4 w-4" />
          {t("createProject")}
        </Button>
      </div>

      <Card className="overflow-hidden border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 dark:bg-zinc-900/50 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100">
                  {t("projectName")}
                </th>
                <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100 hidden md:table-cell">
                  {t("company")}
                </th>
                <th className="px-6 py-4 font-semibold text-zinc-900 dark:text-zinc-100 hidden lg:table-cell">
                  {t("createdAt")}
                </th>
                <th className="px-6 py-4 font-semibold text-right text-zinc-900 dark:text-zinc-100">
                  {t("actions")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {projects.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-12 text-center text-muted-foreground"
                  >
                    {t("noProjects")}
                  </td>
                </tr>
              ) : (
                projects.map((project) => (
                  <tr
                    key={project._id}
                    className="group hover:bg-zinc-50 dark:hover:bg-zinc-900/40 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-medium shrink-0">
                          {project.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium text-zinc-900 dark:text-zinc-100">
                            {project.name}
                          </span>
                          <span className="md:hidden text-xs text-muted-foreground">
                            {project.company}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400 hidden md:table-cell">
                      {project.company}
                    </td>
                    <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400 hidden lg:table-cell">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="gap-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
                        onClick={() =>
                          setSelectedProject({
                            id: project._id,
                            name: project.name,
                          })
                        }
                      >
                        <Clock className="h-4 w-4" />
                        <span className="hidden sm:inline">{t("logTime")}</span>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-zinc-950/50">
          <p className="text-xs text-muted-foreground">{t("title")}</p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={history.length === 0}
              onClick={handlePreviousPage}
              className="h-8 px-2"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">{t("previous")}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={projectsData.isDone}
              onClick={handleNextPage}
              className="h-8 px-2"
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">{t("next")}</span>
            </Button>
          </div>
        </div>
      </Card>

      {selectedProject && (
        <LogTimeSheet
          projectId={selectedProject.id}
          projectName={selectedProject.name}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <CreateProjectSheet
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
      />
    </div>
  );
};
