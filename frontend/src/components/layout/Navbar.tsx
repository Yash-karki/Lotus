"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, CalendarDays } from "lucide-react";
import { navigation } from "@/data/navigation";
import MobileMenu from "./MobileMenu";
import { useAnimationStore } from "@/store/animationStore";
import { Wordmark } from "./Wordmark";

export default function Navbar() {
  const path = usePathname();
  return <Header key={path} path={path} />;
}
function Header({ path }: { path: string }) {
  const [open, toggle] = useState(false);
  const loading =
    useAnimationStore((s) => s.phase === "loading") && path === "/";
  useEffect(() => {
    if (!open) return;
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") toggle(false);
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header
      className={
        "mast " +
        (loading ? "invisible " : "") +
        (open ? "mast-open" : "")
      }
    >
      <nav
        aria-label="Main navigation"
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a"))
            toggle(false);
        }}
      >
        <Wordmark />
        <div className="navlinks">
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={
                path === href || path.startsWith(href + "/")
                  ? "page"
                  : undefined
              }
            >
              {label}
            </Link>
          ))}
        </div>
        <Link href="/booking" className="reserve">
          <CalendarDays size={16} aria-hidden="true" />
          Book<span> Your Stay</span>
        </Link>
        <button
          type="button"
          className="menuToggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <MobileMenu open={open} pathname={path} onClose={() => toggle(false)} />
    </header>
  );
}
