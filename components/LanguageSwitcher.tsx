"use client";

import React from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter as userLocaleRouter } from "next/navigation";
import Image from "next/image";
import globe from "../public/globe.svg";

const supportedLanguages = ["en", "de"] as const;

const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const localeRouter = userLocaleRouter();

  const onChange = (value: "en" | "de") => {
    const segments = pathname.split("/");
    segments[1] = value; // replace locale
    localeRouter.push(segments.join("/"));
  };

  return (
    <span className="ml-3 flex items-center gap-2">
      <Image src={globe} alt="globe" width={20} height={20} preload={true} />{" "}
      {supportedLanguages.map((lang) => {
        return (
          <span
            role="button"
            key={lang}
            onClick={() => onChange(lang)}
            className={`${locale === lang ? "hidden" : "hover:underline"} text-primary-950 dark:text-primary-200 uppercase font-semi-bold pr-2 cursor-pointer`}
          >
            {lang}
          </span>
        );
      })}
    </span>
  );
};

export default LanguageSwitcher;
