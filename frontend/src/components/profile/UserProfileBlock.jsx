import {useEffect, useRef, useState} from "react";
import {
    validateBirthDate,
    validateEmail,
    validateHeight,
    validateName,
    validateWeight
} from "../../utils/validators.js";
import {GENDER_OPTIONS, GENDER_TYPES} from "../../constants/Genders.js";
import {createUpdateProfileRequestDto} from "../../dtos/userProfile.dto.js";
import { globalError } from "../../utils/globalError.js";
import { translations } from "../../locales/translations.js";

function getProfileErrors(data, lang) {
    return {
        name: validateName(data.name, true, lang),
        email: validateEmail(data.email, true, lang),
        birthDate: validateBirthDate(data.birthDate, false, lang),
        height: validateHeight(data.height, false, lang),
        weight: validateWeight(data.weight, false, lang)
    };
}

export default function UserProfileBlock({
                                             lang,
                                             setCurrentRoute,
                                             content,
                                             savedData,
                                             onSaveProfile,
                                             onDeleteProfile
                                         }) {
    const [isEditing, setIsEditing] = useState(false);
    const [isGenderOpen, setIsGenderOpen] = useState(false);
    const [isBirthDateFocused, setIsBirthDateFocused] = useState(false);
    const genderDropdownRef = useRef(null);

    useEffect(() => {
        if (!isGenderOpen) return;
        const handleOutsideClick = (e) => {
            if (genderDropdownRef.current && !genderDropdownRef.current.contains(e.target)) {
                setIsGenderOpen(false);
            }
        };
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isGenderOpen]);

    const genderOptions = GENDER_OPTIONS.map((option) => ({
        value: option.value,
        label: content[option.labelKey]?.[lang] ?? option.value,
    }));

    const [formData, setFormData] = useState({
        name: savedData?.name ?? "",
        email: savedData?.email ?? "",
        birthDate: savedData?.birthDate ?? "",
        gender: savedData?.gender ?? GENDER_TYPES.NONE,
        height: savedData?.height !== null && savedData?.height !== undefined ? String(savedData.height) : "",
        weight: savedData?.weight !== null && savedData?.weight !== undefined ? String(savedData.weight) : "",
        activityLevel: savedData?.activityLevel,
        goal: savedData?.goal,
    });

    useEffect(() => {
        if (isEditing) return;
        setIsBirthDateFocused(false);
        setFormData({
            name: savedData?.name ?? "",
            email: savedData?.email ?? "",
            birthDate: savedData?.birthDate ?? "",
            gender: savedData?.gender ?? GENDER_TYPES.NONE,
            height: savedData?.height !== null && savedData?.height !== undefined ? String(savedData.height) : "",
            weight: savedData?.weight !== null && savedData?.weight !== undefined ? String(savedData.weight) : "",
            activityLevel: savedData?.activityLevel,
            goal: savedData?.goal,
        });
    }, [savedData, isEditing]);

    const [errors, setErrors] = useState({});

    const currentGenderLabel =
        genderOptions.find((opt) => opt.value === formData.gender)?.label ||
        content.unspecified[lang];

    const handleChange = (field, value) => {
        setFormData((prev) => {
            const updated = { ...prev, [field]: value };
            if (isEditing) {
                setErrors(getProfileErrors(updated, lang));
            }
            return updated;
        });
    };

    const handleSelectGender = (selectedGender) => {
        handleChange("gender", selectedGender);
        setIsGenderOpen(false);
    };

    const handlePrimaryButtonClick = () => {
        if (!isEditing) {
            setIsEditing(true);
            setErrors(getProfileErrors(formData, lang));
            return;
        }

        const currentErrors = getProfileErrors(formData, lang);
        setErrors(currentErrors);

        const hasAnyError = Object.values(currentErrors).some(Boolean);
        if (hasAnyError) return;

        const requestDto = createUpdateProfileRequestDto({
            userId: savedData?.id ?? savedData?.userId ?? null,
            formData,
            allergens: savedData?.allergens ?? [],
            mealPlans: savedData?.mealPlans ?? [],
        });

        onSaveProfile?.({
            ...formData,
            height: requestDto.height,
            weight: requestDto.weight,
            gender: requestDto.gender,
            requestDto,
        });
        setIsEditing(false);
        setIsGenderOpen(false);
    };

    const { hasErrors, globalErrorText } = globalError(errors, translations, lang);

    return (
        <div className={`profile-page__block-wrapper ${isEditing ? "is-editing" : ""}`}>
            <div className="profile-page__top-background-plate" />
            <div className="profile-page__user-photo" />

            <div className="user-content__user-data">
                <div className="user-content__user-data-main">
                    <input
                        type="text"
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className={`user-content__name ${errors.name ? "has-error" : ""}`}
                        value={formData.name}
                        placeholder={content.unspecified[lang]}
                        onChange={(e) => handleChange("name", e.target.value)}
                    />

                    <input
                        type="email"
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        className={`user-content__email ${errors.email ? "has-error" : ""}`}
                        placeholder={content.unspecified[lang]}
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                    />

                    <input
                        type={formData.birthDate || (isEditing && isBirthDateFocused) ? "date" : "text"}
                        readOnly={!isEditing}
                        disabled={!isEditing}
                        placeholder={content.birthDateLabel[lang]}
                        max={new Date().toISOString().split("T")[0]}
                        className={`user-content__birth-date ${errors.birthDate ? "has-error" : ""}`}
                        value={formData.birthDate}
                        onChange={(e) => handleChange("birthDate", e.target.value)}
                        onFocus={() => setIsBirthDateFocused(true)}
                        onBlur={() => setIsBirthDateFocused(false)}
                    />
                </div>

                <div className="user-content__user-data-additional">
                    <div className="additional-data-wrapper-grid">
                        <div className="data-block">
                            <div className="user-content__gender-dropdown-container" ref={genderDropdownRef}>
                                <button
                                    type="button"
                                    disabled={!isEditing}
                                    className="user-content__gender-trigger"
                                    onClick={() => isEditing && setIsGenderOpen((prev) => !prev)}
                                >
                                    <span>{currentGenderLabel}</span>
                                </button>

                                {isEditing && isGenderOpen && (
                                    <ul className="user-content__gender-menu">
                                        {genderOptions.map((option) => (
                                            <li key={option.value}>
                                                <button
                                                    type="button"
                                                    className={`user-content__gender-option ${
                                                        formData.gender === option.value ? "active" : ""
                                                    }`}
                                                    onClick={() => handleSelectGender(option.value)}
                                                >
                                                    {option.label}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            <span className="user-content__label">{content.genderLabel[lang]}</span>
                        </div>

                        <div className="line" />

                        <div className="data-block">
                            <input
                                type="text"
                                readOnly={!isEditing}
                                disabled={!isEditing}
                                inputMode="numeric"
                                className={`user-content__user-data-additional-input ${errors.height ? "has-error" : ""}`}
                                placeholder={content.unspecified[lang]}
                                value={formData.height}
                                onChange={(e) => handleChange("height", e.target.value)}
                            />
                            <span className="user-content__label">{content.heightLabel[lang]}</span>
                        </div>

                        <div className="line" />

                        <div className="data-block">
                            <input
                                type="text"
                                readOnly={!isEditing}
                                disabled={!isEditing}
                                inputMode="decimal"
                                className={`user-content__user-data-additional-input ${errors.weight ? "has-error" : ""}`}
                                placeholder={content.unspecified[lang]}
                                value={formData.weight}
                                onChange={(e) => handleChange("weight", e.target.value)}
                            />
                            <span className="user-content__label">{content.weightLabel[lang]}</span>
                        </div>
                    </div>
                </div>
            </div>

            <button
                type="button"
                disabled={isEditing && hasErrors}
                className={`edit-profile-btn ${isEditing ? "edit-profile-btn--save" : ""} ${
                    isEditing && hasErrors ? "edit-profile-btn--disabled" : ""
                }`}
                onClick={handlePrimaryButtonClick}
            >
                {isEditing ? content.saveBtn[lang] : content.editBtn[lang]}
            </button>

            {isEditing && hasErrors && (
                <div className="user-content__errors-under-btn">
                    <span className="user-content__field-error">{globalErrorText}</span>
                </div>
            )}

            <button type="button" className="delete-profile-btn" onClick={onDeleteProfile}>
                {content.deleteAccountBtn[lang]}
            </button>
        </div>
    );
}