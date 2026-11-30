"use client";

import { ThemeArtwork } from "@/components/icons/ThemeArtwork";
import Link from "next/link";
import { IllustratedIcon } from "@/components/icons/IllustratedIcon";
import { ArrowRight, HelpCircle } from "@/components/icons/UiIcons";
import { HomeMascot } from "@/components/mascot/HomeMascot";
import { useTheme } from "@/components/site/ThemeProvider";
import { useCopy } from "@/i18n/provider";
import { useTutorial } from "@/components/tutorial/TutorialContext";

const COPY = {
  en: {
    classic: "Learn at",
    classicAccent: "your own pace.",
    anime: "Make sense of",
    animeAccent: "the math.",
    science: "Ask a question.",
    scienceAccent: "Test an idea.",
    leaf: "Build skills",
    leafAccent: "one lesson at a time.",
    sail: "Set sail",
    sailAccent: "with a question.",
    sand: "Practice a little.",
    sandAccent: "Remember more.",
    night: "Explore at",
    nightAccent: "your own pace.",
    "demon-tide": "Find your flow.",
    "demon-tideAccent": "Learn step by step.",
    "demon-flame": "Start with",
    "demon-flameAccent": "one bright idea.",
    "jujutsu-veil": "Look closer.",
    "jujutsu-veilAccent": "See what clicks.",
    "jujutsu-spark": "Spark a question.",
    "jujutsu-sparkAccent": "Follow the clues.",
    bocchi: "Find your rhythm.",
    bocchiAccent: "One lesson at a time.",
    deku: "Keep good notes.",
    dekuAccent: "Build on what you learn.",
    haikyu: "Practice a skill.",
    haikyuAccent: "Then try it again.",
    frieren: "Take your time.",
    frierenAccent: "Keep what you learn.",
    solo: "Start where you are.",
    soloAccent: "Track your progress.",
    "blue-lock": "Read the play.",
    "blue-lockAccent": "Find your next move.",
    "spy-family": "Little clues.",
    "spy-familyAccent": "Big discoveries.",
    "dandadan": "Look closer.",
    "dandadanAccent": "Question what you see.",
    "apothecary": "Notice the details.",
    "apothecaryAccent": "Write down what you find.",
    "chainsaw": "Test your ideas.",
    "chainsawAccent": "See how things move.",
    "gachiakuta": "See what you can reuse.",
    "gachiakutaAccent": "Build something new.",
    "kaiju": "Observe the evidence.",
    "kaijuAccent": "Then test your answer.",
    "witch-hat": "Draw what you notice.",
    "witch-hatAccent": "Follow the idea.",
    "sakamoto": "Start with everyday things.",
    "sakamotoAccent": "Find the lesson in them.",
    "shadow-realm": "Follow one clue.",
    "shadow-realmAccent": "Map what you learn.",
    "ai-chatgpt": "Start with a question.",
    "ai-chatgptAccent": "Build on the answer.",
    "ai-claude": "Read a little closer.",
    "ai-claudeAccent": "Keep the good parts.",
    "ai-deepseek": "Look below the surface.",
    "ai-deepseekAccent": "Follow the evidence.",
    "ai-gemini": "Try a second view.",
    "ai-geminiAccent": "Connect what you find.",
    "ai-grok": "Question the pattern.",
    "ai-grokAccent": "Test the next step.",
    lead: "Watch a lesson, replay the part that didn’t click, and test what you remember. Got notes of your own? Turn them into a lesson.",
    watch: "Watch a sample lesson",
    create: "Create a lesson",
    robot: "Mascot demo · Why does a push speed up a cart?",
    samples: "Start with a sample",
    library: "See the library",
    physics: "Physics",
    computing: "Computer science",
    newton: "Newton’s second law",
    newtonHint: "See how a push changes a cart’s motion.",
    overfitting: "Overfitting in machine learning",
    overfittingHint: "Find out why a model that memorizes its examples can fail on a new one.",
    practice: "Review the Newton lesson",
    quiz: "Try the quiz",
    quizHint: "Check your answers and read why they’re right or wrong.",
    flashcards: "Flip through flashcards",
    flashcardsHint: "Refresh the key ideas and formulas.",
    tutorial: "How to use EdusGPT",
  },
  vi: {
    classic: "Học theo",
    classicAccent: "nhịp của bạn.",
    anime: "Hiểu Toán",
    animeAccent: "qua từng ví dụ.",
    science: "Đặt câu hỏi.",
    scienceAccent: "Thử một ý tưởng.",
    leaf: "Tiến bộ",
    leafAccent: "qua từng bài học.",
    sail: "Ra khơi",
    sailAccent: "cùng một câu hỏi.",
    sand: "Ôn từng chút.",
    sandAccent: "Nhớ lâu hơn.",
    night: "Khám phá theo",
    nightAccent: "nhịp của bạn.",
    "demon-tide": "Bắt nhịp học.",
    "demon-tideAccent": "Tiến từng bước.",
    "demon-flame": "Bắt đầu từ",
    "demon-flameAccent": "một ý tưởng.",
    "jujutsu-veil": "Nhìn kỹ hơn.",
    "jujutsu-veilAccent": "Hiểu sâu hơn.",
    "jujutsu-spark": "Đặt câu hỏi.",
    "jujutsu-sparkAccent": "Tìm lời giải.",
    bocchi: "Tìm nhịp của bạn.",
    bocchiAccent: "Học từng bài một.",
    deku: "Ghi lại điều hay.",
    dekuAccent: "Học tiếp từ đó.",
    haikyu: "Luyện một kỹ năng.",
    haikyuAccent: "Rồi thử lại lần nữa.",
    frieren: "Học thong thả.",
    frierenAccent: "Nhớ điều quan trọng.",
    solo: "Bắt đầu từ hôm nay.",
    soloAccent: "Theo dõi tiến bộ.",
    "blue-lock": "Nhìn cách bài vận hành.",
    "blue-lockAccent": "Tìm bước tiếp theo.",
    "spy-family": "Tìm từng manh mối.",
    "spy-familyAccent": "Hiểu cả bài học.",
    "dandadan": "Quan sát kỹ hơn.",
    "dandadanAccent": "Đặt câu hỏi về điều bạn thấy.",
    "apothecary": "Để ý từng chi tiết.",
    "apothecaryAccent": "Ghi lại điều bạn tìm thấy.",
    "chainsaw": "Thử từng ý tưởng.",
    "chainsawAccent": "Xem vật chuyển động ra sao.",
    "gachiakuta": "Nhìn lại đồ cũ.",
    "gachiakutaAccent": "Thử làm ra thứ mới.",
    "kaiju": "Quan sát dữ kiện.",
    "kaijuAccent": "Rồi kiểm tra câu trả lời.",
    "witch-hat": "Vẽ điều bạn quan sát.",
    "witch-hatAccent": "Lần theo ý tưởng.",
    "sakamoto": "Bắt đầu từ chuyện quen.",
    "sakamotoAccent": "Tìm bài học trong đó.",
    "shadow-realm": "Theo dấu một manh mối.",
    "shadow-realmAccent": "Vẽ lại điều bạn học.",
    "ai-chatgpt": "Bắt đầu từ một câu hỏi.",
    "ai-chatgptAccent": "Tìm ý tiếp theo.",
    "ai-claude": "Đọc kỹ từng đoạn.",
    "ai-claudeAccent": "Giữ lại ý hay.",
    "ai-deepseek": "Nhìn sâu hơn một chút.",
    "ai-deepseekAccent": "Lần theo dữ kiện.",
    "ai-gemini": "Thử thêm một góc nhìn.",
    "ai-geminiAccent": "Kết nối điều bạn tìm được.",
    "ai-grok": "Đặt câu hỏi về mẫu hình.",
    "ai-grokAccent": "Thử bước tiếp theo.",
    lead: "Xem bài mẫu, tua lại đoạn chưa hiểu rồi thử xem mình nhớ được gì. Bạn cũng có thể biến ghi chú của mình thành bài học.",
    watch: "Xem bài học mẫu",
    create: "Tạo bài học",
    robot: "Mascot giảng mẫu · Vì sao đẩy xe làm xe tăng tốc?",
    samples: "Bắt đầu với một bài mẫu",
    library: "Vào thư viện",
    physics: "Vật lý",
    computing: "Tin học",
    newton: "Định luật II Newton",
    newtonHint: "Xem một cú đẩy làm chiếc xe đổi chuyển động ra sao.",
    overfitting: "Học quá khớp trong học máy",
    overfittingHint: "Vì sao mô hình học thuộc ví dụ cũ lại có thể làm sai với ví dụ mới?",
    practice: "Ôn lại bài Newton",
    quiz: "Làm trắc nghiệm",
    quizHint: "Kiểm tra câu trả lời và đọc giải thích.",
    flashcards: "Lật thẻ ghi nhớ",
    flashcardsHint: "Nhắc lại khái niệm và công thức chính.",
    tutorial: "Cách dùng EdusGPT",
  },
};

const NEWTON = "/lesson?c=sample-newton-2";
const OVERFITTING = "/lesson?c=sample-overfitting";

export default function HomeClient() {
  const t = useCopy(COPY);
  const { appearance } = useTheme();
  const { startTour } = useTutorial();

  return (
    <div className="pb-16">
      <section className="home-brand-hero" aria-labelledby="home-title">
        <div className="home-brand-layout mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-12 lg:py-16">
          <div className="study-enter min-w-0">
            <div className="home-brand-lockup">
              <span className="home-brand-mark"><ThemeArtwork src="/logo.png" width={44} height={28} alt="" /></span>
              <span>EdusGPT</span>
            </div>
            <h1 id="home-title" className="mt-4 text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.12] tracking-[-.045em] sm:mt-5">
              {t[appearance]} <span className="home-brand-title-line">{t[`${appearance}Accent`]}</span>
            </h1>
            <p className="home-brand-lead mt-4 max-w-[40ch] text-pretty text-sm leading-relaxed sm:text-base">{t.lead}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6">
              <Link href={NEWTON} className="home-brand-action home-brand-action-primary">
                <IllustratedIcon name="player" /> {t.watch}
              </Link>
              <Link href="/studio" className="home-brand-action home-brand-action-secondary">
                <IllustratedIcon name="create" /> {t.create}
              </Link>
            </div>
          </div>
          <div className="home-brand-demo min-w-0">
            <HomeMascot label={t.robot} />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="mt-8 sm:mt-11" aria-labelledby="home-samples">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <h2 id="home-samples" className="text-xl font-bold tracking-tight text-mist-50 sm:text-2xl">{t.samples}</h2>
            <Link href="/library" className="inline-flex min-h-9 items-center gap-1.5 rounded-md text-sm font-semibold text-brand-400 hover:underline">
              {t.library} <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            <Link href={NEWTON} className="home-lesson-tile group">
              <span className="home-lesson-art" aria-hidden="true">
                <ThemeArtwork src="/samples/push-cart.webp" alt="" />
              </span>
              <span className="home-lesson-details">
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-brand-400">{t.physics}</span>
                  <span className="mt-0.5 block font-bold text-mist-50">{t.newton}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-mist-300">{t.newtonHint}</span>
                </span>
                <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </span>
            </Link>
            <Link href={OVERFITTING} className="home-lesson-tile group">
              <span className="home-lesson-art" aria-hidden="true">
                <ThemeArtwork src="/samples/pattern-cards.webp" alt="" />
              </span>
              <span className="home-lesson-details">
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-brand-400">{t.computing}</span>
                  <span className="mt-0.5 block font-bold text-mist-50">{t.overfitting}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-mist-300">{t.overfittingHint}</span>
                </span>
                <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
              </span>
            </Link>
          </div>
        </section>

        <section className="home-review mt-8 sm:mt-10" aria-labelledby="home-practice">
          <h2 id="home-practice" className="text-lg font-bold tracking-tight text-mist-50">{t.practice}</h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <Link href="/quiz?c=sample-newton-2" className="home-review-link" data-study-action="">
              <IllustratedIcon name="quiz" className="size-9" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-mist-50">{t.quiz}</span>
                <span className="mt-0.5 block text-sm leading-snug text-mist-300">{t.quizHint}</span>
              </span>
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/flashcard?c=sample-newton-2" className="home-review-link" data-study-action="">
              <IllustratedIcon name="flashcards" className="size-9" />
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-mist-50">{t.flashcards}</span>
                <span className="mt-0.5 block text-sm leading-snug text-mist-300">{t.flashcardsHint}</span>
              </span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        <button
          type="button"
          onClick={() => startTour()}
          data-tour="tutorial-btn"
          className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-brand-400 hover:bg-brand-500/10"
        >
          <HelpCircle className="size-4" /> {t.tutorial}
        </button>
      </div>
    </div>
  );
}
