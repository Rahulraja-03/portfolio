export default function TextArea({isRequired=true, labelName, placeholder, value, handleChange}) {
    return (
        <div>
            {labelName && <label className="block text-sm font-medium text-navy-soft mt-4 lg:mt-6">
                   {labelName} {isRequired && <span className="text-primary">*</span>}
            </label>}
            <textarea required={isRequired} rows={4} value={value} onChange={handleChange} placeholder={placeholder}
                className={`${labelName && 'mt-1.5'} px-2 rounded-sm w-full resize-none border-0 border-b-2 border-borderPrimary bg-transparent px-0 py-2.5 text-sm text-textPrimary placeholder:text-subtle transition-colors focus:border-primary focus:outline-none`}
            />
        </div>
    )
}