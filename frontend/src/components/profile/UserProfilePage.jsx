import UserProfileBlock from "./UserProfileBlock.jsx";
import UserProfileFolder from "./UserProfileFolder.jsx";

export default function ProfilePage({lang, setCurrentRoute}) {
    return (
        <div className="profile-page">
            <div className="profile-page-wrapper">
                <section className="profile-page__user-profile-block">
                    <UserProfileBlock
                        lang={lang}
                        setCurrentRoute={{setCurrentRoute}}
                    />
                </section>
                <section className="profile-page__user-profile-folder">
                    <UserProfileFolder
                        lang={lang}
                        setCurrentRoute={{setCurrentRoute}}/>
                </section>
            </div>
        </div>
    );
}