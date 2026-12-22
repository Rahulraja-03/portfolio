"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, PROFILE } from "@/data/profile";
import IconComponent from "@/components/IconComponent";
import Button from "@/components/Button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const goPage = (link) => {
    document.getElementById(link)?.scrollIntoView({
      behavior: "smooth"
    });
    setMenuOpen(false);
  };


  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-200 ${scrolled
          ? "border-b border-borderPrimary bg-white/95 shadow-sm backdrop-blur-md"
          : "bg-white/85 backdrop-blur-sm"
        }`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 cursor-pointer normalButton" onClick={() => goPage("home")}>
          <Button btnType = "rounded" radius='rounded-full' btnDesign={'flex h-11 w-11 items-center justify-center'} btnName={PROFILE.brandInitial} />
          <p className="text-xl font-bold tracking-tight sm:text-2xl text-textPrimary">
            {PROFILE.shortName}
          </p>
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Button key={link.href} btnType = "secondary" btnDesign={'normalButton'} btnName={link.label} onClick={() => goPage(link.href)}/>
          ))}
          <Button btnName="Contact" btnDesign={'ml-3 normalButton'} onClick={() => goPage("contact")} />
        </nav>

        {/* Mobile menu toggle */}
        <Button btnType={'outline'} iconSide={"left"} btnDesign={'h-10 w-10 normalButton lg:hidden'}
        iconName={menuOpen ? "close" : "menu"} iconSize={20} onClick={() => setMenuOpen((prev) => !prev)} />
      </div>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobile navigation"
          className="border-t border-borderPrimary bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
            <Button key={link.href} btnType = "secondary" btnDesign={'normalButton'} btnName={link.label} onClick={() => goPage(link.href)}/>
          ))}
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-md px-3 py-2.5 text-base font-medium text-[#2B384C] transition-colors hover:bg-[#F6EBFF] hover:text-[#A53DFF]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-[#A53DFF] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#8431CC]"
            >
              Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
