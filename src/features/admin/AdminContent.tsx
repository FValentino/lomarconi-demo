"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The admin layout scrolls inside this container (the sidebar stays fixed). The browser only
// resets window scroll on navigation, not container scroll, so scrolling to top on every route
// change keeps each admin page starting at its beginning.
export function AdminContent({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div ref={scrollRef} className="min-w-0 lg:overflow-y-auto lg:overscroll-contain">
      {children}
    </div>
  );
}