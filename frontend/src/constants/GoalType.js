export const GoalType = Object.freeze({
    LOSE_WEIGHT: 'LOSE_WEIGHT',
    MAINTAIN: 'MAINTAIN',
    GAIN_MUSCLE: 'GAIN_MUSCLE'
});

export const goals = [
    {
        label: {
            ru: "Набор массы",
            en: ""
        },
        value: GoalType.GAIN_MUSCLE
    },
    {
        label: {
            ru: "Сохранение веса",
            en:
                ""
        },
        value: GoalType.MAINTAIN
    },
    {
        label: {
            ru: "Снижение веса",
            en:
                ""
        },
        value: GoalType.LOSE_WEIGHT
    }
];