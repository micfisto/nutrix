import UserProfileBlock from "./UserProfileBlock.jsx";
import UserProfileFolder from "./UserProfileFolder.jsx";
import {translations} from "../../locales/translations.js";
import "../../styles/useProfilePage/UserProfileBlock.css";
import "../../styles/useProfilePage/UserProfileFolder.css";
import "../../styles/useProfilePage/UserProfile.css";

export default function UserProfilePage({lang, setCurrentRoute, isLoggedIn}) {
    const t = translations;

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData') || '{}') : {};

    // const handlerSaveUserData =

    return (
        <div className="profile-page">
            <div className="profile-page-wrapper">
                <section className="profile-page__user-profile-block">
                    <UserProfileBlock
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        t = {t}
                    />
                </section>
                <section className="profile-page__user-profile-folder">
                    <UserProfileFolder
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        t = {t}
                    />
                </section>
            </div>
        </div>
    );
}