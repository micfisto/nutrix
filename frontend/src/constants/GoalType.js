export const GoalType = Object.freeze({
    LOSE_WEIGHT: 'LOSE_WEIGHT',
    MAINTAIN: 'MAINTAIN',
    GAIN_MUSCLE: 'GAIN_MUSCLE'
});

export const goals = [
    {
        label: {ru: "Набор массы", en: "Gain muscle"},
        value: GoalType.GAIN_MUSCLE,
        bgColor: "#DE5D1A",
        factor: 1.15,
        macrosRatio: {protein: 0.30, fat: 0.20, carbs: 0.50},
        tag: "high-carb"
    },
    {
        label: {ru: "Сохранение веса", en: "Maintain"},
        value: GoalType.MAINTAIN,
        bgColor: "#A4937F",
        factor: 1,
        macrosRatio: {protein: 0.25, fat: 0.30, carbs: 0.45},
        tag: "balanced"
    },
    {
        label: {ru: "Снижение веса", en: "Lose weight"},
        value: GoalType.LOSE_WEIGHT,
        bgColor: "#5B893C",
        factor: 0.85,
        macrosRatio: {protein: 0.35, fat: 0.25, carbs: 0.40},
        tag: "high-protein"
    }
];