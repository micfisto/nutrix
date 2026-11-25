import { DomainError } from "../errors/DomainError.js";
import { RecipeErrors } from "../errors/RecipeErrors.js";
import { Ingredient } from "./Ingredient.js";
import { Validator } from "../helpers/Validator.js";
import { INGREDIENT_UNITS, ALLOWED_RECIPE_TAGS } from "../enums/MealBuilder.constants.js";

const VALID_UNITS = Object.values(INGREDIENT_UNITS);

export class Recipe {
    #id;
    #title;
    #description;
    #servings;
    #ingredients;
    #instructions;
    #tags;
    #updatedAt;

    constructor(
        id = crypto.randomUUID(),
        title,
        description = "",
        servings = 1,
        ingredients = [],
        updatedAt = null,
        instructions = [],
        tags = []
    ) {
        this.#id = id;
        this.#title = this.#validateTitle(title);
        this.#description = typeof description === "string" ? description.trim() : "";
        this.#servings = this.#validateServings(servings);
        this.#ingredients = this.#validateIngredients(ingredients);
        this.#instructions = this.#validateInstructions(instructions);
        this.#tags = this.#validateTags(tags);
        this.#updatedAt = updatedAt ? new Date(updatedAt) : new Date();
    }

    static create({ title, description = "", servings = 1, ingredients = [], instructions = [], tags = [] }) {
        return new Recipe(crypto.randomUUID(), title, description, servings, ingredients, null, instructions, tags);
    }

    static restore({ id, title, description, servings, ingredients, updatedAt, instructions = [], tags = [] }) {
        if (!id) throw new DomainError(RecipeErrors.IdRequired);

        const restoredIngredients = Array.isArray(ingredients)
            ? ingredients.map((item) => {
                const amount = item.amount ?? item.amountInGrams;
                const unit = item.unit && VALID_UNITS.includes(item.unit)
                    ? item.unit
                    : INGREDIENT_UNITS.GRAM;

                return {
                    ingredient: item.ingredient instanceof Ingredient
                        ? item.ingredient
                        : Ingredient.restore(item.ingredient),
                    amount,
                    amountInGrams: item.amountInGrams ?? (unit === INGREDIENT_UNITS.GRAM ? amount : 0),
                    unit,
                };
            })
            : [];

        return new Recipe(id, title, description, servings, restoredIngredients, updatedAt, instructions, tags);
    }

    get id() {
        return this.#id;
    }

    get title() {
        return this.#title;
    }

    get description() {
        return this.#description;
    }

    get servings() {
        return this.#servings;
    }

    get ingredients() {
        return this.#ingredients.map((i) => ({
            ingredient: i.ingredient,
            amount: i.amount,
            amountInGrams: i.amountInGrams,
            unit: i.unit,
        }));
    }

    get instructions() {
        return [...this.#instructions];
    }

    get tags() {
        return [...this.#tags];
    }

    get updatedAt() {
        return new Date(this.#updatedAt);
    }

    #getGramsForItem(item) {
        const grams = item.amountInGrams ?? (item.unit === INGREDIENT_UNITS.GRAM ? item.amount : 0);
        return typeof grams === "number" && Number.isFinite(grams) ? grams : 0;
    }

    get totalCalories() {
        const total = this.#ingredients.reduce((sum, item) => {
            return sum + item.ingredient.caloriesPer100g * (this.#getGramsForItem(item) / 100);
        }, 0);
        return Number(total.toFixed(1));
    }

    get totalProteins() {
        const total = this.#ingredients.reduce((sum, item) => {
            return sum + item.ingredient.proteinsPer100g * (this.#getGramsForItem(item) / 100);
        }, 0);
        return Number(total.toFixed(1));
    }

    get totalFats() {
        const total = this.#ingredients.reduce((sum, item) => {
            return sum + item.ingredient.fatsPer100g * (this.#getGramsForItem(item) / 100);
        }, 0);
        return Number(total.toFixed(1));
    }

    get totalCarbs() {
        const total = this.#ingredients.reduce((sum, item) => {
            return sum + item.ingredient.carbsPer100g * (this.#getGramsForItem(item) / 100);
        }, 0);
        return Number(total.toFixed(1));
    }

    get nutrientsPerServing() {
        const servings = this.#servings || 1;
        return {
            calories: Math.round(this.totalCalories / servings),
            protein: Number((this.totalProteins / servings).toFixed(1)),
            fat: Number((this.totalFats / servings).toFixed(1)),
            carbs: Number((this.totalCarbs / servings).toFixed(1)),
        };
    }

    #touch() {
        this.#updatedAt = new Date();
    }

    changeTitle(newTitle) {
        this.#title = this.#validateTitle(newTitle);
        this.#touch();
    }

    changeDescription(newDescription) {
        this.#description = typeof newDescription === "string" ? newDescription.trim() : "";
        this.#touch();
    }

    changeServings(newServings) {
        this.#servings = this.#validateServings(newServings);
        this.#touch();
    }

    changeInstructions(newInstructions) {
        this.#instructions = this.#validateInstructions(newInstructions);
        this.#touch();
    }

    changeTags(newTags) {
        this.#tags = this.#validateTags(newTags);
        this.#touch();
    }

    addIngredient(ingredient, amount, unit = INGREDIENT_UNITS.GRAM) {
        const normalizedUnit = VALID_UNITS.includes(unit) ? unit : INGREDIENT_UNITS.GRAM;
        this.#validateIngredient(ingredient, amount, normalizedUnit);

        const existingIndex = this.#ingredients.findIndex((i) => i.ingredient.id === ingredient.id);
        const amountInGrams = normalizedUnit === INGREDIENT_UNITS.GRAM ? amount : 0;

        if (existingIndex !== -1) {
            const current = this.#ingredients[existingIndex];
            const updatedAmount = current.amount + amount;
            const updatedGrams = (current.amountInGrams ?? 0) + amountInGrams;
            this.#ingredients[existingIndex] = {
                ingredient,
                amount: updatedAmount,
                amountInGrams: updatedGrams,
                unit: current.unit || normalizedUnit,
            };
        } else {
            this.#ingredients.push({
                ingredient,
                amount,
                amountInGrams,
                unit: normalizedUnit,
            });
        }

        this.#touch();
    }

    removeIngredient(ingredientId) {
        this.#ingredients = this.#ingredients.filter((i) => i.ingredient.id !== ingredientId);
        this.#touch();
    }

    #validateTitle(title) {
        return Validator.string(title, {
            emptyError: RecipeErrors.TitleEmpty,
            minLength: 2,
            shortError: RecipeErrors.TitleTooShort,
            maxLength: 100,
            longError: RecipeErrors.TitleTooLong,
            collapseSpaces: true,
        });
    }

    #validateServings(servings) {
        return Validator.number(servings, { min: 0.1, errorKey: RecipeErrors.InvalidServings });
    }

    #validateIngredient(ingredient, amount, unit = INGREDIENT_UNITS.GRAM) {
        Validator.instanceOf(ingredient, Ingredient, RecipeErrors.InvalidIngredient);
        Validator.number(amount, { min: 0.1 });
        if (!VALID_UNITS.includes(unit)) {
            throw new DomainError(RecipeErrors.InvalidIngredient);
        }
    }

    #validateInstructions(instructions) {
        if (!Array.isArray(instructions)) {
            throw new DomainError(RecipeErrors.ItemsEmpty);
        }
        return instructions
            .map((step) => (typeof step === "string" ? step.trim() : ""))
            .filter(Boolean);
    }

    #validateTags(tags) {
        if (!Array.isArray(tags)) {
            return [];
        }
        return [...new Set(tags.filter((tag) => ALLOWED_RECIPE_TAGS.includes(tag)))];
    }

    #validateIngredients(ingredients) {
        if (!Array.isArray(ingredients)) {
            throw new DomainError(RecipeErrors.ItemsEmpty);
        }

        return ingredients.map((i) => {
            const amount = i.amount ?? i.amountInGrams;
            const unit = i.unit && VALID_UNITS.includes(i.unit) ? i.unit : INGREDIENT_UNITS.GRAM;
            this.#validateIngredient(i.ingredient, amount, unit);
            return {
                ingredient: i.ingredient,
                amount,
                amountInGrams: i.amountInGrams ?? (unit === INGREDIENT_UNITS.GRAM ? amount : 0),
                unit,
            };
        });
    }

    toJSON() {
        return {
            id: this.#id,
            title: this.#title,
            description: this.#description,
            servings: this.#servings,
            ingredients: this.#ingredients.map((i) => ({
                ingredient: i.ingredient.toJSON ? i.ingredient.toJSON() : i.ingredient,
                amount: i.amount,
                amountInGrams: i.amountInGrams,
                unit: i.unit,
            })),
            instructions: [...this.#instructions],
            tags: [...this.#tags],
            nutrientsPerServing: this.nutrientsPerServing,
            updatedAt: this.#updatedAt,
        };
    }
}