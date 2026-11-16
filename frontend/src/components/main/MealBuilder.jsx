export default function MealBuilder({lang, t, content, finalWeekCalories}) {
    return (
        <div className="meal-biulder__wrapper">
            <h2 className="meal-biulder__title">

            </h2>
            <div className="meal-biulder__settings">
                <p className="meal-biulder__settings_descripyion">

                </p>
                <div className="meal-biulder__settings-checkbox">
                </div>
                <button type="submit" className="meal-biulder__submit-btn">

                </button>
            </div>
            <div className="meal-biulder__builder-wrapper">
                <div className="meal-biulder__weekday">

                </div>
                <div className="meal-biulder__meal-day-plan"></div>
            </div>
            <div className="meal-biulder__ingredients-wrapper">

            </div>
            <div className="meal-biulder__meal-progress-bar"></div>
            <div className="meal-biulder__buttons-container">

            </div>
        </div>
    );
}