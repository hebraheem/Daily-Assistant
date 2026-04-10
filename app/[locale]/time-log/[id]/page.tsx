import { Suspense } from "react";
import { TimeLogDetailContent } from "@/components/time-log/TimeLogDetailContent";

export default function TimeLogDetailPage({
  params,
}: {
  params: { id: string; locale: string };
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TimeLogDetailContent id={params.id} />
    </Suspense>
  );
}
