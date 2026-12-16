import Link from "next/link";
import { navigation } from "@/data/navigation";
import { Wordmark } from "./Wordmark";
import { ArrowUpRight } from "lucide-react";
export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="footTop">
          <Wordmark />
          <Link href="/booking">
            Plan your stay <ArrowUpRight strokeWidth={1} />
          </Link>
        </div>
        <div className="footGrid">
          <div>
            <p className="kicker">Arrival & departure</p>Check-in from 2 pm
            <br />
            Check-out by noon
          </div>
          <div>
            {navigation.slice(1, 5).map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </div>
          <div>
            <Link href="/about">About LOTUS</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/faq">Guest questions</Link>
          </div>
          <div>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms of stay</Link>
            <Link href="/cancellation-policy">Cancellations</Link>
          </div>
        </div>
        <small>© LOTUS HOTEL</small>
      </div>
    </footer>
  );
}
