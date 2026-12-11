"use client";

import { ListIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/#projects", label: "projects" },
  { href: "/#squad", label: "squad" },
  { href: "/#experience", label: "experience" },
  { href: "/#github", label: "github" },
  { href: "/#contact", label: "contact" },
];

const Navbar = () => {
  const router = useRouter();

  return (
    <nav className="mx-auto max-w-6xl">
      <GlassCard
        live
        blur={8}
        className="flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5"
      >
        <Link href="/#top" className="flex min-w-0 items-center gap-2.5">
          <span className="size-3.5 shrink-0 rounded-[3px] bg-accent" />
          <span className="truncate text-lg font-extrabold text-foreground sm:text-xl">
            Abdulbasit Adebajo
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ul className="mr-2 hidden items-center gap-4 text-sm text-muted md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <Link className="anchor transition-colors hover:text-foreground" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <div className="md:hidden">
            <GlassDropdownMenu>
              <GlassDropdownMenuTrigger
                aria-label="Open menu"
                className="size-10 px-0! text-foreground!"
              >
                <ListIcon weight="bold" />
              </GlassDropdownMenuTrigger>
              <GlassDropdownMenuContent align="end" className="min-w-48">
                {links.map((link) => (
                  <GlassDropdownMenuItem
                    key={link.href}
                    onSelect={() => router.push(link.href)}
                  >
                    {link.label}
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>
        </div>
      </GlassCard>
    </nav>
  );
};

export default Navbar;
