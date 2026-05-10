import { Home, BookOpen, MessageCircle, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type TabType = "home" | "course" | "coach" | "community";

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const tabs = [
  { id: "home" as TabType, label: "Home", icon: Home },
  { id: "course" as TabType, label: "Course", icon: BookOpen },
  { id: "coach" as TabType, label: "Coach", icon: MessageCircle },
  { id: "community" as TabType, label: "Community", icon: Users },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-2 pb-6 pt-2 z-50">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all",
                isActive
                  ? "text-primary"
                  : "text-muted hover:text-foreground"
              )}
            >
              <Icon className={cn("w-6 h-6", isActive && "fill-primary/10")} />
              <span className="text-xs font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}