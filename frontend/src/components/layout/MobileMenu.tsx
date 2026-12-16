import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/data/navigation";

export default function MobileMenu({
  open,
  pathname,
  onClose,
}: {
  open: boolean;
  pathname: string;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div id="mobile-navigation" data-lenis-prevent>
      {navigation.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          onClick={onClose}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
          <ArrowUpRight size={18} />
        </Link>
      ))}
    </div>
  );
}
