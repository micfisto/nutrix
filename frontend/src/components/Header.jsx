import React from "react";
import {translations} from "../locales/translations.js";
import "../styles/Header.css";

export default function Header({lang, currentRoute, setCurrentRoute}) {
    const t = translations[lang];

    const handlerRationClick = () => {
        if (currentRoute !== 'main') {
            setCurrentRoute('main');
            setTimeout(() => {
                const calculatorElement = document.getElementById('calculator-section');
                if (calculatorElement) {
                    calculatorElement.scrollIntoView({behavior: 'smooth'});
                }
            }, 50);
        } else {
            const calculatorElement = document.getElementById('calculator-section');
            if (calculatorElement) {
                calculatorElement.scrollIntoView({behavior: 'smooth'});
            }
        }
    };

    return (
        <header className="site-header">
            <nav className="nav-left">
                <button onClick={handlerRationClick} className="nav-link">
                    {t.rationSelection[lang]}
                </button>
                <button onClick={() => setCurrentRoute('recipes')} className="nav-link">
                    {t.recipes[lang]}
                </button>
                <button onClick={() => setCurrentRoute('about')} className="nav-link">
                    {t.about[lang]}
                </button>
            </nav>

            <div className="logo" onClick={() => {
                setCurrentRoute('main');
                window.scrollTo({top: 0, behavior: 'smooth'});
            }} style={{cursor: 'pointer'}}>
                NUTRIX
            </div>

            <nav className="navbar-right">
                <button onClick={() => setCurrentRoute('profile')} className="nav-link">
                    {t.profile[lang]}
                </button>
                <button onClick={() => setCurrentRoute('auth')} className="nav-link">
                    {t.headerAuthBtn[lang]}
                </button>
            </nav>
        </header>
    )
}