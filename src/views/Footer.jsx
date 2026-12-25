'use client'

import { NAV_LINKS, PROFILE } from "@/data/profile";
import IconComponent from "@/components/IconComponent";
import Button from "@/components/Button";
import { goPage, openMail, openPhone } from "@/utils/sharedService";

export default function Footer() {
  return (
    <footer className="bg-textPrimary pb-12 pt-40 text-white lg:pt-44">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          {/* Brand */}
          {/* <a
            href="#home"
            className="flex items-center gap-3 text-white transition-opacity hover:opacity-90"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
              {PROFILE.brandInitial}
            </span>
            <span className="text-xl font-bold tracking-tight">
              {PROFILE.fullName}
            </span>
          </a> */}

          <div className="flex items-center gap-3 cursor-pointer normalButton" onClick={() => goPage("home")}>
            <Button btnType="rounded" radius='rounded-full' btnDesign={'flex h-11 w-11 items-center justify-center'} btnName={PROFILE.brandInitial} />
            <p className="text-xl font-bold tracking-tight text-white">
              {PROFILE.fullName}
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {NAV_LINKS.map((link) => (
              <Button key={link.href} btnType="custom" btnDesign={'text-sm font-medium text-textQuaternary transition-colors hover:text-white normalButton'} btnName={link.label} onConfirm={() => goPage(link.href)} />
            ))}
            <Button btnType="custom" btnDesign={'text-sm font-medium text-textQuaternary transition-colors hover:text-white normalButton'} btnName={"Contact"} onConfirm={() => goPage("contact")} />
          </nav>
          <Button btnType={'custom'} iconName="arrowUp" iconSize={16}
            iconSide={"left"} btnName={'Top'} btnDesign={'normalButton inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition-colors hover:border-primary hover:bg-primary hover:text-white'}
            onConfirm={() => goPage("home")} />

        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-sm text-textQuinary sm:flex-row sm:text-left">
          <p>&copy; {PROFILE.copyrightYear} {PROFILE.fullName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Button btnType={'custom'} btnName={PROFILE.email} btnDesign={'normalButton transition-textQuinary hover:text-white'}
              onConfirm={() => openMail()} />
            <Button btnType={'custom'} btnName={PROFILE.phone} btnDesign={'normalButton transition-textQuinary hover:text-white'}
              onConfirm={() => openPhone()} />
          </div>
        </div>

      </div>
    </footer>
  );
}
