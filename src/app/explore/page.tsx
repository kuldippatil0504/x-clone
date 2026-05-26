"use client";

import { Search, Settings, MoreHorizontal, X, ArrowLeft } from "lucide-react";
import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useSearchParams, useRouter } from "next/navigation";
import { useNexusStore } from "@/lib/store";
import PostCard from "@/components/feed/PostCard";

const TRENDS = [
  { category: "Trending in Movies", title: "Christopher Nolan", posts: "82.4K" },
  { category: "Trending in News", title: "Global Elections", posts: "125K" },
  { category: "Trending in Entertainment", title: "Box Office Hits", posts: "1.2M" },
  { category: "Trending in Film Festivals", title: "Cannes 2026", posts: "12K" },
  { category: "Breaking News", title: "Economic Policy Update", posts: "250K" },
];

function ExplorePageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const store = useNexusStore();
  
  const initialQuery = searchParams ? searchParams.get("q") || "" : "";
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState(initialQuery ? 'Search Results' : 'For you');
  const [hoveredUserId, setHoveredUserId] = useState<string | null>(null);

  // Sync state if URL changes
  useEffect(() => {
    const q = searchParams ? searchParams.get("q") || "" : "";
    setSearchQuery(q);
    if (q) {
      setActiveTab('Search Results');
    } else if (activeTab === 'Search Results') {
      setActiveTab('For you');
    }
  }, [searchParams]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (val.trim()) {
      setActiveTab('Search Results');
      router.replace(`/explore?q=${encodeURIComponent(val.trim())}`, { scroll: false });
    } else {
      setActiveTab('For you');
      router.replace('/explore', { scroll: false });
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      triggerSearch();
    }
  };

  const triggerSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      clearSearch();
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    router.push("/explore");
  };

  // Perform filtering
  const cleanQuery = searchQuery.trim().toLowerCase();
  
  const matchedPosts = store.posts.filter((post) => {
    return (
      post.content.toLowerCase().includes(cleanQuery) ||
      post.userName.toLowerCase().includes(cleanQuery) ||
      post.userHandle.toLowerCase().includes(cleanQuery)
    );
  });

  const matchedUsers = Object.values(store.users).filter((user) => {
    return (
      user.name.toLowerCase().includes(cleanQuery) ||
      user.handle.toLowerCase().includes(cleanQuery) ||
      user.bio.toLowerCase().includes(cleanQuery)
    );
  });

  const tabs = searchQuery 
    ? ['Search Results', 'For you', 'Trending', 'News', 'Sports'] 
    : ['For you', 'Trending', 'News', 'Sports', 'Entertainment'];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Search Header */}
      <div className="sticky top-0 bg-[var(--background)]/80 backdrop-blur-md z-10 border-b">
        <div className="flex items-center gap-4 px-4 py-2">
          {searchQuery && (
            <button 
              onClick={clearSearch}
              className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          
          <div className="flex-1 flex items-center gap-3 px-4 py-2 bg-neutral-100 dark:bg-neutral-900 rounded-full group focus-within:bg-transparent focus-within:ring-1 focus-within:ring-primary transition-all">
            <Search className="h-5 w-5 text-secondary group-focus-within:text-primary" />
            <input 
              placeholder="Search Nexus" 
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="bg-transparent border-none outline-none w-full text-sm text-[var(--foreground)]"
            />
            {searchQuery && (
              <button 
                onClick={clearSearch}
                className="p-1 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full transition-colors"
              >
                <X className="h-4 w-4 text-secondary hover:text-foreground" />
              </button>
            )}
          </div>
          <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
        </div>

        {/* Categories Tabs */}
        <div className="flex overflow-x-auto no-scrollbar mt-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-shrink-0 px-6 py-4 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors relative"
            >
              <span className={cn(
                "font-bold text-sm whitespace-nowrap",
                activeTab === tab ? "text-foreground" : "text-secondary"
              )}>
                {tab}
              </span>
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full mx-4" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Conditional Rendering */}
      {activeTab === 'Search Results' && searchQuery ? (
        <div className="flex flex-col">
          {/* Matched Users Section */}
          {matchedUsers.length > 0 && (
            <div className="border-b p-4">
              <h3 className="text-lg font-extrabold mb-3">People</h3>
              <div className="flex flex-col gap-3">
                {matchedUsers.map((user) => {
                  const isMe = user.id === store.currentUser.id;
                  const isFollowing = store.followedUserIds.includes(user.id);
                  const isHovered = hoveredUserId === user.id;

                  return (
                    <Link 
                      key={user.id} 
                      href={`/profile/${user.id}`}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                    >
                      <div className="flex gap-3 min-w-0 flex-1">
                        <div className="h-10 w-10 relative rounded-full overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800">
                          <Image src={user.avatar} fill className="object-cover" alt={user.name} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <div className="flex items-center gap-1 min-w-0">
                            <span className="font-bold text-sm hover:underline truncate">{user.name}</span>
                            <span className="text-secondary text-sm truncate">{user.handle}</span>
                          </div>
                          <p className="text-xs text-secondary line-clamp-1 mt-0.5">{user.bio}</p>
                        </div>
                      </div>
                      
                      {isMe ? (
                        <span className="text-xs font-bold text-secondary px-4 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 select-none">
                          You
                        </span>
                      ) : (
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            store.toggleFollow(user.id);
                          }}
                          onMouseEnter={() => setHoveredUserId(user.id)}
                          onMouseLeave={() => setHoveredUserId(null)}
                          className={cn(
                            "font-bold py-1.5 px-4 rounded-full text-xs transition-all duration-200 flex-shrink-0 text-center w-24 cursor-pointer",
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
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Matched Posts */}
          <div className="flex flex-col">
            <h3 className="text-lg font-extrabold p-4 pb-1">Posts</h3>
            {matchedPosts.length > 0 ? (
              matchedPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            ) : (
              <div className="py-20 text-center text-secondary">
                No matching posts for "{searchQuery}"
              </div>
            )}
          </div>
        </div>
      ) : (
        <>
          {/* Hero Content */}
          <div className="relative h-64 w-full group cursor-pointer overflow-hidden">
            <Image 
              src="https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop" 
              alt="Hero" 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
              <p className="text-white/80 text-sm">Entertainment · Live</p>
              <h2 className="text-white text-2xl font-bold">Cannes Film Festival: The Most Anticipated Premieres</h2>
            </div>
          </div>

          {/* Trends List */}
          <div className="flex flex-col mt-4">
            <h3 className="px-4 py-3 text-xl font-bold">Trends for you</h3>
            {TRENDS.map((trend, i) => (
              <div 
                key={i} 
                onClick={() => {
                  setSearchQuery(trend.title);
                  router.push(`/explore?q=${encodeURIComponent(trend.title)}`);
                }}
                className="px-4 py-3 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors cursor-pointer flex justify-between items-start"
              >
                <div>
                  <p className="text-xs text-secondary">{trend.category}</p>
                  <p className="font-bold">{trend.title}</p>
                  <p className="text-xs text-secondary">{trend.posts} posts</p>
                </div>
                <MoreHorizontal className="h-4 w-4 text-secondary" />
              </div>
            ))}
            <button className="p-4 text-primary text-sm hover:bg-neutral-50/50 dark:hover:bg-neutral-900/10 text-left">
              Show more
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center p-12 text-center text-secondary">
        <div className="h-6 w-6 animate-spin border-2 border-primary border-t-transparent rounded-full mb-2"></div>
        <span>Loading Explore...</span>
      </div>
    }>
      <ExplorePageContent />
    </Suspense>
  );
}
