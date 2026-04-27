"use client";

import React, { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LogTimeSheetProps {
  projectId?: Id<"projects">;
  projectName?: string;
  isOpen: boolean;
  onClose: () => void;
}

export const LogTimeSheet = ({
  projectId,
  projectName,
  isOpen,
  onClose,
}: LogTimeSheetProps) => {
  const t = useTranslations("dashboard.projects");
  const createWorkLog = useMutation(api.workLogs.createWorkLog);
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const durationNum = parseInt(duration);
      const now = Date.now();
      if (projectId) {
        await createWorkLog({
          projectId,
          description,
          durationInMinutes: durationNum,
          startTime: now - durationNum * 60 * 1000,
          endTime: now,
          status: "completed",
        });
        setDescription("");
        setDuration("");
        onClose();
      }
    } catch (error) {
      console.error("Failed to log time:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{t("logTime")}</SheetTitle>
          <SheetDescription>{projectName}</SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4 px-4">
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What did you work on?"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="duration">Duration (minutes)</Label>
            <Input
              id="duration"
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. 60"
              required
              min="1"
            />
          </div>
          <SheetFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Logging..." : t("logTime")}
            </Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
};
