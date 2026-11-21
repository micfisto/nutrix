import {useState} from "react";

export default function UserProfileFolder({lang, setCurrentRoute, content}) {

    const [activeTab, setActiveTab] = useState('meals');

    const modifier = ["active", "hidden"];

    return (
        <div className="profile-page__folder-wrapper">
            <div className={`folder__my-meal-plan ${activeTab === 'meals' ? 'active' : 'hidden'}`}>
                <button className="bookmark-plate-btn" type="button"
                        onClick={() => {
                            setActiveTab('meals')
                        }}>
                    {content.myMealPlans[lang]}
                </button>
                <div className="folder-data-container">
                    <div className="my-meals-wrapper">
                        <div className="folder-btn-group"></div>
                    </div>
                </div>
            </div>
            <div className={`folder__my-allergens ${activeTab === 'allergens' ? 'active' : 'hidden'}`}>
                <button className="bookmark-plate-btn" type="button" onClick={() => {
                    setActiveTab('allergens')
                }}>
                    {content.myAllergens[lang]}
                </button>
                <div className="folder-data-container">
                    <div className="my-allergens-wrapper">
                        <div className="user-selected-allergens">

                        </div>
                        <div className="user-available-allergens">

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}