import { getTranslations } from "next-intl/server";
import {
  Clock,
  FileText,
  BarChart3,
  Bell,
  Shield,
  FolderKanban,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import ClockFolio from "@/components/ClockFolio";

export default async function Home() {
  const t = await getTranslations("home");

  const features = [
    {
      icon: Clock,
      color: "bg-indigo-500 dark:bg-indigo-600",
      title: t("features.timeTracking.title"),
      description: t("features.timeTracking.description"),
      items: [
        t("features.timeTracking.feature1"),
        t("features.timeTracking.feature2"),
        t("features.timeTracking.feature3"),
        t("features.timeTracking.feature4"),
      ],
    },
    {
      icon: BarChart3,
      color: "bg-purple-500 dark:bg-purple-600",
      title: t("features.aiSummaries.title"),
      description: t("features.aiSummaries.description"),
      items: [
        t("features.aiSummaries.feature1"),
        t("features.aiSummaries.feature2"),
        t("features.aiSummaries.feature3"),
        t("features.aiSummaries.feature4"),
      ],
    },
    {
      icon: FileText,
      color: "bg-blue-500 dark:bg-blue-600",
      title: t("features.cvGenerator.title"),
      description: t("features.cvGenerator.description"),
      items: [
        t("features.cvGenerator.feature1"),
        t("features.cvGenerator.feature2"),
        t("features.cvGenerator.feature3"),
        t("features.cvGenerator.feature4"),
      ],
    },
    {
      icon: FolderKanban,
      color: "bg-green-500 dark:bg-green-600",
      title: t("features.certificates.title"),
      description: t("features.certificates.description"),
      items: [
        t("features.certificates.feature1"),
        t("features.certificates.feature2"),
        t("features.certificates.feature3"),
        t("features.certificates.feature4"),
      ],
    },
    {
      icon: Shield,
      color: "bg-orange-500 dark:bg-orange-600",
      title: t("features.privacy.title"),
      description: t("features.privacy.description"),
      items: [
        t("features.privacy.feature1"),
        t("features.privacy.feature2"),
        t("features.privacy.feature3"),
        t("features.privacy.feature4"),
      ],
    },
    {
      icon: Bell,
      color: "bg-pink-500 dark:bg-pink-600",
      title: t("features.developer.title"),
      description: t("features.developer.description"),
      items: [
        t("features.developer.feature1"),
        t("features.developer.feature2"),
        t("features.developer.feature3"),
        t("features.developer.feature4"),
      ],
    },
  ];

  const steps = [
    {
      number: "1",
      title: t("howItWorks.step1.title"),
      description: t("howItWorks.step1.description"),
      color: "bg-indigo-500 dark:bg-indigo-600",
    },
    {
      number: "2",
      title: t("howItWorks.step2.title"),
      description: t("howItWorks.step2.description"),
      color: "bg-purple-500 dark:bg-purple-600",
    },
    {
      number: "3",
      title: t("howItWorks.step3.title"),
      description: t("howItWorks.step3.description"),
      color: "bg-blue-500 dark:bg-blue-600",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 lg:py-24 overflow-hidden bg-linear-to-b from-white via-zinc-50 to-white dark:from-black dark:via-zinc-900 dark:to-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 animate-fade-in-up order-2 lg:order-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {t("hero.title")}
              </h1>
              <p className="text-base md:text-lg lg:text-xl text-zinc-600 dark:text-zinc-400">
                {t("hero.subtitle")}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Link href="/auth/signup">
                  <button className="group px-6 md:px-8 py-3 md:py-4 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg text-sm md:text-base w-full sm:w-auto">
                    {t("hero.cta")}
                  </button>
                </Link>
                <Link href="/auth/login">
                  <button className="px-6 md:px-8 py-3 md:py-4 border-2 border-zinc-200 dark:border-zinc-800 hover:border-indigo-600 dark:hover:border-indigo-500 rounded-lg font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-all duration-300 text-sm md:text-base w-full sm:w-auto">
                    {t("navbar.login")}
                  </button>
                </Link>
              </div>
            </div>

            {/* Right Timer Card */}
            <div className="relative animate-fade-in-up-delayed order-1 lg:order-2">
              <div className="relative w-full max-w-md mx-auto">
                {/* Main Timer Card */}
                <div className="relative rounded-2xl overflow-hidden border-2 border-zinc-200 dark:border-zinc-800 shadow-2xl bg-white dark:bg-zinc-900">
                  {/* Header */}
                  <div className="bg-linear-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 p-4 md:p-6">
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-3">
                        <ClockFolio classname="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center" />
                        <div>
                          <h3 className="font-bold text-sm md:text-base">
                            ClockFolio Timer
                          </h3>
                          <p className="text-xs text-white/80">
                            Track your work
                          </p>
                        </div>
                      </div>
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <span className="text-xl">⚙️</span>
                      </div>
                    </div>
                  </div>

                  {/* Timer Display */}
                  <div className="p-6 md:p-8">
                    <div className="text-center mb-6">
                      <div className="text-5xl md:text-6xl font-mono font-bold mb-2 bg-linear-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                        02:34:18
                      </div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        Active Timer
                      </p>
                    </div>

                    {/* Current Task */}
                    <div className="mb-6 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                            Current Task
                          </p>
                          <p className="font-semibold text-sm md:text-base">
                            Building Landing Page
                          </p>
                        </div>
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full">
                          Active
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>📁 Frontend Project</span>
                        <span>•</span>
                        <span>€45.00/hr</span>
                      </div>
                    </div>

                    {/* Control Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors text-sm">
                        <span className="text-lg">⏸</span>
                        <span>Pause</span>
                      </button>
                      <button className="flex items-center justify-center gap-2 px-4 py-3 bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 rounded-lg font-semibold transition-colors text-sm">
                        <span className="text-lg">⏹</span>
                        <span>Stop</span>
                      </button>
                    </div>
                  </div>

                  {/* Stats Section */}
                  <div className="border-t border-zinc-200 dark:border-zinc-800 p-4 bg-zinc-50 dark:bg-zinc-800/50">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                          Today
                        </p>
                        <p className="font-bold text-sm md:text-base">6h 24m</p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                          This Week
                        </p>
                        <p className="font-bold text-sm md:text-base">
                          32h 15m
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                          Earned
                        </p>
                        <p className="font-bold text-sm md:text-base text-green-600 dark:text-green-400">
                          €1,440
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activities */}
                  <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
                    <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-3">
                      Recent Activities
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-xs md:text-sm">
                            UI Design Review
                          </span>
                        </div>
                        <span className="text-xs text-zinc-500">1h 30m</span>
                      </div>
                      <div className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-xs md:text-sm">
                            API Integration
                          </span>
                        </div>
                        <span className="text-xs text-zinc-500">2h 45m</span>
                      </div>
                      <div className="flex items-center justify-between text-sm p-2 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                          <span className="text-xs md:text-sm">
                            Team Meeting
                          </span>
                        </div>
                        <span className="text-xs text-zinc-500">45m</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -top-3 -right-3 px-4 py-2 bg-yellow-400 text-black text-xs md:text-sm font-bold rounded-full shadow-lg animate-pulse-slow">
                  Live Demo
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white dark:bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
              {t("features.title")}
            </h2>
            <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto px-4">
              {t("features.subtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-5 md:p-6 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:shadow-lg transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`w-10 h-10 md:w-12 md:h-12 ${feature.color} rounded-lg flex items-center justify-center mb-3 md:mb-4`}
                >
                  <feature.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 mb-3 md:mb-4">
                  {feature.description}
                </p>
                <ul className="space-y-1.5 md:space-y-2">
                  {feature.items.map((item, i) => (
                    <li
                      key={i}
                      className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 flex items-start"
                    >
                      <span className="mr-2 mt-0.5">✓</span>
                      <span className="flex-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-linear-to-b from-white via-zinc-50 to-white dark:from-black dark:via-zinc-900 dark:to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
              {t("howItWorks.title")}
            </h2>
            <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto px-4">
              {t("howItWorks.subtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`w-14 h-14 md:w-16 md:h-16 ${step.color} rounded-full flex items-center justify-center text-white text-xl md:text-2xl font-bold mx-auto mb-3 md:mb-4`}
                >
                  {step.number}
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {step.title}
                </h3>
                <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 px-4">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section hidden*/}
      <section className="py-12 md:py-16 lg:py-20 bg-white dark:bg-black hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
              {t("pricing.title")}
            </h2>
            <p className="text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto px-4">
              {t("pricing.subtitle")}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <div className="p-6 md:p-8 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 animate-fade-in-up">
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {t("pricing.free.name")}
              </h3>
              <div className="mb-4 md:mb-6">
                <span className="text-3xl md:text-4xl font-bold">
                  {t("pricing.free.price")}
                </span>
                <span className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
                  /{t("pricing.free.period")}
                </span>
              </div>
              <button className="w-full py-2.5 md:py-3 bg-zinc-200 dark:bg-zinc-800 rounded-lg font-semibold hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors mb-4 md:mb-6 text-sm md:text-base">
                {t("pricing.free.cta")}
              </button>
              <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.free.features.f1")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.free.features.f2")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.free.features.f3")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.free.features.f4")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.free.features.f5")}
                  </span>
                </li>
              </ul>
            </div>

            {/* Pro Plan */}
            <div
              className="p-6 md:p-8 rounded-xl bg-linear-to-b from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 text-white relative animate-fade-in-up sm:col-span-2 lg:col-span-1"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 md:px-4 py-1 bg-yellow-400 text-black text-xs md:text-sm font-bold rounded-full whitespace-nowrap">
                {t("pricing.pro.popular")}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {t("pricing.pro.name")}
              </h3>
              <div className="mb-4 md:mb-6">
                <span className="text-3xl md:text-4xl font-bold">
                  {t("pricing.pro.price")}
                </span>
                <span className="text-sm md:text-base text-white/80">
                  /{t("pricing.pro.period")}
                </span>
              </div>
              <button className="w-full py-2.5 md:py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-zinc-100 transition-colors mb-4 md:mb-6 text-sm md:text-base">
                {t("pricing.pro.cta")}
              </button>
              <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f1")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f2")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f3")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f4")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f5")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f6")}</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">{t("pricing.pro.features.f7")}</span>
                </li>
              </ul>
            </div>

            {/* Enterprise Plan */}
            <div
              className="p-6 md:p-8 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {t("pricing.enterprise.name")}
              </h3>
              <div className="mb-4 md:mb-6">
                <span className="text-3xl md:text-4xl font-bold">
                  {t("pricing.enterprise.price")}
                </span>
                <span className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
                  /{t("pricing.enterprise.period")}
                </span>
              </div>
              <button className="w-full py-2.5 md:py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-lg font-semibold transition-colors mb-4 md:mb-6 text-sm md:text-base">
                {t("pricing.enterprise.cta")}
              </button>
              <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.enterprise.features.f1")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.enterprise.features.f2")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.enterprise.features.f3")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.enterprise.features.f4")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.enterprise.features.f5")}
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 mt-0.5">✓</span>
                  <span className="flex-1">
                    {t("pricing.enterprise.features.f6")}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-linear-to-r from-indigo-600 to-purple-600 dark:from-indigo-500 dark:to-purple-500 text-white">
        <div className="container mx-auto px-4 text-center animate-fade-in-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4">
            {t("cta.title")}
          </h2>
          <p className="text-base md:text-lg mb-6 md:mb-8 max-w-2xl mx-auto text-white/90 px-4">
            {t("cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Link href="/dashboard">
              <button className="px-6 md:px-8 py-3 md:py-4 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-zinc-100 transition-all hover:scale-105 text-sm md:text-base w-full sm:w-auto">
                {t("cta.getStarted")}
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 dark:bg-black text-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-6 md:mb-8">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-3 md:mb-4">
                <ClockFolio />
                <span className="text-lg md:text-xl font-bold">ClockFolio</span>
              </div>
              <p className="text-zinc-400 text-xs md:text-sm">
                {t("footer.description")}
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3 md:mb-4 text-sm md:text-base">
                {t("footer.product")}
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-zinc-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.features")}
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition-colors hidden"
                  >
                    {t("footer.pricing")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.documentation")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.apiDocs")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 md:mb-4 text-sm md:text-base">
                {t("footer.resources")}
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-zinc-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.blog")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.documentation")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.guides")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.community")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.support")}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 md:mb-4 text-sm md:text-base">
                {t("footer.company")}
              </h4>
              <ul className="space-y-1.5 md:space-y-2 text-xs md:text-sm text-zinc-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.about")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.privacy")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.terms")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.imprint")}
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    {t("footer.contact")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-6 md:pt-8 border-t border-zinc-800 text-center text-xs md:text-sm text-zinc-400">
            © 2026 ClockFolio. {t("footer.rights")}
          </div>
        </div>
      </footer>
    </main>
  );
}
