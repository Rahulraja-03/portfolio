import { NAV_LINKS, PROFILE } from "@/data/profile";
import IconComponent from "@/components/IconComponent";

export default function Footer() {
  return (
    <footer className="bg-textPrimary pb-12 pt-40 text-white lg:pt-44">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-3 text-white transition-opacity hover:opacity-90"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
              {PROFILE.brandInitial}
            </span>
            <span className="text-xl font-bold tracking-tight">
              {PROFILE.fullName}
            </span>
          </a>

          {/* Navigation links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-textQuaternary transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm font-medium text-textQuaternary transition-colors hover:text-white"
            >
              Contact
            </a>
          </nav>

          {/* Back to top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 transition-colors hover:border-primary hover:bg-primary hover:text-white"
          >
            <IconComponent iconName="arrowUp" iconSize={16} />
            Top
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-sm text-textQuinary sm:flex-row sm:text-left">
          <p>
            &copy; {PROFILE.copyrightYear} {PROFILE.fullName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-textQuinary hover:text-white"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.phoneHref}
              className="transition-textQuinary hover:text-white"
            >
              {PROFILE.phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
