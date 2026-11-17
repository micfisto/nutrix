export const GoalType = Object.freeze({
    LOSE_WEIGHT: 'LOSE_WEIGHT',
    MAINTAIN: 'MAINTAIN',
    GAIN_MUSCLE: 'GAIN_MUSCLE'
});

export const goals = [
    {
        label: {ru: "Снижение веса", en: "Lose weight"},
        value: GoalType.LOSE_WEIGHT,
        bgColor: "#5B893C",
        factor: 0.85,
        tag: "high-protein"
    },
    {
        label: {ru: "Сохранение веса", en: "Maintain"},
        value: GoalType.MAINTAIN,
        bgColor: "#435A86",
        factor: 1,
        tag: "balanced"
    },
    {
        label: {ru: "Набор массы", en: "Gain muscle"},
        value: GoalType.GAIN_MUSCLE,
        bgColor: "#DE5D1A",
        factor: 1.15,
        tag: "high-carb"
    }
];