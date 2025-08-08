"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Stethoscope, BookOpen, BellRing, User, ClipboardPlus } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/consult", label: "Consult", icon: Stethoscope },
  { href: "/symptom-checker", label: "Symptoms", icon: ClipboardPlus },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/tracker", label: "Tracker", icon: BellRing },
  { href: "/profile", label: "Profile", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-10 w-full border-t bg-background/80 backdrop-blur-sm">
      <div className="mx-auto grid max-w-md grid-cols-6 items-center px-2 h-16">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={label}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-md p-2 text-xs font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
