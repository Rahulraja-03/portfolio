export default function Input({ id, isRequired = true, inputType = "text", labelName, placeholder, value, handleChange }) {
    const fieldId = id || (labelName ? `field-${labelName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : undefined);

    return (
        <div>
            {labelName && (
                <label htmlFor={fieldId} className="block text-sm font-medium text-navy-soft">
                    {labelName} {isRequired && <span className="text-primary">*</span>}
                </label>
            )}
            <input
                id={fieldId}
                type={inputType}
                required={isRequired}
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                className={`${labelName ? 'mt-1.5' : ''} w-full rounded-sm border-0 border-b-2 border-borderPrimary bg-transparent px-2 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-primary focus:outline-none`}
            />
        </div>
    )
}