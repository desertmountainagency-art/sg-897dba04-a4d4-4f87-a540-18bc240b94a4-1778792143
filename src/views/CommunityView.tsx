import { Heart, MessageCircle, User, Trophy } from "lucide-react";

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
    content: "Just completed my first international flight since starting the CBT course! The turbulence didn't bother me at all. Thank you Wingmate community for all the support! 🎉",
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
    content: "Has anyone else experienced anxiety just from booking a flight? I'm scheduled to fly in 3 weeks and already feeling nervous. Any tips?",
    likes: 12,
    comments: 15,
  },
  {
    id: 3,
    author: "Elena Rodriguez",
    role: "Frequent Flyer",
    avatar: "ER",
    timestamp: "1 day ago",
    content: "The box breathing technique from Module 3 has been a game-changer for me. I use it during takeoff and it really helps calm my nerves.",
    likes: 31,
    comments: 6,
  },
];

export function CommunityView() {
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
            <User className="w-5 h-5 text-slate-400" />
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
                  <Trophy className="w-3 h-3" />
                  Win
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-semibold font-heading">
                {post.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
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
                </div>
                <p className="text-sm text-foreground mt-3 leading-relaxed">
                  {post.content}
                </p>
                <div className="flex items-center gap-6 mt-4">
                  <button className="flex items-center gap-2 text-muted hover:text-red-500 transition-colors">
                    <Heart className="w-4 h-4" />
                    <span className="text-xs font-medium">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-muted hover:text-primary transition-colors">
                    <MessageCircle className="w-4 h-4" />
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