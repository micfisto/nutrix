import React, {useState} from "react";
import "../styles/Footer.css";
import TranslateIcon from "../assets/icons/translate.svg?react";
import ArrowUpIcon from "../assets/icons/arrow_drop_up.svg?react";
import ArrowDownIcon from "../assets/icons/arrow_drop_down.svg?react";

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
            <div className="footer__lang-dropdown-container">
                <button
                    className="footer__lang-dropdown-btn"
                    onClick={() => setIsOpen(!isOpen)}>
                    <TranslateIcon className="footer__translate-icon"/>
                    {lang === 'ru' ? 'Русский' : 'English'}
                    {isOpen ? (<ArrowUpIcon className="footer__dropdown-icon"/>) : (
                        <ArrowDownIcon className="footer__dropdown-icon"/>)}
                </button>

                {isOpen && (
                    <ul className="footer__lang-list-up">
                        {languages.map((item) => (
                            <li
                                key={item.code}
                                onClick={() => handleSelectLang(item.code)}
                                className={lang === item.code ? 'active' : ''}>
                                {item.label}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </footer>
    );
}