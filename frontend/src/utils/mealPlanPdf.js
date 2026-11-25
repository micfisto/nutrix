import {DAYS_ORDER, INGREDIENT_UNITS} from "../constants/MealBuilder.constants.js";

const UNIT_LABEL_KEYS = {
    [INGREDIENT_UNITS.GRAM]: "gram",
    [INGREDIENT_UNITS.MILLILITER]: "milliliter",
    [INGREDIENT_UNITS.PIECE]: "piece",
};

function escapeHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function formatAmount(amount) {
    if (amount === null || amount === undefined || Number.isNaN(amount)) return "";
    const rounded = Math.round(amount * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded).replace(".", ",");
}

function formatIngredient(ing, content, lang) {
    const amount = formatAmount(ing.amount);
    const unitKey = UNIT_LABEL_KEYS[ing.unit] || "gram";
    const unitLabel = content.ingredientUnits?.[unitKey]?.[lang] || ing.unit || "";
    const qty = [amount, unitLabel].filter(Boolean).join(" ");
    return qty ? `${ing.name} — ${qty}` : ing.name;
}

function mealCardHtml(meal, content, lang) {
    const tag = meal.primaryTag || content.mealTags?.[meal.mealType]?.[lang] || "";
    const parts = [];

    parts.push(`<div class="meal-tag">${escapeHtml(tag)}</div>`);
    parts.push(`<h3 class="meal-title">${escapeHtml(meal.title)}</h3>`);

    const meta = [];
    if (meal.cookingTime) {
        meta.push(`${escapeHtml(content.cookingTimeLabel?.[lang] || "")} ${escapeHtml(meal.cookingTime)}`);
    }
    if (meal.nutrients) {
        const n = meal.nutrients;
        meta.push(
            `${Math.round(n.calories)} ${content.nutrients.kcal[lang]} · ` +
            `${content.nutrients.proteins[lang]} ${Math.round(n.proteins)} · ` +
            `${content.nutrients.fats[lang]} ${Math.round(n.fats)} · ` +
            `${content.nutrients.carbs[lang]} ${Math.round(n.carbs)}`
        );
    }
    if (meta.length) {
        parts.push(`<div class="meal-meta">${meta.join("<br/>")}</div>`);
    }

    if (meal.ingredients?.length) {
        parts.push(`<div class="meal-block"><h4>${escapeHtml(content.ingredients[lang])}</h4><ul>`);
        for (const ing of meal.ingredients) {
            parts.push(`<li>${escapeHtml(formatIngredient(ing, content, lang))}</li>`);
        }
        parts.push(`</ul></div>`);
    }

    if (meal.instructions?.length) {
        parts.push(`<div class="meal-block"><h4>${escapeHtml(content.instructionsLabel?.[lang] || "")}</h4><ol>`);
        for (const step of meal.instructions) {
            parts.push(`<li>${escapeHtml(step)}</li>`);
        }
        parts.push(`</ol></div>`);
    }

    return `<div class="meal-card">${parts.join("")}</div>`;
}

export function openMealPlanPrint({mealPlan, content, lang, weekTotals, dailyAverage, targetCalories}) {
    if (!mealPlan?.entries?.length) return false;

    const t = (key) => content[key]?.[lang] ?? "";
    const daysHtml = [];

    for (const dayKey of DAYS_ORDER) {
        const entry = mealPlan.entries.find((e) => e.day === dayKey);
        const meals = entry?.meals || [];
        if (!meals.length) continue;

        const dayLabel = content.daysOfWeek?.[dayKey]?.[lang] || dayKey;
        const mealsHtml = meals.map((m) => mealCardHtml(m, content, lang)).join("");
        daysHtml.push(`
            <section class="day">
                <h2 class="day-title">${escapeHtml(dayLabel)}</h2>
                ${mealsHtml}
            </section>
        `);
    }

    const totalsHtml = weekTotals ? `
        <section class="totals">
            <h2>${escapeHtml(t("weeklyTotalLabel"))}</h2>
            <p>${weekTotals.calories} ${content.nutrients.kcal[lang]} ·
               ${content.nutrients.proteins[lang]} ${weekTotals.proteins} ·
               ${content.nutrients.fats[lang]} ${weekTotals.fats} ·
               ${content.nutrients.carbs[lang]} ${weekTotals.carbs}</p>
            ${dailyAverage ? `<p><strong>${escapeHtml(t("dailyAverageLabel"))}:</strong>
               ${dailyAverage.calories} ${content.nutrients.kcal[lang]} ·
               ${content.nutrients.proteins[lang]} ${dailyAverage.proteins} ·
               ${content.nutrients.fats[lang]} ${dailyAverage.fats} ·
               ${content.nutrients.carbs[lang]} ${dailyAverage.carbs}</p>` : ""}
            ${targetCalories ? `<p>${Math.round((weekTotals.calories / targetCalories) * 100)}% ${escapeHtml(t("weeklyNorm"))}</p>` : ""}
        </section>
    ` : "";

    const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8"/>
<title>${escapeHtml(t("pdfTitle") || "Nutrix")}</title>
<style>
    * { box-sizing: border-box; }
    body { font-family: -apple-system, "Segoe UI", Arial, sans-serif; color: #1a1a1a; margin: 0; padding: 24px; font-size: 13px; line-height: 1.45; }
    h1 { font-size: 22px; margin: 0 0 4px; }
    .subtitle { color: #666; margin: 0 0 24px; font-size: 12px; }
    .day { page-break-inside: auto; margin-bottom: 20px; }
    .day-title { font-size: 16px; text-transform: capitalize; border-bottom: 2px solid #2e7d32; padding-bottom: 4px; margin: 0 0 10px; }
    .meal-card { border: 1px solid #ddd; border-radius: 8px; padding: 12px 14px; margin-bottom: 10px; page-break-inside: avoid; }
    .meal-tag { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; color: #2e7d32; background: #e8f5e9; border-radius: 4px; padding: 2px 6px; margin-bottom: 6px; }
    .meal-title { font-size: 14px; margin: 0 0 6px; }
    .meal-meta { color: #555; font-size: 12px; margin-bottom: 8px; }
    .meal-block h4 { font-size: 11px; text-transform: uppercase; letter-spacing: .04em; color: #777; margin: 8px 0 4px; }
    .meal-block ul, .meal-block ol { margin: 0; padding-left: 18px; }
    .meal-block li { margin-bottom: 2px; }
    .totals { margin-top: 24px; border-top: 2px solid #2e7d32; padding-top: 12px; }
    .totals h2 { font-size: 15px; margin: 0 0 6px; }
    .totals p { margin: 4px 0; }
    @media print { body { padding: 0; } .meal-card { border-color: #ccc; } }
</style>
</head>
<body>
    <h1>${escapeHtml(t("pdfTitle") || "Nutrix")}</h1>
    <p class="subtitle">${escapeHtml(new Date().toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US", {day: "numeric", month: "long", year: "numeric"}))}</p>
    ${daysHtml.join("")}
    ${totalsHtml}
    <script>window.onload = () => { setTimeout(() => window.print(), 300); };</script>
</body>
</html>`;

    const printWindow = window.open("", "_blank", "width=900,height=700");
    if (!printWindow) return false;
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    return true;
}
