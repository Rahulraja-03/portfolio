import { PROFILE } from "@/data/profile";
import profileImage from "@/assets/images/profile.png";
import IconComponent from "./IconComponent";
import Image from "next/image";

export default function ProfileCard({ isDetail = true, preload = false }) {
    return (
        <div className="relative w-full max-w-[340px]">
            <div className={`relative border border-borderPrimary/90 bg-white card-shadow ${isDetail ? 'rounded-3xl p-5 sm:p-6' : 'rounded-lg p-2'}`}>
                <div className="">
                    <Image
                        src={profileImage}
                        alt={PROFILE.photoAlt}
                        preload={preload}
                        sizes="(max-width: 640px) 260px, 290px"
                        className="mx-auto aspect-square w-full max-w-[281px] object-contain"
                    />
                </div>
                <div className={`mt-4 flex items-center justify-between border-t border-surface pt-4 ${isDetail == false && "hidden"}`}>
                    <div>
                        <p className="text-sm font-bold text-textPrimary">{PROFILE.fullName}</p>
                        <p className="text-xs font-medium text-muted">{PROFILE.title}</p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-tint text-primary">
                        <IconComponent iconName="code" iconSize={20} />
                    </span>
                </div>
            </div>
        </div>
    )
}