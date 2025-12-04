import Link from "next/link";

export default function SeeMoreButton({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="text-1xl text-black hover:underline flex items-center gap-1 ml-16">
      See more →
    </Link>
  );
}
