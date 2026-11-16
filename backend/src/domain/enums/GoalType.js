export const GoalType = Object.freeze({
    LOSE_WEIGHT: 'LOSE_WEIGHT',
    MAINTAIN: 'MAINTAIN',
    GAIN_MUSCLE: 'GAIN_MUSCLE'
});

export const goals = [
    {
        value: GoalType.GAIN_MUSCLE,
        factor: 1.15,
        macrosRatio: {protein: 0.30, fat: 0.20, carbs: 0.50},
        tag: "high-carb"
    },
    {
        value: GoalType.MAINTAIN,
        factor: 1,
        macrosRatio: {protein: 0.25, fat: 0.30, carbs: 0.45},
        tag: "balanced"
    },
    {
        value: GoalType.LOSE_WEIGHT,
        factor: 0.85,
        macrosRatio: {protein: 0.35, fat: 0.25, carbs: 0.40},
        tag: "high-protein"
    }
];