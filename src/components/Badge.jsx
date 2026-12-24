'use client'
import IconComponent from "./IconComponent";

export default function Badge({ badgeDesign, badgeName,
    iconSide, iconName, iconSize
}){
    
    return(
        <div  className={`${badgeDesign} flex items-center justify-center`}>
            {iconSide == "left" && (<IconComponent iconName={iconName} iconSize={iconSize} />)}
            {badgeName}
            {iconSide == "right" && (<IconComponent iconName={iconName} iconSize={iconSize} />)}
        </div>
    );
}