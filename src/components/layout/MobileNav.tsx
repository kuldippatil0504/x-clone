"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Bell, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const MOBILE_NAV = [
  { icon: Home, href: "/" },
  { icon: Search, href: "/explore" },
  { icon: Bell, href: "/notifications" },
  { icon: Mail, href: "/messages" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-[var(--background)]/80 backdrop-blur-md border-t flex justify-between px-6 py-3 z-50">
      {MOBILE_NAV.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "p-2 rounded-full transition-colors",
              isActive ? "text-foreground" : "text-secondary"
            )}
          >
            <Icon className={cn("h-7 w-7", isActive && "fill-current")} />
          </Link>
        );
      })}
    </div>
  );
}
