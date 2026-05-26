"use client";

import { Search, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useNexusStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const TRENDS = [
  { category: "Movies · Trending", title: "#DunePartTwo", posts: "425K" },
  { category: "Entertainment News", title: "Oscars 2026", posts: "1.2M" },
  { category: "Breaking News", title: "Global Summit", posts: "302K" },
  { category: "Box Office · Trending", title: "Opening Weekend Records", posts: "88K" },
];

export default function Trends() {
  const router = useRouter();
  const store = useNexusStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredUserId, setHoveredUserId] = useState<string | null>(null);

  const triggerSearchRedirect = () => {
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const suggestions = [store.users.gvanrossum, store.users.vercel, store.users.devpro].filter(Boolean);

  return (
    <div className="flex flex-col gap-4 py-2">
      {/* Search Bar */}
      <div className="sticky top-0 bg-[var(--background)] py-1 z-10">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            triggerSearchRedirect();
          }}
          className="flex items-center gap-4 px-4 py-2 bg-[var(--surface)] rounded-full group focus-within:bg-transparent focus-within:ring-1 focus-within:ring-primary transition-all"
        >
          <button type="submit" className="p-0 border-none bg-transparent cursor-pointer flex items-center justify-center">
            <Search className="h-5 w-5 text-secondary group-focus-within:text-primary hover:text-primary transition-colors" />
          </button>
          <input 
            placeholder="Search" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none outline-none w-full text-sm text-[var(--foreground)]"
          />
        </form>
      </div>

      {/* Subscribe Card */}
      <div className="bg-[var(--surface)] rounded-2xl p-4 flex flex-col gap-2">
        <h2 className="text-xl font-extrabold">Subscribe to Premium</h2>
        <p className="text-sm font-medium">Subscribe to unlock new features and if eligible, receive a share of ads revenue.</p>
        <button className="bg-foreground text-background font-bold py-2 px-4 rounded-full w-fit text-sm transition-opacity hover:opacity-90">
          Subscribe
        </button>
      </div>

      {/* What's Happening */}
      <div className="bg-[var(--surface)] rounded-2xl overflow-hidden">
        <h2 className="text-xl font-extrabold p-4">What's happening</h2>
        {TRENDS.map((trend, i) => (
          <div 
            key={i} 
            onClick={() => router.push(`/explore?q=${encodeURIComponent(trend.title)}`)}
            className="px-4 py-3 hover:bg-[var(--surface-hover)] cursor-pointer transition-colors flex justify-between items-start"
          >
            <div>
              <p className="text-xs text-secondary">{trend.category}</p>
              <p className="font-bold">{trend.title}</p>
              <p className="text-xs text-secondary">{trend.posts} posts</p>
            </div>
            <MoreHorizontal className="h-4 w-4 text-secondary" />
          </div>
        ))}
        <button className="w-full text-left p-4 text-primary text-sm hover:bg-[var(--surface-hover)] transition-colors">
          Show more
        </button>
      </div>

      {/* Who to follow */}
      <div className="bg-[var(--surface)] rounded-2xl overflow-hidden">
        <h2 className="text-xl font-extrabold p-4">Who to follow</h2>
        {suggestions.map((user, i) => {
          const isFollowing = store.followedUserIds.includes(user.id);
          const isHovered = hoveredUserId === user.id;

          return (
            <div key={i} className="px-4 py-3 hover:bg-[var(--surface-hover)] transition-colors flex items-center justify-between">
              <Link href={`/profile/${user.id}`} className="flex gap-3 cursor-pointer group">
                <div className="h-10 w-10 relative rounded-full overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800">
                  <Image 
                    src={user.avatar} 
                    fill 
                    className="object-cover"
                    alt={user.name} 
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <p className="font-bold text-sm group-hover:underline truncate">{user.name}</p>
                  <p className="text-secondary text-sm truncate">{user.handle}</p>
                </div>
              </Link>
              <button 
                onClick={() => store.toggleFollow(user.id)}
                onMouseEnter={() => setHoveredUserId(user.id)}
                onMouseLeave={() => setHoveredUserId(null)}
                className={cn(
                  "font-bold py-1.5 px-4 rounded-full text-sm transition-all duration-200 flex-shrink-0 text-center w-24 cursor-pointer",
                  isFollowing 
                    ? "border border-neutral-300 dark:border-neutral-700 bg-transparent text-foreground hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20 dark:hover:text-red-400 dark:hover:border-red-900/30"
                    : "bg-foreground text-background hover:opacity-90"
                )}
              >
                {isFollowing 
                  ? (isHovered ? "Unfollow" : "Following") 
                  : "Follow"
                }
              </button>
            </div>
          );
        })}
        <button className="w-full text-left p-4 text-primary text-sm hover:bg-[var(--surface-hover)] transition-colors">
          Show more
        </button>
      </div>

      {/* Footer Links */}
      <div className="px-4 flex flex-wrap gap-x-3 gap-y-1">
        {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Accessibility', 'Ads info', 'More'].map(link => (
          <span key={link} className="text-xs text-secondary hover:underline cursor-pointer">{link}</span>
        ))}
        <span className="text-xs text-secondary">© 2026 Nexus Corp.</span>
      </div>
    </div>
  );
}
