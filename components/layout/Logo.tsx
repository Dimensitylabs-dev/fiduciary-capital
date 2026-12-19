import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" aria-label="Fiduciary Capital, home" className="block shrink-0">
      <Image src="/images/logo-full.png" alt="" width={1410} height={335} sizes="180px" preload className="h-9 w-auto sm:h-10 dark:hidden" />
      <Image src="/images/logo-full-dark.png" alt="" width={1410} height={335} sizes="180px" className="hidden h-9 w-auto sm:h-10 dark:block" />
    </Link>
  );
}
