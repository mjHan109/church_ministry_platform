"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Music, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { can, mockDevUser } from "@/lib/rbac/can";
import { t, type Locale } from "@/lib/i18n/messages";

const items = [
  { href: "/dashboard", labelKey: "nav.dashboard" as const, icon: LayoutDashboard },
  { href: "/worship/setlists", labelKey: "nav.worship" as const, icon: Music, permission: "setlists:read" as const },
];

type MobileNavProps = {
  locale?: Locale;
};

export function MobileNav({ locale = "ko" }: MobileNavProps) {
  const pathname = usePathname();
  const { permissions } = mockDevUser;

  const visible = items.filter(
    (item) => !item.permission || can(permissions, item.permission),
  );

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex max-w-lg items-stretch justify-around">
        {visible.map(({ href, labelKey, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex min-h-14 min-w-16 flex-1 flex-col items-center justify-center gap-1 text-xs",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon className="size-5" aria-hidden />
              {t(locale, labelKey)}
            </Link>
          );
        })}
        <Link
          href="/worship/setlists"
          className="flex min-h-14 min-w-16 flex-1 flex-col items-center justify-center gap-1 text-xs text-primary"
          aria-label={t(locale, "worship.setlists.addSong")}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Plus className="size-5" />
          </span>
        </Link>
      </div>
    </nav>
  );
}
