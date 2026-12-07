import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

type Props = { light?: boolean; onClick?: () => void };

export default function Wordmark({ light, onClick }: Props) {
  return (
    <Link className={`wordmark${light ? " wordmark-light" : ""}`} href="/" aria-label={`${site.name}, home`} onClick={onClick}>
      <Image className="wordmark-logo" src="/logo-mark.png" alt="" width={241} height={240} priority={!light} />
      <span className="wordmark-text">
        <span className="wordmark-name">Fair Play</span>
        <span className="wordmark-sub">Promotions</span>
      </span>
    </Link>
  );
}
