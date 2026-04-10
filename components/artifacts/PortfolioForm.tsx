"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Plus, X, Loader2, Globe, Github, ExternalLink } from "lucide-react";

export function PortfolioForm() {
  const t = useTranslations("artifacts.portfolio");
  const [isGenerating, setIsGenerating] = useState(false);
  const [projects, setProjects] = useState<string[]>([]);
  const [includeMetrics, setIncludeMetrics] = useState(true);
  const [includeTestimonials, setIncludeTestimonials] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsGenerating(false);
  };

  const addProject = () => {
    setProjects([...projects, ""]);
  };

  const removeProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t("title")}</CardTitle>
          <CardDescription>{t("description")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Portfolio Title */}
          <div className="space-y-2">
            <Label htmlFor="portfolioTitle">{t("portfolioTitle")}</Label>
            <Input id="portfolioTitle" placeholder="John Doe - Software Engineer Portfolio" />
          </div>

          {/* Bio/Introduction */}
          <div className="space-y-2">
            <Label htmlFor="bio">{t("bio")}</Label>
            <Textarea
              id="bio"
              placeholder="Write a brief introduction about yourself, your expertise, and what you do..."
              rows={4}
            />
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <Label>{t("contact")}</Label>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm text-muted-foreground">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="your.email@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="website" className="text-sm text-muted-foreground">
                  Website
                </Label>
                <Input id="website" placeholder="https://yourwebsite.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="github" className="text-sm text-muted-foreground">
                  GitHub
                </Label>
                <Input id="github" placeholder="https://github.com/yourusername" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="linkedin" className="text-sm text-muted-foreground">
                  LinkedIn
                </Label>
                <Input id="linkedin" placeholder="https://linkedin.com/in/yourprofile" />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <Label htmlFor="skills">{t("skills")}</Label>
            <Textarea
              id="skills"
              placeholder="React, TypeScript, Node.js, PostgreSQL, Docker, AWS..."
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              Comma-separated list of your technical skills
            </p>
          </div>

          {/* Featured Projects */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>{t("projects")}</Label>
              <Button type="button" variant="outline" size="sm" onClick={addProject}>
                <Plus className="h-4 w-4 mr-2" />
                Add Project
              </Button>
            </div>

            {projects.map((_, index) => (
              <Card key={index}>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 space-y-4">
                      <Input placeholder="Project Name" />
                      <Textarea placeholder="Project description..." rows={3} />
                      <Input placeholder="Technologies used (comma-separated)" />
                      <Input placeholder="Project URL (optional)" />
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeProject(index)}
                      className="ml-2"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Options */}
          <div className="space-y-4">
            <Label>{t("options")}</Label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="includeMetrics" className="text-sm font-normal">
                    Include Work Metrics
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Show total hours, projects completed, etc.
                  </p>
                </div>
                <Switch
                  id="includeMetrics"
                  checked={includeMetrics}
                  onCheckedChange={setIncludeMetrics}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="includeTestimonials" className="text-sm font-normal">
                    Include Testimonials Section
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Add space for client/colleague testimonials
                  </p>
                </div>
                <Switch
                  id="includeTestimonials"
                  checked={includeTestimonials}
                  onCheckedChange={setIncludeTestimonials}
                />
              </div>
            </div>
          </div>

          <Button onClick={handleGenerate} disabled={isGenerating} className="w-full">
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Globe className="mr-2 h-4 w-4" />
                {t("generate")}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Preview Section */}
      <Card>
        <CardHeader>
          <CardTitle>{t("preview")}</CardTitle>
          <CardDescription>{t("previewDescription")}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center border-2 border-dashed rounded-lg p-12 text-center">
            <div>
              <Globe className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Generate your portfolio to see the preview
              </p>
              <div className="flex gap-2 mt-4 justify-center">
                <Button variant="outline" disabled>
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Live
                </Button>
                <Button variant="outline" disabled>
                  <Github className="mr-2 h-4 w-4" />
                  Export HTML
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
