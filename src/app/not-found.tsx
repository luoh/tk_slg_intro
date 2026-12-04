import Link from "next/link";
import { IconSwords } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="fade-up flex min-h-[50vh] flex-col items-center justify-center text-center">
      <IconSwords width={40} height={40} className="text-line-strong" />
      <p className="mt-4 font-display text-2xl font-bold">此卷尚未装订</p>
      <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-ink-faint">
        你翻到的这一页在书库中不存在，可能条目已被移除或链接有误。
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md bg-cinnabar px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-cinnabar-deep"
      >
        回到封面
      </Link>
    </div>
  );
}
