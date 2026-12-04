"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";
import { IconGamepad } from "@/components/icons";
import { SearchBox } from "@/components/SearchBox";

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden lg:flex fixed inset-y-0 left-0 w-[272px] flex-col border-r border-line bg-paper-deep/70 backdrop-blur">
      <Link href="/" className="book-spine relative flex items-center gap-3 px-5 pt-5 pb-4 border-b border-line">
        <span className="grid size-9 place-items-center rounded-md bg-cinnabar text-paper shadow-sm">
          <IconGamepad width={20} height={20} />
        </span>
        <span>
          <span className="block font-display text-[15px] font-bold tracking-wide">三国志·战略版</span>
          <span className="block text-[11px] text-ink-faint tracking-[0.2em]">知 识 库 · 离 线 版</span>
        </span>
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="px-2 pb-2 text-[11px] font-semibold tracking-[0.3em] text-ink-faint">目 录</p>
        <ul className="space-y-1">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    "group flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors " +
                    (active
                      ? "bg-cinnabar/10 text-cinnabar-deep"
                      : "text-ink-soft hover:bg-ink/5 hover:text-ink")
                  }
                >
                  <span
                    className={
                      "grid size-8 shrink-0 place-items-center rounded-md border transition-colors " +
                      (active
                        ? "border-cinnabar/30 bg-cinnabar text-paper"
                        : "border-line bg-card text-ink-faint group-hover:text-ink-soft")
                    }
                  >
                    <Icon width={16} height={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-semibold leading-tight">{item.label}</span>
                    <span className="block truncate text-[11px] text-ink-faint">{item.sub}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-line px-5 py-4 text-[11px] leading-relaxed text-ink-faint">
        <p className="font-semibold text-ink-soft">数据来源</p>
        <p>灵犀互娱官方数据站 · 全量离线存档</p>
        <p className="mt-1">武将立绘、装备图标均已本地化</p>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  return (
    <div className="lg:hidden sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="px-4 pt-2.5">
        <SearchBox />
      </div>
      <div className="flex items-center gap-2 overflow-x-auto px-4 py-2.5">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="grid size-7 place-items-center rounded-md bg-cinnabar text-paper">
            <IconGamepad width={15} height={15} />
          </span>
          <span className="font-display text-sm font-bold">三国志·战略版</span>
        </Link>
        <span className="mx-1 h-5 w-px shrink-0 bg-line-strong" />
        {NAV.slice(1).map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                "flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold " +
                (active
                  ? "border-cinnabar/40 bg-cinnabar/10 text-cinnabar-deep"
                  : "border-line bg-card text-ink-soft")
              }
            >
              <Icon width={13} height={13} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
