import { GENDER_TYPES } from "../constants/Genders.js";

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

export function createUpdateProfileRequestDto({
                                                  userId = null,
                                                  formData,
                                                  allergens = [],
                                                  mealPlans = [],
                                              }) {
    const normalizedGender =
        formData?.gender && Object.values(GENDER_TYPES).includes(formData.gender)
            ? formData.gender
            : GENDER_TYPES.NONE;

    return {
        userId: userId || null,
        name: toNullableString(formData?.name),
        email: toNullableString(formData?.email),
        birthDate: toNullableString(formData?.birthDate),
        gender: normalizedGender,
        height: toNullableNumber(formData?.height),
        weight: toNullableNumber(formData?.weight),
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
        allergens: Array.isArray(safe.allergens) ? safe.allergens : [],
        mealPlans: Array.isArray(safe.mealPlans) ? safe.mealPlans : [],
    };
}