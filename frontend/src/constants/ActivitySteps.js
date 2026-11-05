export const ActivityLevel = Object.freeze({
    SEDENTARY: 1.2,      // Сидячий образ жизни
    LIGHT: 1.375,        // Легкая активность
    MODERATE: 1.55,      // Умеренная активность
    HIGH: 1.725,         // Высокая активность
    VERY_HIGH: 1.9       // Экстремальная активность
});

export const activitySteps = [
    {
        label: {
            ru: "Сидячий",
            en: "Sedentary"
        },
        value: ActivityLevel.SEDENTARY,
    },
    {
        label: {
            ru: "Легкая",
            en: "Light"
        },
        value: ActivityLevel.LIGHT,
    },
    {
        label: {
            ru: "Умеренная",
            en: "Moderate"
        },
        value: ActivityLevel.MODERATE,
    },
    {
        label: {
            ru: "Высокая",
            en: "High"
        },
        value: ActivityLevel.HIGH,
    },
    {
        label: {
            ru: "Очень высокая",
            en: "Very high"
        },
        value: ActivityLevel.VERY_HIGH
    },
];