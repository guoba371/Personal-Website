"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationItem = { label: string; href: string };

export function DesktopNav({ navigation }: { navigation: readonly NavigationItem[] }) {
  const pathname = usePathname();
  const currentPath = pathname.replace(/\/+$/, "") || "/";

  return (
    <nav className="desktop-nav" aria-label="主导航">
      {navigation.map((item) => (
        <Link key={item.href} href={item.href} aria-current={currentPath === item.href ? "page" : undefined}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
