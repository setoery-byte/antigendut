"use client";

interface TopBarProps {
  title: string;
}

export default function TopBar({ title }: TopBarProps) {
  return (
    <header className="flex justify-between items-center w-full px-6 md:px-8 py-4 bg-surface/80 backdrop-blur-xl sticky top-0 z-50 shadow-[0_16px_32px_-12px_rgba(39,23,28,0.04)]">
      <div className="flex items-center md:hidden">
        <h1 className="text-2xl font-black tracking-widest text-primary font-headline uppercase">
          ANTIGENDUT
        </h1>
      </div>
      <div className="hidden md:block flex-1">
        <h2 className="font-headline text-xl text-on-surface font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      <div className="flex items-center space-x-3">
        <button className="p-2 rounded-full hover:bg-primary-container/10 transition-colors text-primary">
          <span className="material-symbols-outlined">notifications_active</span>
        </button>
        <button className="p-2 rounded-full hover:bg-primary-container/10 transition-colors text-primary">
          <span className="material-symbols-outlined">account_circle</span>
        </button>
      </div>
    </header>
  );
}
