"use client";

import { Check, IconDeviceDesktop, Shuffle } from "@/components/icons/UiIcons";
import { MascotArtwork } from "@/components/mascot/MascotArtwork";
import { useCopy } from "@/i18n/provider";
import {
  FEATURED_APPEARANCES,
  randomAnimeAppearance,
  type Appearance,
} from "@/lib/theme";
import { useTheme } from "./ThemeProvider";
import { ThemeSwitch } from "./ThemeSwitch";
import { ThemePicker } from "./ThemePicker";

const COPY = {
  en: {
    appearance: "Appearance",
    lightLabel: "Light mode",
    darkLabel: "Dark mode",
    palette: "Theme",
    classic: "Classic",
    classicHint: "Black and white, with EdusGPT blue.",
    anime: "Math Study Desk",
    animeHint: "Graph paper, geometry tools and warm paper tones.",
    science: "Science Lab",
    scienceHint: "A teal lab with glassware and a model of orbits.",
    leaf: "Naruto · Hidden Leaf",
    leafHint: "Orange training scrolls, ramen and green leaves.",
    sail: "One Piece · Set Sail",
    sailHint: "Ocean blue, a straw hat and a compass.",
    sand: "Naruto · Hidden Sand",
    sandHint: "Warm sandstone and a fox mascot.",
    night: "One Piece · Night Crossing",
    nightHint: "Deep sea greens and a lantern-lit ship.",
    "demon-tide": "Demon Slayer · Water",
    "demon-tideHint": "Deep sapphire, water crests and an otter apprentice.",
    "demon-flame": "Demon Slayer · Flame",
    "demon-flameHint": "Crimson lantern light and a flame fox.",
    "jujutsu-veil": "Jujutsu Kaisen · Veil",
    "jujutsu-veilHint": "Amethyst energy and a shadow cat.",
    "jujutsu-spark": "Jujutsu Kaisen · Spark",
    "jujutsu-sparkHint": "Golden lightning and a spirit rabbit.",
    bocchi: "Bocchi the Rock! · Rehearsal Room",
    bocchiHint: "Soft pink, guitar picks and Bocchi at practice.",
    deku: "My Hero Academia · Training Notes",
    dekuHint: "Emerald green and Deku with his field notebook.",
    haikyu: "Haikyu!! · Practice Court",
    haikyuHint: "Burnt orange, hardwood courts and Hinata with a volleyball.",
    frieren: "Frieren · Silver Library",
    frierenHint: "Ice silver and Frieren with her travel journal.",
    solo: "Solo Leveling · Shadow Archive",
    soloHint: "Charcoal tones and Sung Jinwoo with a training notebook.",
    "blue-lock": "Blue Lock · Tactics Lab",
    "blue-lockHint": "Cobalt blue and Isagi Yoichi with a tactics clipboard.",
    "spy-family": "Spy × Family · Eden Study Club",
    "spy-familyHint": "Olive and champagne, with Anya Forger and her workbook.",
    "dandadan": "Dandadan · After-School Observatory",
    "dandadanHint": "Cranberry red, retro radar and Momo Ayase’s astronomy notebook.",
    "apothecary": "The Apothecary Diaries · Herbarium",
    "apothecaryHint": "Jade green and Maomao’s botanical notes.",
    "chainsaw": "Chainsaw Man · Night Workshop",
    "chainsawHint": "Ink black and amber, with Pochita and his engineering notebook.",
    "gachiakuta": "Gachiakuta · Repair Lab",
    "gachiakutaHint": "Concrete black, chalk and Rudo’s sketchbook for salvaged materials.",
    "kaiju": "Kaiju No. 8 · Field Lab",
    "kaijuHint": "Obsidian black and cyan, with Kafka Hibino’s field notes.",
    "witch-hat": "Witch Hat Atelier · Ink Study",
    "witch-hatHint": "Parchment and moss, with Coco and her illustrated practice journal.",
    "sakamoto": "Sakamoto Days · Corner Shop",
    "sakamotoHint": "Brick red, warm cream and Sakamoto’s shop notebook.",
    "shadow-realm": "Daemons of the Shadow Realm · Field Notes",
    "shadow-realmHint": "Weathered copper and steel blue, with Yuru and his mountain journal.",
    "ai-chatgpt": "ChatGPT · Idea Workshop",
    "ai-chatgptHint": "Porcelain and graphite with interwoven blossom loops.",
    "ai-claude": "Claude Code · Pixel Desk",
    "ai-claudeHint": "Terracotta, warm paper and a Clawd-inspired pixel crab.",
    "ai-deepseek": "DeepSeek · Deep-Sea Lab",
    "ai-deepseekHint": "Cobalt blue, a swimming whale and a soft sonar pulse.",
    "ai-gemini": "Gemini · Prism Studio",
    "ai-geminiHint": "A four-point spark with a blue, red, yellow and green gradient.",
    "ai-grok": "Grok · Analysis Desk",
    "ai-grokHint": "Black and silver with a sharply cut orbital ring.",
    random: "Random anime theme",
    saved: "Saved on this device.",
  },
  vi: {
    appearance: "Giao diện",
    lightLabel: "Chế độ sáng",
    darkLabel: "Chế độ tối",
    palette: "Chủ đề",
    classic: "Mặc định",
    classicHint: "Trắng đen với điểm nhấn xanh EdusGPT.",
    anime: "Góc học Toán",
    animeHint: "Giấy ô ly, dụng cụ hình học và tông giấy ấm.",
    science: "Phòng thí nghiệm",
    scienceHint: "Xanh ngọc, dụng cụ thí nghiệm và mô hình quỹ đạo.",
    leaf: "Naruto · Làng Lá",
    leafHint: "Cuộn giấy luyện tập, ramen và lá xanh.",
    sail: "One Piece · Ra khơi",
    sailHint: "Xanh biển, mũ rơm và la bàn.",
    sand: "Naruto · Làng Cát",
    sandHint: "Tông cát ấm và mascot cáo.",
    night: "One Piece · Biển Đêm",
    nightHint: "Xanh biển sâu và tàu thắp đèn.",
    "demon-tide": "Demon Slayer · Thủy",
    "demon-tideHint": "Xanh dương đậm, họa tiết sóng nước và rái cá học việc.",
    "demon-flame": "Demon Slayer · Viêm",
    "demon-flameHint": "Đỏ lửa, ánh đèn ấm và cáo lửa.",
    "jujutsu-veil": "Jujutsu Kaisen · Màn Chú",
    "jujutsu-veilHint": "Tím thạch anh, vòng chú lực và mèo bóng tối.",
    "jujutsu-spark": "Jujutsu Kaisen · Lôi Quang",
    "jujutsu-sparkHint": "Vàng hổ phách, tia sét và thỏ linh lực.",
    bocchi: "Bocchi the Rock! · Phòng tập",
    bocchiHint: "Hồng phấn, miếng gảy đàn và Bocchi trong phòng tập.",
    deku: "My Hero Academia · Sổ luyện tập",
    dekuHint: "Xanh lục ngọc, Deku và sổ tay luyện tập.",
    haikyu: "Haikyu!! · Sân tập",
    haikyuHint: "Cam cháy, sân gỗ và quả bóng chuyền của Hinata.",
    frieren: "Frieren · Thư viện Bạc",
    frierenHint: "Bạc băng và cuốn nhật ký hành trình của Frieren.",
    solo: "Solo Leveling · Kho lưu trữ Bóng Tối",
    soloHint: "Xám than và Sung Jinwoo với sổ tay luyện tập.",
    "blue-lock": "Blue Lock · Phòng chiến thuật",
    "blue-lockHint": "Xanh cobalt và bảng chiến thuật của Isagi Yoichi.",
    "spy-family": "Spy × Family · Góc học Eden",
    "spy-familyHint": "Xanh ô-liu, kem và cuốn vở bài tập của Anya Forger.",
    "dandadan": "Dandadan · Đài quan sát sau giờ học",
    "dandadanHint": "Đỏ mâm xôi, radar cổ điển và sổ thiên văn của Momo Ayase.",
    "apothecary": "The Apothecary Diaries · Sổ thảo mộc",
    "apothecaryHint": "Xanh ngọc bích và cuốn sổ nghiên cứu cây thuốc của Maomao.",
    "chainsaw": "Chainsaw Man · Xưởng đêm",
    "chainsawHint": "Đen mực, cam hổ phách và sổ cơ khí của Pochita.",
    "gachiakuta": "Gachiakuta · Xưởng tái chế",
    "gachiakutaHint": "Đen bê tông, trắng phấn và sổ phác thảo tái chế của Rudo.",
    "kaiju": "Kaiju No. 8 · Phòng nghiên cứu",
    "kaijuHint": "Đen obsidian, xanh cyan và sổ quan sát của Kafka Hibino.",
    "witch-hat": "Witch Hat Atelier · Bàn vẽ",
    "witch-hatHint": "Giấy kem, xanh rêu và cuốn sổ luyện vẽ của Coco.",
    "sakamoto": "Sakamoto Days · Tiệm góc phố",
    "sakamotoHint": "Đỏ gạch, kem ấm và sổ tay cửa hàng của Sakamoto.",
    "shadow-realm": "Daemons of the Shadow Realm · Sổ thực địa",
    "shadow-realmHint": "Nâu đồng, xanh thép và nhật ký vùng núi của Yuru.",
    "ai-chatgpt": "ChatGPT · Xưởng ý tưởng",
    "ai-chatgptHint": "Trắng sứ và đen than với các vòng đan kiểu Blossom.",
    "ai-claude": "Claude Code · Bàn pixel",
    "ai-claudeHint": "Đất nung, giấy kem và cua pixel lấy cảm hứng từ Clawd.",
    "ai-deepseek": "DeepSeek · Trạm biển sâu",
    "ai-deepseekHint": "Xanh cobalt, cá voi bơi và gợn sonar nhẹ.",
    "ai-gemini": "Gemini · Phòng lăng kính",
    "ai-geminiHint": "Tia sao bốn cánh chuyển sắc xanh lam, đỏ, vàng và xanh lục.",
    "ai-grok": "Grok · Bàn phân tích",
    "ai-grokHint": "Đen bạc với vòng quỹ đạo cắt chéo.",
    random: "Chọn anime ngẫu nhiên",
    saved: "Lựa chọn được lưu trên thiết bị này.",
  },
};

function AppearancePreview({ option }: { option: Appearance }) {
  return (
    <span className="appearance-preview" data-theme-preview={option} aria-hidden="true">
      <span className="appearance-preview-type">Aa</span>
      <img
        src={option === "classic" ? "/mascot/idle.webp" : `/mascot/${option}/poster.webp`}
        alt=""
        width={208}
        height={208}
        decoding="async"
        className="appearance-preview-mascot"
      />
    </span>
  );
}

export function ThemeToggle() {
  const t = useCopy(COPY);
  const { theme, appearance, setAppearance } = useTheme();

  return (
    <section id="appearance" className="panel study-enter scroll-mt-24 p-4 sm:p-6" aria-labelledby="appearance-title">
      <div className="appearance-current">
        <div className="min-w-0">
          <h2 id="appearance-title" className="flex items-center gap-2 text-xl font-bold text-mist-50">
            <IconDeviceDesktop className="size-5 shrink-0" /> {t.appearance}
          </h2>
          <p className="mt-2 text-sm font-bold text-mist-100">{t[appearance]}</p>
          <p className="mt-0.5 text-sm leading-relaxed text-mist-300">{t[`${appearance}Hint`]}</p>
        </div>
        <MascotArtwork state="idle" className="block size-16 shrink-0 sm:size-20" />
      </div>
      <div className="appearance-mode mt-3 flex items-center justify-between gap-3 rounded-xl border border-ink-700 px-3 py-2">
        <span className="text-sm font-semibold text-mist-100">
          {theme === "dark" ? t.darkLabel : t.lightLabel}
        </span>
        <ThemeSwitch />
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-bold text-mist-100">{t.palette}</legend>
        <div className="mt-2 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_APPEARANCES.map((option) => (
            <label key={option} className="appearance-card" data-current={appearance === option}>
              <input
                type="radio"
                name="edusgpt-appearance"
                value={option}
                checked={appearance === option}
                onChange={() => setAppearance(option)}
                className="sr-only"
                aria-label={t[option]}
                aria-describedby={`appearance-${option}-description`}
              />
              <AppearancePreview option={option} />
              <span className="flex min-w-0 flex-col gap-1 px-3 py-2.5">
                <span className="flex items-center justify-between gap-1 text-sm font-bold text-mist-50">
                  {t[option]}
                  {appearance === option ? <Check className="appearance-check size-4 shrink-0" aria-hidden="true" /> : null}
                </span>
                <span id={`appearance-${option}-description`} className="text-xs leading-relaxed text-mist-300">{t[`${option}Hint`]}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-3 flex flex-wrap items-stretch gap-3 rounded-xl border border-ink-700 bg-ink-850/70 p-2.5">
        <ThemePicker current={appearance} mode={theme ?? "light"} names={t} onApply={setAppearance} />
        <button
          type="button"
          className="btn-ghost min-h-11 w-full sm:w-auto"
          onClick={() => setAppearance(randomAnimeAppearance(appearance))}
        >
          <Shuffle className="size-4" /> {t.random}
        </button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-mist-400">{t.saved}</p>
    </section>
  );
}
