import {MealMapper} from "../../mappers/MealMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

const MEAL_INCLUDE = {
    items: {
        include: {
            recipe: {
                include: {
                    ingredients: {
                        include: {
                            ingredient: true,
                        },
                    },
                },
            },
        },
    },
};

export class OrmMealRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async findById(id) {
        try {
            const rawMeal = await this.#prisma.meal.findUnique({
                where: {id},
                include: MEAL_INCLUDE,
            });
            return MealMapper.toDomain(rawMeal);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findAll() {
        try {
            const rawMeals = await this.#prisma.meal.findMany({
                include: MEAL_INCLUDE,
            });
            return rawMeals.map(raw => MealMapper.toDomain(raw));
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async save(meal) {
        try {
            const data = MealMapper.toPersistence(meal);
            const {items, ...mealData} = data;

            await this.#prisma.$transaction(async (tx) => {
                await tx.meal.upsert({
                    where: {id: data.id},
                    update: mealData,
                    create: mealData,
                });

                await tx.mealItem.deleteMany({where: {mealId: data.id}});

                if (items.length > 0) {
                    await tx.mealItem.createMany({
                        data: items.map((item) => ({
                            mealId: data.id,
                            recipeId: item.recipe.id,
                            servings: item.servings ?? 1,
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
            await this.#prisma.meal.delete({where: {id}});
        } catch (err) {
            throw new InfrastructureError('DATABASE_DELETE_ERROR', err);
        }
    }
}
