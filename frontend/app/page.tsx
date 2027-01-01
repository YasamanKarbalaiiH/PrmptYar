"use client";

import { useState } from "react";
import icon from "../public/images/promptyar-icon.png";
import Link from "next/link";
import {
  MessageCircle,
  Images,
  Info,
  Mail,
  Menu,
  X,
  Send,
  Sparkles,
  Plus,
} from "lucide-react";
import Image from "next/image";

const navigation = [
  {
    title: "گفت‌وگو",
    href: "/",
    icon: MessageCircle,
  },
  {
    title: "گالری پرامپت‌ها",
    href: "/gallery",
    icon: Images,
  },
  {
    title: "درباره پرامپت‌یار",
    href: "/about",
    icon: Info,
  },
  {
    title: "ارتباط با سازنده",
    href: "/contact",
    icon: Mail,
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  const handleSend = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    setMessages((previous) => [...previous, trimmedMessage]);
    setMessage("");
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
              <Image src={icon} alt={"prompt yar icon"} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-text-primary">
                پرامپت‌یار
              </h1>
            </div>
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
          {navigation.map((item, index) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors ${
                  index === 0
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
              <h2 className="text-base font-bold text-text-primary">گفت‌وگو</h2>
              <p className="mt-1 text-xs text-text-muted">
                دستیار هوشمند پرامپت‌یار
              </p>
            </div>
          </div>

          <button
            onClick={() => setMessages([])}
            className="flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-xs text-text-secondary transition-colors hover:bg-background"
          >
            <Plus size={16} />
            گفت‌وگوی جدید
          </button>
        </header>

        <div className="flex flex-1 flex-col items-center overflow-y-auto px-4 py-8 md:px-8">
          <div className="flex w-full max-w-3xl flex-1 flex-col">
            {messages.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center pb-12 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-[28px] bg-primary-light">
                  <Sparkles
                    size={36}
                    strokeWidth={1.5}
                    className="text-text-primary"
                  />
                </div>

                <h1 className="mb-3 text-2xl font-bold text-text-primary md:text-3xl">
                  بیا به عکسات یجور دیگه نگاه کنیم!!
                </h1>

                <p className="max-w-md text-sm leading-7 text-text-secondary">
                  درخواستت رو برام بنویس تا بین پرامپت‌های آماده و تست‌شده،
                  گزینه مناسب رو پیدا کنم.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-2">
                  <span className="rounded-full border border-border bg-white px-4 py-2 text-xs text-text-secondary">
                    پرامپت تولید تصویر
                  </span>
                  <span className="rounded-full border border-border bg-white px-4 py-2 text-xs text-text-secondary">
                    ویرایش تصویر
                  </span>
                  <span className="rounded-full border border-border bg-white px-4 py-2 text-xs text-text-secondary">
                    سبک‌های هنری
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-5 py-4">
                {messages.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-start animate-page-enter"
                  >
                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-primary-light px-5 py-3 text-sm leading-7 text-text-primary">
                      {item}
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl border border-border bg-white p-4 text-sm leading-7 text-text-secondary">
                  درخواستت ثبت شد. اتصال به موتور جست‌وجوی پرامپت‌ها در مرحله
                  بعدی پیاده‌سازی می‌شود.
                </div>
              </div>
            )}

            <form
              onSubmit={handleSend}
              className="sticky bottom-4 mt-6 rounded-2xl border border-border bg-white p-3 shadow-sm"
            >
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="دنبال چه نوع پرامپتی هستی؟"
                rows={2}
                className="w-full resize-none bg-transparent px-3 py-2 text-sm leading-7 text-text-primary outline-none placeholder:text-text-muted"
              />

              <div className="flex items-center justify-between px-2 pb-1">
                <span className="text-[11px] text-text-muted">
                  درخواستت را واضح توضیح بده.
                </span>

                <button
                  type="submit"
                  disabled={!message.trim()}
                  aria-label="ارسال پیام"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-text-primary transition-all hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={18} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
