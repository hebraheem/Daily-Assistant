"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Copy, Loader2, RefreshCw, Sparkles } from "lucide-react";

export default function SocialMediaGenerator() {
  const t = useTranslations("socialMedia");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPost, setGeneratedPost] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [tone, setTone] = useState("professional");
  const [additionalInfo, setAdditionalInfo] = useState("");

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate API call
    setTimeout(() => {
      const mockPost = `🚀 Exciting update from the past week!\n\nI've been working on some amazing projects using React, TypeScript, and Next.js. Built a complete time tracking system with AI-powered summaries.\n\n💡 Key achievements:\n• Implemented real-time dashboard with live updates\n• Created automated CV generation from work logs\n• Built responsive UI with Tailwind CSS\n\nLooking forward to sharing more updates soon! 💪\n\n#WebDevelopment #React #TypeScript #SoftwareEngineering`;
      
      setGeneratedPost(mockPost);
      setIsGenerating(false);
    }, 2000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPost);
    // TODO: Add toast notification
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Configuration Panel */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            {t("title")}
          </CardTitle>
          <CardDescription>{t("subtitle")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Date Range */}
          <div className="space-y-4">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {t("selectPeriod")}
            </label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-zinc-600 dark:text-zinc-400">
                  {t("from")}
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-600 dark:text-zinc-400">
                  {t("to")}
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Platform Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("platform")}</label>
            <Select value={platform} onValueChange={setPlatform}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="linkedin">{t("platforms.linkedin")}</SelectItem>
                <SelectItem value="twitter">{t("platforms.twitter")}</SelectItem>
                <SelectItem value="facebook">{t("platforms.facebook")}</SelectItem>
                <SelectItem value="instagram">{t("platforms.instagram")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tone Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("tone")}</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">{t("tones.professional")}</SelectItem>
                <SelectItem value="casual">{t("tones.casual")}</SelectItem>
                <SelectItem value="enthusiastic">{t("tones.enthusiastic")}</SelectItem>
                <SelectItem value="technical">{t("tones.technical")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Additional Information */}
          <div className="space-y-2">
            <label className="text-sm font-medium">{t("additionalInfo")}</label>
            <Textarea
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
              placeholder={t("additionalInfoPlaceholder")}
              rows={4}
              className="resize-none"
            />
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !startDate || !endDate}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {t("generating")}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                {t("generate")}
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Generated Post Preview */}
      <Card>
        <CardHeader>
          <CardTitle>{t("generatedPost")}</CardTitle>
          <CardDescription>
            {generatedPost ? "Your AI-generated post" : t("noPost")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {generatedPost ? (
            <div className="space-y-4">
              <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg border border-zinc-200 dark:border-zinc-800 min-h-[300px]">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed font-sans">
                  {generatedPost}
                </pre>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCopy} variant="outline" className="flex-1">
                  <Copy className="w-4 h-4 mr-2" />
                  {t("copy")}
                </Button>
                <Button onClick={handleGenerate} variant="outline" className="flex-1">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {t("regenerate")}
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Sparkles className="w-12 h-12 text-zinc-400 mb-4" />
              <p className="text-zinc-600 dark:text-zinc-400">{t("noPost")}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
