"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Music, Users, UserPlus, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { can, mockDevUser } from "@/lib/rbac/can";
import { t, type Locale } from "@/lib/i18n/messages";

const navItems = [
  {
    href: "/dashboard",
    labelKey: "nav.dashboard" as const,
    icon: LayoutDashboard,
    permission: null,
  },
  {
    href: "/worship/setlists",
    labelKey: "nav.worship" as const,
    icon: Music,
    permission: "setlists:read" as const,
  },
  {
    href: "/cells",
    labelKey: "nav.cells" as const,
    icon: Users,
    permission: "attendance.cell:create" as const,
  },
  {
    href: "/newcomers",
    labelKey: "nav.newcomers" as const,
    icon: UserPlus,
    permission: "visitors:read" as const,
  },
  {
    href: "/admin",
    labelKey: "nav.admin" as const,
    icon: Settings,
    permission: "tenant.settings:read" as const,
  },
];

type SidebarProps = {
  locale?: Locale;
  className?: string;
};

export function Sidebar({ locale = "ko", className }: SidebarProps) {
  const pathname = usePathname();
  const { permissions } = mockDevUser;

  const visibleItems = navItems.filter(
    (item) => !item.permission || can(permissions, item.permission),
  );

  return (
    <aside
      className={cn(
        "hidden w-64 shrink-0 border-r bg-sidebar lg:block",
        className,
      )}
    >
      <div className="flex h-14 items-center border-b px-4">
        <span className="font-semibold text-sidebar-foreground">
          {t(locale, "app.name")}
        </span>
      </div>
      <nav className="flex flex-col gap-1 p-3" aria-label="Main navigation">
        {visibleItems.map(({ href, labelKey, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {t(locale, labelKey)}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
