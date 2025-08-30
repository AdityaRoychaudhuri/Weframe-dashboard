import AccountProgress from "@/components/AccountProgress";
import Financial from "@/components/Financial";
import FranchiseOnboard from "@/components/FranchiseOnboard";
import KeyInsights from "@/components/KeyInsights";
import Leads from "@/components/Leads";
import Sidebar from "@/components/Sidebar";
import TableComponent from "@/components/Table";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col md:ml-64">
        <Navbar />

        <div className="flex-1 overflow-y-auto">
          {/* Cards Section: Only visible on mobile */}
          <div className="block md:hidden p-4 space-y-4">
            <AccountProgress percent={85} />
            <FranchiseOnboard />
            <Financial />
            <KeyInsights />
            <Leads
              leads={[
                {
                  name: "Wade Warren",
                  avatar: "/wade.png",
                  stage: "Initial Query",
                },
                {
                  name: "Ava Wright",
                  avatar: "/ava.png",
                  stage: "Initial Query",
                },
                {
                  name: "Cody Fischer",
                  avatar: "/cody.png",
                  stage: "Initial Query",
                },
              ]}
            />
          </div>

          {/* Cards Grid: Hidden on mobile, visible on md+ */}
          <div className="hidden md:grid grid-cols-3 grid-rows-4 gap-4 p-6 flex-shrink-0">
            <div className="row-span-4">
              <AccountProgress percent={85} />
            </div>
            <div className="row-span-2">
              <FranchiseOnboard />
            </div>
            <div className="row-span-2 col-start-2 row-start-3">
              <Financial />
            </div>
            <div className="row-span-2 col-start-3 row-start-1">
              <KeyInsights />
            </div>
            <div className="row-span-2 col-start-3 row-start-3">
              <Leads
                leads={[
                  {
                    name: "Wade Warren",
                    avatar: "/wade.png",
                    stage: "Initial Query",
                  },
                  {
                    name: "Ava Wright",
                    avatar: "/ava.png",
                    stage: "Initial Query",
                  },
                  {
                    name: "Cody Fischer",
                    avatar: "/cody.png",
                    stage: "Initial Query",
                  },
                ]}
              />
            </div>
          </div>

          {/* Table: Always visible, scrollable on small screens */}
          <div className="px-2 md:px-6 pb-6">
            <div className="overflow-x-auto rounded border bg-white">
              <TableComponent />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}