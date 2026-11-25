// Сидирование каталога: ингредиенты -> рецепты.
// Идемпотентно: существующие ингредиенты (по имени) и рецепты (по названию) пропускаются.
// Запуск: npm run seed:catalog  (требуется DATABASE_URL и DB_DRIVER=orm)

import 'dotenv/config';
import {INGREDIENTS, RECIPES} from '../prisma/seedCatalog.js';

process.env.DB_DRIVER = process.env.DB_DRIVER || 'orm';

const {ingredientService} = await import('../src/services/IngredientService.js');
const {recipeService} = await import('../src/services/RecipeService.js');
const {ingredientRepository} = await import('../src/infrastructure/repositories/IngredientRepository.js');

async function seedIngredients() {
    const nameToId = {};
    let created = 0;
    let skipped = 0;

    for (const item of INGREDIENTS) {
        const existing = await ingredientRepository.findByName(item.name);
        if (existing) {
            nameToId[item.name] = existing.id;
            skipped++;
            continue;
        }

        const createdIngredient = await ingredientService.createIngredient(item);
        nameToId[item.name] = createdIngredient.id;
        created++;
    }

    console.log(`Ингредиенты: создано ${created}, пропущено ${skipped}`);
    return nameToId;
}

async function seedRecipes(nameToId) {
    const existingRecipes = await recipeService.getAllRecipes();
    const existingByTitle = new Map(existingRecipes.map((r) => [r.title, r]));

    let created = 0;
    let updated = 0;
    let skipped = 0;
    const missing = new Set();

    for (const recipe of RECIPES) {
        const existing = existingByTitle.get(recipe.title);
        if (existing) {
            const hasInstructions = Array.isArray(existing.instructions) && existing.instructions.length > 0;
            const hasTags = Array.isArray(existing.tags) && existing.tags.length > 0;
            const needsInstructions = !hasInstructions && Array.isArray(recipe.instructions) && recipe.instructions.length > 0;
            const needsTags = !hasTags && Array.isArray(recipe.tags) && recipe.tags.length > 0;
            const needsRescale = existing.servings !== 1;

            if (needsRescale) {
                // Удаляем старые ингредиенты и добавляем пересчитанные на 1 порцию
                for (const ing of existing.ingredients || []) {
                    const ingredientId = ing.ingredient?.id;
                    if (ingredientId) {
                        await recipeService.removeIngredientFromRecipe({recipeId: existing.id, ingredientId});
                    }
                }
                const scaledIngredients = [];
                let hasMissing = false;
                for (const item of recipe.ingredients) {
                    const ingredientId = nameToId[item.name];
                    if (!ingredientId) {
                        missing.add(item.name);
                        hasMissing = true;
                        break;
                    }
                    scaledIngredients.push({
                        ingredientId,
                        amount: item.amount,
                        amountInGrams: item.amountInGrams,
                        unit: item.unit,
                    });
                }
                if (hasMissing) continue;
                for (const ing of scaledIngredients) {
                    await recipeService.addIngredientToRecipe({
                        recipeId: existing.id,
                        ingredientId: ing.ingredientId,
                        amount: ing.amount,
                        amountInGrams: ing.amountInGrams,
                        unit: ing.unit,
                    });
                }
                await recipeService.updateRecipe({
                    id: existing.id,
                    servings: 1,
                    ...(needsInstructions ? {instructions: recipe.instructions} : {}),
                    ...(needsTags ? {tags: recipe.tags} : {}),
                });
                updated++;
                continue;
            }

            if (needsInstructions || needsTags) {
                await recipeService.updateRecipe({
                    id: existing.id,
                    ...(needsInstructions ? {instructions: recipe.instructions} : {}),
                    ...(needsTags ? {tags: recipe.tags} : {}),
                });
                updated++;
            } else {
                skipped++;
            }
            continue;
        }

        const ingredients = [];
        let hasMissing = false;
        for (const item of recipe.ingredients) {
            const ingredientId = nameToId[item.name];
            if (!ingredientId) {
                missing.add(item.name);
                hasMissing = true;
                break;
            }
            ingredients.push({
                ingredientId,
                amount: item.amount,
                amountInGrams: item.amountInGrams,
                unit: item.unit,
            });
        }
        if (hasMissing) continue;

        await recipeService.createRecipe({
            title: recipe.title,
            description: recipe.description,
            servings: recipe.servings,
            ingredients,
            instructions: recipe.instructions || [],
            tags: recipe.tags || [],
        });
        created++;
    }

    console.log(`Рецепты: создано ${created}, обновлено ${updated}, пропущено ${skipped}`);
    if (missing.size) {
        console.warn('Не найдены ингредиенты для рецептов:', [...missing].join(', '));
    }
}

try {
    const nameToId = await seedIngredients();
    await seedRecipes(nameToId);
    console.log('Готово.');
    process.exit(0);
} catch (err) {
    console.error('Ошибка сидирования:', err);
    process.exit(1);
}
