import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("home");
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return (
    <div>
      <h1>{t("welcome")}</h1>
    </div>
  );
}
