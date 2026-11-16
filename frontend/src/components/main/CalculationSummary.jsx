export default function CalculationSummary({lang, content, t, finalDailyCalories, finalWeekCalories, setCurrentRoute}) {
    return (
        <div className="summary__wrapper">
            <h3 className="summary__result-title">{t.summaryDailyCalorieTitle[lang]}</h3>
            <div className="summary__daily-result-value">
                {finalDailyCalories} {t.kcal[lang]}
            </div>
            <h3 className="summary__result-title">{t.summaryWeekCalorieTitle[lang]}</h3>
            <div className="summary__daily-result-value">
                {finalDailyCalories} {t.kcal[lang]}
            </div>
            <a href="#" className="summary__calculate-info-link"
               onClick={(e) => {
                   e.preventDefault();
                   setCurrentRoute('calculate-info');
               }}>
                {content.calculationInfoLink[lang]}
            </a>
        </div>
    );
}