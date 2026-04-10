"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Calendar, Tag, FileText, Trash2, Edit, CheckCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FadeIn } from "@/components/animations/FadeIn";
import { useState } from "react";

// Mock data - will be replaced with actual API call
const getMockSession = (id: string) => ({
  id,
  project: "Payment API",
  startTime: "2026-02-01T09:00:00",
  endTime: "2026-02-01T12:30:00",
  duration: 210, // minutes
  description: "Implemented refund endpoint with validation and error handling",
  tags: ["backend", "api", "feature"],
  created: "2026-02-01T09:00:00",
  modified: "2026-02-01T12:30:00",
});

const getRelatedSessions = () => [
  {
    id: "2",
    date: "2026-01-31",
    duration: 180,
    description: "API authentication middleware",
  },
  {
    id: "3",
    date: "2026-01-30",
    duration: 240,
    description: "Payment integration endpoints",
  },
];

export function TimeLogDetailContent({ id }: { id: string }) {
  const t = useTranslations("timeLogDetail");
  const router = useRouter();
  const [session] = useState(getMockSession(id));
  const [relatedSessions] = useState(getRelatedSessions());

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleDelete = () => {
    if (confirm(t("confirmDelete"))) {
      // TODO: API call to delete
      router.push("/time-log");
    }
  };

  return (
    <div className="space-y-4 md:space-y-6 px-4 md:px-0">
      {/* Header */}
      <FadeIn>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="gap-2 self-start"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t("backToLog")}</span>
            </Button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">{t("title")}</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2 flex-1 md:flex-initial">
              <Edit className="h-4 w-4" />
              <span className="hidden sm:inline">{t("editSession")}</span>
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="gap-2 flex-1 md:flex-initial"
              onClick={handleDelete}
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">{t("deleteSession")}</span>
            </Button>
          </div>
        </div>
      </FadeIn>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Main Info */}
        <FadeIn delay={0.1} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg md:text-xl">{t("sessionInfo")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6">
              {/* Project */}
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-primary/10 p-2">
                  <FileText className="h-4 w-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-muted-foreground">{t("projectLabel")}</p>
                  <p className="text-base md:text-lg font-semibold break-words">{session.project}</p>
                </div>
              </div>

              <Separator />

              {/* Time Info */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-green-500/10 p-2 flex-shrink-0">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">{t("startTime")}</p>
                    <p className="font-medium text-sm md:text-base break-words">{formatDateTime(session.startTime)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 rounded-full bg-red-500/10 p-2 flex-shrink-0">
                    <Clock className="h-4 w-4 text-red-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-muted-foreground">{t("endTime")}</p>
                    <p className="font-medium text-sm md:text-base break-words">{formatDateTime(session.endTime)}</p>
                  </div>
                </div>
              </div>

              {/* Duration */}
              <div className="flex items-start gap-3">
                <div className="mt-1 rounded-full bg-blue-500/10 p-2 flex-shrink-0">
                  <Calendar className="h-4 w-4 text-blue-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">{t("duration")}</p>
                  <p className="text-xl md:text-2xl font-bold text-primary">
                    {formatDuration(session.duration)}
                  </p>
                </div>
              </div>

              <Separator />

              {/* Description */}
              <div>
                <p className="mb-2 text-sm font-medium text-muted-foreground">
                  {t("description")}
                </p>
                <p className="text-sm md:text-base break-words">
                  {session.description || (
                    <span className="italic text-muted-foreground">
                      {t("noDescription")}
                    </span>
                  )}
                </p>
              </div>

              {/* Tags */}
              <div>
                <p className="mb-3 text-sm font-medium text-muted-foreground">
                  {t("tags")}
                </p>
                {session.tags && session.tags.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {session.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="gap-1">
                        <Tag className="h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="italic text-muted-foreground text-sm">{t("noTags")}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </FadeIn>

        {/* Activity Log */}
        <FadeIn delay={0.2} className="space-y-4 md:space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">{t("activity")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">{t("created")}</p>
                <p className="text-sm font-medium break-words">
                  {formatDateTime(session.created)}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t("modified")}</p>
                <p className="text-sm font-medium break-words">
                  {formatDateTime(session.modified)}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Related Sessions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">{t("relatedSessions")}</CardTitle>
              <CardDescription className="text-sm">{t("sameProject")}</CardDescription>
            </CardHeader>
            <CardContent>
              {relatedSessions.length > 0 ? (
                <div className="space-y-3">
                  {relatedSessions.map((related) => (
                    <button
                      key={related.id}
                      onClick={() => router.push(`/time-log/${related.id}`)}
                      className="w-full rounded-lg border p-3 text-left transition-colors hover:bg-accent"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium truncate">{related.date}</p>
                        <Badge variant="outline" className="text-xs flex-shrink-0">
                          {formatDuration(related.duration)}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                        {related.description}
                      </p>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">{t("noRelated")}</p>
              )}
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
