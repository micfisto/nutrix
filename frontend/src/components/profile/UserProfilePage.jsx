import UserProfileBlock from "./UserProfileBlock.jsx";
import UserProfileFolder from "./UserProfileFolder.jsx";
import {translations} from "../../locales/translations.js";
import "../../styles/useProfilePage/UserProfileBlock.css";
import "../../styles/useProfilePage/UserProfileFolder.css";
import "../../styles/useProfilePage/UserProfile.css";
import {profileContent} from "../../locales/profileContent.js";
import {validationErrors} from "../../locales/validateErrors.js";

export default function UserProfilePage({lang, setCurrentRoute, isLoggedIn}) {
    const content = profileContent;

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData') || '{}') : {};

    return (
        <div className="profile-page">
            <div className="profile-page-wrapper">
                <section className="profile-page__user-profile-block">
                    <UserProfileBlock
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        content = {content}
                        savedData={savedData}
                    />
                </section>
                <section className="profile-page__user-profile-folder">
                    <UserProfileFolder
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        content = {content}
                        savedData={savedData}
                    />
                </section>
            </div>
        </div>
    );
}