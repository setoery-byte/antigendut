"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home", icon: "grid_view" },
  { href: "/entry", label: "Add", icon: "add_circle" },
  { href: "/history", label: "History", icon: "calendar_today" },
  { href: "/trends", label: "Trends", icon: "show_chart" },
];

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/90 backdrop-blur-2xl border-t border-outline-variant/15 px-2 pb-[env(safe-area-inset-bottom)]">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 rounded-xl transition-all duration-300 ${
                isActive
                  ? "text-primary"
                  : "text-on-surface-variant/50"
              }`}
            >
              {item.href === "/entry" ? (
                <span className="w-12 h-12 -mt-6 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-[0_8px_24px_-6px_rgba(185,0,100,0.4)]">
                  <span className="material-symbols-outlined text-white text-2xl">
                    add
                  </span>
                </span>
              ) : (
                <span
                  className={`material-symbols-outlined text-2xl ${
                    isActive ? "fill-icon" : ""
                  }`}
                >
                  {item.icon}
                </span>
              )}
              <span className="text-[10px] font-label font-semibold">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
