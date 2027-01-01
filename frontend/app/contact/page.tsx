"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Mail,
  LinkHorizontal,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";
import icon from "../../public/images/promptyar-icon.png";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmedMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "ارسال پیام ناموفق بود.");
      }

      setStatus("success");
      setMessage("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "خطایی در ارسال پیام رخ داد.",
      );
    }
  };

  return (
    <main className="min-h-screen bg-background px-5 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            بازگشت به گفت‌وگو
            <ArrowLeft size={17} />
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl ">
              <Image src={icon} alt={"prompt yar icon"} />
            </div>
            <span className="font-bold">پرامپت‌یار</span>
          </Link>
        </header>

        <section className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light">
            <Mail size={30} />
          </div>

          <h1 className="mb-3 text-3xl font-bold text-text-primary">
            ارتباط با سازنده
          </h1>

          <p className="mx-auto max-w-lg text-sm leading-8 text-text-secondary">
            پیشنهاد، انتقاد یا سؤالی داری؟ پیامت رو بنویس. خوشحال می‌شم نظراتت
            رو درباره پرامپت‌یار بخونم.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-[1fr_0.8fr]">
          <div className="rounded-3xl border border-border bg-white p-6 md:p-8">
            <h2 className="mb-2 text-lg font-bold">ارسال پیام</h2>

            <p className="mb-6 text-sm leading-7 text-text-secondary">
              پیام خودت رو در کادر زیر بنویس و برای من ارسال کن.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-text-primary"
                >
                  متن پیام
                </label>

                <textarea
                  id="message"
                  value={message}
                  onChange={(event) => {
                    setMessage(event.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="پیامت رو اینجا بنویس..."
                  rows={7}
                  maxLength={5000}
                  required
                  disabled={status === "loading"}
                  className="w-full resize-y rounded-2xl border border-border bg-background px-4 py-3 text-sm leading-8 text-text-primary outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                />

                <div className="mt-2 text-left text-xs text-text-muted">
                  {message.length} / 5000
                </div>
              </div>

              <button
                type="submit"
                disabled={!message.trim() || status === "loading"}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-text-primary transition hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === "loading" ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    در حال ارسال...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    ارسال پیام
                  </>
                )}
              </button>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl bg-green-bg p-3 text-sm text-text-primary"
                >
                  <CheckCircle2 size={19} />
                  پیام با موفقیت ارسال شد.
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl bg-red-bg p-3 text-sm text-text-primary"
                >
                  <AlertCircle size={19} />
                  {errorMessage}
                </div>
              )}
            </form>
          </div>

          <div className="flex flex-col gap-5">
            <div className="rounded-3xl border border-border bg-white p-6">
              <h2 className="mb-5 text-lg font-bold">راه‌های ارتباطی</h2>

              <a
                href="https://www.linkedin.com/in/yasaman-karbalaei-663524436/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-background p-4 transition hover:bg-primary-light"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-bg">
                  <LinkHorizontal size={21} />
                </div>

                <div>
                  <p className="mb-1 text-xs text-text-muted">لینکدین</p>
                  <p className="text-sm font-medium text-text-primary">
                    پروفایل لینکدین سازنده
                  </p>
                </div>
              </a>
            </div>

            <div className="flex-1 rounded-3xl border border-border bg-primary-light p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/70">
                <Sparkles size={22} />
              </div>

              <h2 className="mb-3 font-bold">نظرات تو مهم هستند!</h2>

              <p className="text-sm leading-8 text-text-secondary">
                بازخوردهای کاربران به بهتر شدن تجربه استفاده از پرامپت‌یار کمک
                می‌کنند. اگر ایده‌ای برای بهبود پروژه داری، حتماً با من در میان
                بگذار.
              </p>
            </div>
          </div>
        </section>

        <footer className="mt-10 text-center text-xs text-text-muted">
          پرامپت‌یار؛ راهی ساده‌تر برای پیدا کردن پرامپت‌های مناسب.
        </footer>
      </div>
    </main>
  );
}
