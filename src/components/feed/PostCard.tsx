"use client";

import { 
  MessageCircle, 
  Repeat2, 
  Heart, 
  BarChart2, 
  Share, 
  MoreHorizontal,
  Trash2,
  Bookmark
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Post, useNexusStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const store = useNexusStore();
  const [showOptions, setShowOptions] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const isOwner = post.userId === store.currentUser.id;

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    store.addComment(post.id, commentText.trim());
    setCommentText("");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 border-b hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors cursor-pointer group"
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <Link 
          href={`/profile/${post.userId}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-shrink-0 h-10 w-10 relative block"
        >
          <Image 
            src={post.userAvatar} 
            fill
            className="rounded-full object-cover hover:opacity-80 transition-opacity" 
            alt={post.userName} 
          />
        </Link>

        {/* Content */}
        <div className="flex-1 min-w-0 flex flex-col gap-1">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 min-w-0">
              <Link 
                href={`/profile/${post.userId}`}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1 min-w-0 hover:underline"
              >
                <span className="font-bold truncate">{post.userName}</span>
                <span className="text-secondary truncate">{post.userHandle}</span>
              </Link>
              <span className="text-secondary">·</span>
              <span className="text-secondary text-sm whitespace-nowrap">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: false })}
              </span>
            </div>
            
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowOptions(!showOptions);
                }}
                className="p-2 rounded-full hover:bg-primary/10 hover:text-primary text-secondary transition-colors"
              >
                < MoreHorizontal className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {showOptions && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowOptions(false)}
                    />
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="absolute right-0 top-0 mt-8 w-48 bg-[var(--background)] shadow-xl border rounded-xl z-20 py-2 overflow-hidden"
                    >
                      {isOwner && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            store.deletePost(post.id);
                          }}
                          className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 text-sm font-bold"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete post
                        </button>
                      )}
                      <button className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold hover:bg-neutral-100 dark:hover:bg-neutral-800">
                        <Share className="h-4 w-4" />
                        Share post
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Text */}
          <p className="whitespace-pre-wrap">{post.content}</p>

          {/* Image */}
          {post.image && (
            <div className="mt-3 rounded-2xl overflow-hidden border relative min-h-[200px]">
              <Image 
                src={post.image} 
                alt="Post content" 
                width={500}
                height={500}
                className="w-full h-auto object-cover" 
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between mt-3 text-secondary -ml-2 max-w-md border-b pb-2">
            <div 
              onClick={(e) => {
                e.stopPropagation();
                setShowComments(!showComments);
              }}
              className="flex items-center gap-1 group/reply hover:text-primary transition-colors"
            >
              <div className="p-2 rounded-full group-hover/reply:bg-primary/10">
                <MessageCircle className="h-4 w-4" />
              </div>
              <span className="text-sm">{post.comments.length || ""}</span>
            </div>

            <div className="flex items-center gap-1 group/rt hover:text-green-500 transition-colors">
              <div className="p-2 rounded-full group-hover/rt:bg-green-500/10">
                <Repeat2 className="h-4 w-4" />
              </div>
              <span className="text-sm">{post.retweets || ""}</span>
            </div>

            <div 
              onClick={(e) => {
                e.stopPropagation();
                store.toggleLike(post.id);
              }}
              className={cn(
                "flex items-center gap-1 group/like transition-colors",
                post.isLiked ? "text-pink-600" : "hover:text-pink-600"
              )}
            >
              <div className={cn(
                "p-2 rounded-full",
                post.isLiked ? "" : "group-hover/like:bg-pink-600/10"
              )}>
                <motion.div
                  whileTap={{ scale: 1.5 }}
                >
                  <Heart className={cn("h-4 w-4", post.isLiked && "fill-current")} />
                </motion.div>
              </div>
              <span className="text-sm">{post.likes || ""}</span>
            </div>

            <div className="flex items-center gap-1 group/stat hover:text-primary transition-colors">
              <div className="p-2 rounded-full group-hover/stat:bg-primary/10">
                <BarChart2 className="h-4 w-4" />
              </div>
              <span className="text-sm">{post.views || ""}</span>
            </div>

            <div className="flex items-center gap-1 group/share hover:text-primary transition-colors">
              <div className="p-2 rounded-full group-hover/share:bg-primary/10">
                <Share className="h-4 w-4" />
              </div>
            </div>

            <div 
              onClick={(e) => {
                e.stopPropagation();
                store.toggleBookmark(post.id);
              }}
              className={cn(
                "flex items-center gap-1 group/bookmark transition-colors",
                store.bookmarkedIds.includes(post.id) ? "text-primary" : "hover:text-primary"
              )}
            >
              <div className="p-2 rounded-full group-hover/bookmark:bg-primary/10">
                <Bookmark className={cn("h-4 w-4", store.bookmarkedIds.includes(post.id) && "fill-current")} />
              </div>
            </div>
          </div>

          {/* Collapsible Comments Section */}
          <AnimatePresence>
            {showComments && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="mt-4 pt-2 flex flex-col gap-4 overflow-hidden"
              >
                {/* Add Comment Input */}
                <div className="flex gap-3 items-center">
                  <div className="h-8 w-8 relative rounded-full overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800">
                    <Image src={store.currentUser.avatar} fill className="object-cover" alt="User avatar" />
                  </div>
                  <div className="flex-1 flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Post your reply"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddComment();
                        }
                      }}
                      className="bg-transparent border rounded-full px-4 py-1.5 text-sm outline-none flex-1 text-[var(--foreground)] border-neutral-200 dark:border-neutral-800 focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                    <button 
                      onClick={handleAddComment}
                      disabled={!commentText.trim()}
                      className="primary-button py-1.5 px-4 text-xs disabled:opacity-50"
                    >
                      Reply
                    </button>
                  </div>
                </div>

                {/* Comments List */}
                {post.comments.length > 0 && (
                  <div className="flex flex-col gap-3 max-h-[250px] overflow-y-auto pr-1 mt-2">
                    {post.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3 text-sm items-start py-2 border-b border-neutral-100 dark:border-neutral-900 last:border-none">
                        <Link href={`/profile/${comment.userId}`} className="h-7 w-7 relative rounded-full overflow-hidden flex-shrink-0 bg-neutral-200 dark:bg-neutral-800 block">
                          <Image src={comment.userAvatar} fill className="object-cover" alt={comment.userName} />
                        </Link>
                        <div className="flex-1 min-w-0 flex flex-col">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-xs truncate">{comment.userName}</span>
                            <span className="text-secondary text-[10px] truncate">{comment.userHandle}</span>
                          </div>
                          <p className="text-xs text-[var(--foreground)] mt-1 whitespace-pre-wrap leading-relaxed">{comment.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
