import Sidebar from "@/components/layout/Sidebar";
import { ReportsForm } from "@/components/artifacts/ReportsForm";

export default function ReportsPage() {
  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ReportsForm />
        </div>
      </div>
    </>
  );
}
