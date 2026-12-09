"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Bosh sahifa" },
    { href: "/about", label: "Men haqimda" },
    { href: "/posts", label: "Postlar" },
  ];

  return (
    <nav className="flex gap-6 p-4 border-b">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? "font-bold underline" : ""}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
