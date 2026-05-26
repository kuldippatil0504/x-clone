"use client";

import { useNexusStore } from "@/lib/store";
import { Settings, Bell, Heart, User, Star } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";

const NOTIFICATIONS = [
  {
    type: 'like',
    user: 'Elon Musk',
    avatar: '/default-avatar.svg',
    content: 'liked your post',
    post: 'Building the future of social networking with Next.js...',
    time: '2h',
    icon: <Heart className="h-8 w-8 text-pink-600 fill-current" />
  },
  {
    type: 'follow',
    user: 'Vercel',
    avatar: '/default-avatar.svg',
    content: 'followed you',
    time: '4h',
    icon: <User className="h-8 w-8 text-primary fill-current" />
  },
  {
    type: 'verified',
    user: 'Nexus Official',
    avatar: '/default-avatar.svg',
    content: 'sent a system update',
    post: 'Check out the new features in Nexus X!',
    time: '1d',
    icon: <Star className="h-8 w-8 text-yellow-500 fill-current" />
  }
];

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState('All');

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-[var(--background)]/80 backdrop-blur-md z-10 border-b">
        <div className="flex px-4 py-4 items-center justify-between">
          <h1 className="text-xl font-bold">Notifications</h1>
          <button className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
            <Settings className="h-5 w-5" />
          </button>
        </div>
        <div className="flex">
          {['All', 'Verified', 'Mentions'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-4 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors relative"
            >
              <span className={cn(
                "font-bold text-sm",
                activeTab === tab ? "text-foreground" : "text-secondary"
              )}>
                {tab}
              </span>
              {activeTab === tab && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex flex-col">
        {NOTIFICATIONS.map((notif, i) => (
          <div key={i} className="p-4 border-b hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors cursor-pointer flex gap-3">
            <div className="mt-1">
              {notif.icon}
            </div>
            <div className="flex flex-col gap-2">
              <div className="h-8 w-8 relative rounded-full overflow-hidden">
                <Image src={notif.avatar} alt={notif.user} fill className="object-cover" />
              </div>
              <p className="text-sm">
                <span className="font-bold">{notif.user}</span> {notif.content}
              </p>
              {notif.post && (
                <p className="text-secondary text-sm line-clamp-2">{notif.post}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
