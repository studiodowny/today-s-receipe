"use client";

import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="w-full px-6 h-16 flex items-center justify-between">

        {/* 로고 */}
        <Link href="/" className="flex items-center gap-3.5 shrink-0">
          <Image
            src="/logo2.png"
            alt="EAT WHAT logo"
            width={40}
            height={40}
            className="rounded-xl"
          />
          <span className="font-pretendard text-base font-semibold text-slate-900 dark:text-white tracking-tight">
            EAT WHAT
          </span>
        </Link>

        {/* 네비게이션 링크 */}
        <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors duration-200 ease-out"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Get Started 버튼 */}
        <Link
          href="#get-started"
          className="shrink-0 border border-slate-300 dark:border-white/30 text-slate-700 dark:text-white text-xs font-medium px-3.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 hover:scale-[1.03] transition-all duration-200 ease-out"
        >
          Get Started
        </Link>

      </div>
    </header>
  );
}
