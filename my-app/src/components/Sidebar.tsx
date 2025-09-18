"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/config/nav";
import { useState } from "react";

export default function Sidebar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <aside className="sticky top-0 h-screen border-r border-black/10 bg-white text-gray-900 w-64 hidden md:flex md:flex-col">
      <div className="px-4 py-5 border-b border-black/10">
        <Link href="/" className="block font-semibold tracking-wide uppercase text-sm focus:outline-none focus:ring-2 focus:ring-black/30">
          csmju 397
        </Link>
      </div>
      <nav aria-label="Main" className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    "block px-3 py-2 rounded text-sm tracking-wide transition-colors focus:outline-none focus:ring-2 focus:ring-black/30 " +
                    (active
                      ? "font-semibold bg-black/5"
                      : "hover:bg-black/5")
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="px-6 py-4 border-t text-xs text-gray-500">© {new Date().getFullYear()}</div>
    </aside>
  );
}

export function MobileTopbar() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden sticky top-0 z-40 border-b border-black/10 bg-white">
      <div className="px-3 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-wide uppercase text-sm">csmju 397</Link>
        <button
          className="px-2 py-1 rounded hover:bg-black/5"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="px-2 pb-3">
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={
                  "block px-3 py-2 rounded text-sm " +
                  (active ? "font-semibold bg-black/5" : "hover:bg-black/5")
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </div>
  );
}
