import { Sidebar } from "@/components/Sidebar";
import { MainContent } from "@/components/MainContent";
import { RightPane } from "@/components/RightPane";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden font-sans">
      <Sidebar />
      <MainContent />
      <RightPane />
    </div>
  );
}
