import { type ReactNode } from "react";
import { Wifi, Battery, Signal } from "lucide-react";

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  const currentTime = new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[360px] h-[90vh] max-h-[800px]">
        <div className="absolute inset-0 bg-[#1E293B] rounded-[48px] p-2 shadow-2xl">
          <div className="relative w-full h-full bg-[#F8FAFC] rounded-[40px] overflow-hidden flex flex-col">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-[#1E293B] rounded-b-3xl z-50 flex items-center justify-center">
              <div className="w-16 h-1.5 bg-slate-800 rounded-full"></div>
            </div>

            <div className="absolute top-0 left-0 right-0 h-12 z-40 px-8 flex items-center justify-between text-xs font-medium text-slate-900">
              <span className="font-mono tabular-nums">{currentTime}</span>
              <div className="flex items-center gap-1.5">
                <Signal className="w-4 h-4" />
                <Wifi className="w-4 h-4" />
                <Battery className="w-4 h-4" />
              </div>
            </div>

            <div className="flex-1 overflow-hidden mt-12">
              {children}
            </div>

            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-900 rounded-full z-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}