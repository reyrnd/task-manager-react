import { useState, useRef, useEffect } from 'react';
import { SlidersVertical, CircleCheck } from 'lucide-react';

const SortMenu = ({ value, onChange, options }) => {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
    };

    return (
        <div className="sort-menu" ref={ref}>
            <button
                type="button"
                className="sort-menu__trigger"
                onClick={() => setIsOpen(!isOpen)}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
            >
                <SlidersVertical size={16} />
                Sort by
            </button>
            {isOpen && (
                <ul className="sort-menu__list" role="listbox">
                    {options.map(opt => (
                        <li
                            key={opt.value}
                            role="option"
                            aria-selected={opt.value === value}
                            className={`sort-menu__option ${opt.value === value ? 'is-selected' : ''}`}
                            onClick={() => handleSelect(opt.value)}
                        >
                            <span>{opt.label}</span>
                            {opt.value === value && <CircleCheck size={14} className="sort-menu__check" />}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SortMenu;