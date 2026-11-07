export function calculatorDailyCalories({gender, age, height, weight, activityLevel}) {
    if (!age || !height || !weight || Number(age) <= 0 || Number(age) > 120 || Number(height) <= 0 || Number(height) >
        250 || Number(weight) <= 0 || Number(weight) > 300) {
        return null;
    }

    let bmr = (10 * Number(weight)) + (6.25 * Number(height)) - (5 * Number(age));

    if (gender === 'male') {
        bmr += 5;
    } else {
        bmr -= 161;
    }

    return Math.round(bmr * Number(activityLevel));
}