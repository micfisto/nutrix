// Одноразовый codemod: приводит все рецепты в prisma/seedCatalog.js к servings: 1,
// деля amount/amountInGrams на исходное число порций.
// Запуск: node scripts/normalizeCatalogServings.js

import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';
import {INGREDIENTS, RECIPES} from '../prisma/seedCatalog.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const target = join(__dirname, '..', 'prisma', 'seedCatalog.js');

const round = (n) => {
    const r = Math.round(n * 10) / 10;
    return r === 0 ? 0.1 : r;
};

const fmtNum = (n) => (Number.isInteger(n) ? String(n) : String(n));

function ingredientLine(item) {
    const parts = [`name: "${item.name}"`, `amount: ${fmtNum(item.amount)}`, `unit: "${item.unit}"`];
    if (item.amountInGrams !== undefined) {
        parts.push(`amountInGrams: ${fmtNum(item.amountInGrams)}`);
    }
    return `            {${parts.join(', ')}},`;
}

function recipeBlock(recipe) {
    const lines = [
        '    {',
        `        title: "${recipe.title}",`,
        `        description: "${recipe.description}",`,
        '        servings: 1,',
    ];
    if (recipe.tags?.length) {
        lines.push(`        tags: [${recipe.tags.map((t) => `"${t}"`).join(', ')}],`);
    }
    if (recipe.instructions?.length) {
        lines.push('        instructions: [');
        for (const step of recipe.instructions) {
            lines.push(`            "${step}",`);
        }
        lines.push('        ],');
    }
    lines.push('        ingredients: [');
    for (const item of recipe.ingredients) {
        lines.push(ingredientLine(item));
    }
    lines.push('        ],');
    lines.push('    },');
    return lines.join('\n');
}

const normalizedRecipes = RECIPES.map((recipe) => {
    const factor = recipe.servings || 1;
    return {
        ...recipe,
        servings: 1,
        ingredients: recipe.ingredients.map((item) => ({
            name: item.name,
            amount: round(item.amount / factor),
            unit: item.unit,
            ...(item.amountInGrams !== undefined
                ? {amountInGrams: round(item.amountInGrams / factor)}
                : {}),
        })),
    };
});

const ingredientLines = INGREDIENTS.map(
    (i) =>
        `    {name: "${i.name}", caloriesPer100g: ${i.caloriesPer100g}, proteinsPer100g: ${i.proteinsPer100g}, fatsPer100g: ${i.fatsPer100g}, carbsPer100g: ${i.carbsPer100g}, allergenId: ${i.allergenId === null ? 'null' : `"${i.allergenId}"`}},`
).join('\n');

const recipeBlocks = normalizedRecipes.map(recipeBlock).join('\n');

const content = `// Каталог ингредиентов и рецептов для сидирования БД.
// Нутриенты указаны на 100 г продукта.
// Все рецепты приведены к servings: 1 — количества ингредиентов на одну порцию.
// allergenId соответствует константам ALLERGENS на фронтенде:
// gluten, dairy, eggs, fish, seafood, nuts, peanuts, soy, sesame, mustard, celery, sulfites

export const INGREDIENTS = [
${ingredientLines}
];

// Рецепты: ingredients ссылаются на name из INGREDIENTS.
// unit: "g" | "ml" | "pcs". Для "pcs" указывать amountInGrams для расчёта КБЖУ.
export const RECIPES = [
${recipeBlocks}
];
`;

writeFileSync(target, content, 'utf8');
console.log(`Готово: ${normalizedRecipes.length} рецептов нормализовано к 1 порции.`);
