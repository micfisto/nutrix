import {MealPlanMapper} from "../../mappers/MealPlanMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

const MEAL_PLAN_INCLUDE = {
    entries: {
        include: {
            meals: {
                include: {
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
                },
            },
        },
    },
};

export class OrmMealPlanRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async findById(id) {
        try {
            const rawMealPlan = await this.#prisma.mealPlan.findUnique({
                where: {id},
                include: MEAL_PLAN_INCLUDE,
            });
            return MealPlanMapper.toDomain(rawMealPlan);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findByUserId(userId) {
        try {
            const rawMealPlans = await this.#prisma.mealPlan.findMany({
                where: {userId},
                include: MEAL_PLAN_INCLUDE,
            });
            return rawMealPlans.map(raw => MealPlanMapper.toDomain(raw));
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async save(mealPlan) {
        try {
            const data = MealPlanMapper.toPersistence(mealPlan);
            const {entries, ...planData} = data;

            await this.#prisma.$transaction(async (tx) => {
                await tx.mealPlan.upsert({
                    where: {id: data.id},
                    update: {
                        userId: planData.userId,
                        title: planData.title,
                        goal: planData.goal,
                        activityLevel: planData.activityLevel,
                    },
                    create: planData,
                });

                await tx.mealPlanEntry.deleteMany({where: {mealPlanId: data.id}});

                for (const entry of entries) {
                    const entryRow = await tx.mealPlanEntry.create({
                        data: {mealPlanId: data.id, day: entry.day},
                    });

                    for (const meal of entry.meals) {
                        await tx.meal.upsert({
                            where: {id: meal.id},
                            update: {
                                entryId: entryRow.id,
                                name: meal.name,
                                mealType: meal.mealType,
                            },
                            create: {
                                id: meal.id,
                                entryId: entryRow.id,
                                name: meal.name,
                                mealType: meal.mealType,
                            },
                        });

                        await tx.mealItem.deleteMany({where: {mealId: meal.id}});

                        for (const item of meal.items) {
                            await tx.mealItem.create({
                                data: {
                                    mealId: meal.id,
                                    recipeId: item.recipe.id,
                                    servings: item.servings ?? 1,
                                },
                            });
                        }
                    }
                }
            }, {timeout: 30000, maxWait: 15000});
        } catch (err) {
            throw new InfrastructureError('DATABASE_SAVE_ERROR', err);
        }
    }

    async delete(id) {
        try {
            await this.#prisma.mealPlan.delete({where: {id}});
        } catch (err) {
            throw new InfrastructureError('DATABASE_DELETE_ERROR', err);
        }
    }
}
