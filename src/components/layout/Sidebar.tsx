"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  Search, 
  Bell, 
  Mail, 
  User, 
  MoreHorizontal, 
  Plus,
  Hash,
  Bookmark,
  Moon,
  Sun
} from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useNexusStore } from "@/lib/store";

const NAV_ITEMS = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Explore", icon: Hash, href: "/explore" },
  { label: "Notifications", icon: Bell, href: "/notifications" },
  { label: "Messages", icon: Mail, href: "/messages" },
  { label: "Bookmarks", icon: Bookmark, href: "/bookmarks" },
  { label: "Profile", icon: User, href: "/profile/me" },
];

export default function Sidebar() {
  const store = useNexusStore();
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <div className="flex flex-col h-full justify-between py-4">
      <div className="flex flex-col gap-2">
        {/* Logo */}
        <Link href="/" className="p-3 w-fit rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
          <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current text-primary" aria-hidden="true">
            <g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g>
          </svg>
        </Link>

        {/* Nav Items */}
        <nav className="flex flex-col mt-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "sidebar-item",
                  isActive && "font-bold"
                )}
              >
                <Icon className="h-7 w-7" />
                <span className="hidden xl:block">{item.label}</span>
              </Link>
            );
          })}
          
          <button
            onClick={toggleTheme}
            className="sidebar-item"
          >
            {mounted && resolvedTheme === "dark" ? <Sun className="h-7 w-7" /> : <Moon className="h-7 w-7" />}
            <span className="hidden xl:block">Display</span>
          </button>
        </nav>

        {/* Post Button */}
        <button className="hidden xl:flex primary-button mt-4 justify-center items-center w-full shadow-lg">
          Post
        </button>
        <button className="xl:hidden primary-button mt-4 p-3 rounded-full">
          <Plus className="h-6 w-6" />
        </button>
      </div>

      {/* User Mini Profile */}
      <Link href="/profile/me" className="flex items-center gap-3 p-3 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer mb-4">
        <div className="h-10 w-10 relative rounded-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 flex-shrink-0">
          <Image 
            src={store.currentUser.avatar} 
            alt="Avatar" 
            fill
            className="object-cover"
          />
        </div>
        <div className="hidden xl:block flex-1 min-w-0">
          <p className="font-bold truncate">{store.currentUser.name}</p>
          <p className="text-secondary text-sm truncate">{store.currentUser.handle}</p>
        </div>
        <MoreHorizontal className="hidden xl:block h-5 w-5 text-secondary flex-shrink-0" />
      </Link>
    </div>
  );
}
