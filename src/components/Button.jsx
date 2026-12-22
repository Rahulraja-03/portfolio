import IconComponent from "./IconComponent";

export default function Button({
    btnType = 'primary', btnDesign, btnName, onConfirm, radius= 'rounded-md',
    iconSide, iconName, iconSize
}){
    
    let type = "";

    switch (btnType) {
        case "primary":
            type = "bg-primary text-sm hover:bg-primary-dark text-white font-semibold px-5 py-2.5";
            break;

        case "secondary":
            type = "px-3.5 py-2 text-base lg:text-sm text-secondary font-medium hover:bg-primary-tint hover:text-primary";
            break;

        case "outline":
            type = "text-sm border border-borderPrimary text-textPrimary hover:border-primary hover:text-primary";
            break;

        case "outline-btn":
            type = "border border-primary bg-white text-primary hover:bg-primary-tint text-sm  font-semibold";
            break;
         
        
        case "rounded":
            type = "bg-primary hover:bg-primary-dark text-white text-lg font-bold text-white";
            break;

        case "iconBtn":
            type = "rounded-md text-primary transition-colors hover:bg-primary hover:text-white";
            break;
            
        default:
            type = '';
            break;
    }
    
    return(
        <button type="button" className={`${type} ${btnDesign} ${radius} flex items-center justify-center gap-2`}
        onClick={onConfirm}>
            {iconSide == "left" && (<IconComponent iconName={iconName} iconSize={iconSize} />)}
            {btnName}
            {iconSide == "right" && (<IconComponent iconName={iconName} iconSize={iconSize} />)}
        </button>
    );
}