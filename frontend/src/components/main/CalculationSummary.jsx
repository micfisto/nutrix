import {AnimatedNumber} from "../../utils/AnimatedNumber.jsx";

export default function CalculationSummary({lang, content, t, finalDailyCalories, finalWeekCalories, setCurrentRoute}) {
    return (
        <div className={"summary__wrapper"}>
            <div className={"summary__result-card"}>
                <h3 className={"summary__result-title"}>{t.summaryDailyCalorieTitle[lang]}</h3>
                <div className={"summary__daily-result-value"}>
                    <AnimatedNumber value={finalDailyCalories}/> {t.kcal[lang]}
                </div>
                <div className={"summary__week-result-block"}>
                    <h3 className={"summary__result-sub-title"}>{t.summaryWeekCalorieTitle[lang]}</h3>
                    <div className={"summary__week-result-value"}>
                        <AnimatedNumber value={finalWeekCalories}/> {t.kcal[lang]}
                    </div>
                </div>
                <a href="#" className={"summary__calculate-info-link"}
                   onClick={(e) => {
                       e.preventDefault();
                       setCurrentRoute('calculate-info');
                   }}
                   style={{display: "none"}}>
                    {content.calculationInfoLink[lang]}
                </a>
            </div>
        </div>
    );
}