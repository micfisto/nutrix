import {activitySteps} from "../../constants/ActivitySteps.js";
import {useState} from "react";
import {validateAge, validateHeight, validateWeight} from "../../utils/validators.js";
import {calculatorDailyCalories} from "../../utils/calculateCalories.js";
import {globalError} from "../../utils/globalError.js";
import {calculateAge} from "../../utils/calculateAge.js";

export default function CaloriesCalculator({
                                               lang = 'ru',
                                               t,
                                               content,
                                               savedData = {},
                                               setCurrentRoute,
                                               onSaveUserData
                                           }) {
    const initialAge = savedData.birthDate ? calculateAge(savedData.birthDate) : (Number(savedData.age) || "");

    const [gender, setGender] = useState(savedData.gender || 'male');
    const [age, setAge] = useState(Number(initialAge) || '');
    const [height, setHeight] = useState(Number(savedData.height) || '');
    const [weight, setWeight] = useState(Number(savedData.weight) || '');
    const [activityIndex, setActivityIndex] = useState(Number(savedData.activityIndex) || 0);
    const [caloriesResult, setCaloriesResult] = useState(Number(savedData.caloriesResult) || null);

    const [errors, setErrors] = useState({});

    const currentlyActivity = activitySteps[activityIndex] || activitySteps[0];

    const handlerCalculate = (e) => {
        e.preventDefault();
        const newErrors = {};
        const ageErr = validateAge(age, true, lang);
        const heightErr = validateHeight(height, true, lang);
        const weightErr = validateWeight(weight, true, lang);

        if (ageErr) newErrors.age = ageErr;
        if (heightErr) newErrors.height = heightErr;
        if (weightErr) newErrors.weight = weightErr;

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        const result = calculatorDailyCalories({
            gender, age, height, weight, activityLevel: currentlyActivity.value
        });
        setCaloriesResult(result);

        if (onSaveUserData) {
            onSaveUserData({
                gender, age, height, weight, activityLevel: currentlyActivity.value
            })
        }
    };

    const handleResetCalculation = () => {
        setCaloriesResult(null);
        setErrors({})
    };

    const {hasErrors, globalErrorText} = globalError(errors, t, lang);
    return (
        <div className="calculator-wrapper">
            {!caloriesResult ? (
                <>
                    <h2>{content.calculatorTitle[lang]}</h2>
                    <form className="calculator-form" onSubmit={handlerCalculate}>
                        <div className="gender-toggle">
                            <button type="button" className={`gender-btn ${gender === 'male' ? 'active' : ''}`}
                                    onClick={() => setGender('male')}>
                                {t.genderMale[lang]}
                            </button>
                            <button type="button"
                                    className={`gender-btn ${gender === 'female' ? 'active' : ''}`}
                                    onClick={() => setGender('female')}>
                                {t.genderFemale[lang]}
                            </button>
                        </div>
                        <div className="inputs-grid">
                            <label className={`field-label ${errors.age ? 'label-error' : ''}`}>
                                {t.ageLabel[lang]}
                            </label>
                            <input
                                type="number"
                                value={age}
                                onChange={(e) => setAge(e.target.value)}/>
                            <label className={`field-label ${errors.height ? 'label-error' : ''}`}>
                                {t.heightLabel[lang]}
                            </label>
                            <input
                                type="number"
                                value={height}
                                onChange={(e) => setHeight(e.target.value)}/>
                            <label className={`field-label ${errors.weight ? 'label-error' : ''}`}>
                                {t.weightLabel[lang]}
                            </label>
                            <input
                                type="number"
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}/>
                        </div>
                        <div className="activity-slider-container">
                            <span className="activity-title"> {content.activityTitle[lang]}</span>
                            <label
                                className="activity-label"><strong>{currentlyActivity.label[lang]}</strong>
                            </label>
                            <input
                                type="range"
                                min="0"
                                max={activitySteps.length - 1}
                                step="1"
                                value={activityIndex}
                                onChange={(e) => setActivityIndex(Number(e.target.value))}
                                className="activity-styled-range"/>
                            <a href="#" className="activity-help-link"
                               onClick={(e) => {
                                   e.preventDefault();
                                   setCurrentRoute('activity-info');
                               }}>
                                {content.activityInfoLink[lang]}
                            </a>
                            <button type="submit" className="calculate-submit-btn">
                                {content.calcBtn[lang]}
                            </button>
                            {hasErrors && (
                                <div className="error-field">
                                    {globalErrorText}
                                </div>
                            )}
                        </div>
                    </form>
                </>
            ) : (
                <div className="calculator-result-card">
                    <h3 className="result-title">{t.dailyCalorieTitle[lang]}</h3>
                    <div className="result-value">
                        {caloriesResult} {t.kcal[lang]}
                    </div>
                    <button
                        type="button"
                        className="calculate-submit-btn reset-btn"
                        onClick={handleResetCalculation}
                    >
                        {t.recalculate[lang]}
                    </button>
                </div>
            )}
        </div>
    );
}