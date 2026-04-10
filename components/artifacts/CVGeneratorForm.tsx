'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calendar, Download, FileText, Sparkles, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { FadeIn } from '@/components/animations';

export function CVGeneratorForm() {
  const t = useTranslations('artifacts.cvGenerator');
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [formData, setFormData] = useState({
    from: '',
    to: '',
    additionalInfo: '',
    includeSkills: true,
    includeProjects: true,
    format: 'modern',
  });

  const handleGenerate = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setGenerated(true);
    setLoading(false);
  };

  const handleDownload = () => {
    // Simulate download
    alert('PDF download started');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <FadeIn>
        <div className="flex items-center justify-between">
          <div>
            <Link
              href="/artifacts"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white mb-4 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Artifacts
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-black dark:text-white">
              {t('pageTitle')}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {t('pageSubtitle')}
            </p>
          </div>
          <div className="hidden md:block">
            <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
              <FileText className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Form */}
      <FadeIn delay={0.1}>
        <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
          <div className="space-y-6">
            {/* Date Range */}
            <div>
              <Label className="text-lg font-semibold mb-4 block">
                {t('selectPeriod')}
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="from">{t('from')}</Label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="from"
                      type="date"
                      value={formData.from}
                      onChange={(e) =>
                        setFormData({ ...formData, from: e.target.value })
                      }
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="to">{t('to')}</Label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="to"
                      type="date"
                      value={formData.to}
                      onChange={(e) =>
                        setFormData({ ...formData, to: e.target.value })
                      }
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Format Selection */}
            <div>
              <Label htmlFor="format">{t('format')}</Label>
              <Select
                value={formData.format}
                onValueChange={(value) =>
                  setFormData({ ...formData, format: value })
                }
              >
                <SelectTrigger className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="modern">{t('formatModern')}</SelectItem>
                  <SelectItem value="classic">{t('formatClassic')}</SelectItem>
                  <SelectItem value="minimal">{t('formatMinimal')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Options */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeSkills"
                  checked={formData.includeSkills}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, includeSkills: checked as boolean })
                  }
                />
                <Label htmlFor="includeSkills" className="cursor-pointer">
                  {t('includeSkills')}
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="includeProjects"
                  checked={formData.includeProjects}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, includeProjects: checked as boolean })
                  }
                />
                <Label htmlFor="includeProjects" className="cursor-pointer">
                  {t('includeProjects')}
                </Label>
              </div>
            </div>

            {/* Additional Info */}
            <div>
              <Label htmlFor="additionalInfo">{t('additionalInfo')}</Label>
              <Textarea
                id="additionalInfo"
                value={formData.additionalInfo}
                onChange={(e) =>
                  setFormData({ ...formData, additionalInfo: e.target.value })
                }
                placeholder={t('additionalInfoPlaceholder')}
                rows={4}
                className="mt-2"
              />
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={loading || !formData.from || !formData.to}
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
              size="lg"
            >
              {loading ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  {t('generating')}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  {t('generate')}
                </>
              )}
            </Button>
          </div>
        </Card>
      </FadeIn>

      {/* Preview */}
      {generated && (
        <FadeIn delay={0.2}>
          <Card className="p-6 bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-black dark:text-white">
                {t('preview')}
              </h2>
              <Button
                onClick={handleDownload}
                variant="outline"
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                {t('download')}
              </Button>
            </div>

            {/* Mock CV Preview */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-8 bg-white dark:bg-gray-800 min-h-[500px]">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-black dark:text-white">
                    John Doe
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Senior Software Engineer
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-black dark:text-white mb-2">
                    Professional Experience
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-black dark:text-white">
                        Backend Development • 2024
                      </p>
                      <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 mt-2 space-y-1">
                        <li>
                          Developed scalable REST APIs using Node.js and TypeScript
                        </li>
                        <li>
                          Implemented microservices architecture with Docker and Kubernetes
                        </li>
                        <li>Tracked over 500 hours of focused development work</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-black dark:text-white mb-2">
                    Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['TypeScript', 'Node.js', 'React', 'PostgreSQL', 'Docker'].map(
                      (skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </FadeIn>
      )}
    </div>
  );
}
