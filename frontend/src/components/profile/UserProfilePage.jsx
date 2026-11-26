import {useEffect, useState} from "react";
import UserProfileBlock from "./UserProfileBlock.jsx";
import UserProfileFolder from "./UserProfileFolder.jsx";
import "../../styles/useProfilePage/UserProfileBlock.css";
import "../../styles/useProfilePage/UserProfileFolder.css";
import "../../styles/useProfilePage/UserProfile.css";
import {profileContent} from "../../locales/profileContent.js";
import {ALLERGENS} from "../../constants/Allergens.js";
import {api, setAuthToken} from "../../services/api.js";
import {getServerErrorMessage} from "../../locales/serverErrors.js";

function allergenIdsToObjects(ids = []) {
    return ids
        .map((id) => ALLERGENS.find((a) => a.id === id))
        .filter(Boolean);
}

function toDateInputValue(value) {
    if (!value) return null;
    const d = new Date(value);
    if (isNaN(d.getTime())) return null;
    return d.toISOString().slice(0, 10);
}

export default function UserProfilePage({lang, setCurrentRoute, isLoggedIn, onNavigateToCalculator, onLogout}) {
    const content = profileContent;
    const currentLang = lang || 'ru';

    const [userData, setUserData] = useState(() =>
        isLoggedIn ? JSON.parse(localStorage.getItem("userData") || "{}") : {}
    );
    const [serverError, setServerError] = useState(null);

    useEffect(() => {
        if (!isLoggedIn) return;

        let cancelled = false;

        const loadRemoteData = async () => {
            try {
                const [profile, plans] = await Promise.all([
                    api.get('/profiles/me').catch((err) => {
                        if (err.code === 'PROFILE_NOT_FOUND') return null;
                        throw err;
                    }),
                    api.get('/meal-plans').catch(() => []),
                ]);

                if (cancelled) return;

                setUserData((prev) => {
                    const next = {...prev};
                    if (profile) {
                        next.id = profile.userId || next.id;
                        next.gender = profile.gender ?? next.gender;
                        next.birthDate = toDateInputValue(profile.birthDate) ?? next.birthDate;
                        next.height = profile.height ?? next.height;
                        next.weight = profile.weight ?? next.weight;
                        next.activityLevel = profile.activityLevel ?? next.activityLevel;
                        next.goal = profile.goal ?? next.goal;
                        next.allergens = allergenIdsToObjects(profile.allergenIds);
                    }
                    next.mealPlans = Array.isArray(plans) ? plans : [];
                    localStorage.setItem("userData", JSON.stringify(next));
                    return next;
                });
            } catch (err) {
                if (!cancelled) {
                    setServerError(getServerErrorMessage(err.code, currentLang));
                }
            }
        };

        loadRemoteData();
        return () => {
            cancelled = true;
        };
    }, [isLoggedIn]);

    const persistLocal = (nextData) => {
        setUserData(nextData);
        localStorage.setItem("userData", JSON.stringify(nextData));
    };

    const handleSaveProfile = async (updatedProfile) => {
        setServerError(null);
        const requestDto = updatedProfile?.requestDto;
        const {requestDto: _requestDto, ...profileFields} = updatedProfile ?? {};
        const nextData = {...userData, ...profileFields};

        try {
            const profilePayload = {};
            if (requestDto?.birthDate !== undefined) profilePayload.birthDate = requestDto.birthDate || undefined;
            if (requestDto?.gender !== undefined) profilePayload.gender = requestDto.gender;
            if (requestDto?.height !== undefined) profilePayload.height = requestDto.height;
            if (requestDto?.weight !== undefined) profilePayload.weight = requestDto.weight;
            if (requestDto?.activityLevel !== undefined) profilePayload.activityLevel = requestDto.activityLevel;
            if (requestDto?.goal !== undefined) profilePayload.goal = requestDto.goal;

            if (Object.keys(profilePayload).length > 0) {
                const profile = await api.put('/profiles/me', profilePayload);
                if (profile) {
                    nextData.birthDate = toDateInputValue(profile.birthDate) ?? nextData.birthDate;
                    nextData.gender = profile.gender ?? nextData.gender;
                    nextData.height = profile.height ?? nextData.height;
                    nextData.weight = profile.weight ?? nextData.weight;
                    nextData.activityLevel = profile.activityLevel ?? nextData.activityLevel;
                    nextData.goal = profile.goal ?? nextData.goal;
                }
            }

            if ((requestDto?.name || requestDto?.email) && userData.id) {
                await api.put(`/users/${userData.id}`, {
                    username: requestDto.name || undefined,
                    email: requestDto.email || undefined,
                });
            }
        } catch (err) {
            setServerError(getServerErrorMessage(err.code, currentLang));
        }

        persistLocal(nextData);
    };

    const handleToggleAllergen = async (allergen) => {
        setServerError(null);
        const current = userData.allergens ?? [];
        const exists = current.some((item) => item.id === allergen.id);
        const nextAllergens = exists
            ? current.filter((item) => item.id !== allergen.id)
            : [...current, allergen];

        try {
            if (exists) {
                await api.delete(`/profiles/me/allergens/${allergen.id}`);
            } else {
                await api.post('/profiles/me/allergens', {allergenId: allergen.id});
            }
        } catch (err) {
            setServerError(getServerErrorMessage(err.code, currentLang));
        }

        persistLocal({...userData, allergens: nextAllergens});
    };

    const handleDeletePlan = async (planId) => {
        setServerError(null);
        const currentPlans = userData.mealPlans ?? [];
        try {
            await api.delete(`/meal-plans/${planId}`);
        } catch (err) {
            setServerError(getServerErrorMessage(err.code, currentLang));
        }
        persistLocal({
            ...userData,
            mealPlans: currentPlans.filter((plan) => plan.id !== planId),
        });
    };

    const handleDeleteProfile = async () => {
        setServerError(null);
        try {
            if (userData.id) {
                await api.delete(`/users/${userData.id}`);
            }
        } catch (err) {
            setServerError(getServerErrorMessage(err.code, currentLang));
        } finally {
            if (onLogout) {
                onLogout();
            } else {
                setAuthToken(null);
                localStorage.removeItem("userData");
                setUserData({});
                setCurrentRoute?.("main");
            }
        }
    };

    return (
        <div className="profile-page">
            {serverError && (
                <div className="error-field" role="alert">{serverError}</div>
            )}
            <div className="profile-page-wrapper">
                <section className="profile-page__user-profile-block">
                    <UserProfileBlock
                        lang={lang}
                        setCurrentRoute={setCurrentRoute}
                        content={content}
                        savedData={userData}
                        onSaveProfile={handleSaveProfile}
                        onDeleteProfile={handleDeleteProfile}
                    />
                </section>
                <section className="profile-page__user-profile-folder">
                    <UserProfileFolder
                        lang={lang}
                        content={content}
                        savedData={userData}
                        mealPlans={userData.mealPlans ?? []}
                        allAllergens={ALLERGENS}
                        selectedAllergens={userData.allergens ?? []}
                        onToggleAllergen={handleToggleAllergen}
                        onDeletePlan={handleDeletePlan}
                        onNavigateToCalculator={onNavigateToCalculator}
                    />
                </section>
            </div>
        </div>
    );
}