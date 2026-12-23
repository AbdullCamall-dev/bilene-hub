"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/", label: "Início" },
  { href: "/acomodacoes", label: "Acomodações" },
  { href: "/actividades", label: "Experiências" },
  { href: "/#contacto", label: "Contacto" },
];

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2 focus-visible:ring-offset-ocean">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-turquoise font-heading text-lg font-bold text-ocean shadow-sm transition-transform group-hover:scale-105">
        BH
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-heading text-base font-semibold tracking-[0.16em] text-white">BILENE HUB</span>
          <span className="mt-1 text-[0.65rem] tracking-wide text-turquoise-light">BH • Praia do Bilene</span>
        </span>
      )}
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const handleScroll = () => setHasScrolled(window.scrollY > 20);
    const animationFrame = window.requestAnimationFrame(handleScroll);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  const isScrolled = pathname !== "/" || hasScrolled;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : href.startsWith("/#") ? false : pathname === href;

  const linkClassName = (href: string) =>
    cn(
      "rounded-md px-1 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise",
      isScrolled
        ? "text-ocean/75 hover:text-ocean"
        : "text-white/85 hover:text-turquoise-light",
      isActive(href) && (isScrolled ? "text-ocean" : "text-turquoise-light")
    );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 motion-reduce:transition-none",
        isScrolled
          ? "border-ocean/10 bg-warm/90 shadow-sm backdrop-blur-md"
          : "border-white/10 bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Brand />

        <nav aria-label="Navegação principal" className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className={linkClassName(item.href)} aria-current={isActive(item.href) ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/acomodacoes" className="hidden rounded-full bg-turquoise px-5 py-3 text-sm font-bold text-ocean shadow-sm transition-colors hover:bg-turquoise-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2 md:inline-flex">
          Reservar Agora
        </Link>

        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger
            aria-label="Abrir menu de navegação"
            render={<Button variant="ghost" size="icon-lg" className={cn("md:hidden", isScrolled ? "text-ocean hover:bg-ocean/5" : "text-white hover:bg-white/10")} />}
          >
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(86vw,22rem)] border-l-ocean/10 bg-warm p-0" showCloseButton={false}>
            <SheetHeader className="flex-row items-center justify-between border-b border-ocean/10 px-5 py-5">
              <Brand compact />
              <SheetClose
                aria-label="Fechar menu de navegação"
                render={<Button variant="ghost" size="icon-lg" className="text-ocean hover:bg-ocean/5" />}
              >
                <X aria-hidden="true" />
              </SheetClose>
            </SheetHeader>
            <SheetTitle className="sr-only">Menu de navegação</SheetTitle>
            <nav aria-label="Navegação móvel" className="flex flex-col gap-1 px-5 py-6">
              {navigation.map((item) => (
                <SheetClose key={item.href} render={<Link href={item.href} className={cn("rounded-lg px-4 py-3 text-base font-semibold text-ocean transition-colors hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise", isActive(item.href) && "bg-sand")} aria-current={isActive(item.href) ? "page" : undefined} />}>
                  {item.label}
                </SheetClose>
              ))}
            </nav>
            <SheetFooter className="border-t border-ocean/10 p-5">
              <SheetClose render={<Link href="/acomodacoes" className="inline-flex w-full items-center justify-center rounded-full bg-turquoise px-5 py-3 font-bold text-ocean transition-colors hover:bg-turquoise-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2" />}>
                Reservar Agora
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
