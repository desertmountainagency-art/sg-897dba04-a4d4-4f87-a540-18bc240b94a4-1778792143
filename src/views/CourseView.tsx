import { Play, Lock, CheckCircle2, Clock, Book, Video, Headphones } from "lucide-react";
import { cn } from "@/lib/utils";

interface Module {
  id: number;
  title: string;
  type: "Audio" | "Video" | "Reading";
  duration: string;
  status: "completed" | "in-progress" | "locked";
}

const modules: Module[] = [
  {
    id: 1,
    title: "Decoding the Fear",
    type: "Audio",
    duration: "15 mins",
    status: "completed",
  },
  {
    id: 2,
    title: "Understanding Turbulence",
    type: "Video",
    duration: "18 mins",
    status: "in-progress",
  },
  {
    id: 3,
    title: "In-flight Coping Techniques",
    type: "Reading",
    duration: "12 mins",
    status: "locked",
  },
  {
    id: 4,
    title: "The Science of Flight Safety",
    type: "Video",
    duration: "22 mins",
    status: "locked",
  },
  {
    id: 5,
    title: "Progressive Exposure Exercises",
    type: "Audio",
    duration: "20 mins",
    status: "locked",
  },
];

const typeIcons = {
  Audio: Headphones,
  Video: Video,
  Reading: Book,
};

export function CourseView() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">
          CBT Course
        </h1>
        <p className="text-sm text-muted mt-1">
          Evidence-based therapy to overcome your fear
        </p>
      </div>

      <div className="relative space-y-4 pb-20">
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-slate-200"></div>

        {modules.map((module, index) => {
          const TypeIcon = typeIcons[module.type];
          const isCompleted = module.status === "completed";
          const isInProgress = module.status === "in-progress";
          const isLocked = module.status === "locked";

          return (
            <div key={module.id} className="relative pl-14">
              <div
                className={cn(
                  "absolute left-4 top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center",
                  isCompleted && "bg-accent border-accent",
                  isInProgress && "bg-primary border-primary",
                  isLocked && "bg-slate-200 border-slate-300"
                )}
              >
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-white" />}
                {isInProgress && <Play className="w-3 h-3 text-white fill-white" />}
                {isLocked && <Lock className="w-3 h-3 text-slate-400" />}
              </div>

              <div
                className={cn(
                  "bg-white border rounded-3xl p-5 shadow-sm transition-all",
                  isCompleted && "border-accent/20",
                  isInProgress && "border-primary/20 shadow-md",
                  isLocked && "border-slate-100 opacity-60"
                )}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0",
                      isCompleted && "bg-accent/10",
                      isInProgress && "bg-primary/10",
                      isLocked && "bg-slate-100"
                    )}
                  >
                    <TypeIcon
                      className={cn(
                        "w-5 h-5",
                        isCompleted && "text-accent",
                        isInProgress && "text-primary",
                        isLocked && "text-slate-400"
                      )}
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-foreground">
                      {module.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-muted font-medium">
                        {module.type}
                      </span>
                      <span className="text-xs text-muted">•</span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {module.duration}
                      </span>
                    </div>
                    {isInProgress && (
                      <div className="mt-3">
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: "65%" }}
                          ></div>
                        </div>
                        <p className="text-xs text-muted mt-1.5">12 mins left</p>
                      </div>
                    )}
                    {isCompleted && (
                      <p className="text-xs text-accent font-medium mt-2">
                        Completed
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-20 left-0 right-0 px-6 pb-4 bg-gradient-to-t from-background via-background to-transparent">
        <button className="w-full bg-gradient-to-br from-sky-500 to-indigo-600 text-white font-heading font-semibold py-4 rounded-2xl shadow-lg active:scale-95 transition-transform">
          Talk to a Licensed Therapist
        </button>
      </div>
    </div>
  );
}