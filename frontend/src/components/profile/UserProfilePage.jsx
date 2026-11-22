import UserProfileBlock from "./UserProfileBlock.jsx";
import UserProfileFolder from "./UserProfileFolder.jsx";
import "../../styles/useProfilePage/UserProfileBlock.css";
import "../../styles/useProfilePage/UserProfileFolder.css";
import "../../styles/useProfilePage/UserProfile.css";
import {profileContent} from "../../locales/profileContent.js";
import {useState} from "react";
import {ALLERGENS} from "../../constants/Allergens.js";

export default function UserProfilePage({lang, setCurrentRoute, isLoggedIn}) {
    const content = profileContent;

    const savedData = isLoggedIn ? JSON.parse(localStorage.getItem('userData') || '{}') : {};

    const [userData, setUserData] = useState(() =>
        isLoggedIn ? JSON.parse(localStorage.getItem("userData") || "{}") : {}
    );

    const handleSaveProfile = (updatedProfile) => {
        const nextData = {...userData, ...updatedProfile};
        setUserData(nextData);
        localStorage.setItem("userData", JSON.stringify(nextData));
    };

    const handleToggleAllergen = (allergen) => {
        const current = userData.allergens ?? [];
        const exists = current.some((item) => item.id === allergen.id);
        const nextAllergens = exists
            ? current.filter((item) => item.id !== allergen.id)
            : [...current, allergen];

        handleSaveProfile({allergens: nextAllergens});
    };

    const handleDeletePlan = (planId) => {
        const currentPlans = userData.mealPlans ?? [];
        handleSaveProfile({
            mealPlans: currentPlans.filter((plan) => plan.id !== planId),
        });
    };

    const handleDeleteProfile = () => {
        localStorage.removeItem("userData");
        setUserData({});
        setCurrentRoute?.("main");
    };

    return (
        <div className="profile-page">
            <div className="profile-page-wrapper">
                <section className="profile-page__user-profile-block">
                    <UserProfileBlock
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        content = {content}
                        savedData={savedData}
                        onSaveProfile={handleSaveProfile}
                        onDeleteProfile={handleDeleteProfile}
                    />
                </section>
                <section className="profile-page__user-profile-folder">
                    <UserProfileFolder
                        lang={lang}
                        content = {content}
                        savedData={savedData}
                        mealPlans={userData.mealPlans ?? []}
                        allAllergens={ALLERGENS}
                        selectedAllergens={userData.allergens ?? []}
                        onToggleAllergen={handleToggleAllergen}
                        onDeletePlan={handleDeletePlan}
                        onCreateMealPlan={() => setCurrentRoute?.("main")}
                    />
                </section>
            </div>
        </div>
    );
}