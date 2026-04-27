"use client";

import React, { Activity, useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { LogTimeSheet } from "./LogTimeSheet";
import { CreateProjectSheet } from "./CreateProjectSheet";
import { Plus, Clock, ChevronLeft, ChevronRight, Edit, X } from "lucide-react";
import { Project } from "@/convex/projects";
import { Id } from "@/convex/_generated/dataModel";
import { AlertDialog } from "radix-ui";

const ITEMS_PER_PAGE = 5;
type SelectedProject = Partial<Project> & { id: Id<"projects"> };

export const ProjectList = () => {
  const t = useTranslations("dashboard.projects");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const deleteProject = useMutation(api.projects.deleteProject);
  const projectsData = useQuery(api.projects.getProjects, {
    paginationOpts: {
      numItems: ITEMS_PER_PAGE,
      cursor: history[history.length - 1] ?? null,
    },
  });

  const [selectedProject, setSelectedProject] =
    useState<SelectedProject | null>(null);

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

      <div className="bg-white dark:bg-zinc-900 rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-linear-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 ">
              <tr style={{ color: "white" }}>
                <th className="px-6 py-4 font-semibold ">{t("projectName")}</th>
                <th className="px-6 py-4 font-semibold hidden md:table-cell">
                  {t("company")}
                </th>
                <th className="px-6 py-4 font-semibold hidden lg:table-cell">
                  {t("createdAt")}
                </th>
                <th className="px-6 py-4 font-semibold text-right">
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
                    className="group hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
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
                      <div className="flex items-center justify-end gap-2">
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
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedProject({
                              id: project._id,
                              name: project.name,
                              company: project.company,
                            });
                            setIsCreateOpen(true);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <AlertDialog.Root>
                          <AlertDialog.Trigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </AlertDialog.Trigger>
                          <AlertDialog.Portal>
                            <AlertDialog.Overlay className="fixed inset-0 bg-black/50 z-50" />
                            <AlertDialog.Content
                              className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                                bg-white dark:bg-zinc-900
                                p-6 rounded-xl shadow-xl
                                w-[90vw] max-w-md
                                border border-zinc-200 dark:border-zinc-800"
                            >
                              <AlertDialog.Title className="text-lg font-semibold">
                                {t("deleteTitle")}
                              </AlertDialog.Title>

                              <AlertDialog.Description className="text-sm text-muted-foreground mt-2">
                                {t("deleteConfirm")}
                              </AlertDialog.Description>
                              <div className="flex justify-end gap-2 mt-6">
                                <AlertDialog.Cancel asChild>
                                  <Button variant="outline">
                                    {t("cancel")}
                                  </Button>
                                </AlertDialog.Cancel>
                                <AlertDialog.Action asChild>
                                  <Button
                                    variant="destructive"
                                    onClick={() =>
                                      deleteProject({ id: project._id })
                                    }
                                  >
                                    {t("delete")}
                                  </Button>
                                </AlertDialog.Action>
                              </div>
                            </AlertDialog.Content>
                          </AlertDialog.Portal>
                        </AlertDialog.Root>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t flex items-center justify-between">
          <p className="text-xs ">{t("title")}</p>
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
      </div>

      <Activity mode={selectedProject && !isCreateOpen ? "visible" : "hidden"}>
        <LogTimeSheet
          projectId={selectedProject?.id}
          projectName={selectedProject?.name}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Activity>
      <Activity mode={isCreateOpen ? "visible" : "hidden"}>
        <CreateProjectSheet
          isOpen={isCreateOpen}
          project={selectedProject}
          onClose={() => {
            setIsCreateOpen(false);
            setSelectedProject(null);
          }}
        />
      </Activity>
    </div>
  );
};
