import {useEffect, useState} from 'react';
import Header from '../src/components/Header.jsx';
import MainPage from './components/main/MainPage.jsx';
import ActivityInfoPage from '../src/components/ActivityInfoPage.jsx';
import AuthModal from '../src/components/auth/AuthModal.jsx';
import Footer from '../src/components/Footer.jsx';
import AboutPage from '../src/components/AboutPage.jsx'
import UserProfilePage from './components/profile/UserProfilePage.jsx';
import RecipePage from "./components/RecipePage.jsx";
import {setAuthToken} from "./services/api.js";

export default function App() {
    const [currentRoute, setCurrentRoute] = useState('main');

    const [lang, setLang] = useState(() => {
        const saved = JSON.parse(localStorage.getItem('userData')) || {};
        return saved.lang || 'ru';
    });
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        const saved = JSON.parse(localStorage.getItem('userData')) || {};
        return !!saved.isLoggedIn;
    });

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('userData')) || {};
        saved.lang = lang;
        localStorage.setItem('userData', JSON.stringify(saved));
        window.nutrixAnalytics?.setLanguagePreference(lang);
    }, [lang]);

    useEffect(() => {
        window.nutrixAnalytics?.trackEvent('page_view', {route: currentRoute});
    }, [currentRoute]);

    const [shouldScrollToCalc, setShouldScrollToCalc] = useState(false);

    const handlerNavigateToCalculator = () => {
        if (currentRoute !== 'main') {
            setCurrentRoute('main');
        }
        setShouldScrollToCalc(true);
    };

    const changeRoute = (route) => {
        setCurrentRoute(route);
        setShouldScrollToCalc(false);
    };

    useEffect(() => {
        if (shouldScrollToCalc) return;
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, [currentRoute]);

    const handlerLogout = () => {

        setAuthToken(null);
        setIsLoggedIn(false);
        localStorage.removeItem('userData');
        setCurrentRoute('main');
    };

    const isAuthPage = currentRoute === 'auth';

    return (
        <div className="app-container">
            <Header
                lang={lang}
                setLang={setLang}
                currentRoute={currentRoute}
                setCurrentRoute={changeRoute}
                isAuthPage={isAuthPage}
                isLoggedIn={isLoggedIn}
                onLogout={handlerLogout}
                onNavigateToCalculator={handlerNavigateToCalculator}/>
            <main>
                {currentRoute === 'main' &&
                    <MainPage
                        lang={lang}
                        setCurrentRoute={changeRoute}
                        isLoggedIn={isLoggedIn}
                        shouldScrollToCalculator={shouldScrollToCalc}
                        onNavigateToCalculator={handlerNavigateToCalculator}
                        resetScrollToCalc={() => setShouldScrollToCalc(false)}
                    />}
                {currentRoute === 'auth' &&
                    <AuthModal lang={lang} setCurrentRoute={changeRoute} setIsLoggedIn={setIsLoggedIn}/>}
                {currentRoute === 'activity-info' &&
                    <ActivityInfoPage
                        lang={lang}
                        setCurrentRoute={changeRoute}
                        onNavigateToCalculator={handlerNavigateToCalculator}/>}
                {currentRoute === 'about'
                    && <AboutPage lang={lang} setCurrentRoute={changeRoute}/>}
                {currentRoute === 'profile' &&
                    <UserProfilePage
                        lang={lang}
                        setCurrentRoute={changeRoute}
                        isLoggedIn={isLoggedIn}
                        onNavigateToCalculator = {handlerNavigateToCalculator}
                        onLogout={handlerLogout}
                    />}
                {currentRoute === 'recipes' &&
                    <RecipePage/>}
                {currentRoute === 'calculate-info'}
            </main>
            <Footer lang={lang} setLang={setLang}/>
        </div>
    );
}