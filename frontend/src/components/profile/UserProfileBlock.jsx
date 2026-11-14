import {useState} from "react";

export default function UserProfileBlock({lang, setCurrentRoute, t}) {
    const [userName, setUserName] = useState();
    const [userEmail, setUserEmail] = useState();
    const [userBirthDate, setUserBirthDate] = useState();

    return (
        <div className="profile-page__block-wrapper">
            <div className="profile-page__top-background-plate"></div>
            <div className="profile-page__user-photo">

            </div>
            <div className="user-content__user-data">
                <div className="user-content__user-data-main">
                    <input type="text" readOnly={true} className="user-content__name"
                           placeholder=""></input>
                    <input type="text" readOnly={true} className="user-content__email"></input>
                    <input type="date" readOnly={true} className="user-content__birth-date"></input>
                </div>
                <div className="user-content__user-data-additional">
                    <div className="additional-data-wrapper-grid">
                        <div className="data-block">
                            <div className="user-content__gender-dropdown-container">

                            </div>
                            <span className="user-content__label">
                                {t.genderLabel[lang]}
                            </span>
                        </div>
                        <div className="line"/>
                        <div className="data-block">
                            <input type="text" className="user-content__user-data-additional-input"></input>
                            <span className="user-content__label">
                                {t.heightLabel[lang]}
                            </span>
                        </div>

                        <div className="line"/>
                        <div className="data-block">
                            <input type="text" className="user-content__user-data-additional-input"></input>
                            <span className="user-content__label">
                                {t.weightLabel[lang]}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <button type="button" className="edit-profile-btn">
                {t.editBtn[lang]}
            </button>
            <button type="button" className="delete-profile-btn">
                {t.deleteAccountBtn[lang]}
            </button>
        </div>);
}