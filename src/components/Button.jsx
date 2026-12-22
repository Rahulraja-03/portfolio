import IconComponent from "./IconComponent";

export default function Button({
    btnType = 'primary', btnDesign, btnName, onClick, radius= 'rounded-md',
    iconSide, iconName, iconSize
}){
    
    let type = "";

    switch (btnType) {
        case "primary":
            type = "bg-primary text-sm hover:bg-primary-dark text-white font-semibold px-5 py-2.5";
            break;

        case "secondary":
            type = "px-3.5 py-2 text-sm text-secondary font-medium hover:bg-primary-tint hover:text-primary";
            break;

        case "outline":
            type = "rounded-md border border-borderPrimary text-textPrimary transition-colors hover:border-primary hover:text-primary";
            break;
        
        case "rounded":
            type = "bg-primary hover:bg-primary-dark text-white text-lg font-bold text-white";
            break;
            
        default:
            type = '';
            break;
    }
    
    return(
        <button type="button" className={`${type} ${btnDesign} ${radius} flex items-center justify-center`}
        onClick={onClick}>
            {iconSide == "left" && (<IconComponent iconName={iconName} iconSize={iconSize} />)}
            {btnName}
            {iconSide == "right" && (<IconComponent iconName={iconName} iconSize={iconSize} />)}
        </button>
    );
}