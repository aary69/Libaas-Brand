'use client';

import Link from 'next/link';
import Image from 'next/image';
import logoImg from '../../../public/logo.png';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ShoppingBag, Search, User, Menu, X } from 'lucide-react';
import CartDrawer from '@/components/storefront/CartDrawer';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const NAV_LINKS = [
  { href: '/shop',                    label: 'Shop All' },
  { href: '/shop?newLaunch=true',     label: 'New Launch' },
];

const MATERIALS = [
  { name: "Chanderi", href: "/shop?fabric=Chanderi" },
  { name: "Organza", href: "/shop?fabric=Organza" },
  { name: "Mulmul", href: "/shop?fabric=Mulmul" },
  { name: "Cotton", href: "/shop?fabric=Cotton" },
  { name: "Kota", href: "/shop?fabric=Kota" },
  { name: "Georgette", href: "/shop?fabric=Georgette" },
  { name: "Viscose Georgette", href: "/shop?fabric=Viscose+Georgette" },
  { name: "Rayon", href: "/shop?fabric=Rayon" },
];

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const itemCount  = useCartStore((s) => s.itemCount());
  const openCart   = useCartStore((s) => s.openCart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-brand-border/40 shadow-[0_4px_30px_rgb(0,0,0,0.03)]'
            : 'bg-white/40 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <nav className={`mx-auto flex max-w-[1400px] items-center !px-6 md:!px-8 transition-all duration-500 ${scrolled ? 'py-3' : 'py-6'}`}>
          
          {/* Left Side: Mobile Trigger & Desktop Nav Links */}
          <div className="flex flex-1 items-center justify-start gap-8">
            {/* Mobile Menu Trigger */}
            <Button
              variant="ghost"
              size="icon-sm"
              className="md:hidden text-foreground hover:bg-muted"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </Button>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="relative text-[11px] font-medium uppercase tracking-[0.15em] text-foreground/90 hover:text-foreground transition-colors group"
                >
                  {label}
                  {/* Animated Underline */}
                  <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-foreground transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}

              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="relative text-[11px] font-medium uppercase tracking-[0.15em] text-foreground/90 hover:text-foreground transition-colors bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent h-auto p-0 group">
                      MATERIALS
                      {/* Animated Underline for trigger */}
                      <span className="absolute -bottom-1.5 left-0 w-0 h-[1px] bg-foreground transition-all duration-300 group-hover:w-full group-data-[state=open]:w-full" />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="flex w-[600px] bg-white/95 backdrop-blur-xl border border-brand-border/50 shadow-2xl rounded-[1.25rem] overflow-hidden p-4 gap-4">
                        {/* Left Editorial Panel */}
                        <div className="w-[220px] bg-brand-surface/30 rounded-xl pt-8 pb-8 pr-6 pl-10 flex flex-col justify-end border border-brand-border/30">
                          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4 font-bold">Explore</span>
                          <span className="font-display text-3xl leading-[1.1] text-foreground">Premium<br/>Fabrics</span>
                        </div>
                        {/* Right Links Grid */}
                        <ul className="flex-1 grid grid-cols-2 gap-x-8 gap-y-5 py-6 px-4">
                          {MATERIALS.map((mat) => (
                            <li key={mat.href}>
                              <NavigationMenuLink asChild>
                                <Link
                                  href={mat.href}
                                  className="group flex items-center py-1 text-[13.5px] font-medium text-foreground/75 hover:text-foreground transition-all duration-300"
                                >
                                  <span className="relative inline-block">
                                    {mat.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-primary transition-all duration-300 group-hover:w-full" />
                                  </span>
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>
          </div>

          {/* Center: Brand Logo */}
          <div className="flex flex-shrink-0 items-center justify-center">
            <Link
              href="/"
              className="flex items-center justify-center transition-opacity hover:opacity-80"
            >
              <Image
                src={logoImg}
                alt="LIBAAS Logo"
                className="h-10 w-auto md:h-12 object-contain scale-[1.5] md:scale-[2]"
                priority
              />
            </Link>
          </div>

          {/* Right Side: Utilities */}
          <div className="flex flex-1 items-center justify-end gap-1 md:gap-3">
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-foreground hover:bg-black/5 hover:scale-105 rounded-full transition-all duration-300"
              asChild
            >
              <Link href="/login" aria-label="Account">
                <User className="size-4" strokeWidth={1.5} />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              className="text-foreground hover:bg-black/5 hover:scale-105 rounded-full transition-all duration-300"
              asChild
            >
              <Link href="/shop" aria-label="Search">
                <Search className="size-4" strokeWidth={1.5} />
              </Link>
            </Button>

            <Button
              variant="ghost"
              size="icon-sm"
              className="relative text-foreground hover:bg-black/5 hover:scale-105 rounded-full transition-all duration-300"
              onClick={openCart}
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="size-4" strokeWidth={1.5} />
              {itemCount > 0 && (
                <Badge
                  className="absolute -top-1 -right-1 h-4 min-w-4 rounded-full bg-brand-primary text-white px-1 text-[9px] font-medium tabular-nums shadow-sm border-none"
                >
                  {itemCount}
                </Badge>
              )}
            </Button>
          </div>

        </nav>

        {/* Mobile Menu Dropdown */}
        {menuOpen && (
          <div className="border-t bg-background/98 md:hidden">
            <Separator />
            <div className="flex flex-col px-6 py-4 gap-1">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm uppercase tracking-widest text-foreground hover:text-muted-foreground transition-colors"
                >
                  {label}
                </Link>
              ))}

              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="materials" className="border-none">
                  <AccordionTrigger className="py-2.5 text-sm uppercase tracking-widest text-foreground hover:text-muted-foreground transition-colors hover:no-underline font-normal">
                    MATERIALS
                  </AccordionTrigger>
                  <AccordionContent className="pb-2 flex flex-col gap-3 pl-4 border-l border-brand-border/40 ml-2 mt-1">
                    {MATERIALS.map((mat) => (
                      <Link
                        key={mat.href}
                        href={mat.href}
                        onClick={() => setMenuOpen(false)}
                        className="text-[13px] tracking-wide text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {mat.name}
                      </Link>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        )}
      </header>

      <CartDrawer />
    </>
  );
}
