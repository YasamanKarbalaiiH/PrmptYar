import Link from "next/link";
import icon from "../../public/images/promptyar-icon.png";
import Image from "next/image";
import {
  MessageCircle,
  ShieldCheck,
  Search,
  Copy,
  ArrowLeft,
  Lightbulb,
  Target,
  Layers3,
} from "lucide-react";

const features = [
  {
    icon: Search,
    title: "جست‌وجوی هوشمند",
    description:
      "درخواست خود را به زبان ساده توضیح بده تا پرامپت‌های مرتبط با آن پیدا شوند.",
    color: "bg-blue-bg",
  },
  {
    icon: Image,
    title: "نمونه‌های واقعی",
    description:
      "پرامپت‌ها همراه با تصاویر خروجی واقعی و تست‌شده در گالری نمایش داده می‌شوند.",
    color: "bg-yellow-bg",
  },
  {
    icon: ShieldCheck,
    title: "محتوای انتخاب‌شده",
    description:
      "پرامپت‌ها توسط سازنده انتخاب و مدیریت می‌شوند و کاربران امکان افزودن محتوای جدید ندارند.",
    color: "bg-green-bg",
  },
  {
    icon: Copy,
    title: "دسترسی آسان",
    description:
      "می‌توانی پرامپت مناسب را پیدا کنی و از متن آن برای کار خود استفاده کنی.",
    color: "bg-purple-bg",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            بازگشت به گفت‌وگو
            <ArrowLeft size={17} />
          </Link>
        </header>

        <section className="relative overflow-hidden rounded-[28px] border border-border bg-white px-6 py-12 text-center md:px-12 md:py-16">
          <div className="absolute -left-12 -top-12 h-40 w-40 rounded-full bg-blue-bg opacity-60 blur-3xl" />
          <div className="absolute -bottom-16 -right-10 h-48 w-48 rounded-full bg-primary-light opacity-60 blur-3xl" />

          <div className="relative">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ">
              <Image src={icon} alt={"prompt yar icon"} />
            </div>

            <span className="mb-4 inline-block rounded-full bg-background px-4 py-2 text-xs font-medium text-text-secondary">
              آشنایی با پرامپت‌یار
            </span>

            <h1 className="mb-5 text-3xl font-bold leading-relaxed text-text-primary md:text-4xl">
              پرامپت مناسب، ساده‌تر از همیشه
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-8 text-text-secondary md:text-base">
              پرامپت‌یار بستری برای پیدا کردن پرامپت‌های آماده و تست‌شده تولید و
              ویرایش تصویر است. کافی است چیزی را که در ذهن داری توضیح بدهی تا
              پرامپت‌های مرتبط با درخواستت را پیدا کنی.
            </p>
          </div>
        </section>

        <section className="my-10 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-white p-6 md:p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-bg">
              <Target size={23} />
            </div>

            <h2 className="mb-3 text-xl font-bold">هدف ما چیست؟</h2>

            <p className="text-sm leading-8 text-text-secondary">
              هدف پرامپت‌یار این است که پیدا کردن پرامپت مناسب را آسان‌تر کند؛
              بدون اینکه لازم باشد برای هر درخواست از ابتدا به دنبال پرامپت
              بگردی یا نمونه‌های مختلف را به‌صورت تصادفی امتحان کنی.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-white p-6 md:p-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-bg">
              <Lightbulb size={23} />
            </div>

            <h2 className="mb-3 text-xl font-bold">ایده پرامپت‌یار</h2>

            <p className="text-sm leading-8 text-text-secondary">
              به‌جای تولید پرامپت‌های تصادفی، یک مجموعه از پرامپت‌های انتخاب‌شده
              و آزمایش‌شده در اختیار داریم. دستیار هوشمند به این مجموعه مراجعه
              می‌کند و موارد متناسب با درخواست را پیشنهاد می‌دهد.
            </p>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-6 text-center">
            <h2 className="mt-2 text-2xl font-bold">
              چه چیزی در پرامپت‌یار پیدا می‌کنی؟
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => {
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-white p-5 transition-transform duration-200 hover:-translate-y-1"
                >
                  <h3 className="mb-2 font-bold">{feature.title}</h3>

                  <p className="text-sm leading-7 text-text-secondary">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mb-10 rounded-3xl border border-border bg-white p-6 md:p-9">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light">
              <Layers3 size={22} />
            </div>

            <h2 className="text-xl font-bold">پرامپت‌یار چگونه کار می‌کند؟</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <span className="mb-3 block text-2xl font-bold text-primary-dark">
                ۰۱
              </span>
              <h3 className="mb-2 font-bold">درخواستت را بنویس</h3>
              <p className="text-sm leading-7 text-text-secondary">
                توضیح بده چه تصویر یا چه سبکی مدنظرت است.
              </p>
            </div>

            <div>
              <span className="mb-3 block text-2xl font-bold text-primary-dark">
                ۰۲
              </span>
              <h3 className="mb-2 font-bold">پرامپت‌ها بررسی می‌شوند</h3>
              <p className="text-sm leading-7 text-text-secondary">
                دستیار هوشمند مجموعه پرامپت‌های موجود را برای پیدا کردن موارد
                مرتبط بررسی می‌کند.
              </p>
            </div>

            <div>
              <span className="mb-3 block text-2xl font-bold text-primary-dark">
                ۰۳
              </span>
              <h3 className="mb-2 font-bold">نتیجه را دریافت کن</h3>
              <p className="text-sm leading-7 text-text-secondary">
                پرامپت‌های مناسب و نمونه تصاویرشان را مشاهده کن.
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-3xl bg-primary-light px-6 py-10 text-center md:px-10">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/70">
            <MessageCircle size={24} />
          </div>

          <h2 className="mb-3 text-xl font-bold">
            آماده پیدا کردن پرامپت مناسب هستی؟
          </h2>

          <p className="mb-6 text-sm leading-7 text-text-secondary">
            درخواستت را با دستیار پرامپت‌یار در میان بگذار.
          </p>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-text-primary transition-colors hover:bg-background"
          >
            شروع گفت‌وگو
            <ArrowLeft size={17} />
          </Link>
        </section>

        <footer className="mt-8 text-center text-xs text-text-muted">
          پرامپت‌یار؛ راهی ساده‌تر برای پیدا کردن پرامپت‌های مناسب.
        </footer>
      </div>
    </main>
  );
}
