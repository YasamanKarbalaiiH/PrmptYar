"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MessageCircle,
  Images,
  Info,
  Mail,
  Menu,
  X,
  Search,
  Copy,
  Check,
  Sparkles,
  LoaderCircle,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

type Prompt = {
  id: number;
  title: string;
  prompt_text: string;
  language: string;
  model_name: string;
  image_path: string;
  image_url: string;
  created_at: string;
};

type ApiResponse = {
  count: number;
  results: Prompt[];
};

const navigation = [
  { title: "گفت‌وگو", href: "/", icon: MessageCircle },
  { title: "گالری پرامپت‌ها", href: "/gallery", icon: Images },
  { title: "درباره پرامپت‌یار", href: "/about", icon: Info },
  { title: "ارتباط با سازنده", href: "/contact", icon: Mail },
];

export default function GalleryPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPrompts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/prompts?search=${encodeURIComponent(search)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("دریافت اطلاعات با خطا مواجه شد.");
        }

        const data: ApiResponse = await response.json();
        setPrompts(data.results);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError("ارتباط با سرور برقرار نشد. از اجرای بک‌اند مطمئن شو.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchPrompts();

    return () => controller.abort();
  }, [search]);

  const handleCopy = async (prompt: Prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.prompt_text);
      setCopiedId(prompt.id);

      window.setTimeout(() => {
        setCopiedId((current) => (current === prompt.id ? null : current));
      }, 2000);
    } catch {
      setError("کپی کردن متن پرامپت انجام نشد.");
    }
  };

  return (
    <main className="flex min-h-screen bg-background">
      {menuOpen && (
        <button
          aria-label="بستن منو"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      <aside
        className={`sidebar-scroll fixed inset-y-0 right-0 z-50 flex w-67.5 flex-col border-l border-border bg-white p-5 transition-transform duration-300 lg:static lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl">
              <Image
                src="/images/promptyar-icon.png"
                alt="آیکون پرامپت‌یار"
                width={44}
                height={44}
              />
            </div>

            <h1 className="text-lg font-bold text-text-primary">پرامپت‌یار</h1>
          </Link>

          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-xl p-2 text-text-secondary hover:bg-background lg:hidden"
            aria-label="بستن منو"
          >
            <X size={21} />
          </button>
        </div>

        <div className="mb-3 px-3 text-xs font-medium text-text-muted">
          منوی اصلی
        </div>

        <nav className="flex flex-col gap-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/gallery";

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                  active
                    ? "active-sidebar font-semibold"
                    : "text-text-secondary hover:bg-background hover:text-text-primary"
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-2xl bg-background p-4">
          <div className="mb-2 flex items-center gap-2">
            <Sparkles size={17} className="text-text-secondary" />
            <span className="text-sm font-semibold">پرامپت‌یار</span>
          </div>

          <p className="text-xs leading-6 text-text-secondary">
            پیدا کردن پرامپت مناسب، ساده‌تر از همیشه.
          </p>
        </div>
      </aside>

      <section className="flex min-h-screen min-w-0 flex-1 flex-col">
        <header className="flex h-19 shrink-0 items-center justify-between border-b border-border bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-xl p-2 text-text-primary transition-colors hover:bg-background lg:hidden"
              aria-label="باز کردن منو"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-base font-bold text-text-primary">
                گالری پرامپت‌ها
              </h2>
              <p className="mt-1 text-xs text-text-muted">
                مجموعه پرامپت‌های ذخیره‌شده و تست‌شده
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-background px-3 py-2 text-xs text-text-secondary">
            {loading ? "در حال دریافت..." : `${prompts.length} پرامپت`}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-4 py-8 md:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8">
              <h1 className="mb-3 text-2xl font-bold text-text-primary">
                کتابخانه پرامپت‌ها
              </h1>

              <p className="text-sm leading-7 text-text-secondary">
                تصاویر تولیدشده و پرامپت‌های استفاده‌شده را مشاهده کن. می‌توانی
                متن پرامپت موردنظرت را جست‌وجو یا کپی کنی.
              </p>
            </div>

            <div className="relative mb-8">
              <Search
                size={19}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setVisibleCount(5);
                }}
                placeholder="جست‌وجو در عنوان و متن پرامپت‌ها..."
                aria-label="جست‌وجو در پرامپت‌ها"
                className="w-full rounded-2xl border border-border bg-white py-4 pr-12 pl-4 text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-primary"
              />
            </div>

            {error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}

            {loading ? (
              <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-text-secondary">
                <LoaderCircle size={32} className="animate-spin" />
                <p className="text-sm">در حال دریافت پرامپت‌ها...</p>
              </div>
            ) : prompts.length === 0 ? (
              <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-border bg-white p-8 text-center">
                <Images size={36} className="mb-4 text-text-muted" />
                <h3 className="mb-2 font-bold text-text-primary">
                  پرامپتی پیدا نشد
                </h3>
                <p className="text-sm text-text-secondary">
                  عبارت دیگری را برای جست‌وجو امتحان کن.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {prompts.slice(0, visibleCount).map((prompt) => (
                  <article
                    key={prompt.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="relative aspect-4/5 overflow-hidden bg-background">
                      <Image
                        src={`${API_URL}${prompt.image_url}`}
                        alt={`تصویر مربوط به ${prompt.title}`}
                        fill
                        unoptimized
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <h3 className="font-bold text-text-primary">
                          {prompt.title}
                        </h3>

                        <span className="shrink-0 rounded-full bg-background px-3 py-1 text-[11px] text-text-secondary">
                          {prompt.model_name}
                        </span>
                      </div>

                      <p
                        dir="auto"
                        className="mb-5 line-clamp-4 whitespace-pre-wrap text-sm leading-7 text-text-secondary"
                      >
                        {prompt.prompt_text}
                      </p>

                      <button
                        onClick={() => handleCopy(prompt)}
                        className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-primary-light px-4 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-primary"
                      >
                        {copiedId === prompt.id ? (
                          <>
                            <Check size={17} />
                            کپی شد
                          </>
                        ) : (
                          <>
                            <Copy size={17} />
                            کپی متن پرامپت
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {visibleCount > 5 && (
                <button
                  onClick={() =>
                    setVisibleCount((previous) => Math.max(5, previous - 5))
                  }
                  className="rounded-xl border border-border bg-white px-8 py-3 text-sm font-semibold text-text-secondary transition-colors hover:bg-background"
                >
                  نمایش کمتر
                </button>
              )}

              {prompts.length > visibleCount && (
                <button
                  onClick={() => setVisibleCount((previous) => previous + 5)}
                  className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-primary-light"
                >
                  نمایش بیشتر
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
