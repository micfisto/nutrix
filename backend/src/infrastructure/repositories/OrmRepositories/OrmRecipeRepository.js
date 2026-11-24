import {RecipeMapper} from "../../mappers/RecipeMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

const RECIPE_INCLUDE = {
    ingredients: {
        include: {
            ingredient: true,
        },
    },
};

export class OrmRecipeRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async findById(id) {
        try {
            const rawRecipe = await this.#prisma.recipe.findUnique({
                where: {id},
                include: RECIPE_INCLUDE,
            });
            return RecipeMapper.toDomain(rawRecipe);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findAll() {
        try {
            const rawRecipes = await this.#prisma.recipe.findMany({
                include: RECIPE_INCLUDE,
            });
            return rawRecipes.map(raw => RecipeMapper.toDomain(raw));
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async save(recipe) {
        try {
            const data = RecipeMapper.toPersistence(recipe);
            const {ingredients, ...recipeData} = data;

            await this.#prisma.$transaction(async (tx) => {
                await tx.recipe.upsert({
                    where: {id: data.id},
                    update: recipeData,
                    create: recipeData,
                });

                await tx.recipeIngredient.deleteMany({where: {recipeId: data.id}});

                if (ingredients.length > 0) {
                    await tx.recipeIngredient.createMany({
                        data: ingredients.map((item) => ({
                            recipeId: data.id,
                            ingredientId: item.ingredient.id,
                            amount: item.amount,
                            amountInGrams: item.amountInGrams ?? 0,
                            unit: item.unit,
                        })),
                    });
                }
            });
        } catch (err) {
            throw new InfrastructureError('DATABASE_SAVE_ERROR', err);
        }
    }

    async delete(id) {
        try {
            await this.#prisma.recipe.delete({where: {id}});
        } catch (err) {
            throw new InfrastructureError('DATABASE_DELETE_ERROR', err);
        }
    }
}
