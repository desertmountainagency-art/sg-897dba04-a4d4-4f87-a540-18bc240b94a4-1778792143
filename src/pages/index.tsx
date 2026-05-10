import { useState } from "react";
import { SEO } from "@/components/SEO";
import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";

type TabType = "home" | "course" | "coach" | "community";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>("home");

  return (
    <>
      <SEO
        title="Wingmate — Overcome Your Fear of Flying"
        description="Evidence-based CBT therapy and AI coaching to help you conquer aerophobia and fly with confidence."
      />
      <PhoneFrame>
        <div className="relative h-full flex flex-col">
          <div className="flex-1 overflow-y-auto no-scrollbar pb-24 px-6 pt-4">
            {activeTab === "home" && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-muted uppercase tracking-wide">
                    Welcome back
                  </p>
                  <h1 className="text-2xl font-heading font-bold text-foreground mt-1">
                    Hi, Jamie
                  </h1>
                </div>

                <div className="bg-gradient-to-br from-sky-500 to-indigo-600 rounded-3xl p-6 text-white shadow-lg">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm opacity-90 font-medium">Your next flight</p>
                      <p className="text-xs opacity-75 mt-1">Departure in 14 days</p>
                    </div>
                    <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                      On Track
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between relative">
                    <div>
                      <p className="text-3xl font-bold font-heading">LHR</p>
                      <p className="text-sm opacity-90">London</p>
                    </div>
                    
                    <div className="flex-1 mx-4 relative">
                      <div className="border-t-2 border-dashed border-white/40"></div>
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 rotate-90">
                        <svg className="w-4 h-4 text-sky-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-3xl font-bold font-heading">DPS</p>
                      <p className="text-sm opacity-90">Bali</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-red-100 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-heading font-semibold text-foreground">
                        Anxious right now?
                      </h3>
                      <p className="text-sm text-muted mt-1">
                        Chat with your coach for immediate support
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted font-medium uppercase tracking-wide">
                        CBT Progress
                      </p>
                      <h3 className="font-heading font-semibold text-foreground mt-1">
                        Module 2: Understanding Turbulence
                      </h3>
                      <p className="text-sm text-muted mt-1">12 mins left</p>
                      <div className="mt-3 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800 text-white rounded-3xl p-6 shadow-sm">
                  <p className="text-xs opacity-75 font-medium uppercase tracking-wide">
                    Aviation Fact of the Day
                  </p>
                  <p className="mt-2 text-sm leading-relaxed">
                    Commercial aircraft are struck by lightning about once per year, but are designed to safely disperse the electrical charge with no damage to passengers or systems.
                  </p>
                </div>
              </div>
            )}

            {activeTab === "course" && (
              <div className="text-center py-12">
                <p className="text-muted">Course view coming soon...</p>
              </div>
            )}

            {activeTab === "coach" && (
              <div className="text-center py-12">
                <p className="text-muted">Coach view coming soon...</p>
              </div>
            )}

            {activeTab === "community" && (
              <div className="text-center py-12">
                <p className="text-muted">Community view coming soon...</p>
              </div>
            )}
          </div>

          <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </PhoneFrame>
    </>
  );
}