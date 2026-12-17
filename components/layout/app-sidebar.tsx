"use client";

import { LayoutDashboard, LogOut, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { removeToken } from "@/lib/auth";

const navigation = [
  {
    label: "Overview",
    href: "/overview",
    icon: LayoutDashboard,
  },
  {
    label: "Crowd Entries",
    href: "/entries",
    icon: Users,
  },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const handleLogout = () => {
    removeToken();
    router.replace("/login");
  };
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col bg-[#172D2D] text-white md:flex">
      <div className="flex h-20 items-center border-b border-white/10 px-6">
        <Link href="/overview">Kloudspot</Link>
      </div>
      <nav className="flex-1 space-y-2 px-3 py-8">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-white/40">
          Workspace
        </p>

        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              href={item.href}
              key={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#075D58] text-white"
                  : "text-white/65 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-3">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm text-white/80 transition hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
