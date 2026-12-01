import Image from "next/image";
import Link from "next/link";
import CopyrightYear from "./fotter-CopyrightYear/CopyrightYear";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#0d0f10] py-8 text-gray-400">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row lg:px-8">
        {/* Left Brand */}
        <Link
          href="/"
          className="flex items-center gap-2 text-base font-black uppercase tracking-wider text-white"
        >
          <Image
            src="/assets/logo.png"
            alt="Fitlog Logo"
            width={24}
            height={24}
          />
          <span>FITLOG</span>
        </Link>

        {/* Right Copyright & Tagline */}
        <p className="text-center text-xs text-gray-500 sm:text-right">
          © <CopyrightYear /> FitLog — Workout Library. Train hard, log
          honest.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
