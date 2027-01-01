"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Mail, LinkHorizontal } from "lucide-react";
import icon from "../../public/images/promptyar-icon.png";

export default function ContactPage() {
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
            پیشنهاد، انتقاد یا سؤالی داری؟ بهم ایمیل بزن
          </p>
        </section>

        <section className="grid gap-6 ">
          <div className="flex gap-5 flex-col md:flex-row">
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
              <a
                href="mailto:yasamankarbalaii@gmail.com"
                className="mt-5 flex items-center gap-4 rounded-2xl bg-background p-4 transition hover:bg-primary-light"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-bg">
                  <LinkHorizontal size={21} />
                </div>

                <div>
                  <p className="mb-1 text-xs text-text-muted">ایمیل</p>
                  <p className="text-sm font-medium text-text-primary">
                    yasamankarbalaii@gmail.com
                  </p>
                </div>
              </a>
            </div>

            <div className="flex-1 rounded-3xl border border-border bg-primary-light p-6">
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
