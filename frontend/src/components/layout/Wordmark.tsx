import Link from "next/link";
import Image from "next/image";
export function Wordmark() {
  return (
    <Link className="wordmark" href="/" aria-label="LOTUS homepage">
      <Image
        src="/branding/lotus-logo.png"
        alt=""
        width={38}
        height={32}
        unoptimized
      />
      LOTUS
    </Link>
  );
}
