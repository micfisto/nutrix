import React, {useState} from "react";
import "../styles/Footer.css";

export default function Footer({lang, setLang}) {
    const [isOpen, setIsOpen] = useState(false);

    const languages = [
        {code: 'ru', label: 'Русский'},
        {code: 'en', label: 'English'}
    ];

    const handleSelectLang = (code) => {
        setLang(code);
        setIsOpen(false);
    }

    return (
        <footer className="footer">
            <div className="lang-dropdown-container">
                <button
                    className="lang-toggle-btn"
                    onClick={() => setIsOpen(!isOpen)}>
                    {lang === 'ru' ? 'Русский' : 'English'}
                    <span className={`arrow ${isOpen ? 'open' : ''}`}>▾</span>
                </button>

                {isOpen && (
                    <ul className="lang-list-up">
                        {languages.map((item) => (
                            <li
                                key={item.code}
                                onClick={() => handleSelectLang(item.code)}
                                className={lang === item.lang ? 'active' : ''}>
                                {item.label}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </footer>
    );
}