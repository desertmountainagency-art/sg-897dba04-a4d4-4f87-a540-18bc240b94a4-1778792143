import { useState } from "react";
import { SEO } from "@/components/SEO";
import { PhoneFrame } from "@/components/PhoneFrame";
import { BottomNav } from "@/components/BottomNav";
import { Plane } from "lucide-react";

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
            {activeTab === "home" && <HomeView />}
            {activeTab === "course" && <CourseView />}
            {activeTab === "coach" && <CoachView />}
            {activeTab === "community" && <CommunityView />}
          </div>

          <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
      </PhoneFrame>
    </>
  );
}

function HomeView() {
  return (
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
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-1.5">
              <Plane className="w-4 h-4 text-sky-600 rotate-90" />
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
            <svg
              className="w-6 h-6 text-red-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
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
            <svg
              className="w-6 h-6 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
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
              <div
                className="h-full bg-accent rounded-full"
                style={{ width: "65%" }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 text-white rounded-3xl p-6 shadow-sm">
        <p className="text-xs opacity-75 font-medium uppercase tracking-wide">
          Aviation Fact of the Day
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          Commercial aircraft are struck by lightning about once per year, but
          are designed to safely disperse the electrical charge with no damage
          to passengers or systems.
        </p>
      </div>
    </div>
  );
}

function CourseView() {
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

        {modules.map((module) => {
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
                {isCompleted && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
                {isInProgress && (
                  <svg
                    className="w-3 h-3 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
                {isLocked && (
                  <svg
                    className="w-3 h-3 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                )}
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
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>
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

      <div className="fixed bottom-20 left-0 right-0 px-6 pb-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
        <button className="w-full bg-gradient-to-br from-sky-500 to-indigo-600 text-white font-heading font-semibold py-4 rounded-2xl shadow-lg active:scale-95 transition-transform">
          Talk to a Licensed Therapist
        </button>
      </div>
    </div>
  );
}

function CoachView() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      content:
        "Hi Jamie! I'm here to support you through your fear of flying. How are you feeling today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    setTimeout(() => {
      const responses = [
        "That's completely normal. Fear of flying affects millions of people. Let's work through this together using proven CBT techniques.",
        "I understand. Turbulence can be unsettling, but it's important to remember that aircraft are designed to handle much more than what passengers typically experience.",
        "That's a great question. Let's try a box breathing exercise together: breathe in for 4 counts, hold for 4, breathe out for 4, hold for 4. Ready?",
        "Your progress has been excellent. Remember, facing your fear in small, manageable steps is the key to overcoming aerophobia.",
      ];
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      setMessages((prev) => [...prev, { role: "model", content: randomResponse }]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="absolute inset-0 flex flex-col bg-background">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 bg-white flex-shrink-0">
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-full flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-accent border-2 border-white rounded-full"></div>
        </div>
        <div>
          <h2 className="font-heading font-semibold text-foreground">
            In-Flight Support
          </h2>
          <p className="text-xs text-muted">Online • Responds instantly</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-4 space-y-4 pb-24">
        {messages.map((message, index) => (
          <div
            key={index}
            className={cn(
              "flex",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            {message.role === "model" && (
              <div className="flex-shrink-0 mr-2">
                <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>
              </div>
            )}
            <div
              className={cn(
                "max-w-[75%] px-4 py-3 rounded-2xl",
                message.role === "user"
                  ? "bg-slate-800 text-white rounded-br-sm"
                  : "bg-white border border-slate-100 text-foreground rounded-bl-sm shadow-sm"
              )}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="flex-shrink-0 mr-2">
              <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-full flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
            </div>
            <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-100 bg-white px-6 py-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 bg-gradient-to-br from-sky-500 to-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 transition-transform"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function CommunityView() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">
          Community
        </h1>
        <p className="text-sm text-muted mt-1">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 bg-accent rounded-full"></span>
            248 flyers online
          </span>
        </p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
            <svg
              className="w-5 h-5 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Share a win or ask for support..."
            className="flex-1 bg-transparent text-sm focus:outline-none text-foreground placeholder:text-muted"
            readOnly
          />
        </div>
      </div>

      <div className="space-y-4 pb-20">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm relative overflow-hidden"
          >
            {post.isWin && (
              <div className="absolute top-3 right-3">
                <div className="bg-amber-400 text-amber-900 px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-sm">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  Win
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-semibold font-heading">
                {post.avatar}
              </div>
              <div className="flex-1">
                <div>
                  <h3 className="font-heading font-semibold text-foreground">
                    {post.author}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-primary font-medium">
                      {post.role}
                    </span>
                    <span className="text-xs text-muted">•</span>
                    <span className="text-xs text-muted">{post.timestamp}</span>
                  </div>
                </div>
                <p className="text-sm text-foreground mt-3 leading-relaxed">
                  {post.content}
                </p>
                <div className="flex items-center gap-6 mt-4">
                  <button className="flex items-center gap-2 text-muted hover:text-red-500 transition-colors">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                    <span className="text-xs font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted hover:text-primary transition-colors">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                    <span className="text-xs font-medium">{post.comments}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface Message {
  role: "user" | "model";
  content: string;
}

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

import { Headphones, Video, Book } from "lucide-react";
import { cn } from "@/lib/utils";

const typeIcons = {
  Audio: Headphones,
  Video: Video,
  Reading: Book,
};

interface Post {
  id: number;
  author: string;
  role: string;
  avatar: string;
  timestamp: string;
  content: string;
  likes: number;
  comments: number;
  isWin?: boolean;
}

const posts: Post[] = [
  {
    id: 1,
    author: "Sarah Mitchell",
    role: "Fearless Flyer",
    avatar: "SM",
    timestamp: "2 hours ago",
    content:
      "Just completed my first international flight since starting the CBT course! The turbulence didn't bother me at all. Thank you Wingmate community for all the support! 🎉",
    likes: 24,
    comments: 8,
    isWin: true,
  },
  {
    id: 2,
    author: "Marcus Chen",
    role: "Newbie",
    avatar: "MC",
    timestamp: "5 hours ago",
    content:
      "Has anyone else experienced anxiety just from booking a flight? I'm scheduled to fly in 3 weeks and already feeling nervous. Any tips?",
    likes: 12,
    comments: 15,
  },
  {
    id: 3,
    author: "Elena Rodriguez",
    role: "Frequent Flyer",
    avatar: "ER",
    timestamp: "1 day ago",
    content:
      "The box breathing technique from Module 3 has been a game-changer for me. I use it during takeoff and it really helps calm my nerves.",
    likes: 31,
    comments: 6,
  },
];