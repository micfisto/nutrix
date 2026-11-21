import {useState} from "react";
import {
    validateBirthDate,
    validateEmail,
    validateHeight,
    validateName,
    validateWeight
} from "../../utils/validators.js";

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

    const [formData, setFormData] = useState({
        name: savedData?.name ?? "",
        email: savedData?.email ?? "",
        birthDate: savedData?.birthDate ?? "",
        gender: savedData?.gender ?? "",
        height: savedData?.height ? String(savedData.height) : "",
        weight: savedData?.weight ? String(savedData.weight) : "",
    })

    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setFormData((prev) => {
            const updated = {...prev, [field]: value};
            if (isEditing) {
                setErrors(getProfileErrors(updated, lang));
            }
            return updated;
        });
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

        onSaveProfile?.({
            ...formData,
            height: formData.height !== "" ? Number(formData.height) : null,
            weight: formData.weight !== "" ? Number(formData.weight) : null,
        });
        setIsEditing(false);
    };

    const hasErrors = Object.values(errors).some(Boolean);

    return (
        <div className={`profile-page__block-wrapper ${isEditing ? "is-editing" : ""}`}>
            <div className="profile-page__top-background-plate"/>
            <div className="profile-page__user-photo"/>

            <div className="user-content__user-data">
                <div className="user-content__user-data-main">
                    <input
                        type="text"
                        readOnly={!isEditing}
                        className={`user-content__name ${errors.name ? "has-error" : ""}`}
                        value={formData.name}
                        placeholder={content.unspecified[lang]}
                        onChange={(e) => handleChange("name", e.target.value)}
                    />
                    {isEditing && errors.name && (
                        <span className="user-content__field-error">{errors.name}</span>
                    )}

                    <input
                        type="email"
                        readOnly={!isEditing}
                        className={`user-content__email ${errors.email ? "has-error" : ""}`}
                        placeholder={content.unspecified[lang]}
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                    />
                    {isEditing && errors.email && (
                        <span className="user-content__field-error">{errors.email}</span>
                    )}

                    <input
                        type="date"
                        readOnly={!isEditing}
                        className="user-content__birth-date"
                        value={formData.birthDate}
                        onChange={(e) => handleChange("birthDate", e.target.value)}
                    />
                </div>

                <div className="user-content__user-data-additional">
                    <div className="additional-data-wrapper-grid">
                        <div className="data-block">
                            <div className="user-content__gender-dropdown-container">
                                {/* здесь выпадающий список пола в режиме isEditing */}
                            </div>
                            <span className="user-content__label">{content.genderLabel[lang]}</span>
                        </div>

                        <div className="line"/>

                        <div className="data-block">
                            <input
                                type="text"
                                readOnly={!isEditing}
                                inputMode="numeric"
                                className={`user-content__user-data-additional-input ${errors.height ? "has-error" : ""}`}
                                placeholder={content.unspecified[lang]}
                                value={formData.height}
                                onChange={(e) => handleChange("height", e.target.value)}
                            />
                            <span className="user-content__label">{content.heightLabel[lang]}</span>
                        </div>

                        <div className="line"/>

                        <div className="data-block">
                            <input
                                type="text"
                                readOnly={!isEditing}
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
                className={`edit-profile-btn ${isEditing ? "edit-profile-btn--save" : ""} ${hasErrors ? "edit-profile-btn--disabled" : ""}`}
                onClick={handlePrimaryButtonClick}
            >
                {isEditing ? content.saveBtn[lang] : content.editBtn[lang]}
            </button>

            {isEditing && hasErrors && (
                <p className="user-content__save-hint">{content.profileValidationError[lang]}</p>
            )}

            <button type="button" className="delete-profile-btn" onClick={onDeleteProfile}>
                {content.deleteAccountBtn[lang]}
            </button>
        </div>
    );
}