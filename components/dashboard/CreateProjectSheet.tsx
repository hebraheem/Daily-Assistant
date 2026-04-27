"use client";

import React, { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Project } from "@/convex/projects";
import { Id } from "@/convex/_generated/dataModel";

interface CreateProjectSheetProps {
  isOpen: boolean;
  onClose: () => void;
  project: (Partial<Project> & { id: Id<"projects"> }) | null;
}

export const CreateProjectSheet = ({
  isOpen,
  onClose,
  project,
}: CreateProjectSheetProps) => {
  const t = useTranslations("dashboard.projects");
  const createProject = useMutation(api.projects.createProject);
  const updateProject = useMutation(api.projects.updateProject);
  const [name, setName] = useState<string | null>(null);
  const [company, setCompany] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const isEditing = !!project;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (project) {
        await updateProject({
          name: name || project.name,
          company: company || project.company,
          id: project.id as Id<"projects">,
        });
      } else {
        if (name && company)
          await createProject({
            name,
            company,
          });
      }
      setName(null);
      setCompany(null);
      onClose();
    } catch (error) {
      console.error("Failed to create project:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>
            {t(isEditing ? "updateProject" : "createProject")}
          </SheetTitle>
          <SheetDescription>{t("subtitle")}</SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="space-y-2">
            <Label htmlFor="name">{t("projectName")}</Label>
            <Input
              id="name"
              value={name ?? project?.name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("form.namePlaceholder")}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="company">{t("company")}</Label>
            <Input
              id="company"
              value={company ?? project?.company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={t("form.companyPlaceholder")}
              required
            />
          </div>
          <Button type="submit" disabled={loading} className="w-full">
            {loading
              ? t(isEditing ? "updating" : "creating")
              : t(isEditing ? "update" : "create")}
          </Button>
        </form>
      </SheetContent>
    </Sheet>
  );
};
