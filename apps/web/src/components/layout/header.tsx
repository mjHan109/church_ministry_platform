"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Sidebar } from "@/components/layout/sidebar";
import { t, type Locale } from "@/lib/i18n/messages";
import { mockDevUser } from "@/lib/rbac/can";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type HeaderProps = {
  locale?: Locale;
};

export function Header({ locale = "ko" }: HeaderProps) {
  const initials = mockDevUser.displayName.slice(0, 2);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b bg-background px-4 lg:px-6">
      <Sheet>
        <SheetTrigger
          className="lg:hidden"
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
            />
          }
        >
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="border-b p-4">
            <SheetTitle>{t(locale, "app.name")}</SheetTitle>
          </SheetHeader>
          <div className="p-3">
            <Sidebar locale={locale} className="!block !w-full !border-0" />
          </div>
        </SheetContent>
      </Sheet>

      <div className="flex flex-1 items-center justify-between">
        <div className="lg:hidden">
          <Link href="/dashboard" className="font-semibold">
            {t(locale, "app.name")}
          </Link>
          <p className="text-xs text-muted-foreground">
            {t(locale, "app.tagline")}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Avatar className="size-8">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <span className="hidden text-sm sm:inline">
            {mockDevUser.displayName}
          </span>
        </div>
      </div>
    </header>
  );
}
