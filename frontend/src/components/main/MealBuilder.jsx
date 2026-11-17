import {useState} from "react";
import AddMealBtnIcon from "../../assets/icons/add_meal.svg?react";

export default function MealBuilder({lang, t, content, finalWeekCalories, savedData, currentGoal}) {
    const [targetCalories, setTargetCalories] = useState(finalWeekCalories);
    const [goal, setGoal] = useState(currentGoal);
    const [mealsConfig, setMealsConfig] = useState({
        breakfast: true,
        lunch: true,
        dinner: true,
        snacks: 0,
        cookingForFewDay: true
    });

    const [selectedDay, setSelectedDay] = useState('monday');
    const daysList = [
        {key: 'monday', label: content.daysOfWeek.monday[lang]},
        {key: 'tuesday', label: content.daysOfWeek.tuesday[lang]},
        {key: 'wednesday', label: content.daysOfWeek.wednesday[lang]},
        {key: 'thursday', label: content.daysOfWeek.thursday[lang]},
        {key: 'friday', label: content.daysOfWeek.friday[lang]},
        {key: 'saturday', label: content.daysOfWeek.saturday[lang]},
        {key: 'sunday', label: content.daysOfWeek.sunday[lang]},
    ];


    const [mealPlan, setMEalPlan] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleCheckboxChange = (mealSettingName) => {
        setMealsConfig(prev => ({...prev, [mealSettingName]: !prev[mealSettingName]}));
    }

    return (
        <div className={"meal-builder__wrapper"}>
            <h2 className={"meal-builder__title"}>
                {content.rationSelectionTitle[lang]}
            </h2>
            <div className={"meal-builder__settings"}>
                <p className={"meal-builder__settings_description"}>
                    {content.rationBuilderDescription[lang]}
                </p>
                <div className={"meal-builder__setting-checkboxes"}>
                    <label className={"meal-builder__checkbox-block"}>
                        <span className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.breakfast[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.breakfast}
                            onChange={() => handleCheckboxChange('breakfast')}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                    <label className={"meal-builder__checkbox-block"}>
                        <span className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.lunch[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.lunch}
                            onChange={() => handleCheckboxChange('lunch')}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                    <label className={"meal-builder__checkbox-block"}>
                        <span className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.dinner[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.dinner}
                            onChange={() => handleCheckboxChange('dinner')}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                    <div className={"meal-builder__snacks-count-container"}>
                        <span
                            className={"meal-builder__label-snacks"}>{content.rationBuilderCheckBoxes.numbersOfSnack[lang]}</span>
                        <input
                            type={"number"}
                            className={"meal-builder__snacks-input"}
                            min={"0"}
                            max={"5"}
                            value={mealsConfig.snacks}
                            onChange={(e) => {
                                let val = parseInt(e.target.value, 10);
                                const validValue = isNaN(val) ? 0 : Math.max(0, Math.min(5, val));
                                setMealsConfig(prev => ({...prev, snacks: validValue}));
                            }}/>
                    </div>
                    <label className={"meal-builder__checkbox-block"}>
                        <span
                            className={"meal-builder__label"}>{content.rationBuilderCheckBoxes.cookingForFewDay[lang]}</span>
                        <input
                            type={"checkbox"}
                            className={"meal-builder__native-checkbox"}
                            checked={mealsConfig.cookingForFewDay}
                            onChange={() => handleCheckboxChange('cookingForFewDay')}/>
                        <span className={"meal-builder__checkbox"}></span>
                    </label>
                </div>
                <button type={"submit"} className={"meal-builder__submit-btn"}>
                    {content.selectMenuBtn[lang]}
                </button>
            </div>
            <section className={"meal-builder__builder-section"}>
                <div className={"meal-builder__day-of-week"}>
                    {daysList.map((day) => (
                        <button key={day.key}
                                type={"button"}
                                className={`meal-builder__day-btn ${selectedDay === day.key ? 'active' : ''}`}
                                onClick={() => setSelectedDay(day.key)}>
                            {day.label}
                        </button>
                    ))}
                </div>
                <div className={"meal-builder__meal-day-plan-container"}>
                    <button type={"button"} className={"meal-builder__add-btn"}>
                        <AddMealBtnIcon className={"meal-builder__add-btn-icon"}/>
                    </button>
                </div>
            </section>
            <div className={"meal-builder__ingredients-wrapper"}>
                <div className={"meal-builder__ingredients-title-plate"}>
                    <h4 className={"meal-builder__ingredients-title"}>
                        {content.ingredients[lang]}
                    </h4>
                </div>
                <div className={"meal-builder__ingredients-container"}>

                </div>
            </div>
            <div className={"meal-builder__meal-progress-bar-wrapper"}>

            </div>
            <div className={"meal-builder__buttons-container"}>
                <button type={"button"} className={"meal-builder__save-btn"}>
                    {content.saveBtn[lang]}
                </button>
            </div>
        </div>
    );
}