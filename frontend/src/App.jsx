import {useState} from 'react';
import './App.css';
import Header from '../src/components/Header.jsx';
import MainPage from '../src/components/MainPage.jsx';
import ActivityInfoPage from '../src/components/ActivityInfoPage.jsx';
import ProfilePage from '../src/components/ProfilePage.jsx';
import AuthModal from '../src/components/AuthModal.jsx';
import Footer from '../src/components/Footer.jsx';

export default function App() {
    const [currentRoute, setCurrentRoute] = useState('main');

    const [lang, setLang] = useState('ru');

    return (
        <div className="app-container">
            <Header setCurrentRoute={setCurrentRoute}/>
            <main>
                {currentRoute === 'main' && <MainPage setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'activity-info' && <ActivityInfoPage setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'profile' && <ProfilePage setCurrentRoute={setCurrentRoute}/>}
                {currentRoute === 'auth' && <AuthModal setCurrentRoute={setCurrentRoute}/>}
            </main>
            <Footer lang={lang} setLang={setLang}/>
        </div>
    );
}