import {useState} from 'react';
import './App.css';
import Header from '../src/components/Header.jsx';
import MainPage from '../src/components/MainPage.jsx';
import ActivityInfoPage from '../src/components/ActivityInfoPage.jsx';
import ProfilePage from '../src/components/ProfilePage.jsx';
import AuthModal from '../src/components/auth/AuthModal.jsx';
import AboutPage from '../src/components/AboutPage.jsx'
import Footer from '../src/components/Footer.jsx';

export default function App() {
    const [currentRoute, setCurrentRoute] = useState('main');

    const [lang, setLang] = useState('ru');

    return (
        <div className="app-container">
            <Header
                lang={lang}
                setLang={setLang}
                setCurrentRoute={setCurrentRoute}
                isAuthPage={isAuthPage}/>
            <main>
                {currentRoute === 'main' && <MainPage lang={lang} setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'activity-info' && <ActivityInfoPage lang={lang} setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'profile' && <ProfilePage lang={lang} setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'auth' && <AuthModal lang={lang} setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'about' && <AboutPage lang={lang} setCurrentRoute={setCurrentRoute}/>}
            </main>
            <Footer lang={lang} setLang={setLang}/>
        </div>
    );
}