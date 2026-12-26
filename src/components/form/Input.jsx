export default function Input({isRequired=true,inputType ="text", labelName, placeholder, value, handleChange}) {
    return (
        <div>
            {labelName && <label className="block text-sm font-medium text-navy-soft mt-4 lg:mt-7">
                   {labelName} {isRequired && <span className="text-primary">*</span>}
            </label>}
            <input type={inputType} required={isRequired} value={value} onChange={handleChange} placeholder={placeholder}
                className={`${labelName && 'mt-1.5'} px-2 rounded-sm w-full border-0 border-b-2 border-borderPrimary bg-transparent px-0 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-primary focus:outline-none`}
            />
        </div>
    )
}