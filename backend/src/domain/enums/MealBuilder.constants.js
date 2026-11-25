export const MEAL_KEYS = {
    BREAKFAST: "breakfast",
    LUNCH: "lunch",
    DINNER: "dinner",
    SNACKS: "snacks",
    COOKING_FOR_FEW_DAYS: "cookingForFewDay",
};

export const MEAL_TYPES = {
    BREAKFAST: "breakfast",
    LUNCH: "lunch",
    DINNER: "dinner",
    SNACK: "snack",
};

export const ALLOWED_MEAL_TYPES = Object.values(MEAL_TYPES);

export const INGREDIENT_UNITS = {
    GRAM: "g",
    MILLILITER: "ml",
    PIECE: "pcs",
};

export const DAYS_OF_WEEK = {
    MONDAY: "monday",
    TUESDAY: "tuesday",
    WEDNESDAY: "wednesday",
    THURSDAY: "thursday",
    FRIDAY: "friday",
    SATURDAY: "saturday",
    SUNDAY: "sunday",
};

export const DAYS_ORDER = [
    DAYS_OF_WEEK.MONDAY,
    DAYS_OF_WEEK.TUESDAY,
    DAYS_OF_WEEK.WEDNESDAY,
    DAYS_OF_WEEK.THURSDAY,
    DAYS_OF_WEEK.FRIDAY,
    DAYS_OF_WEEK.SATURDAY,
    DAYS_OF_WEEK.SUNDAY,
];

export const SNACKS_LIMITS = {
    MIN: 0,
    MAX: 5,
    DEFAULT: 0,
};

export const MAX_MEALS_PER_DAY = 8;

export const RECIPE_TAGS = {
    BREAKFAST: "breakfast",
    LUNCH: "lunch",
    DINNER: "dinner",
    SNACK: "snack",
    HIGH_PROTEIN: "high-protein",
    LOW_CARB: "low-carb",
    VEGETARIAN: "vegetarian",
    VEGAN: "vegan",
    GLUTEN_FREE: "gluten-free",
    DAIRY_FREE: "dairy-free",
    QUICK: "quick",
    BATCH_COOK: "batch-cook",
};

export const ALLOWED_RECIPE_TAGS = Object.values(RECIPE_TAGS);