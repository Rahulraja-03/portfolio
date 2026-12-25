import { PROFILE } from "@/data/profile";

export const goPage = (link) => {
    document.getElementById(link)?.scrollIntoView({
        behavior: "smooth"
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