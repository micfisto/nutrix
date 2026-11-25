import {activitySteps} from "../../constants/ActivitySteps.js";
import {useState} from "react";
import {validateAge, validateHeight, validateWeight} from "../../utils/validators.js";
import {calculatorDailyCalories} from "../../utils/calculateCalories.js";
import {globalError} from "../../utils/globalError.js";
import {calculateAge} from "../../utils/calculateAge.js";
import {GENDER_TYPES} from "../../constants/Genders.js";

export default function CaloriesCalculator({
                                               lang = 'ru',
                                               t,
                                               content,
                                               savedData = {},
                                               setCurrentRoute,
                                               onSaveUserData,
                                               onCalculate
                                           }) {
    const initialAge = savedData.birthDate ? calculateAge(savedData.birthDate) : (Number(savedData.age) || "");
    const initialGender =
        savedData.gender === GENDER_TYPES.FEMALE
            ? GENDER_TYPES.FEMALE
            : GENDER_TYPES.MALE;
    const [gender, setGender] = useState(initialGender);
    const [age, setAge] = useState(Number(initialAge) || '');
    const [height, setHeight] = useState(Number(savedData.height) || '');
    const [weight, setWeight] = useState(Number(savedData.weight) || '');
    const [activityIndex, setActivityIndex] = useState(Number(savedData.activityIndex) || 0);
    const [caloriesResult, setCaloriesResult] = useState(Number(savedData.caloriesResult) || null);

    const [errors, setErrors] = useState({});

    const currentlyActivity = activitySteps[activityIndex] || activitySteps[0];

    const handleBlurField = (fieldName) => {
        if (fieldName === 'age') {
            setErrors((prev) => ({
                ...prev,
                age: validateAge(age, true, lang),
            }));
            return;
        }
        if (fieldName === 'height') {
            setErrors((prev) => ({
                ...prev,
                height: validateHeight(height, true, lang),
            }));
            return;
        }
        if (fieldName === 'weight') {
            setErrors((prev) => ({
                ...prev,
                weight: validateWeight(weight, true, lang),
            }));
        }
    };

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
        window.nutrixAnalytics?.trackCalculation();

        if (onSaveUserData) {
            onSaveUserData({
                gender, age, height, weight, activityLevel: currentlyActivity.value
            });
        }

        if (onCalculate)
            onCalculate(result);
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
                    <h2 className="calculator__title">{content.calculatorTitle[lang]}</h2>
                    <form className="calculator-form" onSubmit={handlerCalculate}>
                        <div className="calculator__gender-toggle">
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
                        <div className="calculator__input-field-wrapper">
                            <div className="calculator__grid">
                                <label className={`calculator__label ${errors.age ? 'label-error' : ''}`}>
                                    {t.ageLabel[lang]}
                                </label>
                                <label className={`calculator__label ${errors.height ? 'label-error' : ''}`}>
                                    {t.heightLabel[lang]}
                                </label>
                                <label className={`calculator__label ${errors.weight ? 'label-error' : ''}`}>
                                    {t.weightLabel[lang]}
                                </label>
                            </div>
                            <div className="calculator__grid">
                                <input
                                    type="text"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    onBlur={() => handleBlurField('age')}
                                    className={`calculator__input ${errors.age ? 'input-error' : ''}`}
                                />
                                <input
                                    type="text"
                                    value={height}
                                    onChange={(e) => setHeight(e.target.value)}
                                    onBlur={() => handleBlurField('height')}
                                    className={`calculator__input ${errors.height ? 'input-error' : ''}`}
                                />
                                <input
                                    type="text"
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    onBlur={() => handleBlurField('weight')}
                                    className={`calculator__input ${errors.weight ? 'input-error' : ''}`}
                                />
                            </div>
                        </div>
                        <div className="calculator__activity-slider-container">
                            <span className="calculator__activity-title"> {content.activityTitle[lang]}</span>
                            <label
                                className="calculator__activity-label"><strong>{currentlyActivity.label[lang]}</strong>
                            </label>
                            <div className="calculator__range-wrapper">
                                <div
                                    className="calculator__range-progress"
                                    style={{width: `${(activityIndex / (activitySteps.length - 1)) * 100}%`}}
                                ></div>
                                <input
                                    type="range"
                                    min="0"
                                    max={activitySteps.length - 1}
                                    step="1"
                                    value={activityIndex}
                                    onChange={(e) => setActivityIndex(Number(e.target.value))}
                                    className="calculator__activity-styled-range"
                                />
                                <div className="calculator__range-ticks">
                                    {activitySteps.map((_, idx) => (
                                        <span
                                            key={idx}
                                            className={`calculator__tick ${idx <= activityIndex ? 'active-tick' : ''}`}
                                            onClick={() => setActivityIndex(idx)}
                                        ></span>
                                    ))}
                                </div>
                            </div>
                            <a href="#" className="calculator__activity-help-link"
                               onClick={(e) => {
                                   e.preventDefault();
                                   setCurrentRoute('activity-info');
                               }}>
                                {content.activityInfoLink[lang]}
                            </a>
                            <button type="submit" className="calculator__calculate-submit-btn">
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
                <div className="calculator__result-card">
                    <h3 className="calculator__result-title">{t.dailyCalorieTitle[lang]}</h3>
                    <div className="calculator__result-value">
                        {caloriesResult} {t.kcal[lang]}
                    </div>
                    <button
                        type="button"
                        className="calculator__calculate-submit-btn reset-btn"
                        onClick={handleResetCalculation}
                    >
                        {t.recalculate[lang]}
                    </button>
                </div>
            )}
        </div>
    );
}