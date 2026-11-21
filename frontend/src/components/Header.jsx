import React, {useEffect, useState} from "react";
import {translations} from "../locales/translations.js";
import "../styles/compoments/Header.css";
import LoginBtnIcon from "../assets/icons/login.svg?react";
import LogoutBtnIcon from "../assets/icons/logout.svg?react";
import ProfileBtnIcon from "../assets/icons/person.svg?react";
import OpenMenuBtnIcon from "../assets/icons/menu.svg?react";
import CloseMenuBtnIcon from "../assets/icons/close.svg?react";

export default function Header({
                                   lang = 'ru',
                                   currentRoute,
                                   setCurrentRoute,
                                   isAuthPage: isAuthPage = false,
                                   isLoggedIn = false,
                                   onLogout,
                                   onNavigateToCalculator
                               }) {
    const t = translations;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768)
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handlerRouteSelect = (routeFunction) => {
        routeFunction();
        setIsMenuOpen(false);
    }

    const handlerRationClick = () => {
        if (onNavigateToCalculator)
            onNavigateToCalculator();
        else
            setCurrentRoute('main');
    };

    return (
        <header className="site-header">
            <div className="header__wrapper">
                {!isAuthPage &&
                    (<nav className="header__navbar-left">
                            {isMobile ? (
                                <div className="header-mobile__menu-dropdown-btn">
                                    <button
                                        type="button"
                                        className="header__mobile-menu-btn"
                                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                                        aria-label={t.menuLabel[lang]}>
                                        {isMenuOpen ?
                                            (<CloseMenuBtnIcon className="header__mobile-menu-btn-icon"/>
                                            ) : (
                                                <OpenMenuBtnIcon className="header__mobile-menu-btn-icon"/>
                                            )}
                                    </button>
                                </div>) : (
                                <div className="header__left-group">
                                    <button type="button" onClick={handlerRationClick} className="header__nav-link">
                                        {t.rationSelection[lang]}
                                    </button>
                                    <button type="button" onClick={() => setCurrentRoute('about')}
                                            className="header__nav-link">
                                        {t.about[lang]}
                                    </button>
                                    <button type="button" style={{visibility: "hidden"}} onClick={() => setCurrentRoute('recipes')}
                                            className="header__nav-link">
                                        {t.recipes[lang]}
                                    </button>
                                </div>
                            )}
                        </nav>
                    )}


                {!isAuthPage && isMobile && isMenuOpen && (
                    <div className="header-mobile__dropdown-menu">
                        <div className="header-mobile-menu__top-tab"></div>
                        <div className="header-mobile-menu__content">
                            <button type="button" onClick={() => handlerRouteSelect(handlerRationClick)}
                                    className="header-mobile__nav-link">
                                {t.rationSelection[lang]}
                            </button>
                            <button type="button"
                                    onClick={() => handlerRouteSelect(() => setCurrentRoute('about'))}
                                    className="header-mobile__nav-link">
                                {t.about[lang]}
                            </button>
                            <button type="button"
                                    style={{visibility: "collapse"}}
                                    onClick={() => handlerRouteSelect(() => setCurrentRoute('recipes'))}
                                    className="header-mobile__nav-link">
                                {t.recipes[lang]}
                            </button>
                        </div>
                    </div>
                )}

                < div className="logo" onClick={() => {
                    setCurrentRoute('main');
                    window.scrollTo({top: 0, behavior: 'smooth'});
                }} style={{cursor: 'pointer'}}>
                    NUTRIX
                </div>

                {!isAuthPage && (
                    <nav className="header__navbar-right">
                        {isMobile ? (
                            <div className="header-mobile__right-icon-group">
                                {isLoggedIn ? (
                                    <>
                                        <button onClick={() => setCurrentRoute('profile')}
                                                className="header__mobile-profile-btn"
                                                aria-label={t.profileLabel[lang]}>
                                            <ProfileBtnIcon className="header__mobile-menu-btn-icon"/>
                                        </button>
                                        <button onClick={onLogout}
                                                className="header__mobile-auth-btn"
                                                aria-label={t.logoutLabel[lang]}>
                                            <LogoutBtnIcon className="header__mobile-menu-btn-icon"/>
                                        </button>
                                    </>
                                ) : (
                                    <button onClick={() => setCurrentRoute('auth')} className="header__mobile-auth-btn"
                                            aria-label={t.loginLabel[lang]}>
                                        <LoginBtnIcon className="header__mobile-menu-btn-icon"/>
                                    </button>
                                )}
                            </div>
                        ) : (
                            <div className="header__right-group">
                                {isLoggedIn ? (
                                    <>
                                        <button onClick={() => setCurrentRoute('profile')}
                                                className="header__nav-link">
                                            {t.profile[lang]}
                                        </button>
                                        <button onClick={onLogout}
                                                className="header__auth-btn">
                                            {t.headerLogoutBtn[lang]}
                                        </button>
                                    </>
                                ) : (
                                    <button onClick={() => setCurrentRoute('auth')}
                                            className="header__auth-btn">
                                        {t.headerAuthBtn[lang]}
                                    </button>
                                )}
                            </div>)}
                    </nav>)}
            </div>
        </header>);
}