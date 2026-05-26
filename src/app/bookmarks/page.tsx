"use client";

import { useNexusStore } from "@/lib/store";
import PostCard from "@/components/feed/PostCard";
import { MoreHorizontal } from "lucide-react";

export default function BookmarksPage() {
  const store = useNexusStore();
  
  // Filter posts based on the bookmarkedIds from store
  const bookmarks = store.posts.filter((post) => store.bookmarkedIds.includes(post.id));

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-[var(--background)]/80 backdrop-blur-md z-10 border-b p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Bookmarks</h1>
          <p className="text-secondary text-sm">@{store.currentUser.handle}</p>
        </div>
        <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      {bookmarks.length > 0 ? (
        <div className="flex flex-col">
          {bookmarks.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 px-8 text-center bg-transparent">
          <h2 className="text-3xl font-extrabold mb-2">Save posts for later</h2>
          <p className="text-secondary max-w-sm mb-8">
            Don’t let the good stuff get away! Bookmark posts to easily find them again in the future.
          </p>
        </div>
      )}
    </div>
  );
}
