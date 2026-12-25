import { PROFILE } from "@/data/profile";

export const goPage = (link) => {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";

    if (link === "home") {
        window.scrollTo({ top: 0, behavior });
        return;
    }

    const target = document.getElementById(link);
    if (!target) return;

    const headerHeight = document.querySelector("header")?.offsetHeight ?? 80;
    const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

    window.scrollTo({
        top: Math.max(0, top),
        behavior,
    });
};

export const handleDownloadCV = () => {
    const link = document.createElement("a");
    link.href = PROFILE.resumeUrl;
    link.download = PROFILE.resumeFileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const openMail = ({ subject = "", body = "" } = {}) => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
        const params = [];
        if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
        if (body) params.push(`body=${encodeURIComponent(body)}`);
        const query = params.length ? `?${params.join("&")}` : "";
        window.location.href = `mailto:${PROFILE.email}${query}`;
        return;
    }

    const params = [
        "view=cm",
        "fs=1",
        `to=${encodeURIComponent(PROFILE.email)}`,
    ];
    if (subject) params.push(`su=${encodeURIComponent(subject)}`);
    if (body) params.push(`body=${encodeURIComponent(body)}`);
    const gmailUrl = `https://mail.google.com/mail/?${params.join("&")}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
}

export const openPhone = () => {
    window.location.href = `${PROFILE.phoneHref}`;
}