import {useState} from 'react';
import Header from '../src/components/Header.jsx';
import MainPage from './components/main/MainPage.jsx';
import ActivityInfoPage from '../src/components/ActivityInfoPage.jsx';
import AuthModal from '../src/components/auth/AuthModal.jsx';
import Footer from '../src/components/Footer.jsx';
//import AboutPage from '../src/components/AboutPage.jsx'
//import ProfilePage from '../src/components/ProfilePage.jsx';

export default function App() {
    const [currentRoute, setCurrentRoute] = useState('main');

    const [lang, setLang] = useState('ru');
    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return localStorage.getItem('isLoggedIn') === 'true';
    });

    const [shouldScrollToCalc, setShouldScrollToCalc] = useState(false);
    const handlerNavigateToCalculator = () => {
        if (currentRoute !== 'main') {
            setCurrentRoute('main');
        }
        setShouldScrollToCalc(true);
    }

    const handlerLogout = () => {

        setIsLoggedIn(false);
        localStorage.removeItem('isLoggedIn');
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
                setCurrentRoute={setCurrentRoute}
                isAuthPage={isAuthPage}
                isLoggedIn={isLoggedIn}
                onLogout={handlerLogout}
                onNavigateToCalculator={handlerNavigateToCalculator}/>
            <main>
                {currentRoute === 'main' &&
                    <MainPage
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        isLoggedIn={isLoggedIn}
                        shouldScrollToCalculator={setShouldScrollToCalc}
                        resetScrollToCalc={() => setShouldScrollToCalc(false)}
                    />}
                {currentRoute === 'auth' && <AuthModal lang={lang} setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'activity-info' && <ActivityInfoPage
                    lang={lang}
                    setCurrentRoute={setCurrentRoute}
                    onNavigateToCalculator={handlerNavigateToCalculator}/>}
                {/*
                {currentRoute === 'profile' && <ProfilePage lang={lang} setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'about' && <AboutPage lang={lang} setCurrentRoute={setCurrentRoute}/>}
                */}
            </main>
            <Footer lang={lang} setLang={setLang}/>
        </div>
    );
}