export const mockRawMealPlanResponse = {
    id: "mock-plan-2026",
    progressPercent: 101,
    entries: [
        {
            day: "monday",
            meals: [
                {
                    slotId: "mon-1",
                    recipeId: "rec-oatmeal", // Повторяется во вторник!
                    mealType: "breakfast",
                    primaryTag: "ЗАВТРАК",
                    title: "ОВСЯНОБЛИН С СЫРОМ, ТОМАТАМИ И ЗЕЛЕНЬЮ",
                    imageUrl: "",
                    cookingTime: "15 мин",
                    ingredients: [
                        { name: "Овсяные хлопья", amountInGrams: 50 },
                        { name: "Яйцо куриное", amountInGrams: 110 },
                        { name: "Сыр твёрдый", amountInGrams: 30 },
                        { name: "Томаты черри", amountInGrams: 60 },
                        { name: "Руккола и укроп", amountInGrams: 15 },
                    ],
                    nutrients: { calories: 410, proteins: 24, fats: 16, carbs: 42 },
                    instructions: [
                        "Смешайте овсяные хлопья, яйца и щепотку соли.",
                        "Вылейте массу на разогретую сковороду и жарьте 3 минуты под крышкой.",
                        "Переверните, выложите тёртый сыр и нарезанные томаты, сложите пополам."
                    ]
                },
                {
                    slotId: "mon-2",
                    recipeId: "rec-chicken-bowl",
                    mealType: "lunch",
                    primaryTag: "ОБЕД",
                    title: "БОУЛ С ИНДЕЙКОЙ, КИНОА И ПЕЧЁНЫМ БАТАТОМ",
                    imageUrl: "",
                    cookingTime: "35 мин",
                    ingredients: [
                        { name: "Филе индейки", amountInGrams: 160 },
                        { name: "Киноа отварная", amountInGrams: 140 },
                        { name: "Батат", amountInGrams: 120 },
                        { name: "Авокадо", amountInGrams: 40 },
                        { name: "Оливковое масло", amountInGrams: 10 },
                    ],
                    nutrients: { calories: 580, proteins: 44, fats: 18, carbs: 59 },
                    instructions: [
                        "Нарежьте батат кубиками и запекайте 20 минут при 200°C.",
                        "Обжарьте филе индейки со специями до золотистой корочки.",
                        "Соберите боул: киноа, батат, индейка и ломтики авокадо."
                    ]
                },
                {
                    slotId: "mon-3",
                    recipeId: "rec-salmon-salad",
                    mealType: "dinner",
                    primaryTag: "УЖИН",
                    title: "ЗАПЕЧЁННЫЙ ЛОСОСЬ СО СПАРЖЕЙ И БРОККОЛИ",
                    imageUrl: "",
                    cookingTime: "25 мин",
                    ingredients: [
                        { name: "Филе лосося", amountInGrams: 150 },
                        { name: "Брокколи", amountInGrams: 150 },
                        { name: "Спаржа зелёная", amountInGrams: 80 },
                        { name: "Лимонный сок", amountInGrams: 15 },
                    ],
                    nutrients: { calories: 460, proteins: 36, fats: 26, carbs: 14 },
                    instructions: [
                        "Сбрызните лосось и овощи лимонным соком и оливковым маслом.",
                        "Запекайте в духовке 18–20 минут при 190°C."
                    ]
                },
                {
                    slotId: "mon-4",
                    recipeId: "rec-cottage-berries",
                    mealType: "snack",
                    primaryTag: "ПЕРЕКУС",
                    title: "ТВОРОГ С ГОЛУБИКОЙ И МИНДАЛЬНЫМИ ЛЕПЕСТКАМИ",
                    imageUrl: "",
                    cookingTime: "5 мин",
                    ingredients: [
                        { name: "Творог 5%", amountInGrams: 150 },
                        { name: "Голубика свежая", amountInGrams: 60 },
                        { name: "Миндаль", amountInGrams: 15 },
                    ],
                    nutrients: { calories: 265, proteins: 25, fats: 13, carbs: 12 },
                    instructions: ["Выложите творог в пиалу, добавьте ягоды и миндаль."]
                }
            ]
        },
        {
            day: "tuesday",
            meals: [
                {
                    slotId: "tue-1",
                    recipeId: "rec-oatmeal", // Повтор из понедельника!
                    mealType: "breakfast",
                    primaryTag: "ЗАВТРАК",
                    title: "ОВСЯНОБЛИН С СЫРОМ, ТОМАТАМИ И ЗЕЛЕНЬЮ",
                    imageUrl: "",
                    cookingTime: "15 мин",
                    ingredients: [
                        { name: "Овсяные хлопья", amountInGrams: 50 },
                        { name: "Яйцо куриное", amountInGrams: 110 },
                        { name: "Сыр твёрдый", amountInGrams: 30 },
                        { name: "Томаты черри", amountInGrams: 60 },
                    ],
                    nutrients: { calories: 410, proteins: 24, fats: 16, carbs: 42 },
                    instructions: ["Приготовьте овсяноблин по базовому рецепту."]
                },
                {
                    slotId: "tue-2",
                    recipeId: "rec-buckwheat-beef",
                    mealType: "lunch",
                    primaryTag: "ОБЕД",
                    title: "ГРЕЧКА С ТУШЁНОЙ ГОВЯДИНОЙ И ГРИБАМИ",
                    imageUrl: "",
                    cookingTime: "40 мин",
                    ingredients: [
                        { name: "Говядина постная", amountInGrams: 150 },
                        { name: "Гречка отварная", amountInGrams: 160 },
                        { name: "Шампиньоны", amountInGrams: 90 },
                        { name: "Лук репчатый", amountInGrams: 40 },
                    ],
                    nutrients: { calories: 540, proteins: 41, fats: 16, carbs: 56 },
                    instructions: ["Потушите говядину с луком и грибами, подавайте с гречкой."]
                },
                {
                    slotId: "tue-3",
                    recipeId: "rec-cod-veggies",
                    mealType: "dinner",
                    primaryTag: "УЖИН",
                    title: "ФИЛЕ ТРЕСКИ НА ПАРУ С ЦВЕТНОЙ КАПУСТОЙ",
                    imageUrl: "",
                    cookingTime: "20 мин",
                    ingredients: [
                        { name: "Филе трески", amountInGrams: 180 },
                        { name: "Цветная капуста", amountInGrams: 200 },
                        { name: "Масло сливочное", amountInGrams: 10 },
                    ],
                    nutrients: { calories: 330, proteins: 37, fats: 11, carbs: 15 },
                    instructions: ["Приготовьте рыбу и соцветия капусты на пару 15 минут."]
                },
                {
                    slotId: "tue-4",
                    recipeId: "rec-yogurt-chia",
                    mealType: "snack",
                    primaryTag: "ПЕРЕКУС",
                    title: "ГРЕЧЕСКИЙ ЙОГУРТ С СЕМЕНАМИ ЧИА И ЯБЛОКОМ",
                    imageUrl: "",
                    cookingTime: "5 мин",
                    ingredients: [
                        { name: "Йогурт греческий", amountInGrams: 160 },
                        { name: "Яблоко", amountInGrams: 100 },
                        { name: "Семена чиа", amountInGrams: 10 },
                    ],
                    nutrients: { calories: 220, proteins: 15, fats: 7, carbs: 24 },
                    instructions: ["Нарежьте яблоко кубиками и смешайте с йогуртом и чиа."]
                },
                {
                    slotId: "tue-5",
                    recipeId: "rec-hummus-veggies",
                    mealType: "snack",
                    primaryTag: "ПЕРЕКУС",
                    title: "ХУМУС С МОРКОВНЫМИ ПАЛОЧКАМИ И ХЛЕБЦАМИ",
                    imageUrl: "",
                    cookingTime: "5 мин",
                    ingredients: [
                        { name: "Хумус классический", amountInGrams: 70 },
                        { name: "Морковь свежая", amountInGrams: 100 },
                        { name: "Хлебцы цельнозерновые", amountInGrams: 30 },
                    ],
                    nutrients: { calories: 245, proteins: 8, fats: 10, carbs: 30 },
                    instructions: ["Нарежьте морковь брусочками и подавайте с хумусом."]
                }
            ]
        },
        { day: "wednesday", meals: [] },
        { day: "thursday", meals: [] },
        { day: "friday", meals: [] },
        { day: "saturday", meals: [] },
        { day: "sunday", meals: [] }
    ]
};

// Запасной список рецептов, чтобы кнопка "Заменить" работала сразу на моках
export const mockAlternativeRecipes = [
    {
        recipeId: "rec-alt-shakshuka",
        mealType: "breakfast",
        primaryTag: "ЗАВТРАК",
        title: "ШАКШУКА ИЗ ТРЁХ ЯИЦ С ТОМАТАМИ И ФЕТОЙ",
        imageUrl: "",
        cookingTime: "20 мин",
        ingredients: [
            { name: "Яйцо куриное", amountInGrams: 165 },
            { name: "Томаты в собственном соку", amountInGrams: 150 },
            { name: "Сыр фета", amountInGrams: 35 },
        ],
        nutrients: { calories: 390, proteins: 25, fats: 26, carbs: 12 },
        instructions: ["Потушите томаты, вбейте яйца и посыпьте фетой."]
    },
    {
        recipeId: "rec-alt-pasta",
        mealType: "lunch",
        primaryTag: "ОБЕД",
        title: "ПАСТА ИЗ ТВЁРДЫХ СОРТОВ С КУРИЦЕЙ И ПЕСТО",
        imageUrl: "",
        cookingTime: "25 мин",
        ingredients: [
            { name: "Паста пенне", amountInGrams: 80 },
            { name: "Филе куриное", amountInGrams: 140 },
            { name: "Соус песто", amountInGrams: 20 },
        ],
        nutrients: { calories: 560, proteins: 42, fats: 17, carbs: 58 },
        instructions: ["Отварите пасту, обжарьте курицу, соедините с песто."]
    },
    {
        recipeId: "rec-alt-rice-shrimp",
        mealType: "dinner",
        primaryTag: "УЖИН",
        title: "КРЕВЕТКИ С РИСОМ БАСМАТИ И ЗЕЛЁНЫМ ГОРОШКОМ",
        imageUrl: "",
        cookingTime: "20 мин",
        ingredients: [
            { name: "Креветки очищенные", amountInGrams: 160 },
            { name: "Рис басмати отварной", amountInGrams: 130 },
            { name: "Зелёный горошек", amountInGrams: 60 },
        ],
        nutrients: { calories: 380, proteins: 35, fats: 5, carbs: 46 },
        instructions: ["Обжарьте креветки с чесноком 3 минуты, подавайте с рисом."]
    }
];