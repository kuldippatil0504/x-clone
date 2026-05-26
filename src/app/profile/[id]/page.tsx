"use client";

import { useNexusStore } from "@/lib/store";
import PostCard from "@/components/feed/PostCard";
import { ArrowLeft, Calendar, MapPin, Link as LinkIcon, BadgeCheck, MoreHorizontal, Mail, X, Camera } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// AVATAR_PRESETS deleted to enforce a single premium unified default profile picture.

const COVER_PRESETS = [
  { name: "Geometric", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&h=300&fit=crop&q=80" },
  { name: "Neon Code", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1000&h=300&fit=crop&q=80" },
  { name: "Space", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&h=300&fit=crop&q=80" },
  { name: "Gradient", url: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1000&h=300&fit=crop&q=80" },
];

export default function ProfilePage() {
  const params = useParams();
  const id = (params?.id as string) || "me";
  const store = useNexusStore();
  
  const [activeTab, setActiveTab] = useState('Posts');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [hoveredFollow, setHoveredFollow] = useState(false);

  // Form states for profile editing
  const [editName, setEditName] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editWebsite, setEditWebsite] = useState("");
  const [editAvatar, setEditAvatar] = useState("");
  const [editCover, setEditCover] = useState("");

  const user = store.users[id] || (id === "me" ? store.currentUser : null);

  // Initialize edit form states
  useEffect(() => {
    if (user) {
      setEditName(user.name);
      setEditBio(user.bio);
      setEditLocation(user.location);
      setEditWebsite(user.website);
      setEditAvatar(user.avatar);
      setEditCover(user.cover);
    }
  }, [user, isEditModalOpen]);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen py-20 text-center">
        <h2 className="text-3xl font-extrabold mb-2">User not found</h2>
        <p className="text-secondary max-w-sm mb-6">
          This account doesn’t exist. Try searching for another one.
        </p>
        <Link href="/" className="primary-button">
          Go Home
        </Link>
      </div>
    );
  }

  // Get correct posts for tab
  const allUserPosts = store.posts.filter(p => p.userId === user.id);
  const likedPosts = store.posts.filter(p => p.isLiked);
  const mediaPosts = allUserPosts.filter(p => p.image);

  let tabPosts = allUserPosts;
  if (activeTab === 'Likes') {
    tabPosts = likedPosts;
  } else if (activeTab === 'Media') {
    tabPosts = mediaPosts;
  } else if (activeTab === 'Replies') {
    // Show posts with replies by this user
    tabPosts = store.posts.filter(p => p.comments.some(c => c.userId === user.id));
  }

  const handleSaveProfile = () => {
    store.updateProfile({
      name: editName,
      bio: editBio,
      location: editLocation,
      website: editWebsite,
      avatar: '/default-avatar.svg', // Enforce premium default avatar
      cover: editCover,
    });
    setIsEditModalOpen(false);
  };

  const isCurrentUser = user.id === store.currentUser.id || id === 'me';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-[var(--background)]/80 backdrop-blur-md z-10 border-b px-4 py-2 flex items-center gap-8">
        <Link href="/" className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <div className="flex items-center gap-1">
            <h1 className="text-xl font-bold truncate max-w-[200px]">{user.name}</h1>
            <BadgeCheck className="h-5 w-5 text-primary fill-current flex-shrink-0" />
          </div>
          <p className="text-secondary text-sm">{allUserPosts.length} posts</p>
        </div>
      </div>

      {/* Hero / Cover */}
      <div className="relative">
        <div className="h-48 md:h-52 bg-neutral-200 dark:bg-neutral-800 overflow-hidden relative">
          {user.cover && (
            <Image src={user.cover} alt="Cover" fill className="object-cover" />
          )}
        </div>
        
        {/* Avatar position */}
        <div className="absolute -bottom-16 left-4">
          <div className="p-1.5 bg-[var(--background)] rounded-full">
            <div className="h-24 w-24 md:h-32 md:w-32 relative rounded-full overflow-hidden border-4 border-[var(--background)] bg-neutral-100 dark:bg-neutral-900">
              <Image 
                src={user.avatar} 
                fill
                className="object-cover" 
                alt={user.name} 
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end p-4 gap-2 h-16 items-center">
          <button className="p-2 border rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
            <MoreHorizontal className="h-5 w-5" />
          </button>
          
          {!isCurrentUser && (
            <Link href={`/messages?userId=${user.id}`} className="p-2 border rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors block">
              <Mail className="h-5 w-5" />
            </Link>
          )}

          {isCurrentUser ? (
            <button 
              onClick={() => setIsEditModalOpen(true)}
              className="border font-bold py-2 px-4 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors text-sm cursor-pointer"
            >
              Edit profile
            </button>
          ) : (
            <button 
              onClick={() => store.toggleFollow(user.id)}
              onMouseEnter={() => setHoveredFollow(true)}
              onMouseLeave={() => setHoveredFollow(false)}
              className={cn(
                "font-bold py-2 px-4 rounded-full transition-all duration-200 text-sm w-28 text-center cursor-pointer",
                store.followedUserIds.includes(user.id)
                  ? "border border-neutral-300 dark:border-neutral-700 bg-transparent text-foreground hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20 dark:hover:text-red-400 dark:hover:border-red-900/30"
                  : "bg-foreground text-background hover:opacity-90"
              )}
            >
              {store.followedUserIds.includes(user.id) 
                ? (hoveredFollow ? "Unfollow" : "Following") 
                : "Follow"
              }
            </button>
          )}
        </div>
      </div>

      {/* Info Card */}
      <div className="mt-12 px-4 flex flex-col gap-3">
        <div>
          <div className="flex items-center gap-1">
            <h2 className="text-2xl font-extrabold truncate max-w-[300px]">{user.name}</h2>
            <BadgeCheck className="h-5 w-5 text-primary fill-current flex-shrink-0" />
          </div>
          <p className="text-secondary">{user.handle}</p>
        </div>

        <p className="text-base whitespace-pre-wrap">{user.bio}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-secondary text-sm">
          {user.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate max-w-[150px]">{user.location}</span>
            </div>
          )}
          {user.website && (
            <div className="flex items-center gap-1">
              <LinkIcon className="h-4 w-4 flex-shrink-0" />
              <span className="text-primary hover:underline cursor-pointer truncate max-w-[180px]">{user.website}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4 flex-shrink-0" />
            <span>Joined {user.joinedDate}</span>
          </div>
        </div>

        <div className="flex gap-4 text-sm">
          <span className="flex gap-1 hover:underline cursor-pointer">
            <b className="text-foreground">{user.following}</b>
            <span className="text-secondary">Following</span>
          </span>
          <span className="flex gap-1 hover:underline cursor-pointer">
            <b className="text-foreground">{user.followers}</b>
            <span className="text-secondary">Followers</span>
          </span>
        </div>
      </div>

      {/* Tabs list */}
      <div className="flex border-b mt-4 overflow-x-auto no-scrollbar">
        {['Posts', 'Replies', 'Media', 'Likes'].map((tab) => (
          <button 
            key={tab} 
            onClick={() => setActiveTab(tab)}
            className="flex-shrink-0 px-6 py-4 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors text-sm font-bold relative"
          >
            <span className={activeTab === tab ? "text-foreground" : "text-secondary"}>
              {tab}
            </span>
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full mx-4" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Contents Posts list */}
      <div className="flex flex-col mb-10">
        {tabPosts.length > 0 ? (
          tabPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))
        ) : (
          <div className="py-20 text-center">
            <p className="text-secondary font-medium">No posts found in this tab.</p>
          </div>
        )}
      </div>

      {/* High Fidelity Edit Profile Modal */}
      <AnimatePresence>
        {isEditModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop blur */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-[var(--background)] rounded-2xl shadow-2xl border max-h-[90vh] overflow-y-auto flex flex-col z-10"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-[var(--background)]/90 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setIsEditModalOpen(false)}
                    className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  <h2 className="text-xl font-bold">Edit Profile</h2>
                </div>
                <button 
                  onClick={handleSaveProfile}
                  className="bg-foreground text-background font-bold py-1.5 px-6 rounded-full hover:opacity-90 transition-opacity text-sm"
                >
                  Save
                </button>
              </div>

              {/* Form Content */}
              <div className="flex-1 p-4 flex flex-col gap-6">
                {/* Media Customizers */}
                <div>
                  <label className="text-xs font-bold text-secondary uppercase tracking-wider block mb-2">Customize Assets</label>
                  
                  {/* Banner Presets */}
                  <div className="mb-4">
                    <p className="text-sm font-medium mb-2">Cover Theme</p>
                    <div className="grid grid-cols-4 gap-2">
                      {COVER_PRESETS.map((preset, idx) => (
                        <button
                          key={idx}
                          onClick={() => setEditCover(preset.url)}
                          className={cn(
                            "h-12 rounded-lg overflow-hidden border-2 relative transition-all",
                            editCover === preset.url ? "border-primary scale-[1.02]" : "border-transparent"
                          )}
                        >
                          <Image src={preset.url} fill alt={preset.name} className="object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Avatar Preset Section Removed to Enforce Slate default-avatar.svg */}
                </div>

                <hr className="border-neutral-200 dark:border-neutral-800" />

                {/* Form Fields */}
                <div className="flex flex-col gap-4">
                  {/* Name field */}
                  <div className="relative border rounded-lg p-2 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                    <span className="text-xs text-secondary font-medium">Name</span>
                    <input 
                      type="text" 
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      maxLength={50}
                      className="w-full bg-transparent border-none outline-none text-base mt-1 text-[var(--foreground)]"
                    />
                  </div>

                  {/* Bio field */}
                  <div className="relative border rounded-lg p-2 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                    <span className="text-xs text-secondary font-medium">Bio</span>
                    <textarea 
                      value={editBio}
                      onChange={(e) => setEditBio(e.target.value)}
                      maxLength={160}
                      rows={3}
                      className="w-full bg-transparent border-none outline-none text-base mt-1 resize-none text-[var(--foreground)]"
                    />
                  </div>

                  {/* Location field */}
                  <div className="relative border rounded-lg p-2 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                    <span className="text-xs text-secondary font-medium">Location</span>
                    <input 
                      type="text" 
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      maxLength={30}
                      className="w-full bg-transparent border-none outline-none text-base mt-1 text-[var(--foreground)]"
                    />
                  </div>

                  {/* Website field */}
                  <div className="relative border rounded-lg p-2 focus-within:ring-1 focus-within:ring-primary focus-within:border-primary transition-all">
                    <span className="text-xs text-secondary font-medium">Website</span>
                    <input 
                      type="text" 
                      value={editWebsite}
                      onChange={(e) => setEditWebsite(e.target.value)}
                      maxLength={50}
                      className="w-full bg-transparent border-none outline-none text-base mt-1 text-[var(--foreground)]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
