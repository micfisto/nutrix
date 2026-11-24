import { GENDER_TYPES } from "../constants/Genders.js";
import { ActivityLevel } from "../constants/ActivitySteps.js";
import { GoalType } from "../constants/GoalType.js";

const VALID_ACTIVITY_LEVELS = Object.values(ActivityLevel);
const VALID_GOALS = Object.values(GoalType);

function toNullableNumber(value) {
    if (value === "" || value === null || value === undefined) return null;
    const num = Number(value);
    return Number.isFinite(num) ? num : null;
}

function toNullableString(value) {
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : null;
}

function normalizeActivityLevel(value, fallback = ActivityLevel.MODERATE) {
    const num = Number(value);
    return Number.isFinite(num) && VALID_ACTIVITY_LEVELS.includes(num) ? num : fallback;
}

function normalizeGoal(value, fallback = GoalType.MAINTAIN) {
    return typeof value === "string" && VALID_GOALS.includes(value) ? value : fallback;
}

export function createUpdateProfileRequestDto({
                                                  userId = null,
                                                  formData = {},
                                                  allergens = [],
                                                  mealPlans = [],
                                              }) {
    const normalizedGender =
        formData?.gender && Object.values(GENDER_TYPES).includes(formData.gender)
            ? formData.gender
            : GENDER_TYPES.NONE;

    const activityLevel = normalizeActivityLevel(
        formData?.activityLevel,
        ActivityLevel.MODERATE
    );
    const goal = normalizeGoal(formData?.goal, GoalType.MAINTAIN);

    return {
        userId: userId || null,
        name: toNullableString(formData?.name),
        email: toNullableString(formData?.email),
        birthDate: toNullableString(formData?.birthDate),
        gender: normalizedGender,
        height: toNullableNumber(formData?.height),
        weight: toNullableNumber(formData?.weight),
        activityLevel,
        goal,
        allergenIds: Array.isArray(allergens)
            ? allergens.map((item) => (typeof item === "string" ? item : item?.id)).filter(Boolean)
            : [],
        mealPlanIds: Array.isArray(mealPlans)
            ? mealPlans.map((plan) => (typeof plan === "string" ? plan : plan?.id)).filter(Boolean)
            : [],
    };
}

export function normalizeUserProfileData(rawData = {}) {
    const safe = rawData && typeof rawData === "object" ? rawData : {};

    return {
        ...safe,
        name: safe.name ?? "",
        email: safe.email ?? "",
        birthDate: safe.birthDate ?? "",
        gender: safe.gender ?? GENDER_TYPES.NONE,
        height: safe.height ?? null,
        weight: safe.weight ?? null,
        activityLevel: normalizeActivityLevel(safe.activityLevel, ActivityLevel.MODERATE),
        goal: normalizeGoal(safe.goal, GoalType.MAINTAIN),
        allergens: Array.isArray(safe.allergens) ? safe.allergens : [],
        mealPlans: Array.isArray(safe.mealPlans) ? safe.mealPlans : [],
    };
}