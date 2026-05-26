"use client";

import { useEffect, useRef, useState } from "react";
import { useNexusStore } from "@/lib/store";
import CreatePost from "./CreatePost";
import PostCard from "./PostCard";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Feed() {
  const store = useNexusStore();
  const [loading, setLoading] = useState(false);
  const [activeFeedTab, setActiveFeedTab] = useState<'foryou' | 'following'>('foryou');
  const observerTarget = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          handleLoadMore();
        }
      },
      { threshold: 0.1 }
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [loading]);

  const handleLoadMore = () => {
    // Only load more for "For you" since "Following" is filtered
    if (activeFeedTab !== 'foryou') return;
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      store.loadMorePosts();
      setLoading(false);
    }, 800);
  };

  const displayedPosts = activeFeedTab === 'foryou' 
    ? store.posts 
    : store.posts.filter(post => store.followedUserIds.includes(post.userId));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-[var(--background)]/80 backdrop-blur-md z-10 border-b">
        <div className="flex px-4 pt-4 pb-0 items-center justify-between">
          <h1 className="text-xl font-bold">Home</h1>
        </div>
        <div className="flex mt-2">
          <button 
            onClick={() => setActiveFeedTab('foryou')}
            className="flex-1 py-4 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors relative"
          >
            <span className={cn(
              "transition-colors",
              activeFeedTab === 'foryou' ? "font-bold text-foreground" : "font-medium text-secondary"
            )}>For you</span>
            {activeFeedTab === 'foryou' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-primary rounded-full animate-in fade-in zoom-in duration-200" />
            )}
          </button>
          <button 
            onClick={() => setActiveFeedTab('following')}
            className="flex-1 py-4 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors relative"
          >
            <span className={cn(
              "transition-colors",
              activeFeedTab === 'following' ? "font-bold text-foreground" : "font-medium text-secondary"
            )}>Following</span>
            {activeFeedTab === 'following' && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-primary rounded-full animate-in fade-in zoom-in duration-200" />
            )}
          </button>
        </div>
      </div>

      {/* Post Creation */}
      <CreatePost />

      {/* Posts List */}
      <div className="flex flex-col">
        {displayedPosts.length > 0 ? (
          displayedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center p-8 text-center my-12 max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-primary fill-current">
                <path d="M12.225 12.165a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM23 12c0 6.075-4.925 11-11 11S1 18.075 1 12 5.925 1 12 1s11 4.925 11 11Zm-2 0a9 9 0 1 0-18 0 9 9 0 0 0 18 0Zm-9 1.5c-3.11 0-5.74 1.76-7 4.34 1.26 2.58 3.89 4.34 7 4.34s5.74-1.76 7-4.34c-1.26-2.58-3.89-4.34-7-4.34Z" />
              </svg>
            </div>
            <h2 className="text-xl font-extrabold mb-2">Welcome to your Following feed!</h2>
            <p className="text-secondary text-sm mb-6 leading-relaxed">
              Looks like you aren't following anyone yet, or the people you follow haven't posted. Find interesting creators to follow on the right side or explore page!
            </p>
          </div>
        )}
      </div>

      {/* Loading Sentinel */}
      <div 
        ref={observerTarget} 
        className="p-8 flex items-center justify-center"
      >
        {loading && <Loader2 className="h-6 w-6 animate-spin text-primary" />}
      </div>
    </div>
  );
}
