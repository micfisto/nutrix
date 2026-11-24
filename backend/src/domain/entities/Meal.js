import {DomainError} from "../errors/DomainError.js";
import {MealErrors} from "../errors/MealErrors.js";
import {Recipe} from "./Recipe.js";
import {MEAL_TYPES} from "../enums/MealBuilder.constants.js";

const VALID_MEAL_TYPES = Object.values(MEAL_TYPES);

export class Meal {
    #id;
    #name;
    #mealType;
    #items;
    #updatedAt;

    constructor(id = crypto.randomUUID(), name, mealType = MEAL_TYPES.LUNCH, items = [], updatedAt = null) {
        this.#id = id;
        this.#name = this.#validateName(name);
        this.#mealType = this.#validateMealType(mealType);
        this.#items = this.#validateItems(items);
        this.#updatedAt = updatedAt ? new Date(updatedAt) : new Date();
    }

    static create({name, mealType = MEAL_TYPES.LUNCH, items = []}) {
        return new Meal(crypto.randomUUID(), name, mealType, items);
    }

    static restore({id, name, mealType, items, updatedAt}) {
        if (!id)
            throw new DomainError(MealErrors.IdRequired);

        const restoredItems = Array.isArray(items)
            ? items.map(item => ({
                recipe: item.recipe instanceof Recipe ? item.recipe : Recipe.restore(item.recipe),
                servings: item.servings
            }))
            : [];

        return new Meal(id, name, mealType, restoredItems, updatedAt);
    }

    #touch() {
        this.#updatedAt = new Date();
    }

    get id() {
        return this.#id;
    }

    get name() {
        return this.#name;
    }

    get mealType() {
        return this.#mealType;
    }

    get items() {
        return [...this.#items];
    }

    get updatedAt() {
        return new Date(this.#updatedAt);
    }

    get totalNutrients() {
        return this.#items.reduce(
            (acc, item) => {
                const recipeNutrients = item.recipe.nutrientsPerServing; // КБЖУ на 1 порцию
                return {
                    calories: acc.calories + (recipeNutrients.calories * item.servings),
                    protein: acc.protein + (recipeNutrients.protein * item.servings),
                    fat: acc.fat + (recipeNutrients.fat * item.servings),
                    carbs: acc.carbs + (recipeNutrients.carbs * item.servings)
                };
            },
            {calories: 0, protein: 0, fat: 0, carbs: 0}
        );
    }

    addRecipe(recipe, servings = 1) {
        if (!(recipe instanceof Recipe)) throw new DomainError(MealErrors.InvalidRecipe);
        if (typeof servings !== 'number' || servings <= 0) throw new DomainError(MealErrors.InvalidServings);

        this.#items.push({recipe, servings});
        this.#touch();
    }

    removeRecipe(recipeId) {
        this.#items = this.#items.filter(item => item.recipe.id !== recipeId);
        this.#touch();
    }

    changeName(newName) {
        this.#name = this.#validateName(newName);
        this.#touch();
    }

    changeMealType(newMealType) {
        this.#mealType = this.#validateMealType(newMealType);
        this.#touch();
    }

    #validateMealType(mealType) {
        return VALID_MEAL_TYPES.includes(mealType) ? mealType : MEAL_TYPES.LUNCH;
    }

    #validateName(name) {
        if (!name || typeof name !== 'string' || !name.trim()) {
            throw new DomainError(MealErrors.NameEmpty);
        }
        return name.trim();
    }

    #validateItems(items) {
        if (!Array.isArray(items)) return [];
        return items;
    }

    toJSON() {
        return {
            id: this.#id,
            name: this.#name,
            mealType: this.#mealType,
            items: this.#items.map(i => ({
                recipe: i.recipe.toJSON ? i.recipe.toJSON() : i.recipe,
                servings: i.servings
            })),
            totalNutrients: this.totalNutrients
        }
    }
}