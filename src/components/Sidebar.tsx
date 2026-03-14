"use client";

import {
  Home,
  Layers,
  MessageSquare,
  FileText,
  Settings,
  HelpCircle,
  Menu,
  Crown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";


export function Sidebar() {
  return (
    <aside className="w-64 border-r border-gray-200 bg-white h-screen flex flex-col pt-6 pb-4 px-4 sticky top-0 shrink-0">
      <div className="flex items-center justify-between mb-8 pl-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white font-bold text-lg">
            G
          </div>
          <span className="font-semibold text-xl tracking-tight">Glow UI</span>
        </div>
        <Button variant="ghost" size="icon" className="text-gray-500 hover:text-gray-900">
          <Menu className="w-5 h-5" />
        </Button>
      </div>

      <nav className="flex-1 overflow-y-auto space-y-1">
        <NavItem icon={<Home className="w-4 h-4" />} label="Dashboard" />
        <div className="pt-2">
          <NavItem icon={<Layers className="w-4 h-4" />} label="Orders" active />
          <div className="ml-5 border-l border-gray-200 pl-4 mt-2 mb-2 space-y-1">
            <SubNavItem label="Table" active />
            <SubNavItem label="Cards" />
            <SubNavItem label="Kanban" />
            <SubNavItem label="List" />
          </div>
        </div>
        <NavItem
          icon={<MessageSquare className="w-4 h-4" />}
          label="Messages"
          badge="1"
        />
        <NavItem icon={<FileText className="w-4 h-4" />} label="Files" />
        <NavItem icon={<Settings className="w-4 h-4" />} label="Settings" />
      </nav>

      <div className="mt-8 space-y-4">
        <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
          <h4 className="text-sm font-medium text-gray-900 mb-1">Used space</h4>
          <p className="text-xs text-gray-500 mb-4 leading-relaxed">
            Your workspace has used 782 of your 1000 block storage limit
          </p>
          <Button variant="outline" className="w-full justify-center bg-white h-9 text-sm font-medium border-gray-200 shadow-sm">
            <span className="mr-2"><Crown /></span> Upgrade
          </Button>
        </div>
        <NavItem icon={<HelpCircle className="w-4 h-4" />} label="Help & Support" className="text-gray-500" />
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active, badge, className }: { icon: React.ReactNode, label: string, active?: boolean, badge?: string, className?: string }) {
  return (
    <a href="#" className={cn(
      "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors",
      active
        ? "bg-gray-100/80 text-gray-900"
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
      className
    )}>
      <div className="flex items-center gap-3">
        <div className={cn("text-gray-400", active && "text-gray-900")}>{icon}</div>
        {label}
      </div>
      {badge && (
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black text-[10px] font-medium text-white">
          {badge}
        </span>
      )}
    </a>
  );
}

function SubNavItem({ label, active }: { label: string, active?: boolean }) {
  return (
    <a href="#" className={cn(
      "block py-2 text-sm transition-colors",
      active ? "text-gray-900 font-medium" : "text-gray-500 hover:text-gray-900"
    )}>
      {label}
    </a>
  );
}
