"use client";

import type { ReactNode } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Bell,
  CircleHelp,
  Settings2,
  User,
} from "lucide-react";

const navItems = [
  {
    label: "dashboard",
    href: "/dashboard",
  },
  {
    label: "upload",
    href: "/upload",
  },
  {
    label: "workbench",
    href: "/workbench",
  },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <header className="h-14 border-b border-zinc-900 px-8 flex items-center justify-between shrink-0">

      {/* LEFT */}
      <div className="flex items-center">

        {/* BRAND */}
        <div className="flex items-center gap-2 pr-8">
          <span className="text-base font-medium tracking-[-0.06em] text-white">
            &gt;fy/
          </span>
        </div>

        {/* DIVIDER */}
        <div className="w-px h-5 bg-zinc-800 mr-8" />

        {/* NAV */}
        <nav className="flex items-center gap-8">

          {navItems.map((item) => {
            const isActive =
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`cursor-pointer text-xs uppercase tracking-[0.18em] transition font-medium ${
                  isActive
                    ? "text-white"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-5 text-zinc-500">

        <IconButton>
          <CircleHelp className="w-4 h-4" />
        </IconButton>

        <IconButton>
          <span className="text-sm font-medium">
            A/a
          </span>
        </IconButton>

        <IconButton>
          <span className="text-xs uppercase tracking-[0.12em]">
            EN
          </span>
        </IconButton>

        <IconButton>
          <Settings2 className="w-4 h-4" />
        </IconButton>

        <IconButton>
          <div className="relative">

            <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-green-400" />

            <Bell className="w-4 h-4" />
          </div>
        </IconButton>

        <IconButton>
          <User className="w-4 h-4" />
        </IconButton>
      </div>
    </header>
  );
}

function IconButton({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <button
      className="cursor-pointer hover:text-white transition"
    >
      {children}
    </button>
  );
}
