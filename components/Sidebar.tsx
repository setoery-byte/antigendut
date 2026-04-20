"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "grid_view" },
  { href: "/entry", label: "Daily Entry", icon: "add_circle" },
  { href: "/history", label: "History", icon: "calendar_today" },
  { href: "/trends", label: "Trends", icon: "show_chart" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex flex-col h-screen w-72 bg-[#F9EDF0] py-10 px-6 flex-shrink-0 fixed left-0 top-0 z-40">
      {/* Brand */}
      <div className="flex flex-col items-start mb-10">
        <h1 className="text-primary font-black uppercase tracking-tighter text-2xl font-headline leading-tight">
          ANTIGENDUT
        </h1>
        <p className="font-body text-sm text-on-surface-variant mt-1 opacity-70">
          Premium Health Tracking
        </p>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-300 font-headline text-[15px] ${
                isActive
                  ? "bg-surface-container-high text-primary font-extrabold border-r-4 border-primary"
                  : "text-on-surface-variant hover:translate-x-1 hover:text-on-surface"
              }`}
            >
              <span
                className={`material-symbols-outlined ${
                  isActive ? "fill-icon text-primary" : ""
                }`}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-auto pt-6">
        <Link
          href="/entry"
          className="block w-full py-4 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-label text-sm font-bold shadow-[0_16px_32px_-12px_rgba(39,23,28,0.15)] hover:opacity-90 transition-opacity text-center"
        >
          Log Meal
        </Link>
      </div>
    </nav>
  );
}
