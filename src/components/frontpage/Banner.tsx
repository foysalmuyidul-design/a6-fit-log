import Image from "next/image";
import Link from "next/link";

const Banner = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl border border-white/5 bg-[#111315] px-6 py-12 sm:px-12 lg:px-16 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b6f100]">
              Workout Library
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Train with intent. Log every set.
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-gray-400 sm:text-base">
              FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
              into today&apos;s plan, and watch the week&apos;s work add up.
            </p>

            <div className="mt-8">
              <Link
                href="#library"
                className="inline-block rounded-xl bg-[#b6f100] px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] hover:bg-[#c5ff0d] active:scale-[0.98]"
              >
                Browse Workouts
              </Link>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <Image
              src="/assets/banner.png"
              alt="Human doing exercise image"
              width={420}
              height={420}
              priority
              className="h-auto w-full max-w-[320px] object-contain sm:max-w-[380px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
