"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import NavUpdatedPart from "./navComponent/NavUpdatedPart";

const Navbar = () => {
  const pathname = usePathname();

  const navItems = [
    { label: "Workouts", href: "/workouts" },
    { label: "My Plan", href: "/my-plan" },
  ];

  const navLinks = (
    <>
      {navItems.map((item) => {
        const isActive =
          item.href === "/workouts"
            ? pathname === "/" || pathname === "/workouts"
            : pathname === item.href;

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`rounded-full px-5 py-2 font-medium transition-colors ${
                isActive
                  ? "bg-[#1e2611] text-[#b6f100]"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </>
  );

  return (
    <nav className="navbar bg-[#0d0f10] text-white px-4 lg:px-8 border-b border-white/5">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              aria-label="Menu"
              xmlns="http://w3.org"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-[#16191b] rounded-box z-10 mt-3 w-52 p-2 shadow"
          >
            {navLinks}
          </ul>
        </div>

        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-extrabold tracking-wider text-white"
        >
          <Image
            src="/assets/logo.png"
            alt="Fitlog Logo"
            width={32}
            height={32}
          />
          <span>FITLOG</span>
        </Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-2">{navLinks}</ul>
      </div>

      <NavUpdatedPart />
    </nav>
  );
};

export default Navbar;
