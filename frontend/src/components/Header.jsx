import React from "react";
import {translations} from "../locales/translations.js";
import "../styles/Header.css";

export default function Header({lang, currentRoute, setCurrentRoute, isAuthPage: isAuthPage = false}) {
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
            {!isAuthPage && (<nav className="nav-left">
                <button onClick={handlerRationClick} className="nav-link">
                    {t.rationSelection}
                </button>
                <button onClick={() => setCurrentRoute('recipes')} className="nav-link">
                    {t.recipes}
                </button>
                <button onClick={() => setCurrentRoute('about')} className="nav-link">
                    {t.about}
                </button>
            </nav>)
            }
            <div className="logo" onClick={() => {
                setCurrentRoute('main');
                window.scrollTo({top: 0, behavior: 'smooth'});
            }} style={{cursor: 'pointer'}}>
                NUTRIX
            </div>

            {!isAuthPage && (<nav className="navbar-right">
                <button onClick={() => setCurrentRoute('profile')} className="nav-link">
                    {t.profile}
                </button>
                <button onClick={() => setCurrentRoute('auth')} className="nav-link">
                    {t.headerAuthBtn}
                </button>
            </nav>)}
        </header>
    )
}