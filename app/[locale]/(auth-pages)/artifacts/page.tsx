import Sidebar from "@/components/layout/Sidebar";
import { ArtifactsGrid } from "@/components/artifacts/ArtifactsGrid";

export default function ArtifactsPage() {
  return (
    <>
      <Sidebar />
      <div className="lg:ml-64 min-h-screen bg-zinc-50 dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ArtifactsGrid />
        </div>
      </div>
    </>
  );
}
