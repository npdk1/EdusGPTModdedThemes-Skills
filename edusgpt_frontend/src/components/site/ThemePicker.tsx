"use client";

import { useId, useRef, useState } from "react";
import { ThemeArtwork } from "@/components/icons/ThemeArtwork";
import { Check, ChevronDown, X } from "@/components/icons/UiIcons";
import { useCopy } from "@/i18n/provider";
import { SAMPLE_ARTWORK } from "@/lib/appearance-artwork";
import { FEATURED_APPEARANCES, EXTRA_APPEARANCES, ACTION_ANIME_APPEARANCES, MUSIC_APPEARANCES, SPOTLIGHT_APPEARANCES, INK_ANIME_APPEARANCES, AI_APPEARANCES, type Appearance, type Theme } from "@/lib/theme";

const COPY = {
  en: {
    browse: "Browse themes", title: "Theme gallery", cancel: "Close gallery", apply: "Apply theme",
    current: "In use", preview: "Preview lighting", dark: "Dark", light: "Light",
    study: "EdusGPT and study", ai: "AI Studio", adventure: "Naruto and One Piece", anime: "Demon Slayer and Jujutsu Kaisen",
    music: "Music anime", ink: "Black anime themes", spotlight: "Anime spotlight", sample: "Sample lesson", sampleAlt: "Preview of the mascot and lesson board",
  },
  vi: {
    browse: "Duyệt chủ đề", title: "Thư viện chủ đề", cancel: "Đóng thư viện", apply: "Áp dụng chủ đề",
    current: "Đang dùng", preview: "Chế độ xem trước", dark: "Tối", light: "Sáng",
    study: "EdusGPT và học tập", ai: "AI Studio", adventure: "Naruto và One Piece", anime: "Demon Slayer và Jujutsu Kaisen",
    music: "Anime âm nhạc", ink: "Anime nền đen", spotlight: "Anime nổi bật", sample: "Bài học mẫu", sampleAlt: "Xem trước mascot và bảng giảng",
  },
};

const GROUPS = [
  ["study", FEATURED_APPEARANCES.slice(0, 3)],
  ["ai", AI_APPEARANCES],
  ["ink", INK_ANIME_APPEARANCES],
  ["adventure", [...FEATURED_APPEARANCES.slice(3), ...EXTRA_APPEARANCES]],
  ["anime", ACTION_ANIME_APPEARANCES],
  ["music", MUSIC_APPEARANCES],
  ["spotlight", SPOTLIGHT_APPEARANCES],
] as const;

export function ThemePicker({ current, mode, names, onApply }: {
  current: Appearance;
  mode: Theme;
  names: Record<Appearance | `${Appearance}Hint`, string>;
  onApply: (appearance: Appearance) => void;
}) {
  const t = useCopy(COPY);
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Appearance>(current);
  const [previewMode, setPreviewMode] = useState<Theme>(mode);
  const demo = draft === "classic" ? "/mascot/teaching.webp" : `/mascot/${draft}/teaching.webp`;

  function show() {
    const element = dialog.current;
    if (!element || element.open) return;
    setDraft(current);
    setPreviewMode(mode);
    setOpen(true);
    element.showModal();
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-controls={id}
        onClick={show}
        className="theme-picker-trigger"
      >
        <ThemeArtwork src="/logo.png" width={32} height={32} alt="" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold text-mist-50">{t.browse}</span>
          <span className="block truncate text-xs text-mist-400">{names[current]}</span>
        </span>
        <ChevronDown className="size-4" />
      </button>
      <dialog
        ref={dialog}
        id={id}
        aria-labelledby={`${id}-title`}
        className="theme-picker-dialog"
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {open ? (
          <div className="theme-picker-frame">
            <header className="theme-picker-header">
              <h2 id={`${id}-title`} className="text-xl font-bold text-mist-50">{t.title}</h2>
              <button type="button" autoFocus className="btn-icon" aria-label={t.cancel} onClick={() => dialog.current?.close()}>
                <X className="size-4" />
              </button>
            </header>
            <div className="theme-picker-main">
              <div className="theme-picker-list">
                {GROUPS.map(([group, appearances]) => (
                  <fieldset key={group}>
                    <legend className="theme-picker-group">{t[group]}</legend>
                    {appearances.map((appearance) => (
                      <label key={appearance} className="theme-picker-option" data-selected={draft === appearance}>
                        <input
                          type="radio"
                          name={`${id}-appearance`}
                          value={appearance}
                          checked={draft === appearance}
                          onChange={() => setDraft(appearance)}
                          className="sr-only"
                        />
                        <span className="theme-picker-option-art" data-theme-preview={appearance} data-preview-mode={previewMode}>
                          <ThemeArtwork src="/logo.png" appearanceOverride={appearance} width={32} height={32} alt="" />
                        </span>
                        <span className="min-w-0 flex-1">{names[appearance]}</span>
                        {current === appearance ? <span className="theme-picker-current">{t.current}</span> : null}
                      </label>
                    ))}
                  </fieldset>
                ))}
              </div>
              <div className="theme-picker-preview">
                <div className="theme-picker-preview-main" data-theme-preview={draft} data-preview-mode={previewMode}>
                  <div className="theme-picker-preview-bar">
                    <ThemeArtwork src="/logo.png" appearanceOverride={draft} width={28} height={28} alt="" />
                    <span>EdusGPT</span>
                    <div className="theme-picker-mode" role="group" aria-label={t.preview}>
                      <button type="button" aria-pressed={previewMode === "light"} onClick={() => setPreviewMode("light")}>{t.light}</button>
                      <button type="button" aria-pressed={previewMode === "dark"} onClick={() => setPreviewMode("dark")}>{t.dark}</button>
                    </div>
                  </div>
                  <div className="theme-picker-preview-content">
                    <div>
                      <h3>{names[draft]}</h3>
                      <p>{names[`${draft}Hint`]}</p>
                      <span className="theme-picker-sample-cta">
                        <ThemeArtwork src="/illustrated-icons/player.webp" appearanceOverride={draft} width={18} height={18} alt="" />
                        {t.sample}
                      </span>
                    </div>
                    <img
                      key={demo}
                      src={demo}
                      alt={t.sampleAlt}
                      width={448}
                      height={264}
                      onError={(event) => {
                        const image = event.currentTarget;
                        if (image.getAttribute("src") !== "/mascot/teaching.webp") image.src = "/mascot/teaching.webp";
                      }}
                    />
                  </div>
                  <div className="theme-picker-covers" aria-hidden="true">
                    {SAMPLE_ARTWORK.map((src) => (
                      <ThemeArtwork key={src} src={src} appearanceOverride={draft} alt="" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <footer className="theme-picker-footer">
              <button
                type="button"
                className="btn-primary"
                disabled={draft === current}
                onClick={() => {
                  onApply(draft);
                  dialog.current?.close();
                }}
              >
                <Check className="size-4" /> {t.apply}
              </button>
            </footer>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
