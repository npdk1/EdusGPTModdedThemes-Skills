"use client";

import { ThemeArtwork } from "@/components/icons/ThemeArtwork";
import { IllustratedIcon, type IllustratedIconName } from "@/components/icons/IllustratedIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { HelpCircle } from "@/components/icons/UiIcons";
import { AiKeyBadge } from "./AiKeyBadge";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeSwitch } from "./ThemeSwitch";
import { MenuGlyph } from "./MenuGlyph";
import { useCopy, useLang } from "@/i18n/provider";
import { getActiveLessonId } from "@/lib/lesson/storage";
import { getStudentProfile, type StudentProfile, STUDENT_PROFILE_CHANGED_EVENT } from "@/lib/student/profile";
import { StudentProgressModal } from "@/components/student/StudentProgressModal";
import { useTutorial } from "@/components/tutorial/TutorialContext";

const COPY = {
  en: {
    menuTitle: "Categories",
    navOverview: "Overview",
    navLesson: "Lesson player",
    navStudio: "Create Lesson",
    navLibrary: "Library",
    navSetup: "Settings",
    ctaGenerate: "Create lesson",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  vi: {
    menuTitle: "Danh mục",
    navOverview: "Tổng quan",
    navLesson: "Trình phát",
    navStudio: "Tạo Bài Giảng",
    navLibrary: "Thư viện",
    navSetup: "Cài đặt",
    ctaGenerate: "Tạo bài giảng",
    openMenu: "Mở menu",
    closeMenu: "Đóng menu",
  },
};

type CopyKey = keyof typeof COPY.en;

const NAV: { href: string; label: CopyKey; icon: IllustratedIconName }[] = [
  { href: "/?overview=true", label: "navOverview", icon: "home" },
  { href: "/lesson", label: "navLesson", icon: "player" },
  { href: "/studio", label: "navStudio", icon: "create" },
  { href: "/library", label: "navLibrary", icon: "library" },
  { href: "/setup", label: "navSetup", icon: "settings" },
];

export function SiteHeader() {
  const t = useCopy(COPY);
  const lang = useLang();
  const { startTour } = useTutorial();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [activeLessonHref, setActiveLessonHref] = useState("/lesson");
  const [mounted, setMounted] = useState(false);
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(getStudentProfile());
  const [progressModalOpen, setProgressModalOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setStudentProfile(getStudentProfile());
    const handleProfileChange = () => setStudentProfile(getStudentProfile());
    window.addEventListener(STUDENT_PROFILE_CHANGED_EVENT, handleProfileChange);
    return () => window.removeEventListener(STUDENT_PROFILE_CHANGED_EVENT, handleProfileChange);
  }, []);

  // Keep track of active lesson to preserve currently watched lesson when clicking "Trình phát"
  useEffect(() => {
    const activeId = getActiveLessonId();
    if (activeId) {
      setActiveLessonHref(`/lesson?c=${encodeURIComponent(activeId)}`);
    } else {
      setActiveLessonHref("/lesson");
    }
  }, [pathname]);

  const closeDrawer = useCallback(() => {
    const drawer = drawerRef.current;
    if (!drawer?.open || closeTimer.current !== undefined) return;
    setDrawerOpen(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawer.close();
      return;
    }
    closeTimer.current = window.setTimeout(() => {
      closeTimer.current = undefined;
      drawer.close();
    }, 220);
  }, []);

  useEffect(() => {
    closeDrawer();
  }, [closeDrawer, pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [drawerOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink-800/80 bg-ink-950/95 backdrop-blur-xl shadow-xs transition-all">
        <div className="flex h-16 items-center justify-between gap-3 px-3 max-[360px]:gap-1 max-[360px]:px-2 sm:px-5">
          <div className="flex shrink-0 items-center gap-2 max-[360px]:gap-1 sm:gap-3">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => {
                if (drawerRef.current?.open) {
                  closeDrawer();
                  return;
                }
                drawerRef.current?.showModal();
                setDrawerOpen(true);
              }}
              aria-label={drawerOpen ? t.closeMenu : t.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="site-categories"
              className="menu-control"
              data-active={drawerOpen}
            >
              <MenuGlyph expanded={drawerOpen} />
            </button>

            <Link
              href="/library"
              data-tour="logo"
              className="group flex items-center gap-2.5 transition-transform hover:scale-[1.02]"
            >
              <ThemeArtwork
                src="/logo.png"
                alt="Logo EdusGPT"
                width={34}
                height={34}
                className="h-8.5 w-8.5 rounded-xl object-cover shadow-sm ring-1 ring-ink-700/60"
              />
              <span className="flex items-center gap-1.5 leading-tight">
                <span className="text-base font-extrabold tracking-tight text-mist-50 sm:text-lg">
                  EdusGPT
                </span>
                <span className="site-ai-pill rounded bg-sky-500/15 border border-sky-500/30 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300">
                  AI
                </span>
              </span>
            </Link>
          </div>

          {/* Right: Streak & Level, Quick CTA, AiKeyBadge, Locale */}
          <div className="flex shrink-0 items-center justify-end gap-2 max-[360px]:gap-1">
            {/* Student Gamification: Streak & Level */}
            <button
              type="button"
              data-tour="streak"
              onClick={() => setProgressModalOpen(true)}
              className="flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-300 shadow-sm transition-all hover:bg-amber-500/20 hover:scale-105 active:scale-95"
              title={lang === "vi" ? "Chuỗi ngày học tập & Thành tích cá nhân" : "Learning Streak & Achievements"}
            >
              <IllustratedIcon name="streak" className="size-4" />
              <span suppressHydrationWarning>{mounted ? studentProfile.streak : 1}</span>
              <span className="hidden lg:inline text-[10px] text-amber-400/80 font-semibold" suppressHydrationWarning>
                · {lang === "vi" ? `Cấp ${mounted ? studentProfile.level : 1}` : `Lvl ${mounted ? studentProfile.level : 1}`}
              </span>
            </button>

            <div className="hidden sm:block">
              <AiKeyBadge compact />
            </div>
            <div className="hidden md:block">
              <LocaleSwitcher />
            </div>

            <ThemeSwitch />

            <Link
              href="/studio"
              data-tour="header-cta"
              data-study-action=""
              className="hidden items-center gap-1.5 rounded-xl bg-action px-3.5 py-1.5 text-sm font-bold text-on-action shadow-sm transition-colors hover:bg-action-hover active:scale-95 sm:inline-flex"
            >
              <IllustratedIcon name="create" className="size-4" />
              <span>{t.ctaGenerate}</span>
            </Link>
          </div>
        </div>
      </header>

      <StudentProgressModal
        open={progressModalOpen}
        onClose={() => setProgressModalOpen(false)}
      />

      <dialog
        ref={drawerRef}
        id="site-categories"
        aria-labelledby="site-categories-label"
        data-expanded={drawerOpen}
        className="category-drawer"
        onCancel={(event) => {
          event.preventDefault();
          closeDrawer();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
        onClose={() => {
          window.clearTimeout(closeTimer.current);
          closeTimer.current = undefined;
          setDrawerOpen(false);
          if (document.activeElement === document.body) triggerRef.current?.focus();
        }}
      >
        <div className="flex h-full min-h-0 flex-col bg-ink-950 p-3">
          <div className="flex h-12 shrink-0 items-center gap-2 border-b border-ink-800/60 px-3 pb-2">
            <button
              type="button"
              autoFocus
              onClick={closeDrawer}
              aria-label={t.closeMenu}
              className="menu-control"
              data-active={drawerOpen}
            >
              <MenuGlyph expanded={drawerOpen} />
            </button>
            <Link
              href="/library"
              className="flex items-center gap-2"
              onClick={closeDrawer}
            >
              <ThemeArtwork
                src="/logo.png"
                alt="EdusGPT Logo"
                width={28}
                height={28}
                className="h-7 w-7 rounded-lg object-cover"
              />
              <span className="text-base font-bold tracking-tight text-mist-50">
                EdusGPT
              </span>
            </Link>
          </div>

          <nav aria-labelledby="site-categories-label" className="mt-3 flex-1 space-y-1 overflow-y-auto py-1">
            <h2 id="site-categories-label" className="px-3 py-1 text-xs font-semibold text-mist-400">{t.menuTitle}</h2>
            {NAV.map((item) => {
              const isLesson = item.href === "/lesson";
              const targetHref = isLesson ? activeLessonHref : item.href;
              const active =
                item.href.startsWith("/?") || item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={targetHref}
                  onClick={closeDrawer}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-4 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                    active
                      ? "bg-brand-500/15 font-semibold text-brand-200 shadow-xs"
                      : "text-mist-200 hover:bg-ink-850 hover:text-mist-50"
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-ink-700 bg-ink-850">
                    <IllustratedIcon name={item.icon} className="size-7" />
                  </span>
                  <span className="flex-1">{t[item.label]}</span>
                  {active ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Tutorial Walkthrough in Drawer */}
          <div className="py-2">
            <button
              type="button"
              onClick={() => {
                closeDrawer();
                startTour();
              }}
              className="flex w-full items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm font-semibold text-amber-600 dark:text-amber-400 transition-all hover:bg-amber-500/20 active:scale-95"
            >
              <HelpCircle className="h-4 w-4 text-amber-400" />
              <span className="flex-1 text-left">
                {lang === "vi" ? "Hướng dẫn sử dụng (Tutorial)" : "Tutorial Walkthrough"}
              </span>
              <span className="rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold">1 min</span>
            </button>
          </div>

          {/* Drawer Footer */}
          <div className="border-t border-ink-800/80 px-3 pt-3 pb-2 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-mist-400">{lang === "vi" ? "Giao diện" : "Theme"}</span>
              <ThemeSwitch />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-mist-400">{lang === "vi" ? "Ngôn ngữ" : "Language"}</span>
              <LocaleSwitcher compact />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-mist-400">{lang === "vi" ? "Khóa API" : "API Key"}</span>
              <AiKeyBadge compact />
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
