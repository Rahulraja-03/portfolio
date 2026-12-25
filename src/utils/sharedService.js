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

export const openMail = () => {
    window.location.href = `mailto:${PROFILE.email}`;
}

export const openPhone = () => {
     window.location.href = `${PROFILE.phoneHref}`;
}