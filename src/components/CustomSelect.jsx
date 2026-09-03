import { useState, useRef, useEffect } from "react";
import { CaretDownIcon } from "@phosphor-icons/react";

const CustomSelect = ({ options, value, onChange, className = '', getTriggerClassName }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const selectedOption = options.find(option => option.value === value);

    const handleSelect = (e, optionValue) => {
        e.stopPropagation();
        onChange(optionValue);
        setIsOpen(false);
    }

    return (
        <div className={`custom-select ${className}`} ref={ref}>
            <button
                type="button"
                className={`custom-select__trigger ${getTriggerClassName ? getTriggerClassName(value) : ''} ${isOpen ? 'is-open' : ''}`}
                onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                {selectedOption?.label}
                <CaretDownIcon size={15} weight="fill" />
            </button>
            {isOpen && (
                <ul className="custom-select__list" role="listbox">
                    {options.map((option) => (
                        <li
                            key={option.value}
                            role="option"
                            aria-selected={option.value === value}
                            className={`custom-select__option ${option.value === value ? 'is-selected' : ''} ${getTriggerClassName ? getTriggerClassName(option.value) : ''}`}
                            onClick={(e) => handleSelect(e, option.value)}
                        >
                            {option.label}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

export default CustomSelect;