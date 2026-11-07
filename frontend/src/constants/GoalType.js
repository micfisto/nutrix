export const GoalType = Object.freeze({
    LOSE_WEIGHT: 'LOSE_WEIGHT',
    MAINTAIN: 'MAINTAIN',
    GAIN_MUSCLE: 'GAIN_MUSCLE'
});

export const goals = [
    {
        label: {ru: "Набор массы", en: "Gain muscle"},
        value: GoalType.GAIN_MUSCLE,
        bgColor: "#DE5D1A"
    },
    {
        label: {ru: "Сохранение веса", en: "Maintain"},
        value: GoalType.MAINTAIN,
        bgColor: "#A69D8F"
    },
    {
        label: {ru: "Снижение веса", en: "Lose weight"},
        value: GoalType.LOSE_WEIGHT,
        bgColor: "#5B893C"
    }
];